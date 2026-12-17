/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { IModel } from "@itwin/core-common";
import { createPredicateBasedHierarchyDefinition, ProcessedHierarchyNode } from "@itwin/presentation-hierarchies";
import { ECSql } from "@itwin/presentation-shared";
import { CLASS_NAMES } from "../../shared/internal/ClassNameDefinitions.js";
import { createIdsSelector, createWhereClause, getClassesByPerspective, parseIdsSelectorResult } from "../../shared/internal/Utils.js";
import { createContentModelCondition, createModelContentFilters } from "./internal/IModelContentTreeFilters.js";

import type {
  DefineGenericNodeChildHierarchyLevelProps,
  DefineHierarchyLevelProps,
  DefineInstanceNodeChildHierarchyLevelProps,
  HierarchyDefinition,
  HierarchyLevelDefinition,
  HierarchyNodesDefinition,
  NodePostProcessor,
} from "@itwin/presentation-hierarchies";
import type { EC, ECSchemaProvider } from "@itwin/presentation-shared";
import type { IModelContentTreeIdsProvider } from "./internal/IModelContentTreeIdsProvider.js";

/**
 * Defines hierarchy configuration supported by `IModelContentTree`.
 * @beta
 */
export interface IModelContentTreeHierarchyConfiguration {
  /** Should the root Subject node be hidden. Defaults to `false`. */
  hideRootSubject: boolean;
}

/** @internal */
export const defaultHierarchyConfiguration: IModelContentTreeHierarchyConfiguration = {
  hideRootSubject: false,
};

interface IModelContentTreeDefinitionProps {
  imodelAccess: ECSchemaProvider;
  idsProvider: IModelContentTreeIdsProvider;
  hierarchyConfig: IModelContentTreeHierarchyConfiguration;
}

/** @internal */
export class IModelContentTreeDefinition implements HierarchyDefinition {
  #impl: HierarchyDefinition;
  #imodelAccess: ECSchemaProvider;
  #idsProvider: IModelContentTreeIdsProvider;
  #hierarchyConfig: IModelContentTreeHierarchyConfiguration;

