/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import {
  buildIModel,
  importSchema,
  initializeCore,
  insertPhysicalElement,
  insertPhysicalModelWithPartition,
  insertSpatialCategory,
  terminateCore,
} from "test-utilities";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { PropertyValueFormat } from "@itwin/appui-abstract";
import { PropertyValueRendererManager } from "@itwin/components-react";
import { withEditTxn } from "@itwin/core-backend";
import { IModelReadRpcInterface } from "@itwin/core-common";
import { IModelApp } from "@itwin/core-frontend";
import { SchemaFormatsProvider } from "@itwin/ecschema-metadata";
import { ECSchemaRpcInterface } from "@itwin/ecschema-rpcinterface-common";
import { ECSchemaRpcImpl } from "@itwin/ecschema-rpcinterface-impl";
import { IModelConnectionProvider, KOQ_RENDERER_NAME } from "@itwin/imodel-components-react";
import { PresentationRpcInterface } from "@itwin/presentation-common";
import { getContent } from "@itwin/presentation-content-react";
import { createECSchemaProvider, createECSqlQueryExecutor } from "@itwin/presentation-core-interop";
import { createIModelInstanceLabelSelectClauseFactory } from "@itwin/presentation-shared";
import { createPropertyData, getPropertyRow, TARGET_CATEGORY_NAME } from "../../property-grid-react/content/CreatePropertyData.js";
import { loadInstanceInfo } from "../../property-grid-react/content/LoadInstanceInfo.js";
import { PropertyGridManager } from "../../property-grid-react/PropertyGridManager.js";
import { render } from "../TestUtils.js";

import type { PropertyRecord, StructValue } from "@itwin/appui-abstract";
import type { PropertyData } from "@itwin/components-react";
import type { IModelDb } from "@itwin/core-backend";
import type { IModelConnection } from "@itwin/core-frontend";
import type { InstanceKey } from "@itwin/presentation-shared";

