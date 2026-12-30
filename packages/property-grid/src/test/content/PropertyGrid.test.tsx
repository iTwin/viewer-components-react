/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { beforeEach, describe, expect, it, vi } from "vitest";
import { PropertyRecord, PropertyValueFormat } from "@itwin/appui-abstract";
import { useContent, useUnifiedSelectionContent } from "@itwin/presentation-content-react";
import { CopyPropertyTextContextMenuItem } from "../../property-grid-react/content/components/ContextMenu.js";
import { PropertyGrid, SingleElementPropertyGrid } from "../../property-grid-react/content/components/PropertyGrid.js";
import * as createPropertyDataModule from "../../property-grid-react/content/CreatePropertyData.js";
import * as loadInstanceInfoModule from "../../property-grid-react/content/LoadInstanceInfo.js";
import { EmptyValuesSettingContext } from "../../property-grid-react/hooks/UseEmptyValuesSetting.js";
import { PropertyGridManager } from "../../property-grid-react/PropertyGridManager.js";
import { createPropertyRecord, render, stubSelectionStorage, waitFor } from "../TestUtils.js";

import type { ReactElement } from "react";
import type { PropertyData } from "@itwin/components-react";
import type { Content } from "@itwin/presentation-content-react";
import type { PropertyContextMenuItemProps } from "../../property-grid-react/content/components/Types.js";
import type { PropertyRow } from "../../property-grid-react/content/CreatePropertyData.js";

vi.mock("@itwin/presentation-content-react", () => ({ useContent: vi.fn(), useUnifiedSelectionContent: vi.fn() }));
vi.mock("../../property-grid-react/content/CreatePropertyData.js", async (importOriginal) => {
  const actual = await importOriginal<typeof createPropertyDataModule>();
  return { ...actual, createPropertyData: vi.fn() };
});
vi.mock("../../property-grid-react/content/LoadInstanceInfo.js", () => ({ loadInstanceInfo: vi.fn() }));

