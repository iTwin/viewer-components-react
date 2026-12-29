/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { createContext, Fragment, useContext, useState } from "react";
import { DropdownMenu, MenuItem } from "@itwin/itwinui-react";
import { copyToClipboard } from "../../api/WebUtilities.js";
import { useTelemetryContext } from "../../hooks/UseTelemetryContext.js";
import { PropertyGridManager } from "../../PropertyGridManager.js";
import { getPropertyRow } from "../CreatePropertyData.js";

import type { PropsWithChildren, ReactElement, ReactNode } from "react";
import type { PropertyGridContextMenuArgs } from "@itwin/components-react";
import type { PropertyContextMenuItemProps } from "./Types.js";

/**
 * Props for `PropertyGridContextMenuItem`.
 * @beta
 */
export interface PropertyGridContextMenuItemProps {
  /** Unique id of the context menu item. */
  id: string;
  /** Description of the context menu item. */
  title?: string;
  /** Callback that is invoked when context menu item is clicked. */
  onSelect: () => void;
}

/**
 * Base component for rendering single context menu item of property grid built on `@itwin/presentation-content`.
 * @beta
 */
export function PropertyGridContextMenuItem({ id, children, title, onSelect }: PropsWithChildren<PropertyGridContextMenuItemProps>) {
  const { close } = useContext(contextMenuContext);

  const handleOnClick = () => {
    onSelect();
    close();
  };

  return (
    <MenuItem key={id} onClick={handleOnClick} title={title}>
      {children}
    </MenuItem>
  );
}

/**
 * Props for `CopyPropertyTextContextMenuItem`.
 * @beta
 */
export interface CopyPropertyTextContextMenuItemProps extends PropertyContextMenuItemProps {
  /**
   * Called when the item is clicked. Call `defaultAction` to copy the value, or omit it to completely override the
   * default behavior.
   */
  onSelect?: (defaultAction: () => Promise<void>) => Promise<void>;
  /** Copies the given text. Defaults to copying it to clipboard. */
  onCopy?: (text: string) => void;
}

/**
 * Renders `Copy Text` context menu item that copies the property's formatted value.
 * @beta
 */
export function CopyPropertyTextContextMenuItem({ displayValue, onSelect, onCopy }: CopyPropertyTextContextMenuItemProps) {
  const defaultAction = async () => {
    (onCopy ?? copyToClipboard)(displayValue);
  };

  return (
    <PropertyGridContextMenuItem
      id="copy-text"
      onSelect={async () => {
        if (onSelect) {
          await onSelect(defaultAction);
          return;
        }

        await defaultAction();
      }}
      title={PropertyGridManager.translate("context-menu.copy-text.description")}
    >
      {PropertyGridManager.translate("context-menu.copy-text.label")}
    </PropertyGridContextMenuItem>
  );
}

/**
 * Props for `useContextMenu` hook.
 * @internal
 */
export interface UseContextMenuProps {
  contextMenuItems?: Array<(props: PropertyContextMenuItemProps) => ReactNode>;
}

interface ContextMenuDefinition {
  position: { x: number; y: number };
  menuItems: ReactElement[];
}

/**
 * Custom hook for rendering property grid context menu.
 * @internal
 */
export function useContextMenu({ contextMenuItems }: UseContextMenuProps) {
  const [contextMenu, setContextMenu] = useState<ContextMenuDefinition>();
  const { onFeatureUsed } = useTelemetryContext();

  const onPropertyContextMenu = async (args: PropertyGridContextMenuArgs) => {
    args.event.persist();
    if (!contextMenuItems || contextMenuItems.length === 0) {
      return;
    }

    const row = getPropertyRow(args.propertyRecord);
    if (!row) {
      return;
    }

    const items = contextMenuItems.map((item, index) => <Fragment key={index}>{item({ ...row })}</Fragment>);

    onFeatureUsed("context-menu");
    setContextMenu({
      position: { x: args.event.clientX, y: args.event.clientY },
      menuItems: items,
    });
  };

  const renderContextMenu = () => {
    if (!contextMenu) {
      return undefined;
    }

    const close = () => setContextMenu(undefined);
    return (
      <contextMenuContext.Provider value={{ close }}>
        <DropdownMenu
          menuItems={contextMenu.menuItems}
          visible={true}
          style={{
            transform: `translate(${contextMenu.position.x}px, ${contextMenu.position.y}px)`,
          }}
          onVisibleChange={(visible) => !visible && close()}
        >
          <></>
        </DropdownMenu>
      </contextMenuContext.Provider>
    );
  };

  return {
    onPropertyContextMenu,
    renderContextMenu,
  };
}

interface ContextMenuContext {
  close: () => void;
}

const contextMenuContext = createContext<ContextMenuContext>({
  close: () => {},
});
