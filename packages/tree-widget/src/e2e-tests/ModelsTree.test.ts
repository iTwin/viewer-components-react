/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { expect, test } from "@playwright/test";
import {
  expandNode,
  getErrorDropdown,
  initTreeWidgetTest,
  locateInstanceFilter,
  locateNode,
  selectOperatorInDialog,
  selectPropertyInDialog,
  selectTree,
  selectValueInDialog,
  takeScreenshot,
  waitForResolvedVisibility,
} from "./utils.js";

import type { Locator } from "@playwright/test";

test.describe("Models tree", () => {
  let treeWidget: Locator;

  test.beforeEach(async ({ page, baseURL }) => {
    treeWidget = await initTreeWidgetTest({ page, baseURL });
    await selectTree(treeWidget, "Models");
    await waitForResolvedVisibility(locateNode(treeWidget, "ProcessPhysicalModel"));
  });

  test("disabled selection", async ({ page }) => {
    // disable nodes' selection
    await page.getByRole("button", { name: "Toggle tree nodes' selection" }).click();

    const physicalModelNode = locateNode(treeWidget, "ProcessPhysicalModel");
    await physicalModelNode.click();
    await expect(physicalModelNode).toHaveAttribute("aria-selected", "false");

    await expandNode(page, physicalModelNode);
    const equipmentNode = locateNode(treeWidget, "Equipment");
    await equipmentNode.click();
    await expect(equipmentNode).toHaveAttribute("aria-selected", "false");

    await expandNode(page, equipmentNode);
    const parReboilerGroupingNode = locateNode(treeWidget, "Par. Reboiler");
    await parReboilerGroupingNode.click();
    await expect(parReboilerGroupingNode).toHaveAttribute("aria-selected", "false");

    await expandNode(page, parReboilerGroupingNode);
    const parReboilerInstanceNode = locateNode(treeWidget, "EX-302 [4-106]");
    await parReboilerInstanceNode.click();
    await expect(parReboilerInstanceNode).toHaveAttribute("aria-selected", "false");
  });

  test("initial tree", async ({ page }) => {
    await waitForResolvedVisibility(locateNode(treeWidget, "ProcessPhysicalModel"));
    await takeScreenshot(page, treeWidget);
  });

  test("expanded tree node", async ({ page }) => {
    const physicalModelNode = locateNode(treeWidget, "ProcessPhysicalModel");
    await expandNode(page, physicalModelNode);

    const pipeSupportNode = locateNode(treeWidget, "PipeSupport");
    await expandNode(page, pipeSupportNode);

    const hangerRodNode = locateNode(treeWidget, "Hanger Rod", 3);
    await expandNode(page, hangerRodNode);

    // Wait for the expanded branch to show its resolved visibility actions.
    await waitForResolvedVisibility(pipeSupportNode);
    await waitForResolvedVisibility(hangerRodNode);
    await waitForResolvedVisibility(locateNode(treeWidget, "Hanger Rod [4-2UH]"));
    await takeScreenshot(page, treeWidget);
  });

  test("selected node", async ({ page }) => {
    const node = locateNode(treeWidget, "ProcessPhysicalModel");
    await node.click();

    // wait for node to become selected
    await expect(node).toHaveAttribute("aria-selected", "true");
    await takeScreenshot(page, treeWidget);
  });

  test("node with active filtering", async ({ page }) => {
    const physicalModelNode = locateNode(treeWidget, "ProcessPhysicalModel");

    // hover the node for the button to appear
    await physicalModelNode.hover();
    await physicalModelNode.getByRole("button", { name: "Apply filter" }).click();

    await locateInstanceFilter(page).waitFor();
    await selectPropertyInDialog(page, "Code");
    await selectOperatorInDialog(page, "Equal");
    await selectValueInDialog(page, "PipeSupport");

    await page.getByRole("button", { name: "Apply" }).click();

    // Wait for the filtered result and its visibility status.
    await waitForResolvedVisibility(locateNode(treeWidget, "PipeSupport"));

    await takeScreenshot(page, treeWidget, { resetScroll: true });
  });

  test("node with active filtering - information message", async ({ page }) => {
    const physicalModelNode = locateNode(treeWidget, "ProcessPhysicalModel");

    // hover the node for the button to appear
    await physicalModelNode.hover();
    await physicalModelNode.getByRole("button", { name: "Apply filter" }).click();

    await locateInstanceFilter(page).waitFor();
    await selectPropertyInDialog(page, "Is Private");

    await page.getByRole("button", { name: "Apply" }).click();

    // wait for message to appear
    const errorDropdown = await getErrorDropdown(treeWidget);
    await takeScreenshot(page, treeWidget, { resetScroll: true });
    await errorDropdown.click();
    await takeScreenshot(page, treeWidget, { resetScroll: true });
  });

  test("search", async ({ page }) => {
    await treeWidget.getByRole("button", { name: "Search the tree" }).click();
    await treeWidget.getByPlaceholder("Search...").fill("[4-1F5]");

    // Wait for the search result and its visibility status.
    await waitForResolvedVisibility(locateNode(treeWidget, "E-104B-TOP [4-1F5]"));
    await takeScreenshot(page, treeWidget);
  });

  test("search - not found", async ({ page }) => {
    const node = locateNode(treeWidget, "ProcessPhysicalModel");
    await expandNode(page, node);

    await treeWidget.getByRole("button", { name: "Search the tree" }).click();
    await treeWidget.getByPlaceholder("Search...").fill("Test");

    // wait for no nodes to be found matching search input
    await treeWidget.getByText(`No results were found for your search query.`).waitFor();
    await takeScreenshot(page, treeWidget);
  });

  test("search - too many results", async ({ page }) => {
    const node = locateNode(treeWidget, "ProcessPhysicalModel");
    await expandNode(page, node);

    await treeWidget.getByRole("button", { name: "Search the tree" }).click();
    await treeWidget.getByPlaceholder("Search...").fill("x");

    // wait for error message to be displayed
    await treeWidget.getByText(`There are too many matches for your search query.`).waitFor();
    await takeScreenshot(page, treeWidget);
  });

  test("instances focus", async ({ page }) => {
    const physicalModelNode = locateNode(treeWidget, "ProcessPhysicalModel");
    await expandNode(page, physicalModelNode);

    // wait for all children nodes to be visible
    await locateNode(treeWidget, "Structure").waitFor();

    // enable instances focus and select a node
    await page.getByRole("button", { name: "Enable Instance Focus" }).click();
    const pipeSupportNode = locateNode(treeWidget, "PipeSupport", 2);
    await pipeSupportNode.click();

    // wait for non selected node to no longer be visible
    await locateNode(treeWidget, "Structure").waitFor({ state: "hidden" });
    await waitForResolvedVisibility(pipeSupportNode);
    await takeScreenshot(page, treeWidget);
  });

  test("instances focus - too many results", async ({ page }) => {
    const physicalModelNode = locateNode(treeWidget, "ProcessPhysicalModel");
    await expandNode(page, physicalModelNode);

    // wait for all children nodes to be visible
    await locateNode(treeWidget, "Structure").waitFor();

    // enable instances focus and select a node
    await page.getByRole("button", { name: "Enable instance focus mode" }).click();

    // select all elements in viewport
    const viewport = await page.getByTestId("viewport-component").boundingBox();
    expect(viewport).not.toBeNull();

    await page.mouse.move(50, 50, { steps: 25 });
    await page.mouse.down();
    await page.mouse.move(viewport!.width - 50, viewport!.height - 50, { steps: 25 });
    await page.mouse.up();

    // wait for error message to be displayed
    await treeWidget.getByText(`There are too many elements selected for focus mode.`).waitFor();
    await takeScreenshot(page, treeWidget);

    // click the disable focus text
    await treeWidget.getByText("disable the focus mode").click();

    // ensure instance focus is turned off and hierarchy is visible
    await page.getByRole("button", { name: "Enable instance focus mode" }).waitFor();
    await locateNode(treeWidget, "ProcessPhysicalModel").waitFor();
  });

  test("shows outlines when focused using keyboard", async ({ page }) => {
    // select node to show selected outline
    const node = locateNode(treeWidget, "ProcessPhysicalModel");
    await node.click();
    const treeContainer = page.locator("#tw-tree-renderer-container");

    // wait for node to become selected
    await expect(node).toHaveAttribute("aria-selected", "true");

    // focus visibility action using keyboard
    await page.keyboard.press("Tab");

    // ensure visibility action is focused
    const visibilityAction = node.getByRole("button", { name: "Hide" });
    await expect(visibilityAction).toBeFocused();
    await takeScreenshot(page, node, { boundingComponent: treeContainer, expandBy: { top: 10, bottom: 10 } });

    // Focus on apply filter button
    await page.keyboard.press("ArrowRight");
    const applyFilterButton = node.getByRole("button", { name: "Apply filter" });
    await expect(applyFilterButton).toBeFocused();

    await takeScreenshot(page, node, { boundingComponent: treeContainer, expandBy: { top: 10, bottom: 10 } });

    // open filtering dialog
    await page.keyboard.press("Enter");

    await locateInstanceFilter(page).waitFor();
    await selectPropertyInDialog(page, "Code");
    await selectOperatorInDialog(page, "Equal");
    await selectValueInDialog(page, "PipeSupport");

    await page.getByRole("button", { name: "Apply" }).click();
    await waitForResolvedVisibility(locateNode(treeWidget, "PipeSupport"));

    await takeScreenshot(page, node, { resetScroll: true, boundingComponent: treeContainer, expandBy: { top: 10, bottom: 10 } });
  });
});
