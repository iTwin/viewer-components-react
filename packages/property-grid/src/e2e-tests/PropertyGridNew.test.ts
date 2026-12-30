/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import assert from "assert";
import { test } from "@playwright/test";
import { definePropertyGridTestCases } from "./PropertyGridTestCases.js";
import { expandStagePanel } from "./utils.js";

// cspell:words networkidle

test.beforeEach(async ({ page, baseURL }) => {
  assert(baseURL);
  const url = new URL(baseURL);
  url.searchParams.set("widgets", ["tree-widget", "property-grid-new"].join(";"));
  await page.goto(url.toString(), { waitUntil: "networkidle" });
  await page.evaluate(async () => document.fonts.ready);
});

test.describe.skip("property grid new", () => {
  const testCases = () => definePropertyGridTestCases({ widgetName: "property-grid", supportsFavorites: false });

  test.describe("narrow", () => {
    testCases();
  });

  test.describe("wide", () => {
    test.beforeEach(async ({ page }) => {
      await expandStagePanel(page, "right", 400);
    });
    testCases();
  });
});
