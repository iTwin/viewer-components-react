/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { Fragment } from "react";
import { SvgMoreVertical } from "@itwin/itwinui-icons-react";
import { DropdownMenu, IconButton, MenuItem } from "@itwin/itwinui-react";
import { useEmptyValuesSettingContext } from "../../hooks/UseEmptyValuesSetting.js";
import { PropertyGridManager } from "../../PropertyGridManager.js";

import type { PropsWithChildren, ReactNode } from "react";
import type { SettingsMenuItemProps } from "./Types.js";

/**
 * Props for `PropertyGridSettingsMenuItem` component.
 * @beta
 */
export interface PropertyGridSettingsMenuItemProps {
  /** Unique setting id. */
  id: string;
  /** Setting click event handler. */
  onClick: () => void;
  /** Setting title. */
  title?: string;
}

/**
 * Component for rendering single item in settings dropdown of property grid built on `@itwin/presentation-content`.
 * @beta
 */
export function PropertyGridSettingsMenuItem({ id, onClick, title, children }: PropsWithChildren<PropertyGridSettingsMenuItemProps>) {
  return (
    <MenuItem key={id} onClick={onClick} title={title}>
      {children}
    </MenuItem>
  );
}

/**
 * Props for `ShowHideEmptyValuesSettingsMenuItem`.
 * @beta
 */
export interface ShowHideEmptyValuesSettingsMenuItemProps extends SettingsMenuItemProps {
  /** Specifies whether setting value should be persisted on change. */
  persist?: boolean;
}

/**
 * Renders `Show/Hide Empty Values` setting.
 * @beta
 */
export function ShowHideEmptyValuesSettingsMenuItem({ close, persist }: ShowHideEmptyValuesSettingsMenuItemProps) {
  const { showEmptyValues, setShowEmptyValues } = useEmptyValuesSettingContext();

  const label = showEmptyValues ? PropertyGridManager.translate("settings.hide-null.label") : PropertyGridManager.translate("settings.show-null.label");
  const description = showEmptyValues
    ? PropertyGridManager.translate("settings.hide-null.description")
    : PropertyGridManager.translate("settings.show-null.description");

  return (
    <PropertyGridSettingsMenuItem
      id="show-hide-null-values"
      title={description}
      onClick={() => {
        void setShowEmptyValues(!showEmptyValues, { persist });
        close();
      }}
    >
      {label}
    </PropertyGridSettingsMenuItem>
  );
}

/**
 * Props for `SettingsDropdownMenu`.
 * @internal
 */
export interface SettingsDropdownMenuProps {
  settingsMenuItems?: Array<(props: SettingsMenuItemProps) => ReactNode>;
}

/**
 * Component that renders dropdown menu with provided settings.
 * @internal
 */
export function SettingsDropdownMenu({ settingsMenuItems }: SettingsDropdownMenuProps) {
  if (!settingsMenuItems || settingsMenuItems.length === 0) {
    return null;
  }

  const menuItems = (close: () => void) => settingsMenuItems.map((item, index) => <Fragment key={index}>{item({ close })}</Fragment>);

  return (
    <DropdownMenu menuItems={menuItems}>
      <IconButton styleType="borderless" label={PropertyGridManager.translate("settings.label")}>
        <SvgMoreVertical />
      </IconButton>
    </DropdownMenu>
  );
}
