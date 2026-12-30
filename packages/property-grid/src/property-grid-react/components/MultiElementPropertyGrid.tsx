/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import "./MultiElementPropertyGrid.scss";

import classnames from "classnames";
import { useEffect, useMemo, useState } from "react";
import { SvgArrowDown, SvgArrowUp, SvgPropertiesList } from "@itwin/itwinui-icons-react";
import { IconButton } from "@itwin/itwinui-react";
import { createECSchemaProvider, createECSqlQueryExecutor, createIModelKey } from "@itwin/presentation-core-interop";
import { EmptyValuesSettingContext } from "../hooks/UseEmptyValuesSetting.js";
import { useInstanceSelection } from "../hooks/UseInstanceSelection.js";
import { useTelemetryContext } from "../hooks/UseTelemetryContext.js";
import { PropertyGridManager } from "../PropertyGridManager.js";
import { ElementList as ElementListComponent } from "./ElementList.js";
import { PropertyGrid as PropertyGridComponent } from "./PropertyGrid.js";
import { SingleElementPropertyGrid as SingleElementPropertyGridComponent } from "./SingleElementPropertyGrid.js";

import type { ReactNode } from "react";
import type { InstanceKey } from "@itwin/presentation-common";
import type { OmitOverUnion } from "@itwin/presentation-shared";
import type { UsageTrackedFeatures } from "../hooks/UseTelemetryContext.js";
import type { ElementListProps } from "./ElementList.js";
import type { PropertyGridProps } from "./PropertyGrid.js";
import type { SingleElementPropertyGridProps } from "./SingleElementPropertyGrid.js";

enum MultiElementPropertyContent {
  PropertyGrid = 0,
  ElementList = 1,
  SingleElementPropertyGrid = 2,
}

/**
 * Props for `MultiElementPropertyGrid` component.
 * @public
 */
export type MultiElementPropertyGridProps = OmitOverUnion<PropertyGridProps, "headerControls" | "onBackButton"> & {
  /** Renders controls for ancestors navigation. If set to `undefined`, ancestors navigation is disabled. */
  ancestorsNavigationControls?: (props: AncestorsNavigationControlsProps) => ReactNode;

  /**
   * An optional callback to get parent instance key of the given instance. Defaults
   * to using `computeSelection` from `@itwin/unified-selection`. When supplied, it should be
   * memoized to avoid unnecessary re-renders.
   */
  getParentInstanceKey?: (key: InstanceKey) => Promise<InstanceKey | undefined>;
};

/**
 * Component that renders property grid for instances in `UnifiedSelection`.
 * - If multiple instances are selected, a list containing the selected instances can be opened that allows to check properties of a specific instance.
 * - If a single instance is selected, navigation through its ancestors can be enabled.
 * @public
 */
export function MultiElementPropertyGrid({ ancestorsNavigationControls, getParentInstanceKey, ...props }: MultiElementPropertyGridProps) {
  const { imodel } = props;
  const imodelAccess = useMemo(
    () => ({ ...createECSqlQueryExecutor(imodel), ...createECSchemaProvider(imodel), imodelKey: createIModelKey(imodel) }),
    [imodel],
  );
  const { selectedKeys, focusedInstanceKey, focusInstance, ancestorsNavigationProps } = useInstanceSelection({
    imodelAccess,
    selectionStorage: props.selectionStorage,
    getParentInstanceKey,
  });
  const [content, setContent] = useState<MultiElementPropertyContent>(MultiElementPropertyContent.PropertyGrid);
  const { onFeatureUsed } = useTelemetryContext();
  const selectionStorage = props.selectionStorage;

  useEffect(() => {
    const feature = featureFromSelectedCount(selectedKeys.length);
    feature && onFeatureUsed(feature);
  }, [selectedKeys, onFeatureUsed]);

  useEffect(() => {
    // show standard property grid when selection changes
    return selectionStorage.selectionChangeEvent.addListener(() => {
      setContent(MultiElementPropertyContent.PropertyGrid);
    });
  }, [selectionStorage]);

  const openElementList = () => {
    onFeatureUsed("elements-list");
    setContent(MultiElementPropertyContent.ElementList);
  };

  const moreThanOneElement = selectedKeys.length > 1;
  const items = [
    <PropertyGridComponent
      {...props}
      headerControls={
        <HeaderControls
          multipleElementsSelected={moreThanOneElement}
          onElementListButtonClick={openElementList}
          ancestorsNavigationProps={ancestorsNavigationProps}
          ancestorsNavigationControls={ancestorsNavigationControls}
        />
      }
      className={classnames("property-grid-react-property-grid", props.className)}
      key={"PropertyGrid"}
    />,
    <ElementsList
      imodelAccess={imodelAccess}
      instanceKeys={selectedKeys}
      onBack={() => {
        const feature = featureFromSelectedCount(selectedKeys.length);
        feature && onFeatureUsed(feature);
        setContent(MultiElementPropertyContent.PropertyGrid);
      }}
      onSelect={(instanceKey) => {
        onFeatureUsed("single-element-from-list");
        setContent(MultiElementPropertyContent.SingleElementPropertyGrid);
        focusInstance(instanceKey);
      }}
      className={classnames("property-grid-react-element-list", props.className)}
      key={"ElementList"}
    />,
    <SingleElementGrid
      {...props}
      instanceKey={focusedInstanceKey}
      onBackButton={() => {
        onFeatureUsed("elements-list");
        setContent(MultiElementPropertyContent.ElementList);
      }}
      className={classnames("property-grid-react-single-element-property-grid", props.className)}
      key={"SingleElementPropertyGrid"}
    />,
  ];

  return (
    <div className="property-grid-react-transition-container">
      <div className="property-grid-react-transition-container-inner">
        <EmptyValuesSettingContext>
          {items.map((component, idx) => (
            <div
              key={component.key}
              className={classnames({
                "property-grid-react-animated-tab": true,
                "property-grid-react-animated-tab-animate-right": idx > content.valueOf(),
                "property-grid-react-animated-tab-animate-left": idx < content.valueOf(),
              })}
            >
              {component}
            </div>
          ))}
        </EmptyValuesSettingContext>
      </div>
    </div>
  );
}

