/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import type { ComponentProps, ReactNode } from "react";
import type { PropertyCategory, PropertyUpdatedArgs, VirtualizedPropertyGridWithDataProvider } from "@itwin/components-react";
import type { ContentConfiguration, ReadonlyField } from "@itwin/presentation-content";
import type { DeepReadonly, ECSchemaProvider, ECSqlQueryExecutor, Event, InstanceKey, OmitOverUnion, Value } from "@itwin/presentation-shared";
import type { GetContentConfigurationProps } from "../ContentConfiguration.js";

/**
 * Props for context menu items of property grid built on `@itwin/presentation-content`.
 * @beta
 */
export interface PropertyContextMenuItemProps {
  /**
   * Field of the clicked property. For related-instance members, the member's own field. For struct members and array
   * items, which have no field of their own, the field of the property that contains them.
   */
  field: ReadonlyField;
  /** Raw value of the clicked property; `undefined` when values differ between instances. */
  value: DeepReadonly<Value> | undefined;
  /** Formatted value of the clicked property, as shown in the grid. */
  displayValue: string;
  /** Instances the value belongs to: the selected instances, or the related instances for related-instance properties. */
  instanceKeys: InstanceKey[];
}

/**
 * Props for action button renderers of property grid built on `@itwin/presentation-content`.
 * @beta
 */
export interface PropertyActionButtonRendererProps extends PropertyContextMenuItemProps {
  /** Whether the property is hovered. */
  isPropertyHovered: boolean;
}

/**
 * Props for settings menu items of property grid built on `@itwin/presentation-content`.
 * @beta
 */
export interface SettingsMenuItemProps {
  /** Closes the settings menu. */
  close: () => void;
}

/**
 * Props for content loading of property grid built on `@itwin/presentation-content`.
 * @beta
 */
export interface PropertyGridContentProps {
  /**
   * Access to the iModel's schemas and ECSQL queries, and the key of the iModel in unified selection. Should be
   * memoized - content and selection are loaded again whenever a different object is passed.
   */
  imodelAccess: ECSqlQueryExecutor & ECSchemaProvider & { imodelKey: string };
  /** An event raised when iModel data changes. Content is loaded again when it's raised. */
  imodelChanged?: Event<() => void>;
  /**
   * Returns configuration to load content with. Defaults to `createIModelContentConfiguration` from
   * `@itwin/presentation-content`. Called once per iModel. Should be memoized to avoid loading content again on
   * every render.
   */
  getContentConfiguration?: (props: GetContentConfigurationProps) => Promise<ContentConfiguration>;
}

/**
 * Props for header of property grid built on `@itwin/presentation-content`.
 * @beta
 */
export interface PropertyGridHeaderProps {
  /** Controls to render in the header. */
  headerControls?: ReactNode;
  /** When set, a back button is rendered in the header, calling this callback when clicked. */
  onBackButton?: () => void;
}

/**
 * Arguments of `onPropertyUpdated` callback of property grid built on `@itwin/presentation-content`.
 * @beta
 */
export type PropertyGridPropertyUpdatedArgs = PropertyUpdatedArgs & PropertyContextMenuItemProps;

/**
 * Props for rendering property grid built on `@itwin/presentation-content`. In addition to the ones listed here,
 * props of `VirtualizedPropertyGridWithDataProvider` from `@itwin/components-react` are accepted and passed to it.
 * @beta
 */
export type PropertyGridRenderProps = OmitOverUnion<
  ComponentProps<typeof VirtualizedPropertyGridWithDataProvider>,
  | "dataProvider"
  | "highlight"
  | "isPropertyHoverEnabled"
  | "isPropertySelectionEnabled"
  | "onPropertyContextMenu"
  | "width"
  | "height"
  | "onPropertyUpdated"
  | "actionButtonRenderers"
> & {
  /** Items to show in context menu of a property. For consistent style use `PropertyGridContextMenuItem` component. */
  contextMenuItems?: Array<(props: PropertyContextMenuItemProps) => ReactNode>;
  /** Renderers of action buttons shown next to properties. */
  actionButtonRenderers?: Array<(props: PropertyActionButtonRendererProps) => ReactNode>;
  /** Items to show in settings menu. For consistent style use `PropertyGridSettingsMenuItem` component. */
  settingsMenuItems?: Array<(props: SettingsMenuItemProps) => ReactNode>;
  /** Class name to apply to the component's root element. */
  className?: string;
  /** Whether child categories should be expanded. Defaults to `true`. */
  autoExpandChildCategories?: boolean;
  /** Called when a property is edited. Should return whether the new value was accepted. */
  onPropertyUpdated?: (args: PropertyGridPropertyUpdatedArgs, category: PropertyCategory) => Promise<boolean>;
};