  public constructor(props: IModelContentTreeDefinitionProps) {
    this.#imodelAccess = props.imodelAccess;
    this.#idsProvider = props.idsProvider;
    this.#hierarchyConfig = props.hierarchyConfig;
    this.#impl = createPredicateBasedHierarchyDefinition({
      imodelAccess: props.imodelAccess,
      hierarchy: {
        rootNodes: async (requestProps) =>
          this.createSubjectChildrenQuery({ ...requestProps, parentNodeInstanceIds: this.#hierarchyConfig.hideRootSubject ? [IModel.rootSubjectId] : [] }),
        childNodes: [
          {
            parentInstancesNodePredicate: CLASS_NAMES.Subject,
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) => this.createSubjectChildrenQuery(requestProps),
          },
          {
            parentInstancesNodePredicate: CLASS_NAMES.ISubModeledElement,
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) => this.createISubModeledElementChildrenQuery(requestProps),
          },
          {
            parentInstancesNodePredicate: CLASS_NAMES.GeometricModel3d,
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) =>
              this.createGeometricModelChildrenQuery({ ...requestProps, perspective: "3d" }),
          },
          {
            parentInstancesNodePredicate: CLASS_NAMES.GeometricModel2d,
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) =>
              this.createGeometricModelChildrenQuery({ ...requestProps, perspective: "2d" }),
          },
          {
            parentInstancesNodePredicate: CLASS_NAMES.SpatialCategory,
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) =>
              this.createCategoryChildrenQuery({ ...requestProps, perspective: "3d" }),
          },
          {
            parentInstancesNodePredicate: CLASS_NAMES.DrawingCategory,
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) =>
              this.createCategoryChildrenQuery({ ...requestProps, perspective: "2d" }),
          },
          {
            parentInstancesNodePredicate: CLASS_NAMES.Model,
            onlyIfNotHandled: true,
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) => this.createModelChildrenQuery(requestProps),
          },
          {
            parentInstancesNodePredicate: "BisCore.GroupInformationElement",
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) => this.createGroupInformationElementChildElementsQuery(requestProps),
          },
          {
            parentGenericNodePredicate: async ({ id }) => id === "ChildrenNode",
            definitions: async (requestProps: DefineGenericNodeChildHierarchyLevelProps) => this.createChildrenNodeChildrenQuery(requestProps),
          },
          {
            parentGenericNodePredicate: async ({ id }) => id === "MembersNode",
            definitions: async (requestProps: DefineGenericNodeChildHierarchyLevelProps) => this.createGroupInformationElementMemberElementsQuery(requestProps),
          },
          {
            parentInstancesNodePredicate: CLASS_NAMES.Element,
            onlyIfNotHandled: true,
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) => this.createElementChildrenQuery(requestProps),
          },
        ],
      },
    });
  }

  public postProcessNode: NodePostProcessor = async ({ node }) => {
    if (ProcessedHierarchyNode.isGroupingNode(node)) {
      const label = node.children.length ? `${node.label} (${node.children.length})` : node.label;
      return { ...node, label, extendedData: { ...node.extendedData, imageId: "icon-ec-class" } };
    }
    return node;
  };

  public async defineHierarchyLevel(props: DefineHierarchyLevelProps) {
    return this.#impl.defineHierarchyLevel(props);
  }

  private async createSubjectChildrenQuery({
    parentNodeInstanceIds: parentSubjectIds,
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: Pick<
    DefineInstanceNodeChildHierarchyLevelProps,
    "parentNodeInstanceIds" | "instanceFilter" | "createSelectClause" | "createFilterClauses"
  >): Promise<HierarchyLevelDefinition> {
    const [subjectFilterClauses, modelFilterClauses, subjectHiddenClasses] = await Promise.all([
      createFilterClauses({
        filter: instanceFilter,
        contentClass: { fullName: CLASS_NAMES.Subject, alias: "this" },
      }),
      createFilterClauses({
        filter: instanceFilter,
        contentClass: { fullName: CLASS_NAMES.Model, alias: "this" },
      }),
      ECSql.createHiddenClassesFilter({ schemaProvider: this.#imodelAccess, baseClassName: CLASS_NAMES.Subject }),
    ]);
    const [childSubjectIds, childModelIds] = parentSubjectIds.length
      ? await Promise.all([this.#idsProvider.getChildSubjectIds(parentSubjectIds), this.#idsProvider.getChildSubjectModelIds(parentSubjectIds)])
      : [[IModel.rootSubjectId], []];
    const defs = new Array<HierarchyNodesDefinition>();
    childSubjectIds.length &&
      defs.push({
        fullClassName: CLASS_NAMES.Subject,
        query: {
          ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: "this.ECClassId" },
                ecInstanceId: { selector: "this.ECInstanceId" },
                nodeLabel: {
                  of: {
                    classAlias: "this",
                    className: CLASS_NAMES.Subject,
                  },
                },
                hasChildren: {
                  selector: `IFNULL(
                    (
                      SELECT 1
                      FROM IdSet(?) hasChildrenIdSet
                      WHERE this.ECInstanceId = hasChildrenIdSet.id
                      LIMIT 1
                    ),
                    0
                  )`,
                },
                grouping: { byLabel: { action: "merge", groupId: "subject" } },
                extendedData: {
                  imageId: { selector: `IIF(this.ECInstanceId = ${IModel.rootSubjectId}, 'icon-imodel-hollow-2', 'icon-folder')` },
                },
                autoExpand: { selector: `IIF(this.ECInstanceId = ${IModel.rootSubjectId}, true, false)` },
                supportsFiltering: true,
              })}
            FROM ${subjectFilterClauses.from} this
            JOIN IdSet(?) childSubjectIdSet ON childSubjectIdSet.id = this.ECInstanceId
            ${subjectFilterClauses.joins}
            ${createWhereClause({ conditions: [subjectFilterClauses.where, subjectHiddenClasses.createWhereClause("this")] })}
          `,
          bindings: [
            { type: "idset", value: await this.#idsProvider.getParentSubjectIds() },
            { type: "idset", value: childSubjectIds },
          ],
        },
      });
    // The IDs provider already excludes private and metadata-hidden models on both partition paths.
    childModelIds.length &&
      defs.push({
        fullClassName: CLASS_NAMES.Model,
        query: {
          ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: "model.ECClassId" },
                ecInstanceId: { selector: "model.ECInstanceId" },
                nodeLabel: {
                  of: {
                    classAlias: "partition",
                    className: CLASS_NAMES.InformationPartitionElement,
                  },
                },
                hideNodeInHierarchy: { selector: "model.IsHidden" },
                extendedData: {
                  imageId: "icon-model",
                },
                supportsFiltering: true,
              })}
            FROM (
              SELECT
                CASE WHEN ${createContentModelCondition({ partitionAlias: "p" })} THEN 1 ELSE 0 END IsHidden,
                m.ECInstanceId ECInstanceId,
                m.ECClassId ECClassId
              FROM ${CLASS_NAMES.Model} m
              JOIN IdSet(?) childModelIdSet ON childModelIdSet.id = m.ECInstanceId
              JOIN ${CLASS_NAMES.InformationPartitionElement} p ON p.ECInstanceId = m.ModeledElement.Id
            ) model
            JOIN ${modelFilterClauses.from} this ON this.ECInstanceId = model.ECInstanceId
            JOIN ${CLASS_NAMES.InformationPartitionElement} [partition] ON [partition].ECInstanceId = this.ModeledElement.Id
            ${modelFilterClauses.joins}

            ${createWhereClause({ conditions: [modelFilterClauses.where && `model.IsHidden OR ${modelFilterClauses.where}`] })}
          `,
          bindings: [{ type: "idset", value: childModelIds }],
        },
      });
    return defs;
  }

  private async createISubModeledElementChildrenQuery({
    parentNodeInstanceIds: elementIds,
    createSelectClause,
  }: DefineInstanceNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    // note: we do not apply hierarchy level filtering on this hierarchy level, because it's always
    // hidden - the filter will get applied on the child hierarchy levels
    const hiddenClasses = await ECSql.createHiddenClassesFilter({ schemaProvider: this.#imodelAccess, baseClassName: CLASS_NAMES.Model });
    return [
      {
        fullClassName: CLASS_NAMES.Model,
        query: {
          ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: "this.ECClassId" },
                ecInstanceId: { selector: "this.ECInstanceId" },
                nodeLabel: "", // doesn't matter - the node is always hidden
                hideNodeInHierarchy: true,
              })}
            FROM ${CLASS_NAMES.Model} this
            JOIN IdSet(?) elementIdSet ON elementIdSet.id = this.ModeledElement.Id
            ${createWhereClause({ conditions: ["NOT this.IsPrivate", hiddenClasses.createWhereClause("this")] })}
          `,
          bindings: [{ type: "idset", value: elementIds }],
        },
      },
    ];
  }

  private async createGeometricModelChildrenQuery({
    parentNodeInstanceIds: modelIds,
    instanceFilter,
    perspective,
    createSelectClause,
    createFilterClauses,
  }: DefineInstanceNodeChildHierarchyLevelProps & { perspective: "2d" | "3d" }): Promise<HierarchyLevelDefinition> {
    const { categoryClass } = getClassesByPerspective(perspective);
    const [childCategoryIds, categoryFilterClauses, categoryHiddenClasses, informationContentElementFilterClauses, [informationContentQueryProps]] =
      await Promise.all([
        this.#idsProvider.getModelCategoryIds(modelIds),
        createFilterClauses({ filter: instanceFilter, contentClass: { fullName: categoryClass, alias: "this" } }),
        ECSql.createHiddenClassesFilter({ schemaProvider: this.#imodelAccess, baseClassName: categoryClass }),
        createFilterClauses({ filter: instanceFilter, contentClass: { fullName: CLASS_NAMES.InformationContentElement, alias: "this" } }),
        getElementsSelectProps(this.#imodelAccess, CLASS_NAMES.InformationContentElement),
      ]);

    const defs = new Array<HierarchyNodesDefinition>();
    childCategoryIds.length &&
      defs.push({
        fullClassName: categoryClass,
        query: {
          ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: "this.ECClassId" },
                ecInstanceId: { selector: "this.ECInstanceId" },
                nodeLabel: {
                  of: {
                    classAlias: "this",
                    className: categoryClass,
                  },
                },
                grouping: { byLabel: { action: "merge", groupId: "category" } },
                extendedData: {
                  imageId: "icon-layers",
                  modelIds: { selector: createIdsSelector(modelIds) },
                },
                hasChildren: true,
                supportsFiltering: true,
              })}
            FROM ${categoryFilterClauses.from} this
            JOIN IdSet(?) childCategoryIdSet ON childCategoryIdSet.id = this.ECInstanceId
            ${categoryFilterClauses.joins}
            ${createWhereClause({ conditions: [categoryFilterClauses.where, categoryHiddenClasses.createWhereClause("this")] })}
          `,
          bindings: [{ type: "idset", value: childCategoryIds }],
        },
      });
    defs.push({
      fullClassName: CLASS_NAMES.InformationContentElement,
      query: {
        ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: "this.ECClassId" },
                ecInstanceId: { selector: "this.ECInstanceId" },
                nodeLabel: {
                  of: {
                    classAlias: "this",
                    className: CLASS_NAMES.InformationContentElement,
                  },
                },
                hasChildren: informationContentQueryProps.selectProps.hasChildren,
                grouping: {
                  byClass: true,
                },
                supportsFiltering: true,
              })}
            FROM ${informationContentElementFilterClauses.from} this
            JOIN IdSet(?) modelIdSet ON modelIdSet.id = this.Model.Id
            ${informationContentElementFilterClauses.joins}
            ${createWhereClause({ conditions: [...informationContentQueryProps.conditions, informationContentElementFilterClauses.where] })}
          `,
        bindings: [{ type: "idset", value: modelIds }],
      },
    });
    return defs;
  }

  private async createCategoryChildrenQuery(
    props: DefineInstanceNodeChildHierarchyLevelProps & { perspective: "2d" | "3d" },
  ): Promise<HierarchyLevelDefinition> {
    const { parentNodeInstanceIds: categoryIds, parentNode, instanceFilter, perspective, createSelectClause, createFilterClauses } = props;
    const modelIds = parseIdsSelectorResult(parentNode.extendedData?.modelIds);

    // We only want to handle a category added as a child of `GeometricModel2d` or `GeometricModel3d`.
    // ModelIds is not empty only if parent node is a geometric model.
    if (modelIds.length === 0) {
      return this.createElementChildrenQuery(props);
    }

    const { elementClass } = getClassesByPerspective(perspective);
    const elements = await getElementsSelectProps(this.#imodelAccess, elementClass);
    return Promise.all(
      elements.map(async ({ selectProps, conditions }) => {
        const instanceFilterClauses = await createFilterClauses({
          filter: instanceFilter,
          contentClass: { fullName: elementClass, alias: "this" },
        });
        return {
          fullClassName: elementClass,
          query: {
            ecsql: `
              SELECT
                ${await createSelectClause({
                  ecClassId: { selector: "this.ECClassId" },
                  ecInstanceId: { selector: "this.ECInstanceId" },
                  nodeLabel: {
                    of: {
                      classAlias: "this",
                      className: elementClass,
                    },
                  },
                  grouping: {
                    byClass: true,
                  },
                  extendedData: {
                    imageId: "icon-item",
                  },
                  hasChildren: selectProps.hasChildren,
                  supportsFiltering: selectProps.supportsFiltering,
                })}
              FROM ${instanceFilterClauses.from} this
              JOIN IdSet(?) categoryIdSet ON this.Category.Id = categoryIdSet.id
              JOIN IdSet(?) modelIdSet ON this.Model.Id = modelIdSet.id
              ${instanceFilterClauses.joins}
              ${createWhereClause({ conditions: ["this.Parent.Id IS NULL", ...conditions, instanceFilterClauses.where] })}
            `,
            bindings: [
              { type: "idset", value: categoryIds },
              { type: "idset", value: modelIds },
            ],
          },
        };
      }),
    );
  }

  private async createModelChildrenQuery({
    parentNodeInstanceIds: modelIds,
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: DefineInstanceNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    const elements = await getElementsSelectProps(this.#imodelAccess);
    return Promise.all(
      elements.map(async ({ classFullName, conditions, selectProps }) => {
        const instanceFilterClauses = await createFilterClauses({
          filter: instanceFilter,
          contentClass: { fullName: classFullName, alias: "this" },
        });
        return {
          fullClassName: classFullName,
          query: {
            ecsql: `
              SELECT
                ${await createSelectClause({
                  ecClassId: { selector: "this.ECClassId" },
                  ecInstanceId: { selector: "this.ECInstanceId" },
                  nodeLabel: {
                    of: {
                      classAlias: "this",
                      className: classFullName,
                    },
                  },
                  grouping: {
                    byClass: true,
                  },
                  extendedData: {
                    imageId: "icon-item",
                  },
                  hasChildren: selectProps.hasChildren,
                  supportsFiltering: selectProps.supportsFiltering,
                })}
              FROM ${instanceFilterClauses.from} this
              JOIN IdSet(?) modelIdSet ON this.Model.Id = modelIdSet.id
              ${instanceFilterClauses.joins}
              ${createWhereClause({ conditions: ["this.Parent.Id IS NULL", ...conditions, instanceFilterClauses.where] })}
            `,
            bindings: [{ type: "idset", value: modelIds }],
          },
        };
      }),
    );
  }

  private async createGroupInformationElementChildElementsQuery({
    parentNodeInstanceIds: groupIds,
  }: DefineInstanceNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    return [
      {
        node: {
          key: "ChildrenNode",
          label: "Children",
          extendedData: {
            groupIds,
            imageId: "icon-hierarchy-tree",
          },
          supportsFiltering: true,
          processingParams: {
            hideIfNoChildren: true,
          },
        },
      },
      {
        node: {
          key: "MembersNode",
          label: "Members",
          extendedData: {
            groupIds,
            imageId: "icon-group",
          },
          supportsFiltering: true,
          processingParams: {
            hideIfNoChildren: true,
          },
        },
      },
    ];
  }

  private async createChildrenNodeChildrenQuery({
    parentNode,
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: DefineGenericNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    const groupIds: string[] = parentNode.extendedData?.groupIds;
    const elements = await getElementsSelectProps(this.#imodelAccess);
    return Promise.all(
      elements.map(async ({ classFullName, conditions, selectProps }) => {
        const instanceFilterClauses = await createFilterClauses({
          filter: instanceFilter,
          contentClass: { fullName: classFullName, alias: "this" },
        });
        return {
          fullClassName: classFullName,
          query: {
            ecsql: `
              SELECT
                ${await createSelectClause({
                  ecClassId: { selector: "this.ECClassId" },
                  ecInstanceId: { selector: "this.ECInstanceId" },
                  nodeLabel: {
                    of: {
                      classAlias: "this",
                      className: classFullName,
                    },
                  },
                  extendedData: {
                    imageId: "icon-item",
                  },
                  grouping: { byClass: true },
                  hasChildren: selectProps.hasChildren,
                  supportsFiltering: selectProps.supportsFiltering,
                })}
              FROM ${instanceFilterClauses.from} this
              JOIN IdSet(?) groupIdSet ON this.Parent.Id = groupIdSet.id
              ${instanceFilterClauses.joins}
              ${createWhereClause({ conditions: [...conditions, instanceFilterClauses.where] })}
            `,
            bindings: [{ type: "idset", value: groupIds }],
          },
        };
      }),
    );
  }

  private async createGroupInformationElementMemberElementsQuery({
    parentNode,
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: DefineGenericNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    const groupIds: string[] = parentNode.extendedData?.groupIds;
    const elements = await getElementsSelectProps(this.#imodelAccess);
    return Promise.all(
      elements.map(async ({ classFullName, conditions, selectProps }) => {
        const instanceFilterClauses = await createFilterClauses({
          filter: instanceFilter,
          contentClass: { fullName: classFullName, alias: "this" },
        });
        return {
          fullClassName: classFullName,
          query: {
            ecsql: `
              SELECT
                ${await createSelectClause({
                  ecClassId: { selector: "this.ECClassId" },
                  ecInstanceId: { selector: "this.ECInstanceId" },
                  nodeLabel: {
                    of: {
                      classAlias: "this",
                      className: classFullName,
                    },
                  },
                  grouping: { byClass: true },
                  extendedData: {
                    imageId: "icon-item",
                  },
                  hasChildren: selectProps.hasChildren,
                  supportsFiltering: selectProps.supportsFiltering,
                })}
              FROM ${instanceFilterClauses.from} this
              JOIN BisCore.ElementGroupsMembers egm ON egm.TargetECInstanceId = this.ECInstanceId
              JOIN IdSet(?) groupIdSet ON egm.SourceECInstanceId = groupIdSet.id
              ${instanceFilterClauses.joins}
              ${createWhereClause({ conditions: [...conditions, instanceFilterClauses.where] })}
            `,
            bindings: [{ type: "idset", value: groupIds }],
          },
        };
      }),
    );
  }

  private async createElementChildrenQuery({
    parentNodeInstanceIds: elementIds,
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: DefineInstanceNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    const elements = await getElementsSelectProps(this.#imodelAccess);
    return Promise.all(
      elements.map(async ({ classFullName, conditions, selectProps }) => {
        const instanceFilterClauses = await createFilterClauses({
          filter: instanceFilter,
          contentClass: { fullName: classFullName, alias: "this" },
        });
        return {
          fullClassName: classFullName,
          query: {
            ecsql: `
              SELECT
                ${await createSelectClause({
                  ecClassId: { selector: "this.ECClassId" },
                  ecInstanceId: { selector: "this.ECInstanceId" },
                  nodeLabel: {
                    of: {
                      classAlias: "this",
                      className: classFullName,
                    },
                  },
                  grouping: { byClass: true },
                  extendedData: {
                    imageId: "icon-item",
                  },
                  hasChildren: selectProps.hasChildren,
                  supportsFiltering: selectProps.supportsFiltering,
                })}
              FROM ${instanceFilterClauses.from} this
              JOIN BisCore.Element p ON p.ECInstanceId = this.Parent.Id
              JOIN IdSet(?) elementIdSet ON p.ECInstanceId = elementIdSet.id
              ${instanceFilterClauses.joins}
              ${createWhereClause({ conditions: [...conditions, instanceFilterClauses.where] })}
            `,
            bindings: [{ type: "idset", value: elementIds }],
          },
        };
      }),
    );
  }
}

type ModelContentFilters = Awaited<ReturnType<typeof createModelContentFilters>>;

async function getElementsSelectProps(schemaProvider: ECSchemaProvider, elementClass: keyof ModelContentFilters["filters"] = CLASS_NAMES.Element) {
  const contentFilters = await createModelContentFilters(schemaProvider);
  const elementClassFullName: EC.FullClassNameDotNotation = elementClass;
  const hiddenClasses = contentFilters.filters[elementClass].createWhereClause("this");
  const selectGroupsSeparately = elementClass === CLASS_NAMES.Element;
  const hasChildren = { selector: getElementHasChildrenSelector(contentFilters) };
  const result = [
    {
      classFullName: elementClassFullName,
      conditions: [hiddenClasses, selectGroupsSeparately && "this.ECClassId IS NOT (BisCore.GroupInformationElement)"],
      selectProps: {
        hasChildren,
        supportsFiltering: true,
      },
    },
  ];

  if (selectGroupsSeparately) {
    result.push({
      classFullName: "BisCore.GroupInformationElement",
      conditions: [hiddenClasses],
      selectProps: {
        hasChildren,
        supportsFiltering: false,
      },
    });
  }

  return result;
}

/**
 * Builds the ECSQL expression for `hasChildren` so the tree shows an expander only when
 * expanding the element would reveal visible content. Regular elements expose direct
 * children, while sub-modeled elements expose their model's contents instead.
 * Groups expose direct children and members even when they also have a sub-model.
 */
function getElementHasChildrenSelector({ filters, modelConditions, hasContent }: ModelContentFilters) {
  // Nested elements and group members always use Element, even below a geometric root.
  const childCondition = filters[CLASS_NAMES.Element].createWhereClause("child");
  const children = `
    SELECT 1 FROM ${CLASS_NAMES.Element} child
    ${createWhereClause({ conditions: ["child.Parent.Id = this.ECInstanceId", childCondition] })}
  `;
  const members = `
    SELECT 1 FROM BisCore.ElementGroupsMembers rel
    JOIN ${CLASS_NAMES.Element} child ON child.ECInstanceId = rel.TargetECInstanceId
    ${createWhereClause({ conditions: ["rel.SourceECInstanceId = this.ECInstanceId", childCondition] })}
  `;
  const subModelContent = `
    SELECT 1 FROM ${CLASS_NAMES.Model} m
    ${createWhereClause({ conditions: ["m.ModeledElement.Id = this.ECInstanceId", ...modelConditions, hasContent] })}
  `;
  const isGroup = "this.ECClassId IS (BisCore.GroupInformationElement)";
  return `CASE
    WHEN this.ECClassId IS (${CLASS_NAMES.ISubModeledElement}) AND EXISTS (${subModelContent}) THEN 1
    WHEN ${isGroup} AND EXISTS (${members}) THEN 1
    WHEN (${isGroup} OR this.ECClassId IS NOT (${CLASS_NAMES.ISubModeledElement})) AND EXISTS (${children}) THEN 1
    ELSE 0
  END`;
}
