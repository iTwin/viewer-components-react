/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import {
  importSchema,
  initializeCore,
  insertExternalSource,
  insertExternalSourceAspect,
  insertExternalSourceAttachment,
  insertGroupInformationElement,
  insertGroupInformationModelWithPartition,
  insertPhysicalElement,
  insertPhysicalModelWithPartition,
  insertPhysicalPartition,
  insertPhysicalSubModel,
  insertRepositoryLink,
  insertSpatialCategory,
  insertSubject,
  terminateCore,
} from "test-utilities";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { withEditTxn } from "@itwin/core-backend";
import { IModelReadRpcInterface } from "@itwin/core-common";
import { ECSchemaRpcInterface } from "@itwin/ecschema-rpcinterface-common";
import { ECSchemaRpcImpl } from "@itwin/ecschema-rpcinterface-impl";
import { PresentationRpcInterface } from "@itwin/presentation-common";
import { createIModelHierarchyProvider } from "@itwin/presentation-hierarchies";
import { normalizeFullClassName } from "@itwin/presentation-shared";
import { ExternalSourcesTreeDefinition } from "../../tree-widget-react/trees/external-sources-tree/ExternalSourcesTreeDefinition.js";
import { IModelContentTreeDefinition } from "../../tree-widget-react/trees/imodel-content-tree/IModelContentTreeDefinition.js";
import { IModelContentTreeIdsProvider } from "../../tree-widget-react/trees/imodel-content-tree/internal/IModelContentTreeIdsProvider.js";
import { buildIModel } from "../IModelUtils.js";
import { collect, createIModelAccess } from "./Common.js";
import { NodeValidators, validateHierarchy } from "./HierarchyValidation.js";

import type { IModelDb } from "@itwin/core-backend";
import type { IModelConnection } from "@itwin/core-frontend";

