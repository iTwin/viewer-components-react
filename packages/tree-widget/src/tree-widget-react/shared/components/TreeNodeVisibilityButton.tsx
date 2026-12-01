/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import "./TreeNodeVisibilityButton.css";

import { createContext, memo, useContext, useId, useMemo } from "react";
import { TreeActionBase } from "@itwin/presentation-hierarchies-react/stratakit";
import visibilityDisabledSvg from "@stratakit/icons/visibility-disabled.svg";
import visibilityHideSvg from "@stratakit/icons/visibility-hide.svg";
import visibilityPartialSvg from "@stratakit/icons/visibility-partial.svg";
import visibilityShowSvg from "@stratakit/icons/visibility-show.svg";
import { useTranslation } from "../contexts/LocalizationContext.js";
import { createTooltip } from "../internal/Tooltip.js";

import type { PropsWithChildren } from "react";
import type { TreeNode } from "@itwin/presentation-hierarchies-react";
import type { TreeActionBaseAttributes } from "@itwin/presentation-hierarchies-react/stratakit";

/** @beta */
interface LoadedTreeItemVisibilityButtonState {
  state: "visible" | "hidden" | "partial";
  isDisabled?: boolean;
}
/**
 * Data structure that describes tree node checkbox state.
 * @beta
 */
export type TreeItemVisibilityButtonState = (
  | LoadedTreeItemVisibilityButtonState
  | {
      isLoading: true;
    }
) & {
  tooltip?: string;
};

/**
 * React component that renders a visibility action for a tree item.
 * Should be used with `VisibilityTreeRenderer`.
 * @beta
 */
export const VisibilityAction = memo(function VisibilityActionComponent({ node, ...actionAttributes }: { node: TreeNode } & TreeActionBaseAttributes) {
  const context = useVisibilityContext();
  const state = context?.getVisibilityButtonState(node);
  const translate = useTranslation();
  // separate keys remount the action once loaded: StrataKit `Icon` doesn't update when its `href` changes to a not yet loaded icon
  const loadingKey = useId();
  const loadedKey = useId();

  if (
    !context ||
    !state ||
    ("isDisabled" in state && state.isDisabled) ||
    ("isLoading" in state && (actionAttributes.variant !== "inline" || actionAttributes.hide))
  ) {
    return (
      <TreeActionBase {...actionAttributes} label={translate("visibilityTooltips.status.disabled")} visible={false} icon={visibilityShowSvg} hide={true} />
    );
  }

  if ("isLoading" in state) {
    return (
      <TreeActionBase key={loadingKey} {...actionAttributes} label={createTooltip("determining", translate)} icon={visibilityDisabledSvg} disabled={true} />
    );
  }

  const getIcon = () => {
    switch (state.state) {
      case "visible":
        return visibilityShowSvg;
      case "hidden":
        return visibilityHideSvg;
      case "partial":
        return visibilityPartialSvg;
    }
  };

  return (
    <TreeActionBase
      key={loadedKey}
      {...actionAttributes}
      label={state.tooltip ?? createTooltip(state.state, translate)}
      onClick={() => context.onVisibilityButtonClick(node, state.state)}
      visible={state.state !== "visible" ? true : undefined}
      icon={getIcon()}
      data-visibility-state={state.state}
    />
  );
});

/** @beta */
export interface VisibilityContext {
  /** Callback that should be invoked when checkbox is clicked. */
  onVisibilityButtonClick: (node: TreeNode, state: LoadedTreeItemVisibilityButtonState["state"]) => void;
  /** Callback that should be used to determine current checkbox state. */
  getVisibilityButtonState: (node: TreeNode) => TreeItemVisibilityButtonState;
}

const visibilityContext = createContext<VisibilityContext | undefined>(undefined);

/** @internal */
export const useVisibilityContext = () => {
  return useContext(visibilityContext);
};

/** @internal */
export function VisibilityContextProvider({ onVisibilityButtonClick, getVisibilityButtonState, children }: PropsWithChildren<VisibilityContext>) {
  return (
    <visibilityContext.Provider
      value={useMemo(
        () => ({
          onVisibilityButtonClick,
          getVisibilityButtonState,
        }),
        [getVisibilityButtonState, onVisibilityButtonClick],
      )}
    >
      {children}
    </visibilityContext.Provider>
  );
}
