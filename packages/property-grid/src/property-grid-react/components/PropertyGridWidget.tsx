/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import "../PropertyGridUiItemsProvider.scss";

import { useEffect } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { StagePanelLocation, StagePanelSection, useActiveIModelConnection, useSpecificWidgetDef, WidgetState } from "@itwin/appui-react";
import { Id64 } from "@itwin/core-bentley";
import { SvgInfoCircular } from "@itwin/itwinui-icons-react";
import { SvgError } from "@itwin/itwinui-illustrations-react";
import { Button, NonIdealState } from "@itwin/itwinui-react";
import { createIModelKey } from "@itwin/presentation-core-interop";
import { Selectable, Selectables } from "@itwin/unified-selection";
import { usePropertyGridTransientState } from "../hooks/UsePropertyGridTransientState.js";
import { PropertyGridManager } from "../PropertyGridManager.js";

import type { ReactNode } from "react";
import type { FallbackProps } from "react-error-boundary";
import type { Widget, WidgetDef } from "@itwin/appui-react";
import type { SelectionStorage } from "@itwin/unified-selection";

/** @internal */
export interface PropertyGridWidgetComponentProps {
  widgetId: string;
  selectionStorage: SelectionStorage;
  shouldShow?: (selection: Selectables) => Promise<boolean>;
  propertyGridComponent: ReactNode;
  widgetDef?: WidgetDef;
}

/**
 * Creates a property grid widget definition that renders the given `propertyGridComponent` inside `PropertyGridWidget`.
 * @internal
 */
export function createPropertyGridWidget(props: Omit<PropertyGridWidgetComponentProps, "widgetDef">): Widget {
  return {
    id: props.widgetId,
    label: PropertyGridManager.translate("widget-label"),
    icon: <SvgInfoCircular />,
    defaultState: WidgetState.Hidden,
    layouts: {
      standard: {
        section: StagePanelSection.End,
        location: StagePanelLocation.Right,
      },
    },
    content: <PropertyGridWidget {...props} />,
  };
}

/**
 * Component that renders given `propertyGridComponent` and hides/shows widget based on unified selection.
 * @internal
 */
export function PropertyGridWidget({
  widgetId,
  widgetDef: widgetDefOverride,

  shouldShow,
  selectionStorage,
  propertyGridComponent,
}: PropertyGridWidgetComponentProps) {
  const ref = usePropertyGridTransientState<HTMLDivElement>();
  const appuiWidgetDef = useSpecificWidgetDef(widgetId);
  const widgetDef = widgetDefOverride ?? appuiWidgetDef;
  const imodel = useActiveIModelConnection();

  useEffect(() => {
    /* c8 ignore next 3 */
    if (!widgetDef || !imodel) {
      return;
    }

    let isDisposed = false;
    const predicate = shouldShow ?? defaultWidgetShowPredicate;

    const toggleWidget = async (selectables: Selectables) => {
      const predicateResult = await predicate(selectables);

      /* c8 ignore next 3 */
      if (isDisposed) {
        return;
      }

      if (!predicateResult) {
        widgetDef.setWidgetState(WidgetState.Hidden);
      } else if (widgetDef.state === WidgetState.Hidden) {
        widgetDef.setWidgetState(WidgetState.Open);
      }
    };

    const unregisterListener = selectionStorage.selectionChangeEvent.addListener(async (args) => {
      if (args.imodelKey !== createIModelKey(imodel)) {
        return;
      }
      await toggleWidget(selectionStorage.getSelection({ imodelKey: createIModelKey(imodel), level: 0 }));
    });

    void toggleWidget(selectionStorage.getSelection({ imodelKey: createIModelKey(imodel), level: 0 }));

    return () => {
      unregisterListener();
      isDisposed = true;
    };
  }, [shouldShow, widgetDef, selectionStorage, imodel]);

  return (
    <div ref={ref} className="property-grid-widget">
      <ErrorBoundary FallbackComponent={ErrorState}>{propertyGridComponent}</ErrorBoundary>
    </div>
  );
}

function ErrorState({ resetErrorBoundary }: FallbackProps) {
  return (
    <NonIdealState
      svg={<SvgError />}
      heading={PropertyGridManager.translate("error")}
      description={PropertyGridManager.translate("generic-error-description")}
      actions={
        <Button styleType={"high-visibility"} onClick={resetErrorBoundary}>
          {PropertyGridManager.translate("retry")}
        </Button>
      }
    />
  );
}

function defaultWidgetShowPredicate(selectables: Selectables) {
  if (selectables.custom.size > 0) {
    return true;
  }
  return Selectables.some(selectables, (s) => Selectable.isInstanceKey(s) && !Id64.isTransient(s.id));
}
