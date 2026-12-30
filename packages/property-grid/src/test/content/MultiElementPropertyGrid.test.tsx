/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { beforeEach, describe, expect, it, vi } from "vitest";
import { PropertyRecord } from "@itwin/appui-abstract";
import { useUnifiedSelectionContent } from "@itwin/presentation-content-react";
import { Selectables } from "@itwin/unified-selection";
import { MultiElementPropertyGrid } from "../../property-grid-react/content/components/MultiElementPropertyGrid.js";
import * as createPropertyDataModule from "../../property-grid-react/content/CreatePropertyData.js";
import * as loadInstanceInfoModule from "../../property-grid-react/content/LoadInstanceInfo.js";
import { TelemetryContextProvider } from "../../property-grid-react/hooks/UseTelemetryContext.js";
import { PropertyGridManager } from "../../property-grid-react/PropertyGridManager.js";
import { render, stubSelectionStorage, waitFor } from "../TestUtils.js";

import type { InstanceKey } from "@itwin/presentation-shared";

vi.mock("@itwin/presentation-content-react", () => ({ useContent: vi.fn(), useUnifiedSelectionContent: vi.fn() }));
vi.mock("../../property-grid-react/content/CreatePropertyData.js", async (importOriginal) => {
  const actual = await importOriginal<typeof createPropertyDataModule>();
  return { ...actual, createPropertyData: vi.fn() };
});
vi.mock("../../property-grid-react/content/LoadInstanceInfo.js", () => ({ loadInstanceInfo: vi.fn() }));

describe("<MultiElementPropertyGrid /> (presentation-content)", () => {
  const imodelAccess = { imodelKey: "test-imodel", createQueryReader: vi.fn() } as unknown as Parameters<typeof MultiElementPropertyGrid>[0]["imodelAccess"];

  beforeEach(() => {
    vi.spyOn(PropertyGridManager, "translate").mockImplementation((key) => key);
    vi.mocked(createPropertyDataModule.createPropertyData).mockResolvedValue({ label: PropertyRecord.fromString(""), categories: [], records: {} });
    vi.mocked(loadInstanceInfoModule.loadInstanceInfo).mockResolvedValue({ label: "Test Instance", className: "Test Class" });
    vi.mocked(useUnifiedSelectionContent).mockReturnValue({
      content: { descriptor: { categories: {}, fields: {}, sources: [] }, items: [] },
      isLoading: false,
      reload: () => {},
      selectedInstancesCount: 1,
      isOverLimit: false,
    });
  });

  it("gets parent keys with normalized class names and reports selection usage", async () => {
    const selectionStorage = stubSelectionStorage();
    selectionStorage.getSelection.mockReturnValue(Selectables.create([{ className: "TestSchema:TestClass", id: "0x1" }]));
    const getParentInstanceKey = vi.fn(async (_key: InstanceKey): Promise<InstanceKey | undefined> => undefined);
    const onFeatureUsed = vi.fn();

    const { getByText } = render(
      <TelemetryContextProvider onFeatureUsed={onFeatureUsed}>
        <MultiElementPropertyGrid
          imodelAccess={imodelAccess}
          selectionStorage={selectionStorage}
          getParentInstanceKey={getParentInstanceKey}
          getContentConfiguration={async () => ({})}
        />
      </TelemetryContextProvider>,
    );

    await waitFor(() => getByText("Test Instance"));
    await waitFor(() => expect(getParentInstanceKey).toHaveBeenCalledWith({ className: "TestSchema.TestClass", id: "0x1" }));
    await waitFor(() => expect(onFeatureUsed).toHaveBeenCalledWith("single-element"));
  });
});
