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
  await page.goto(baseURL, { waitUntil: "networkidle" });
  await page.evaluate(async () => document.fonts.ready);
});

test.describe("property grid", () => {
  const testCases = () => definePropertyGridTestCases({ widgetName: "property-grid", supportsFavorites: true });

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
