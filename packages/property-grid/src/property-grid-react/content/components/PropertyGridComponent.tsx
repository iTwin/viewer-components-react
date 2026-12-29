/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import "../../PropertyGridUiItemsProvider.scss";

import { useEffect } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { StagePanelLocation, StagePanelSection, useActiveIModelConnection, useSpecificWidgetDef, WidgetState } from "@itwin/appui-react";
import { Id64 } from "@itwin/core-bentley";
import { IModelConnectionProvider } from "@itwin/imodel-components-react";
import { SvgInfoCircular } from "@itwin/itwinui-icons-react";
import { SvgError } from "@itwin/itwinui-illustrations-react";
import { Button, NonIdealState } from "@itwin/itwinui-react";
import { createIModelKey } from "@itwin/presentation-core-interop";
import { Selectable, Selectables } from "@itwin/unified-selection";
import { usePropertyGridTransientState } from "../../hooks/UsePropertyGridTransientState.js";
import { TelemetryContextProvider } from "../../hooks/UseTelemetryContext.js";
import { PropertyGridManager } from "../../PropertyGridManager.js";
import { PreferencesContextProvider } from "../../PropertyGridPreferencesContext.js";
import { useContentAccess } from "../UseContentAccess.js";
import { MultiElementPropertyGrid } from "./MultiElementPropertyGrid.js";

import type { ReactNode } from "react";
import type { FallbackProps } from "react-error-boundary";
import type { Widget, WidgetDef } from "@itwin/appui-react";
import type { IModelConnection } from "@itwin/core-frontend";
import type { OmitOverUnion } from "@itwin/presentation-shared";
import type { SelectionStorage } from "@itwin/unified-selection";
import type { PreferencesStorage } from "../../api/PreferencesStorage.js";
import type { TelemetryContextProviderProps } from "../../hooks/UseTelemetryContext.js";
import type { MultiElementPropertyGridProps } from "./MultiElementPropertyGrid.js";

/**
 * Props for `PropertyGridComponent` component.
 * @beta
 */
export type PropertyGridComponentProps = OmitOverUnion<MultiElementPropertyGridProps, "imodelAccess" | "imodelChanged"> &
  TelemetryContextProviderProps & {
    /**
     * Custom storage that should be used for persisting preferences.
     * Defaults to `IModelAppUserPreferencesStorage` that uses `IModelApp.userPreferences`.
     */
    preferencesStorage?: PreferencesStorage;
  };

/**
 * Component that renders properties of instances selected in unified selection, for the active iModel. Content is
 * loaded with `@itwin/presentation-content`, and loaded again when iModel data changes. Values with units are
 * formatted using formats from `IModelApp.formatsProvider`.
 * @beta
 */
export function PropertyGridComponent({ preferencesStorage, onPerformanceMeasured, onFeatureUsed, ...props }: PropertyGridComponentProps) {
  const imodel = useActiveIModelConnection();
  if (!imodel) {
    return null;
  }

  return (
    <IModelConnectionProvider iModelConnection={imodel}>
      <TelemetryContextProvider onPerformanceMeasured={onPerformanceMeasured} onFeatureUsed={onFeatureUsed}>
        <PreferencesContextProvider storage={preferencesStorage}>
          <IModelPropertyGrid {...props} imodel={imodel} />
        </PreferencesContextProvider>
      </TelemetryContextProvider>
    </IModelConnectionProvider>
  );
}

function IModelPropertyGrid({
  imodel,
  ...props
}: OmitOverUnion<MultiElementPropertyGridProps, "imodelAccess" | "imodelChanged"> & { imodel: IModelConnection }) {
  const contentAccess = useContentAccess(imodel);
  return <MultiElementPropertyGrid {...props} {...contentAccess} />;
}

/**
 * Props for `createPropertyGrid`.
 * @beta
 */
export type PropertyGridWidgetProps = PropertyGridComponentProps & {
  /**
   * A custom id to use for the created widget. Should be supplied when creating multiple property grid widgets to
   * make sure they don't conflict with each other in AppUI system.
   *
   * Defaults to `"vcr:PropertyGridComponent-next"`.
   */
  widgetId?: string;
  /** Predicate indicating if the widget should be shown for the current selection set. */
  shouldShow?: (selection: Selectables) => Promise<boolean>;
};

const DEFAULT_WIDGET_ID = "vcr:PropertyGridComponent-next";

/**
 * Creates a property grid widget definition that should be returned from `UiItemsProvider.getWidgets()`. The widget
 * renders `PropertyGridComponent`.
 * @beta
 */
export function createPropertyGrid(props: PropertyGridWidgetProps): Widget {
  const { widgetId: widgetIdProp, selectionStorage, shouldShow, ...propertyGridComponentProps } = props;
  const widgetId = widgetIdProp ?? DEFAULT_WIDGET_ID;
  return {
    id: widgetId,
    label: PropertyGridManager.translate("widget-label"),
    icon: <SvgInfoCircular />,
    defaultState: WidgetState.Hidden,
    layouts: {
      standard: {
        section: StagePanelSection.End,
        location: StagePanelLocation.Right,
      },
    },
    content: (
      <PropertyGridWidget
        widgetId={widgetId}
        selectionStorage={selectionStorage}
        shouldShow={shouldShow}
        propertyGridComponent={<PropertyGridComponent {...propertyGridComponentProps} selectionStorage={selectionStorage} />}
      />
    ),
  };
}

interface PropertyGridWidgetComponentProps {
  widgetId: string;
  selectionStorage: SelectionStorage;
  shouldShow?: (selection: Selectables) => Promise<boolean>;
  propertyGridComponent: ReactNode;
  widgetDef?: WidgetDef;
}

/**
 * Component that renders given `propertyGridComponent` an hides/shows widget based on unified selection.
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
