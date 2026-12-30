/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import "../../components/PropertyGridContent.scss";

import classnames from "classnames";
import { useMemo, useRef, useState } from "react";
import {
  CompositeFilterType,
  CompositePropertyDataFilterer,
  DisplayValuePropertyDataFilterer,
  FilteredType,
  LabelPropertyDataFilterer,
  PropertyCategoryLabelFilterer,
} from "@itwin/components-react";
import { Button, Flex, Text } from "@itwin/itwinui-react";
import { FilteringPropertyGrid, NonEmptyValuesPropertyDataFilterer } from "../../components/FilteringPropertyGrid.js";
import { Header } from "../../components/Header.js";
import { useEmptyValuesSettingContext } from "../../hooks/UseEmptyValuesSetting.js";
import { useResizeObserver } from "../../hooks/UseResizeObserver.js";
import { useTelemetryContext } from "../../hooks/UseTelemetryContext.js";
import { PropertyGridManager } from "../../PropertyGridManager.js";
import { getPropertyRow } from "../CreatePropertyData.js";
import { useContentPropertyData } from "../UseContentPropertyData.js";
import { useContextMenu } from "./ContextMenu.js";
import { SettingsDropdownMenu } from "./SettingsDropdownMenu.js";

import type { ReactNode } from "react";
import type { ActionButtonRendererProps } from "@itwin/components-react";
import type { useContent } from "@itwin/presentation-content-react";
import type { FilteringPropertyGridProps } from "../../components/FilteringPropertyGrid.js";
import type { ContentIModelAccess, ResolvedContentConfigurationGetter } from "../ContentConfiguration.js";
import type { InstanceInfo } from "../LoadInstanceInfo.js";
import type { SettingsDropdownMenuProps } from "./SettingsDropdownMenu.js";
import type { PropertyGridHeaderProps, PropertyGridRenderProps } from "./Types.js";

/**
 * Props for `PropertyGridContent` component.
 * @internal
 */
export type PropertyGridContentComponentProps = PropertyGridRenderProps &
  PropertyGridHeaderProps & {
    imodelAccess: ContentIModelAccess;
    /** Returns content configuration that content is loaded with. */
    getResolvedContentConfiguration: ResolvedContentConfigurationGetter;
    /** Result of the `@itwin/presentation-content-react` hook that loads content to show properties of. */
    result: ReturnType<typeof useContent>;
    /** Message to show instead of properties, e.g. when there's nothing to show them for. */
    message?: string;
  };

/**
 * Component that renders properties of loaded content, with header and context menu. Shared by all property grids,
 * which differ only in what they load content for.
 * @internal
 */
export function PropertyGridContent({
  imodelAccess,
  getResolvedContentConfiguration,
  result,
  message,
  contextMenuItems,
  className,
  onBackButton,
  headerControls,
  settingsMenuItems,
  actionButtonRenderers,
  onPropertyUpdated,
  ...props
}: PropertyGridContentComponentProps) {
  const { dataProvider, instanceInfo, error } = useContentPropertyData({
    content: result.content,
    isLoading: result.isLoading,
    imodelAccess,
    getResolvedContentConfiguration,
  });
  const actionButtonRenderersWithRows = useMemo(
    () =>
      actionButtonRenderers?.map((renderer) => ({ property, isPropertyHovered }: ActionButtonRendererProps) => {
        const row = getPropertyRow(property);
        return row ? renderer({ ...row, isPropertyHovered: !!isPropertyHovered }) : null;
      }),
    [actionButtonRenderers],
  );
  const { renderContextMenu, onPropertyContextMenu } = useContextMenu({ contextMenuItems });

  const [filterText, setFilterText] = useState<string>("");
  const { showEmptyValues } = useEmptyValuesSettingContext();
  const { onFeatureUsed } = useTelemetryContext();
  const filterer = useFilterer({ showEmptyValues, filterText });
  const { ref, height, width } = useResizeObserver();

  const reportFiltering = useDebounced(() => onFeatureUsed("filter-properties"), 1000);

  const settingsProps: SettingsDropdownMenuProps = {
    settingsMenuItems,
  };

  const gridProps: FilteringPropertyGridProps = {
    ...props,
    actionButtonRenderers: actionButtonRenderersWithRows,
    dataProvider,
    filterer,
    highlight: filterText ? { highlightedText: filterText, filteredTypes: [FilteredType.Category, FilteredType.Label, FilteredType.Value] } : undefined,
    isPropertyHoverEnabled: true,
    isPropertySelectionEnabled: true,
    onPropertyContextMenu,
    width,
    height,
    onPropertyUpdated: onPropertyUpdated
      ? async (args, category) => {
          const row = getPropertyRow(args.propertyRecord);
          return row ? onPropertyUpdated({ ...args, ...row }, category) : false;
        }
      : undefined,
  };

  const renderData = () => {
    if (message !== undefined) {
      return <Message>{message}</Message>;
    }
    if (!result.isLoading && (result.error !== undefined || error !== undefined)) {
      return (
        <Message>
          <Text>{PropertyGridManager.translate("generic-error-description")}</Text>
          <Button onClick={result.reload}>{PropertyGridManager.translate("retry")}</Button>
        </Message>
      );
    }
    return <FilteringPropertyGrid {...gridProps} />;
  };

  return (
    <div className={classnames("property-grid-react-container", className)}>
      <PropertyGridHeader
        controls={headerControls}
        item={instanceInfo}
        onBackButtonClick={onBackButton}
        settingsProps={settingsProps}
        onSearchTextChange={(searchText: string) => {
          if (searchText.length > 0) {
            reportFiltering();
          }
          setFilterText(searchText);
        }}
      />
      <div ref={ref} className="property-grid-react-data">
        {renderData()}
      </div>
      {renderContextMenu()}
    </div>
  );
}

