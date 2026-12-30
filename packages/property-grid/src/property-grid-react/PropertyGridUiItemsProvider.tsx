/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { createPropertyGridWidget } from "./components/PropertyGridWidget.js";
import { PropertyGridComponent } from "./PropertyGridComponent.js";

import type { Widget } from "@itwin/appui-react";
import type { Selectables, SelectionStorage } from "@itwin/unified-selection";
import type { PropertyGridComponentProps } from "./PropertyGridComponent.js";

/**
 * Creates a property grid definition that should be returned from `UiItemsProvider.getWidgets()`.
 * @public
 */
export function createPropertyGrid(propertyGridProps: PropertyGridWidgetProps): Widget {
  const { widgetId: widgetIdProp, selectionStorage, shouldShow, ...propertyGridComponentProps } = propertyGridProps;
  const widgetId = widgetIdProp ?? PropertyGridWidgetId;
  return createPropertyGridWidget({
    widgetId,
    selectionStorage,
    shouldShow,
    propertyGridComponent: <PropertyGridComponent {...propertyGridComponentProps} selectionStorage={selectionStorage} />,
  });
}

/**
 * Default id for the property grid widget created by `createPropertyGrid`, if a custom on
 * is not supplied through `widgetId` prop.
 *
 * @public
 */
export const PropertyGridWidgetId = "vcr:PropertyGridComponent";

/** @public */
interface PropertyGridWidgetOwnProps {
  /**
   * A custom id to use for the created widget. Should be supplied when creating multiple property grid widgets to
   * make sure they don't conflict with each other in AppUI system.
   *
   * Defaults to `PropertyGridWidgetId`.
   */
  widgetId?: string;
  /** Predicate indicating if the widget should be shown for the current selection set. */
  shouldShow?: (selection: Selectables) => Promise<boolean>;

  /**
   * Unified selection storage to use for listening and getting active selection.
   */
  selectionStorage: SelectionStorage;
}

/**
 * Props for `createPropertyGrid`.
 * @public
 */
export type PropertyGridWidgetProps = PropertyGridComponentProps & PropertyGridWidgetOwnProps;
