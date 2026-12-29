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
  insertPhysicalPartition,
  insertPhysicalSubModel,
  insertSpatialCategory,
  insertSubject,
  terminateCore,
} from "test-utilities";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { withEditTxn } from "@itwin/core-backend";
import { BisCodeSpec, Code, IModel, IModelReadRpcInterface } from "@itwin/core-common";
import { ECSchemaRpcInterface } from "@itwin/ecschema-rpcinterface-common";
import { ECSchemaRpcImpl } from "@itwin/ecschema-rpcinterface-impl";
import { PresentationRpcInterface } from "@itwin/presentation-common";
import { createECSchemaProvider, createECSqlQueryExecutor } from "@itwin/presentation-core-interop";
import { createBisInstanceLabelSelectClauseFactory } from "@itwin/presentation-shared";
import { useInstanceLabels } from "../../property-grid-react/content/hooks/UseInstanceLabels.js";
import { TelemetryContextProvider } from "../../property-grid-react/hooks/UseTelemetryContext.js";
import { act, renderHook, waitFor } from "../TestUtils.js";

import type { PropsWithChildren } from "react";
import type { IModelConnection } from "@itwin/core-frontend";
import type { IInstanceLabelSelectClauseFactory } from "@itwin/presentation-shared";

describe("useInstanceLabels (presentation-content)", () => {
  let imodel: IModelConnection | undefined;

  beforeAll(async () => {
    await initializeCore({ rpcs: [IModelReadRpcInterface, PresentationRpcInterface, ECSchemaRpcInterface] });
    // eslint-disable-next-line @itwin/no-internal
    ECSchemaRpcImpl.register();
  });
  afterEach(async () => {
    await imodel?.close();
    imodel = undefined;
  });
  afterAll(async () => terminateCore());

  it("loads labels for elements, models and bracketed codes", async () => {
    const built = await buildIModel("content-use-instance-labels-kinds", async (db) =>
      withEditTxn(db, (txn) => {
        const model = insertPhysicalModelWithPartition({ txn, codeValue: "model" });
        const category = insertSpatialCategory({ txn, codeValue: "category" });
        const code = new Code({ spec: db.codeSpecs.getByName(BisCodeSpec.nullCodeSpec).id, scope: model.id, value: "code" });
        const partition = insertPhysicalPartition({ txn, codeValue: "partition", parentId: IModel.rootSubjectId, userLabel: "partition-label" });
        return {
          keys: [
            insertPhysicalElement({ txn, modelId: model.id, categoryId: category.id, code, userLabel: "ignored" }),
            insertPhysicalElement({ txn, modelId: model.id, categoryId: category.id, userLabel: "user-label" }),
            insertPhysicalElement({ txn, modelId: model.id, categoryId: category.id }),
            insertSubject({ txn, codeValue: "[code]" }),
            partition,
            insertPhysicalSubModel({ txn, modeledElementId: partition.id }),
          ],
        };
      }),
    );
    imodel = built.imodelConnection;
    const { imodelAccess, getResolvedContentConfiguration } = createLabelsProps(imodel);
    const keys = built.keys;
    const { result } = renderHook(useInstanceLabels, {
      initialProps: { imodelAccess, getResolvedContentConfiguration, instanceKeys: keys },
      disableStrictMode: true,
    });
    act(() => result.current.loadMore());
    await waitFor(() => expect(result.current.rows.filter(Boolean)).toHaveLength(keys.length));
    const idSuffix = (id: string) => {
      const value = BigInt(id);
      return `[${(value >> 40n).toString(36)}-${(value & ((1n << 40n) - 1n)).toString(36)}]`.toUpperCase();
    };
    const expected = ["code", `user-label ${idSuffix(keys[1].id)}`, `Physical Object ${idSuffix(keys[2].id)}`, "[code]", "partition-label", "partition-label"];
    for (const [index, key] of keys.entries()) {
      expect(result.current.rows.find((row) => row?.instanceKey.className === key.className && row.instanceKey.id === key.id)?.label).toBe(expected[index]);
    }
  });

  it("deduplicates keys", async () => {
    const built = await buildIModel("content-use-instance-labels-duplicates", async (db) =>
      withEditTxn(db, (txn) => ({ key: insertSubject({ txn, codeValue: "subject" }) })),
    );
    imodel = built.imodelConnection;
    const { imodelAccess, getResolvedContentConfiguration } = createLabelsProps(imodel);
    const getPageQueryCount = spyOnPageQueries(imodel);
    const { result, rerender } = renderHook(useInstanceLabels, {
      initialProps: { imodelAccess, getResolvedContentConfiguration, instanceKeys: [{ ...built.key, className: "BisCore:Subject" }, built.key, built.key] },
      disableStrictMode: true,
    });
    act(() => result.current.loadMore());
    await waitFor(() => expect(result.current.rows).toEqual([{ instanceKey: built.key, label: "subject" }]));
    act(() => result.current.loadMore());
    expect(result.current.rows).toEqual([{ instanceKey: built.key, label: "subject" }]);
    expect(getPageQueryCount()).toBe(1);
    rerender({ imodelAccess, getResolvedContentConfiguration, instanceKeys: [] });
    act(() => result.current.loadMore());
    expect(result.current.rows).toEqual([]);
    expect(getPageQueryCount()).toBe(1);
  });

  it("loads globally sorted pages across 501 classes", async () => {
    const classCount = 501;
    const built = await buildIModel(`content-use-instance-labels-many-classes-${classCount}`, async (db) => {
      await importSchema({
        imodel: db,
        schemaName: "Paging",
        schemaAlias: "paging",
        schemaContentXml: `<ECSchemaReference name="BisCore" version="01.00.16" alias="bis" />${Array.from(
          { length: classCount },
          (_, index) => `<ECEntityClass typeName="Class${index}"><BaseClass>bis:PhysicalElement</BaseClass></ECEntityClass>`,
        ).join("")}`,
      });
      return withEditTxn(db, (txn) => {
        const model = insertPhysicalModelWithPartition({ txn, codeValue: "model" });
        const category = insertSpatialCategory({ txn, codeValue: "category" });
        return {
          keys: Array.from({ length: classCount }, (_, index) =>
            insertPhysicalElement({
              txn,
              modelId: model.id,
              categoryId: category.id,
              classFullName: `Paging.Class${index}`,
              userLabel: String(classCount - index).padStart(4, "0"),
            }),
          ),
        };
      });
    });
    imodel = built.imodelConnection;
    const { imodelAccess, getResolvedContentConfiguration } = createLabelsProps(imodel);
    const getPageQueryCount = spyOnPageQueries(imodel);
    const sortedKeys = built.keys.toReversed();
    const { result } = renderHook(useInstanceLabels, {
      initialProps: { imodelAccess, getResolvedContentConfiguration, instanceKeys: built.keys },
      disableStrictMode: true,
    });
    const pageCount = Math.ceil(classCount / 100);
    for (let page = 1; page <= pageCount; ++page) {
      act(() => result.current.loadMore());
      await waitFor(() => expect(result.current.rows.map((row) => row?.instanceKey)).toEqual(sortedKeys.slice(0, page * 100)));
      expect(getPageQueryCount()).toBe(page);
    }
    act(() => result.current.loadMore());
    expect(getPageQueryCount()).toBe(pageCount);
  });

  it("measures each completed page and ignores a selection superseded during preparation", async () => {
    const built = await buildIModel("content-use-instance-labels-telemetry", async (db) =>
      withEditTxn(db, (txn) => ({
        keys: Array.from({ length: 102 }, (_, index) => insertSubject({ txn, codeValue: `subject-${String(index).padStart(3, "0")}` })),
      })),
    );
    imodel = built.imodelConnection;
    const { imodelAccess, getResolvedContentConfiguration } = createLabelsProps(imodel);
    const getPageQueryCount = spyOnPageQueries(imodel);
    const measured = vi.fn();
    const wrapper = ({ children }: PropsWithChildren) => <TelemetryContextProvider onPerformanceMeasured={measured}>{children}</TelemetryContextProvider>;
    const { result, rerender } = renderHook(useInstanceLabels, {
      initialProps: { imodelAccess, getResolvedContentConfiguration, instanceKeys: built.keys.slice(0, 1) },
      wrapper,
      disableStrictMode: true,
    });
    act(() => result.current.loadMore());
    const nextKeys = built.keys.slice(1);
    rerender({ imodelAccess, getResolvedContentConfiguration, instanceKeys: nextKeys });
    act(() => result.current.loadMore());
    const expectedRows = nextKeys.map((instanceKey, index) => ({ instanceKey, label: `subject-${String(index + 1).padStart(3, "0")}` }));
    await waitFor(() => expect(result.current.rows).toEqual(expectedRows.slice(0, 100)));
    expect(measured).toHaveBeenCalledExactlyOnceWith("elements-list-page-load", expect.any(Number));
    expect(getPageQueryCount()).toBe(1);
    act(() => result.current.loadMore());
    await waitFor(() => expect(result.current.rows).toEqual(expectedRows));
    expect(measured).toHaveBeenCalledTimes(2);
    expect(measured).toHaveBeenLastCalledWith("elements-list-page-load", expect.any(Number));
    expect(getPageQueryCount()).toBe(2);
    act(() => result.current.loadMore());
    expect(measured).toHaveBeenCalledTimes(2);
    expect(getPageQueryCount()).toBe(2);
  });

  it("creates labels with the labels factory of the content configuration", async () => {
    const built = await buildIModel("content-use-instance-labels-factory", async (db) =>
      withEditTxn(db, (txn) => ({ key: insertSubject({ txn, codeValue: "subject" }) })),
    );
    imodel = built.imodelConnection;
    const initialProps = { ...createLabelsProps(imodel, { createSelectClause: async () => "'custom label'" }), instanceKeys: [built.key] };
    const { result } = renderHook(useInstanceLabels, { initialProps, disableStrictMode: true });
    act(() => result.current.loadMore());
    await waitFor(() => expect(result.current.rows).toEqual([{ instanceKey: built.key, label: "custom label" }]));
  });

  it("ignores overlapping loads and stops after exactly one full page", async () => {
    const built = await buildIModel("content-use-instance-labels-overlap", async (db) =>
      withEditTxn(db, (txn) => ({
        keys: Array.from({ length: 100 }, (_, index) => insertSubject({ txn, codeValue: `subject-${String(index).padStart(3, "0")}` })),
      })),
    );
    imodel = built.imodelConnection;
    const { imodelAccess, getResolvedContentConfiguration } = createLabelsProps(imodel);
    const keys = built.keys;
    const getPageQueryCount = spyOnPageQueries(imodel);
    const { result } = renderHook(useInstanceLabels, {
      initialProps: { imodelAccess, getResolvedContentConfiguration, instanceKeys: keys },
      disableStrictMode: true,
    });
    act(() => {
      result.current.loadMore();
      result.current.loadMore();
    });
    expect(result.current.rows).toEqual(new Array(100).fill(undefined));
    const expectedRows = keys.map((instanceKey, index) => ({ instanceKey, label: `subject-${String(index).padStart(3, "0")}` }));
    await waitFor(() => expect(result.current.rows).toEqual(expectedRows));
    expect(getPageQueryCount()).toBe(1);
    act(() => result.current.loadMore());
    expect(result.current.rows).toEqual(expectedRows);
    expect(getPageQueryCount()).toBe(1);
  });
});

function createLabelsProps(imodel: IModelConnection, labelsFactory?: IInstanceLabelSelectClauseFactory) {
  const imodelAccess = { ...createECSqlQueryExecutor(imodel), ...createECSchemaProvider(imodel) };
  const configuration = { labelsFactory: labelsFactory ?? createBisInstanceLabelSelectClauseFactory({ imodelAccess }) };
  return { imodelAccess, getResolvedContentConfiguration: async () => configuration };
}

/** Counts label page queries, ignoring other queries, e.g. those loading schemas. */
function spyOnPageQueries(imodel: IModelConnection) {
  const spy = vi.spyOn(imodel, "createQueryReader");
  return () => spy.mock.calls.filter(([ecsql]) => ecsql.includes("ORDER BY LOWER(sortLabel)")).length;
}