describe("<PropertyGrid /> (presentation-content)", () => {
  const imodelAccess = { imodelKey: "test-imodel" } as Parameters<typeof PropertyGrid>[0]["imodelAccess"];
  const getContentConfiguration = async () => ({});
  const content: Content = { descriptor: { categories: {}, fields: {}, sources: [] }, items: [] };
  const row: PropertyRow = {
    field: { id: "test-field" } as PropertyRow["field"],
    value: "raw value",
    displayValue: "Display Value",
    instanceKeys: [{ className: "TestSchema.TestClass", id: "0x1" }],
  };
  const reload = vi.fn();

  beforeEach(() => {
    vi.spyOn(PropertyGridManager, "translate").mockImplementation((key) => key);
    vi.mocked(createPropertyDataModule.createPropertyData).mockResolvedValue(
      createData([
        createPropertyDataModule.setPropertyRow(
          createPropertyRecord(
            { valueFormat: PropertyValueFormat.Primitive, value: "raw value", displayValue: "Display Value" },
            { name: "test-prop", displayLabel: "Test Prop" },
          ),
          row,
        ),
      ]),
    );
    vi.mocked(loadInstanceInfoModule.loadInstanceInfo).mockResolvedValue({ label: "Test Instance", className: "Test Class" });
    reload.mockReset();
    vi.mocked(useUnifiedSelectionContent).mockReturnValue({ content, isLoading: false, reload, selectedInstancesCount: 1, isOverLimit: false });
  });

  function createData(records: PropertyRecord[]): PropertyData {
    return {
      label: PropertyRecord.fromString(""),
      categories: [{ name: "test-category", label: "Test Category", expand: true }],
      records: { ["test-category"]: records },
    };
  }

  function renderGrid(ui: ReactElement) {
    return render(<EmptyValuesSettingContext>{ui}</EmptyValuesSettingContext>);
  }

  it("renders properties of selected instances", async () => {
    const selectionStorage = stubSelectionStorage();
    const { getByText } = renderGrid(
      <PropertyGrid imodelAccess={imodelAccess} selectionStorage={selectionStorage} instancesLimit={5} getContentConfiguration={getContentConfiguration} />,
    );

    await waitFor(() => getByText("Display Value"));
    getByText("Test Instance");
    getByText("Test Class");
    expect(useUnifiedSelectionContent).toHaveBeenCalledWith(expect.objectContaining({ imodelAccess, selectionStorage, instancesLimit: 5 }));
  });

  it("renders loader while content is loading, and properties once it's loaded", async () => {
    vi.mocked(useUnifiedSelectionContent).mockReturnValue({ content: undefined, isLoading: true, reload, selectedInstancesCount: 1, isOverLimit: false });
    const selectionStorage = stubSelectionStorage();
    const ui = () => <PropertyGrid imodelAccess={imodelAccess} selectionStorage={selectionStorage} getContentConfiguration={getContentConfiguration} />;
    const { container, getByText, rerender } = renderGrid(ui());
    await waitFor(() => expect(container.querySelector(".components-virtualized-property-grid-loader")).not.toBeNull());

    vi.mocked(useUnifiedSelectionContent).mockReturnValue({ content, isLoading: false, reload, selectedInstancesCount: 1, isOverLimit: false });
    rerender(<EmptyValuesSettingContext>{ui()}</EmptyValuesSettingContext>);
    await waitFor(() => getByText("Display Value"));
    expect(container.querySelector(".components-virtualized-property-grid-loader")).toBeNull();
  });

  it("renders messages when nothing or too many instances are selected", async () => {
    vi.mocked(useUnifiedSelectionContent).mockReturnValue({ content: undefined, isLoading: false, reload, selectedInstancesCount: 0, isOverLimit: false });
    const selectionStorage = stubSelectionStorage();
    const ui = () => <PropertyGrid imodelAccess={imodelAccess} selectionStorage={selectionStorage} getContentConfiguration={getContentConfiguration} />;
    const { getByText, rerender } = renderGrid(ui());
    await waitFor(() => getByText("selection.no-elements-selected"));

    vi.mocked(useUnifiedSelectionContent).mockReturnValue({ content: undefined, isLoading: false, reload, selectedInstancesCount: 200, isOverLimit: true });
    rerender(<EmptyValuesSettingContext>{ui()}</EmptyValuesSettingContext>);
    await waitFor(() => getByText("selection.too-many-elements-selected"));
  });

  it("renders error with a retry button that loads content again", async () => {
    vi.mocked(useUnifiedSelectionContent).mockReturnValue({
      isLoading: false,
      error: new Error("failed"),
      reload,
      selectedInstancesCount: 1,
      isOverLimit: false,
    });
    const { getByText, getByRole, user } = renderGrid(
      <PropertyGrid imodelAccess={imodelAccess} selectionStorage={stubSelectionStorage()} getContentConfiguration={getContentConfiguration} />,
    );
    await waitFor(() => getByText("generic-error-description"));
    await user.click(getByRole("button", { name: "retry" }));
    expect(reload).toHaveBeenCalledOnce();
  });

  it("shows loader instead of stale mapping error while reloading", async () => {
    const selectionStorage = stubSelectionStorage();
    vi.mocked(createPropertyDataModule.createPropertyData).mockRejectedValueOnce(new Error("mapping failed"));
    const ui = () => <PropertyGrid imodelAccess={imodelAccess} selectionStorage={selectionStorage} getContentConfiguration={getContentConfiguration} />;
    const { container, getByText, queryByText, rerender } = renderGrid(ui());
    await waitFor(() => getByText("generic-error-description"));

    vi.mocked(useUnifiedSelectionContent).mockReturnValue({
      content: undefined,
      isLoading: true,
      reload,
      selectedInstancesCount: 1,
      isOverLimit: false,
    });
    rerender(<EmptyValuesSettingContext>{ui()}</EmptyValuesSettingContext>);
    expect(queryByText("generic-error-description")).toBeNull();
    await waitFor(() => expect(container.querySelector(".components-virtualized-property-grid-loader")).not.toBeNull());
  });

  it("passes clicked property to context menu items", async () => {
    const item = vi.fn((_props: PropertyContextMenuItemProps) => <div>Test Item</div>);
    const { getByText, user } = renderGrid(
      <PropertyGrid
        imodelAccess={imodelAccess}
        selectionStorage={stubSelectionStorage()}
        getContentConfiguration={getContentConfiguration}
        contextMenuItems={[item]}
      />,
    );

    await user.pointer({ keys: "[MouseRight]", target: await waitFor(() => getByText("Test Prop")) });
    await waitFor(() => getByText("Test Item"));
    expect(item).toHaveBeenCalledWith(row);
  });

  it("passes clicked array item to context menu items", async () => {
    // the property grid shows array items using copies of their records, with different names
    const itemRow: PropertyRow = { ...row, value: "item value", displayValue: "Item Value" };
    const array = createPropertyDataModule.setPropertyRow(
      new PropertyRecord(
        {
          valueFormat: PropertyValueFormat.Array,
          items: [
            createPropertyDataModule.setPropertyRow(
              createPropertyRecord({ valueFormat: PropertyValueFormat.Primitive, value: "item value" }, { name: "test-array[0]", displayLabel: "Test Array" }),
              itemRow,
            ),
          ],
          itemsTypeName: "string",
        },
        { name: "test-array", displayLabel: "Test Array", typename: "string[]" },
      ),
      row,
    );
    array.autoExpand = true;
    vi.mocked(createPropertyDataModule.createPropertyData).mockResolvedValue(createData([array]));
    const item = vi.fn((_props: PropertyContextMenuItemProps) => <div>Test Item</div>);
    const { getByText, user } = renderGrid(
      <PropertyGrid
        imodelAccess={imodelAccess}
        selectionStorage={stubSelectionStorage()}
        getContentConfiguration={getContentConfiguration}
        contextMenuItems={[item]}
      />,
    );

    await user.pointer({ keys: "[MouseRight]", target: await waitFor(() => getByText("item value")) });
    await waitFor(() => getByText("Test Item"));
    expect(item).toHaveBeenCalledWith(itemRow);
  });

  it("passes property to action button renderers", async () => {
    const renderer = vi.fn().mockReturnValue(<div>Test Action</div>);
    const { getByText } = renderGrid(
      <PropertyGrid
        imodelAccess={imodelAccess}
        selectionStorage={stubSelectionStorage()}
        getContentConfiguration={getContentConfiguration}
        actionButtonRenderers={[renderer]}
      />,
    );

    await waitFor(() => getByText("Test Action"));
    expect(renderer).toHaveBeenCalledWith({ ...row, isPropertyHovered: false });
  });

  it("passes grid props through and adds property information to `onPropertyUpdated` arguments", async () => {
    const onPropertySelectionChanged = vi.fn();
    const onPropertyUpdated = vi.fn<NonNullable<Parameters<typeof PropertyGrid>[0]["onPropertyUpdated"]>>(async () => true);
    const { getByText, getByRole, user } = renderGrid(
      <PropertyGrid
        imodelAccess={imodelAccess}
        selectionStorage={stubSelectionStorage()}
        getContentConfiguration={getContentConfiguration}
        isPropertyEditingEnabled={true}
        onPropertySelectionChanged={onPropertySelectionChanged}
        onPropertyUpdated={onPropertyUpdated}
      />,
    );

    await user.click(await waitFor(() => getByText("Test Prop")));
    expect(onPropertySelectionChanged).toHaveBeenCalledOnce();

    // clicking a selected property starts editing it
    await user.click(getByText("Test Prop"));
    const editor = await waitFor(() => getByRole("textbox"));
    await user.clear(editor);
    await user.type(editor, "new value{Enter}");
    await waitFor(() => expect(onPropertyUpdated).toHaveBeenCalledOnce());
    const [args, category] = onPropertyUpdated.mock.calls[0];
    expect(args).toMatchObject({ ...row, newValue: { value: "new value" } });
    expect(category.name).toBe("test-category");
  });

  it("loads content of a single instance", async () => {
    vi.mocked(useContent).mockReturnValue({ content, isLoading: false, reload });
    const { getByText } = renderGrid(
      <SingleElementPropertyGrid
        imodelAccess={imodelAccess}
        instanceKey={{ className: "TestSchema.TestClass", id: "0x1" }}
        getContentConfiguration={getContentConfiguration}
      />,
    );

    await waitFor(() => getByText("Display Value"));
    expect(useContent).toHaveBeenCalledWith(
      expect.objectContaining({ imodelAccess, targets: [{ primaryClass: "TestSchema.TestClass", instanceIds: ["0x1"] }] }),
    );
  });

  it("keeps child categories collapsed when `autoExpandChildCategories` is `false`", async () => {
    const childRecord = createPropertyRecord(
      { valueFormat: PropertyValueFormat.Primitive, value: "child value", displayValue: "Child Value" },
      { name: "child-prop", displayLabel: "Child Prop" },
    );
    vi.mocked(createPropertyDataModule.createPropertyData).mockResolvedValue({
      label: PropertyRecord.fromString(""),
      categories: [
        {
          name: "root-category",
          label: "Root Category",
          expand: false,
          childCategories: [{ name: "child-category", label: "Child Category", expand: false }],
        },
      ],
      records: { ["root-category"]: [], ["child-category"]: [childRecord] },
    });

    const { getByText, queryByText } = renderGrid(
      <PropertyGrid
        imodelAccess={imodelAccess}
        selectionStorage={stubSelectionStorage()}
        getContentConfiguration={getContentConfiguration}
        autoExpandChildCategories={false}
      />,
    );

    await waitFor(() => getByText("Child Category"));
    expect(queryByText("Child Prop")).toBeNull();
  });
});

describe("<CopyPropertyTextContextMenuItem /> (presentation-content)", () => {
  beforeEach(() => {
    vi.spyOn(PropertyGridManager, "translate").mockImplementation((key) => key);
  });

  it("copies formatted value", async () => {
    const onCopy = vi.fn();
    const { getByText, user } = render(
      <CopyPropertyTextContextMenuItem field={{} as PropertyRow["field"]} value={1.5} displayValue="1.5 m" instanceKeys={[]} onCopy={onCopy} />,
    );
    await user.click(getByText("context-menu.copy-text.label"));
    expect(onCopy).toHaveBeenCalledWith("1.5 m");
  });
});