/**
 * Props for `AncestorsNavigationControls` component.
 * @public
 */
export interface AncestorsNavigationControlsProps {
  /** Navigates up to parent instance. */
  navigateUp: () => void;
  /** Navigates down to child instance from which parent instance was reached. */
  navigateDown: () => void;
  /** Specified whether it is possible to navigate down. */
  canNavigateDown: boolean;
  /** Specified whether it is possible to navigate up. */
  canNavigateUp: boolean;
}

/**
 * Component that renders controls for navigating through ancestors.
 * @public
 */
export function AncestorsNavigationControls({ navigateUp, navigateDown, canNavigateDown, canNavigateUp }: AncestorsNavigationControlsProps) {
  /* c8 ignore next 3 */
  if (!canNavigateDown && !canNavigateUp) {
    return null;
  }

  return (
    <>
      <IconButton styleType="borderless" label={PropertyGridManager.translate("header.navigateUp")} onClick={navigateUp} disabled={!canNavigateUp}>
        <SvgArrowUp />
      </IconButton>
      <IconButton styleType="borderless" label={PropertyGridManager.translate("header.navigateDown")} onClick={navigateDown} disabled={!canNavigateDown}>
        <SvgArrowDown />
      </IconButton>
    </>
  );
}

interface HeaderControlsProps {
  multipleElementsSelected: boolean;
  onElementListButtonClick: () => void;
  ancestorsNavigationProps: AncestorsNavigationControlsProps;
  ancestorsNavigationControls?: (props: AncestorsNavigationControlsProps) => ReactNode;
}

function HeaderControls({ multipleElementsSelected, ancestorsNavigationProps, ancestorsNavigationControls, onElementListButtonClick }: HeaderControlsProps) {
  if (!multipleElementsSelected) {
    return ancestorsNavigationControls ? <>{ancestorsNavigationControls(ancestorsNavigationProps)}</> : null;
  }

  return (
    <IconButton
      className="property-grid-react-multi-select-icon"
      styleType="borderless"
      onClick={onElementListButtonClick}
      label={PropertyGridManager.translate("element-list.title")}
    >
      <SvgPropertiesList />
    </IconButton>
  );
}

function SingleElementGrid({ instanceKey, ...props }: Omit<SingleElementPropertyGridProps, "instanceKey"> & { instanceKey: InstanceKey | undefined }) {
  if (!instanceKey) {
    return null;
  }

  return <SingleElementPropertyGridComponent {...props} instanceKey={instanceKey} />;
}

function ElementsList(props: ElementListProps) {
  if (props.instanceKeys.length < 2) {
    return null;
  }

  return <ElementListComponent {...props} />;
}

function featureFromSelectedCount(count: number): UsageTrackedFeatures | undefined {
  if (count <= 0) {
    return undefined;
  }
  return count === 1 ? "single-element" : "multiple-elements";
}