describe("Hidden tree children", () => {
  beforeAll(async () => {
    await initializeCore({ rpcs: [IModelReadRpcInterface, PresentationRpcInterface, ECSchemaRpcInterface] });
    // eslint-disable-next-line @itwin/no-internal
    ECSchemaRpcImpl.register();
  });

  afterAll(async () => {
    await terminateCore();
  });

  it("omits hidden-only categories and counts only visible roots and children in the iModel content tree", async () => {
    await using result = await buildIModel(async (imodel) => {
      const { hiddenClass, hiddenSchemaClass } = await importHiddenClasses(imodel);
      return withEditTxn(imodel, (txn) => {
        const model = insertPhysicalModelWithPartition({ txn, codeValue: "Model" });
        const category = insertSpatialCategory({ txn, codeValue: "Mixed" });
        const hiddenOnly = insertSpatialCategory({ txn, codeValue: "Hidden only" });
        const props = { txn, modelId: model.id, categoryId: category.id };
        insertPhysicalElement({ ...props, categoryId: hiddenOnly.id, classFullName: hiddenSchemaClass });
        const hiddenRoot = insertPhysicalElement({ ...props, classFullName: hiddenClass, userLabel: "Hidden" });
        const leaf = insertPhysicalElement({ ...props, userLabel: "Leaf" });
        insertPhysicalElement({ ...props, parentId: leaf.id, classFullName: hiddenClass });
        const parent = insertPhysicalElement({ ...props, userLabel: "Parent" });
        insertPhysicalElement({ ...props, parentId: parent.id, classFullName: hiddenSchemaClass });
        const child = insertPhysicalElement({ ...props, parentId: parent.id });
        return { model, category, hiddenRoot, leaf, parent, child };
      });
    });
    using provider = createContentProvider(result.imodelConnection);
    const [, modelNode] = await validateHierarchy({
      provider,
      expect: [
        NodeValidators.createForInstanceNode({ label: "BisCore.DictionaryModel" }),
        NodeValidators.createForInstanceNode({
          instanceKeys: [result.model],
          children: [
            NodeValidators.createForInstanceNode({
              instanceKeys: [result.category],
              children: [
                NodeValidators.createForClassGroupingNode({
                  className: result.leaf.className,
                  label: "Physical Object (2)",
                  children: [
                    NodeValidators.createForInstanceNode({ instanceKeys: [result.leaf], children: [] }),
                    NodeValidators.createForInstanceNode({
                      instanceKeys: [result.parent],
                      children: [
                        NodeValidators.createForClassGroupingNode({
                          className: result.child.className,
                          children: [NodeValidators.createForInstanceNode({ instanceKeys: [result.child], children: false })],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });

    // Specializing the query to a hidden class must not turn it into the visibility boundary.
    const [categoryNode] = await collect(provider.getNodes({ parentNode: modelNode.node }));
    const filtered = await collect(
      provider.getNodes({
        parentNode: categoryNode,
        instanceFilter: {
          propertyClassNames: [result.hiddenRoot.className],
          relatedInstances: [],
          rules: {
            operator: "and",
            rules: [
              {
                sourceAlias: "this",
                propertyName: "UserLabel",
                propertyTypeName: "string",
                operator: "is-equal",
                value: { rawValue: "Hidden", displayValue: "Hidden" },
              },
            ],
          },
        },
      }),
    );
    expect(filtered).toEqual([]);
  });

  it("expands sub-modeled elements and groups only for visible content, including members of groups without a sub-model", async () => {
    await using result = await buildIModel(async (imodel, testSchema) => {
      const { hiddenClass, hiddenSource, subModelableGroup } = await importHiddenClasses(imodel);
      return withEditTxn(imodel, (txn) => {
        const model = insertPhysicalModelWithPartition({ txn, codeValue: "Physical" });
        const category = insertSpatialCategory({ txn, codeValue: "Category" });
        const props = { txn, modelId: model.id, categoryId: category.id, classFullName: testSchema.items.SubModelablePhysicalObject.fullName };
        const element = insertPhysicalElement({ ...props, userLabel: "Hidden content" });
        const subModel = insertPhysicalSubModel({ txn, modeledElementId: element.id });
        const member = insertPhysicalElement({ txn, modelId: subModel.id, categoryId: category.id, classFullName: hiddenClass });
        insertExternalSource({ txn, model: subModel.id, classFullName: hiddenSource });
        const parent = insertPhysicalElement({ ...props, userLabel: "Visible content" });
        const visibleModel = insertPhysicalSubModel({ txn, modeledElementId: parent.id });
        const visibleMember = insertPhysicalElement({ txn, modelId: visibleModel.id, categoryId: category.id });
        const information = insertExternalSource({ txn, model: visibleModel.id });
        const groupModel = insertGroupInformationModelWithPartition({ txn, codeValue: "Groups" });
        const group = insertGroupInformationElement({ txn, modelId: groupModel.id });
        txn.insertRelationship({ classFullName: "BisCore.ElementGroupsMembers", sourceId: group.id, targetId: member.id });
        const { id } = insertGroupInformationElement({ txn, modelId: groupModel.id, classFullName: subModelableGroup });
        const visibleGroup = { className: normalizeFullClassName(subModelableGroup), id };
        txn.insertRelationship({ classFullName: "BisCore.ElementGroupsMembers", sourceId: visibleGroup.id, targetId: visibleMember.id });
        return { model, category, element, parent, information, groupModel, group, visibleGroup, visibleMember };
      });
    });
    using provider = createContentProvider(result.imodelConnection);
    const members = NodeValidators.createForGenericNode({
      key: "MembersNode",
      children: [
        NodeValidators.createForClassGroupingNode({
          className: result.visibleMember.className,
          children: [NodeValidators.createForInstanceNode({ instanceKeys: [result.visibleMember], children: false })],
        }),
      ],
    });
    await validateHierarchy({
      provider,
      expect: [
        NodeValidators.createForInstanceNode({ label: "BisCore.DictionaryModel" }),
        NodeValidators.createForInstanceNode({
          instanceKeys: [result.groupModel],
          children: [
            NodeValidators.createForClassGroupingNode({
              className: result.group.className,
              children: [NodeValidators.createForInstanceNode({ instanceKeys: [result.group], children: [] })],
            }),
            NodeValidators.createForClassGroupingNode({
              className: result.visibleGroup.className,
              children: [NodeValidators.createForInstanceNode({ instanceKeys: [result.visibleGroup], children: [members] })],
            }),
          ],
        }),
        NodeValidators.createForInstanceNode({
          instanceKeys: [result.model],
          children: [
            NodeValidators.createForInstanceNode({
              instanceKeys: [result.category],
              children: [
                NodeValidators.createForClassGroupingNode({
                  className: result.element.className,
                  children: [
                    NodeValidators.createForInstanceNode({ instanceKeys: [result.element], children: [] }),
                    NodeValidators.createForInstanceNode({
                      instanceKeys: [result.parent],
                      children: [
                        NodeValidators.createForInstanceNode({ instanceKeys: [result.category], children: true }),
                        NodeValidators.createForClassGroupingNode({
                          className: result.information.className,
                          children: [NodeValidators.createForInstanceNode({ instanceKeys: [result.information], children: [] })],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  });

  it("keeps subjects as leaves when a promoted model has only hidden content or a target partition has a hidden model", async () => {
    await using result = await buildIModel(async (imodel) => {
      const { hiddenClass, hiddenModel } = await importHiddenClasses(imodel);
      return withEditTxn(imodel, (txn) => {
        const subject = insertSubject({ txn, codeValue: "Parent" });
        const bridge = insertSubject({ txn, codeValue: "Bridge", parentId: subject.id, jsonProperties: { Subject: { Job: { Bridge: "Test" } } } });
        const partition = insertPhysicalPartition({
          txn,
          codeValue: "Promoted",
          parentId: bridge.id,
          jsonProperties: { PhysicalPartition: { Model: { Content: true } } },
        });
        const model = insertPhysicalSubModel({ txn, modeledElementId: partition.id });
        const category = insertSpatialCategory({ txn, codeValue: "Hidden only" });
        insertPhysicalElement({ txn, modelId: model.id, categoryId: category.id, classFullName: hiddenClass });
        const target = insertPhysicalPartition({ txn, codeValue: "Target", parentId: subject.id });
        insertPhysicalSubModel({ txn, modeledElementId: target.id, classFullName: hiddenModel });
        const link = insertSubject({ txn, codeValue: "Reference", jsonProperties: { Subject: { Model: { TargetPartition: target.id } } } });
        return { subject, link };
      });
    });
    using provider = createContentProvider(result.imodelConnection);
    await validateHierarchy({
      provider,
      expect: [
        NodeValidators.createForInstanceNode({ label: "BisCore.DictionaryModel" }),
        NodeValidators.createForInstanceNode({ instanceKeys: [result.subject], children: [] }),
        NodeValidators.createForInstanceNode({ instanceKeys: [result.link], children: [] }),
      ],
    });
  });

  it("excludes hidden sources and geometry from External sources and only offers filters for visible child sources", async () => {
    await using result = await buildIModel(async (imodel) => {
      const { hiddenClass, hiddenSource } = await importHiddenClasses(imodel);
      return withEditTxn(imodel, (txn) => {
        const config = insertRepositoryLink({ txn, classFullName: "BisCore.SynchronizationConfigLink" });
        const source = insertExternalSource({ txn, userLabel: "Source" });
        const leaf = insertExternalSource({ txn, userLabel: "Source with hidden targets" });
        const hidden = insertExternalSource({ txn, classFullName: hiddenSource });
        const group = insertExternalSource({ txn, classFullName: "BisCore.ExternalSourceGroup", userLabel: "Group" });
        for (const target of [group, hidden]) {
          txn.insertRelationship({ classFullName: "BisCore.SynchronizationConfigSpecifiesRootSources", sourceId: config.id, targetId: target.id });
        }
        for (const target of [source, leaf, hidden]) {
          txn.insertRelationship({ classFullName: "BisCore.ExternalSourceGroupGroupsSources", sourceId: group.id, targetId: target.id });
        }
        const model = insertPhysicalModelWithPartition({ txn, codeValue: "Model" });
        const category = insertSpatialCategory({ txn, codeValue: "Category" });
        const props = { txn, modelId: model.id, categoryId: category.id };
        const visible = insertPhysicalElement(props);
        insertExternalSourceAspect({ txn, sourceId: source.id, elementId: visible.id, identifier: visible.id });
        for (const parent of [source, leaf]) {
          insertExternalSourceAttachment({ txn, parentExternalSourceId: parent.id, attachedExternalSourceId: hidden.id });
          const hiddenTarget = insertPhysicalElement({ ...props, classFullName: hiddenClass });
          insertExternalSourceAspect({ txn, sourceId: parent.id, elementId: hiddenTarget.id, identifier: hiddenTarget.id });
        }
        return { group, source, leaf, visible };
      });
    });
    const imodelAccess = createIModelAccess(result.imodelConnection);
    using provider = createIModelHierarchyProvider({ imodelAccess, hierarchyDefinition: new ExternalSourcesTreeDefinition({ imodelAccess }) });
    const elements = NodeValidators.createForGenericNode({
      key: "ElementsNode",
      children: [
        NodeValidators.createForClassGroupingNode({
          className: result.visible.className,
          children: [NodeValidators.createForInstanceNode({ instanceKeys: [result.visible], children: false })],
        }),
      ],
    });
    const sourceNode = NodeValidators.createForInstanceNode({ instanceKeys: [result.source], supportsFiltering: false, children: [elements] });
    const leafNode = NodeValidators.createForInstanceNode({ instanceKeys: [result.leaf], supportsFiltering: false, children: [] });
    await validateHierarchy({
      provider,
      expect: [NodeValidators.createForInstanceNode({ instanceKeys: [result.group], supportsFiltering: true, children: [sourceNode, leafNode] })],
    });
  });
});

function createContentProvider(imodelConnection: IModelConnection) {
  const imodelAccess = createIModelAccess(imodelConnection);
  return createIModelHierarchyProvider({
    imodelAccess,
    hierarchyDefinition: new IModelContentTreeDefinition({
      imodelAccess,
      idsProvider: new IModelContentTreeIdsProvider(imodelAccess),
      hierarchyConfig: { hideRootSubject: true },
    }),
  });
}

async function importHiddenClasses(imodel: IModelDb) {
  const schema = await importSchema({
    imodel,
    schemaName: "MixedVisibility",
    schemaAlias: "mixed",
    schemaContentXml: `
      <ECSchemaReference name="BisCore" version="01.00.16" alias="bis" />
      <ECEntityClass typeName="SubModelableGroup">
        <BaseClass>bis:GroupInformationElement</BaseClass>
        <BaseClass>bis:ISubModeledElement</BaseClass>
      </ECEntityClass>
      <ECEntityClass typeName="HiddenObject">
        <BaseClass>bis:PhysicalElement</BaseClass>
        <ECCustomAttributes><HiddenClass xmlns="CoreCustomAttributes.01.00.03" /></ECCustomAttributes>
      </ECEntityClass>`,
  });
  const hiddenSchema = await importSchema({
    imodel,
    schemaName: "HiddenContent",
    schemaAlias: "hidden",
    schemaContentXml: `
      <ECSchemaReference name="BisCore" version="01.00.16" alias="bis" />
      <ECCustomAttributes><HiddenSchema xmlns="CoreCustomAttributes.01.00.03" /></ECCustomAttributes>
      <ECEntityClass typeName="Object"><BaseClass>bis:PhysicalElement</BaseClass></ECEntityClass>
      <ECEntityClass typeName="Model"><BaseClass>bis:PhysicalModel</BaseClass></ECEntityClass>
      <ECEntityClass typeName="Source"><BaseClass>bis:ExternalSource</BaseClass></ECEntityClass>`,
  });
  return {
    subModelableGroup: schema.items.SubModelableGroup.fullName,
    hiddenClass: schema.items.HiddenObject.fullName,
    hiddenSchemaClass: hiddenSchema.items.Object.fullName,
    hiddenModel: hiddenSchema.items.Model.fullName,
    hiddenSource: hiddenSchema.items.Source.fullName,
  };
}