function Message({ children }: { children: ReactNode }) {
  return (
    <Flex justifyContent="center" alignItems="center" flexDirection="column" style={{ width: "100%", height: "100%" }}>
      {typeof children === "string" ? <Text>{children}</Text> : children}
    </Flex>
  );
}

interface HeaderComponentProps {
  controls?: ReactNode;
  item?: InstanceInfo;
  onBackButtonClick?: () => void;
  settingsProps: SettingsDropdownMenuProps;
  onSearchTextChange: (searchText: string) => void;
}

function PropertyGridHeader({ item, controls, settingsProps, onBackButtonClick, onSearchTextChange }: HeaderComponentProps) {
  if (!item) {
    return null;
  }

  const headerTools = (
    <>
      {controls}
      {<SettingsDropdownMenu {...settingsProps} />}
    </>
  );

  const title = (
    <div className="property-grid-header-title">
      <Text variant="leading" className="property-grid-header-title-text">
        {item.label}
      </Text>
      <Text className="property-grid-header-title-text">{item.className}</Text>
    </div>
  );

  return <Header onBackButtonClick={onBackButtonClick} onSearchStringChange={onSearchTextChange} title={title} headerTools={headerTools} />;
}

interface UseFiltererProps {
  showEmptyValues: boolean;
  filterText: string;
}

function useFilterer({ showEmptyValues, filterText }: UseFiltererProps) {
  const [defaultFilterers] = useState(() => ({
    nonEmpty: new NonEmptyValuesPropertyDataFilterer(),
  }));

  const compositeFilterer = useMemo(() => {
    const valueFilterer = new DisplayValuePropertyDataFilterer(filterText);
    const labelFilterer = new LabelPropertyDataFilterer(filterText);
    const categoryFilterer = new PropertyCategoryLabelFilterer(filterText);
    const valueAndRecordFilterer = new CompositePropertyDataFilterer(valueFilterer, CompositeFilterType.Or, labelFilterer);
    const textFilterer = new CompositePropertyDataFilterer(valueAndRecordFilterer, CompositeFilterType.Or, categoryFilterer);

    if (!showEmptyValues) {
      return new CompositePropertyDataFilterer(textFilterer, CompositeFilterType.And, defaultFilterers.nonEmpty);
    }

    return textFilterer;
  }, [defaultFilterers.nonEmpty, filterText, showEmptyValues]);

  return compositeFilterer;
}

function useDebounced(func: () => void, timeout: number) {
  const isDebounced = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  return () => {
    if (!isDebounced.current) {
      func();
      isDebounced.current = true;
    }

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      isDebounced.current = false;
    }, timeout);
  };
}
