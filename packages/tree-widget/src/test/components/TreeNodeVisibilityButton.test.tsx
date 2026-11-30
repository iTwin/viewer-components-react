/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { TreeActionBase } from "@itwin/presentation-hierarchies-react/stratakit";
import filterSvg from "@stratakit/icons/filter.svg";
import { Tree } from "@stratakit/structures";
import { VisibilityAction, VisibilityContextProvider } from "../../tree-widget-react/shared/components/TreeNodeVisibilityButton.js";
import { createTreeNode } from "../trees/TreeUtils.js";
import { renderWithTheme } from "./RenderUtils.js";

import type { ReactElement } from "react";
import type { TreeActionBaseAttributes } from "@itwin/presentation-hierarchies-react/stratakit";
import type { TreeItemVisibilityButtonState, VisibilityContext } from "../../tree-widget-react/shared/components/TreeNodeVisibilityButton.js";

const determiningLabel = "Determining visibility...";
const pendingState = { isLoading: true } satisfies TreeItemVisibilityButtonState;
const node = createTreeNode();
const treeItem = page.getByRole("treeitem");

interface TestTreeProps extends Partial<VisibilityContext> {
  attributes?: TreeActionBaseAttributes;
  otherActions?: ReactElement[];
}

const noopVisibilityButtonClick = () => {};

/** A single tree item with an inline `VisibilityAction`. The visibility context is provided only when `getVisibilityButtonState` is given. */
function TestTree({ getVisibilityButtonState, onVisibilityButtonClick = noopVisibilityButtonClick, attributes, otherActions = [] }: TestTreeProps) {
  const tree = (
    <Tree.Root>
      <Tree.Item
        label={node.label}
        aria-level={1}
        aria-posinset={1}
        aria-setsize={1}
        inlineActions={[<VisibilityAction key="visibility" node={node} variant="inline" {...attributes} />, ...otherActions]}
      />
    </Tree.Root>
  );
  if (!getVisibilityButtonState) {
    return tree;
  }
  return (
    <VisibilityContextProvider getVisibilityButtonState={getVisibilityButtonState} onVisibilityButtonClick={onVisibilityButtonClick}>
      {tree}
    </VisibilityContextProvider>
  );
}

/** Renders `TestTree` with theme. The returned `rerender` takes the same props. */
async function renderTree(props: TestTreeProps = {}) {
  const result = await renderWithTheme(<TestTree {...props} />);
  return { ...result, rerender: async (newProps: TestTreeProps = {}) => result.rerender(<TestTree {...newProps} />) };
}

const visibilityStates = ["visible", "partial", "hidden"] as const;

describe("VisibilityAction", () => {
  it("shows a disabled eye on hover and enables the normal action once visibility resolves", async () => {
    const onVisibilityButtonClick = vi.fn<VisibilityContext["onVisibilityButtonClick"]>();
    const { rerender } = await renderTree({ getVisibilityButtonState: () => pendingState, onVisibilityButtonClick });
    const pendingElement = treeItem.element().querySelector("button[aria-disabled=true]");
    expect(pendingElement).toBeInTheDocument();
    // inline actions hide asynchronously, so retry until hidden (role locators skip hidden elements, so `expect.element` can't be used)
    await expect.poll(() => pendingElement).not.toBeVisible();

    await treeItem.hover();
    const pending = treeItem.getByRole("button", { name: determiningLabel });
    await expect.element(pending).toBeVisible();
    await expect.element(pending).toHaveAttribute("aria-disabled", "true");
    await expect.element(pending).not.toHaveAttribute("data-visibility-state");

    const pendingButton = pending.element() as HTMLButtonElement;
    // the disabled action still renders its icon
    expect(pendingButton.querySelector("svg")).toBeVisible();
    pendingButton.click();
    expect(onVisibilityButtonClick).not.toHaveBeenCalled();

    // clicking focuses the button, which keeps the row's actions shown
    pendingButton.blur();
    await userEvent.unhover(treeItem);
    await rerender({ getVisibilityButtonState: () => ({ state: "visible" }), onVisibilityButtonClick });
    const resolved = treeItem.element().querySelector("[data-visibility-state=visible]");
    expect(resolved).toBeInTheDocument();
    // retry until hidden, see above
    await expect.poll(() => resolved).not.toBeVisible();

    await treeItem.hover();
    const hide = treeItem.getByRole("button", { name: "Hide" });
    await expect.element(hide).toBeEnabled();
    await expect.element(hide).toHaveAttribute("data-visibility-state", "visible");
    await hide.click();
    expect(onVisibilityButtonClick).toHaveBeenCalledExactlyOnceWith(node, "visible");
  });

  it("keeps the pending visibility action keyboard reachable without blocking Filter", async () => {
    await renderTree({
      getVisibilityButtonState: () => pendingState,
      otherActions: [<TreeActionBase key="filter" variant="inline" label="Filter" icon={filterSvg} />],
    });

    (treeItem.element() as HTMLElement).focus();
    await expect.element(treeItem).toHaveFocus();
    const pending = treeItem.getByRole("button", { name: determiningLabel });
    await expect.element(pending).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{Tab}");
    await expect.element(pending).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(treeItem.getByRole("button", { name: "Filter" })).toHaveFocus();
  });

  it.each([undefined, "Loading model visibility"])("shows the loading tooltip (override: %s)", async (tooltip) => {
    await renderTree({ getVisibilityButtonState: () => ({ ...pendingState, tooltip }) });

    const label = tooltip ?? determiningLabel;
    await treeItem.hover();
    await treeItem.getByRole("button", { name: label }).hover();
    await expect.element(page.getByRole("tooltip")).toHaveTextContent(label);
  });

  it("hides the action without a visibility context", async () => {
    await renderTree();

    await treeItem.hover();
    await expect.element(treeItem.getByRole("button")).not.toBeInTheDocument();
  });

  it.each([
    ["missing", vi.fn<VisibilityContext["getVisibilityButtonState"]>()],
    ["disabled", () => ({ state: "visible", isDisabled: true }) satisfies TreeItemVisibilityButtonState],
  ] as const)("hides the action for a %s visibility state", async (_name, getVisibilityButtonState) => {
    await renderTree({ getVisibilityButtonState });

    await treeItem.hover();
    await expect.element(treeItem.getByRole("button")).not.toBeInTheDocument();
  });

  it("hides a pending action that is explicitly hidden", async () => {
    await renderTree({ getVisibilityButtonState: () => pendingState, attributes: { hide: true } });

    await treeItem.hover();
    await expect.element(treeItem.getByRole("button")).not.toBeInTheDocument();
  });

  it.each(["default", "context-menu"] as const)("omits a pending %s action", async (variant) => {
    await renderWithTheme(
      <VisibilityContextProvider getVisibilityButtonState={() => pendingState} onVisibilityButtonClick={vi.fn()}>
        <VisibilityAction node={node} variant={variant} />
      </VisibilityContextProvider>,
    );

    await expect.element(page.getByText(determiningLabel)).not.toBeInTheDocument();
  });

  it.each(visibilityStates)("sets the resolved %s visibility state on its button", async (state) => {
    await renderWithTheme(
      <VisibilityContextProvider getVisibilityButtonState={() => ({ state })} onVisibilityButtonClick={vi.fn()}>
        <VisibilityAction node={createTreeNode()} />
      </VisibilityContextProvider>,
    );

    await expect.element(page.getByRole("button")).toHaveAttribute("data-visibility-state", state);
  });
});