describe("createPropertyData and loadInstanceInfo", () => {
  let imodel: IModelConnection | undefined;

  beforeAll(async () => {
    await initializeCore({ rpcs: [IModelReadRpcInterface, PresentationRpcInterface, ECSchemaRpcInterface] });
    // eslint-disable-next-line @itwin/no-internal
    ECSchemaRpcImpl.register();
  });
  beforeEach(() => {
    vi.spyOn(PropertyGridManager, "translate").mockImplementation((key) => key);
  });
  afterEach(async () => {
    IModelApp.resetFormatsProvider();
    await imodel?.close();
    imodel = undefined;
  });
  afterAll(async () => terminateCore());

  async function loadPropertyData(connection: IModelConnection, keys: InstanceKey[]) {
    const imodelAccess = { ...createECSqlQueryExecutor(connection), ...createECSchemaProvider(connection) };
    const content = await getContent({ imodelAccess, targets: [{ primaryClass: keys[0].className, instanceIds: keys.map(({ id }) => id) }] });
    const labelsFactory = createIModelInstanceLabelSelectClauseFactory({ imodelAccess });
    const [data, instanceInfo] = await Promise.all([createPropertyData(content), loadInstanceInfo({ content, imodelAccess, labelsFactory })]);
    return { data, instanceInfo };
  }

  it("maps properties of a single element, sorted by label", async () => {
    const built = await buildIModel("create-property-data-single", async (db) => {
      const schema = await importTestSchema(db);
      return withEditTxn(db, (txn) => {
        const physicalModel = insertPhysicalModelWithPartition({ txn, codeValue: "model" });
        const category = insertSpatialCategory({ txn, codeValue: "category" });
        const element = insertPhysicalElement({
          txn,
          classFullName: schema.items.Thing.fullName,
          modelId: physicalModel.id,
          categoryId: category.id,
          userLabel: "thing",
          ["Text"]: "text value",
          ["Color"]: 2,
          ["Position"]: { x: 1, y: 2, z: 3 },
          ["Length"]: 1.5,
          ["Size"]: { ["Width"]: 1.5, ["Name"]: "size name" },
          ["Tags"]: ["first", "second"],
        });
        return { element, modelId: physicalModel.id };
      });
    });
    imodel = built.imodelConnection;

    const { data, instanceInfo } = await loadPropertyData(imodel, [built.element]);

    expect(instanceInfo).toEqual({ label: expect.stringContaining("thing"), className: "Thing" });
    expect(data.categories[0]).toMatchObject({ name: TARGET_CATEGORY_NAME, label: "content.selected-items", expand: false });

    const text = findRecord(data, "Text");
    // like in the legacy property grid, values are formatted by renderers, so records have no display values
    expect(text.value).toEqual({ valueFormat: PropertyValueFormat.Primitive, value: "text value" });
    expect(text.description).toBe("text value");
    expect(text.property.typename).toBe("string");
    expect(getRow(text)).toMatchObject({ value: "text value", displayValue: "text value", instanceKeys: [built.element] });
    expect(getRow(text).field).toMatchObject({ kind: "property", propertyName: "Text" });

    const color = findRecord(data, "Color");
    expect(color.value).toEqual({ valueFormat: PropertyValueFormat.Primitive, value: 2 });
    expect(color.description).toBe("Green");
    expect(color.property).toMatchObject({ typename: "enum", enum: { isStrict: true } });

    expect(findRecord(data, "Position").description).toBe("(1.00, 2.00, 3.00)");

    const model = findRecord(data, "Model");
    expect(model.property.typename).toBe("navigation");
    expect(model.value).toMatchObject({ value: { id: built.modelId }, displayValue: "model" });

    // struct members are nested records that resolve to the struct property's field
    const size = findRecord(data, "Size");
    expect(size.property.typename).toBe("Dimensions");
    const members = (size.value as StructValue).members;
    expect(members.Name.value).toEqual({ valueFormat: PropertyValueFormat.Primitive, value: "size name" });
    expect(getRow(members.Width)).toMatchObject({ value: 1.5, displayValue: "1.50", field: getRow(size).field });

    const tags = findRecord(data, "Tags");
    expect(tags.value).toMatchObject({ valueFormat: PropertyValueFormat.Array, itemsTypeName: "string" });
    expect(tags.getChildrenRecords().map((item) => item.description)).toEqual(["first", "second"]);
    expect(getRow(tags.getChildrenRecords()[1])).toMatchObject({ value: "second", field: getRow(tags).field });

    // values with units are formatted by the kind of quantity renderer
    const length = findRecord(data, "Length");
    expect(length.property).toMatchObject({ kindOfQuantityName: "TestSchema.Len", renderer: { name: KOQ_RENDERER_NAME } });
    IModelApp.formatsProvider = new SchemaFormatsProvider(imodel.schemaContext, IModelApp.quantityFormatter.activeUnitSystem);
    const { findByText, unmount } = render(
      <IModelConnectionProvider iModelConnection={imodel}>{PropertyValueRendererManager.defaultManager.render(length)}</IModelConnectionProvider>,
    );
    await findByText("1.5 m");
    unmount();

    const [target, ...others] = data.categories;
    expect(target.name).toBe(TARGET_CATEGORY_NAME);
    expect(others.map(({ label }) => label)).toEqual(others.map(({ label }) => label).sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" })));
    const labels = data.records[TARGET_CATEGORY_NAME].map((record) => record.property.displayLabel);
    expect(labels).toEqual([...labels].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" })));
  });

  it("maps fields of related instances to the related instances, showing multiple ones as arrays", async () => {
    const built = await buildIModel("create-property-data-related-instances", async (db) => {
      const schema = await importTestSchema(db);
      return withEditTxn(db, (txn) => {
        const model = insertPhysicalModelWithPartition({ txn, codeValue: "model" });
        const category = insertSpatialCategory({ txn, codeValue: "category" });
        const insertElement = () => insertPhysicalElement({ txn, classFullName: schema.items.Thing.fullName, modelId: model.id, categoryId: category.id });
        const insertNote = (elementId: string, comment: string) =>
          txn.insertAspect({
            classFullName: schema.items.Note.fullName,
            element: { id: elementId, relClassName: "BisCore.ElementOwnsMultiAspects" },
            ["Comment"]: comment,
          } as Parameters<typeof txn.insertAspect>[0]);
        const element = insertElement();
        const aspectIds = ["first", "second"].map((comment) => insertNote(element.id, comment));
        const singleNoteElement = insertElement();
        return { element, aspectIds, singleNoteElement, singleNoteId: insertNote(singleNoteElement.id, "only") };
      });
    });
    imodel = built.imodelConnection;

    const { data } = await loadPropertyData(imodel, [built.element]);

    const comments = findRecord(data, "Comment");
    expect(comments.value.valueFormat).toBe(PropertyValueFormat.Array);
    expect(
      getRow(comments)
        .instanceKeys.map(({ id }) => id)
        .sort(),
    ).toEqual([...built.aspectIds].sort());
    const items = comments.getChildrenRecords();
    expect(items.map((item) => item.property.displayLabel)).toEqual(["Comment", "Comment"]);
    expect(items.map((item) => item.description).sort()).toEqual(["first", "second"]);
    for (const item of items) {
      const row = getRow(item);
      expect(row.field).toMatchObject({ propertyName: "Comment" });
      expect(row.instanceKeys).toHaveLength(1);
      expect(built.aspectIds).toContain(row.instanceKeys[0].id);
    }

    // a single related instance is shown as a plain property, which still belongs to the related instance
    const single = await loadPropertyData(imodel, [built.singleNoteElement]);
    const singleComment = findRecord(single.data, "Comment");
    expect(singleComment.value).toEqual({ valueFormat: PropertyValueFormat.Primitive, value: "only" });
    expect(getRow(singleComment).instanceKeys).toEqual([{ className: "TestSchema.Note", id: built.singleNoteId }]);
  });

  it("merges values of multiple elements", async () => {
    const built = await buildIModel("create-property-data-multiple", async (db) => {
      const schema = await importTestSchema(db);
      return withEditTxn(db, (txn) => {
        const model = insertPhysicalModelWithPartition({ txn, codeValue: "model" });
        const category = insertSpatialCategory({ txn, codeValue: "category" });
        const insert = (textValue: string) =>
          insertPhysicalElement({
            txn,
            classFullName: schema.items.Thing.fullName,
            modelId: model.id,
            categoryId: category.id,
            ["Text"]: textValue,
            ["Count"]: 7,
          });
        return { elements: [insert("a"), insert("b")] };
      });
    });
    imodel = built.imodelConnection;

    const { data, instanceInfo } = await loadPropertyData(imodel, built.elements);

    expect(instanceInfo).toEqual({ label: "content.multiple-items", className: "Thing" });
    const text = findRecord(data, "Text");
    expect(text.isMerged).toBe(true);
    expect(getRow(text)).toMatchObject({ value: undefined, displayValue: "", instanceKeys: built.elements });
    const count = findRecord(data, "Count");
    expect(count.isMerged).toBeFalsy();
    expect(count.value).toEqual({ valueFormat: PropertyValueFormat.Primitive, value: 7 });
  });
});

async function importTestSchema(db: IModelDb) {
  return importSchema({
    imodel: db,
    schemaName: "TestSchema",
    schemaAlias: "test",
    schemaContentXml: `
      <ECSchemaReference name="BisCore" version="01.00.16" alias="bis" />
      <ECSchemaReference name="Units" version="01.00.07" alias="u" />
      <ECSchemaReference name="Formats" version="01.00.00" alias="f" />
      <KindOfQuantity typeName="Len" persistenceUnit="u:M" presentationUnits="f:DefaultRealU(2)[u:M]" relativeError="0.0001" />
      <ECEnumeration typeName="Color" backingTypeName="int" isStrict="true">
        <ECEnumerator name="Red" value="1" displayLabel="Red" />
        <ECEnumerator name="Green" value="2" displayLabel="Green" />
      </ECEnumeration>
      <ECStructClass typeName="Dimensions">
        <ECProperty propertyName="Width" typeName="double" />
        <ECProperty propertyName="Name" typeName="string" />
      </ECStructClass>
      <ECEntityClass typeName="Thing">
        <BaseClass>bis:PhysicalElement</BaseClass>
        <ECProperty propertyName="Text" typeName="string" />
        <ECProperty propertyName="Color" typeName="Color" />
        <ECProperty propertyName="Count" typeName="int" />
        <ECProperty propertyName="Position" typeName="point3d" />
        <ECProperty propertyName="Length" typeName="double" kindOfQuantity="Len" />
        <ECStructProperty propertyName="Size" typeName="Dimensions" />
        <ECArrayProperty propertyName="Tags" typeName="string" />
      </ECEntityClass>
      <ECEntityClass typeName="Note">
        <BaseClass>bis:ElementMultiAspect</BaseClass>
        <ECProperty propertyName="Comment" typeName="string" />
      </ECEntityClass>
    `,
  });
}

function getAllRecords(data: PropertyData) {
  return Object.values(data.records).flat();
}

function findRecord(data: PropertyData, label: string): PropertyRecord {
  const record = getAllRecords(data).find((candidate) => candidate.property.displayLabel === label);
  if (!record) {
    throw new Error(
      `Record "${label}" not found. Available: ${getAllRecords(data)
        .map((candidate) => candidate.property.displayLabel)
        .join(", ")}`,
    );
  }
  return record;
}

function getRow(record: PropertyRecord) {
  const row = getPropertyRow(record);
  if (!row) {
    throw new Error(`Row "${record.property.name}" not found`);
  }
  return row;
}
