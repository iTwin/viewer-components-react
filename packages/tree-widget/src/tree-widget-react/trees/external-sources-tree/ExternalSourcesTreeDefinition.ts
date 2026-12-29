/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { Guid } from "@itwin/core-bentley";
import { createPredicateBasedHierarchyDefinition, HierarchyNode } from "@itwin/presentation-hierarchies";
import { createBisInstanceLabelSelectClauseFactory, ECSql } from "@itwin/presentation-shared";
import { CLASS_NAMES } from "../../shared/internal/ClassNameDefinitions.js";
import { createWhereClause } from "../../shared/internal/Utils.js";

import type { GuidString } from "@itwin/core-bentley";
import type {
  DefineGenericNodeChildHierarchyLevelProps,
  DefineHierarchyLevelProps,
  DefineInstanceNodeChildHierarchyLevelProps,
  DefineRootHierarchyLevelProps,
  HierarchyDefinition,
  HierarchyLevelDefinition,
  LimitingECSqlQueryExecutor,
  NodePostProcessor,
} from "@itwin/presentation-hierarchies";
import type { ECSchemaProvider, IInstanceLabelSelectClauseFactory } from "@itwin/presentation-shared";

interface ExternalSourcesTreeDefinitionProps {
  imodelAccess: ECSchemaProvider & LimitingECSqlQueryExecutor;
  componentId?: GuidString;
}

/** @internal */
export class ExternalSourcesTreeDefinition implements HierarchyDefinition {
  #impl: HierarchyDefinition;
  #imodelAccess: ExternalSourcesTreeDefinitionProps["imodelAccess"];
  #isSupported?: Promise<boolean>;
  #labelsFactory: IInstanceLabelSelectClauseFactory;
  #componentId: GuidString;
  #componentName: string;

  public constructor(props: ExternalSourcesTreeDefinitionProps) {
    this.#labelsFactory = createBisInstanceLabelSelectClauseFactory({ imodelAccess: props.imodelAccess });
    this.#impl = createPredicateBasedHierarchyDefinition({
      imodelAccess: props.imodelAccess,
      hierarchy: {
        rootNodes: async (requestProps) => this.createRootHierarchyLevelDefinition(requestProps),
        childNodes: [
          {
            parentInstancesNodePredicate: "BisCore.ExternalSourceGroup",
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) => this.createExternalSourcesGroupChildrenQuery(requestProps),
          },
          {
            parentInstancesNodePredicate: "BisCore.ExternalSource",
            definitions: async (requestProps: DefineInstanceNodeChildHierarchyLevelProps) => this.createExternalSourceChildrenQuery(requestProps),
          },
          {
            parentGenericNodePredicate: async ({ id }) => id === "ElementsNode",
            definitions: async (requestProps: DefineGenericNodeChildHierarchyLevelProps) => this.createElementsNodeChildrenQuery(requestProps),
          },
        ],
      },
    });
    this.#imodelAccess = props.imodelAccess;
    this.#componentId = props.componentId ?? Guid.createValue();
    this.#componentName = "ExternalSourcesTreeDefinition";
  }

  public postProcessNode: NodePostProcessor = async ({ node }) => {
    if (HierarchyNode.isClassGroupingNode(node)) {
      // `imageId` is assigned to instance nodes at query time, but grouping ones need to be handled during post-processing
      return { ...node, extendedData: { ...node.extendedData, imageId: "icon-ec-class" } };
    }
    return node;
  };

  public async defineHierarchyLevel(props: DefineHierarchyLevelProps) {
    if (this.#isSupported === undefined) {
      this.#isSupported = this.isSupported();
    }

    if ((await this.#isSupported) === false) {
      return [];
    }

    return this.#impl.defineHierarchyLevel(props);
  }

  private async createRootHierarchyLevelDefinition({
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: DefineRootHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    const clauses = await this.createExternalSourceClauses({ instanceFilter, createFilterClauses });

    // cspell:disable
    return [
      {
        fullClassName: "BisCore.ExternalSource",
        query: {
          ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: ECSql.createRawPropertyValueSelector("this", "ECClassId") },
                ecInstanceId: { selector: "this.ECInstanceId" },
                nodeLabel: {
                  selector: await this.createCompositeLabelSelectClause({
                    externalSourceAlias: "this",
                    repositoryLinkAlias: "rl",
                  }),
                },
                extendedData: {
                  imageId: "icon-document",
                },
                autoExpand: true,
                supportsFiltering: clauses.supportsFiltering,
              })}
            FROM ${clauses.from} this
            ${clauses.joins}
            JOIN BisCore.SynchronizationConfigSpecifiesRootSources scsrs ON scsrs.TargetECInstanceId = this.ECInstanceId
            LEFT JOIN BisCore.RepositoryLink rl ON rl.ECInstanceId = this.Repository.Id
            ${clauses.where}
          `,
        },
      },
    ];
    // cspell:enable
  }

  private async createExternalSourcesGroupChildrenQuery({
    parentNodeInstanceIds: groupIds,
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: DefineInstanceNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    const clauses = await this.createExternalSourceClauses({ instanceFilter, createFilterClauses });
    // cspell:disable
    return [
      {
        fullClassName: "BisCore.ExternalSource",
        query: {
          ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: "this.ECClassId" },
                ecInstanceId: { selector: "this.ECInstanceId" },
                nodeLabel: {
                  selector: await this.createCompositeLabelSelectClause({
                    externalSourceAlias: "this",
                    repositoryLinkAlias: "rl",
                  }),
                },
                extendedData: {
                  imageId: "icon-document",
                },
                supportsFiltering: clauses.supportsFiltering,
              })}
            FROM ${clauses.from} this
            JOIN BisCore.ExternalSourceGroupGroupsSources esggs ON esggs.TargetECInstanceId = this.ECInstanceId
            JOIN IdSet(?) groupIdSet ON esggs.SourceECInstanceId = groupIdSet.id
            LEFT JOIN BisCore.RepositoryLink rl ON rl.ECInstanceId = this.Repository.Id
            ${clauses.joins}
            ${clauses.where}
          `,
          bindings: [{ type: "idset", value: groupIds }],
        },
      },
    ];
    // cspell:enable
  }

  private async createExternalSourceChildrenQuery({
    parentNodeInstanceIds: sourceIds,
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: DefineInstanceNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    const clauses = await this.createExternalSourceClauses({ instanceFilter, createFilterClauses });
    return [
      {
        fullClassName: "BisCore.ExternalSource",
        query: {
          ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: "this.ECClassId" },
                ecInstanceId: { selector: "this.ECInstanceId" },
                nodeLabel: {
                  selector: await this.createCompositeLabelSelectClause({
                    externalSourceAlias: "this",
                    repositoryLinkAlias: "rl",
                  }),
                },
                extendedData: {
                  imageId: "icon-document",
                },
                supportsFiltering: clauses.supportsFiltering,
              })}
            FROM ${clauses.from} this
            JOIN BisCore.ExternalSourceAttachment esa ON esa.Attaches.Id = this.ECInstanceId
            JOIN IdSet(?) sourceIdSet ON sourceIdSet.id = esa.Parent.Id
            LEFT JOIN BisCore.RepositoryLink rl ON rl.ECInstanceId = this.Repository.Id
            ${clauses.joins}
            ${clauses.where}
          `,
          bindings: [{ type: "idset", value: sourceIds }],
        },
      },
      {
        node: {
          key: "ElementsNode",
          label: "Elements",
          extendedData: {
            sourceIds,
            imageId: "icon-ec-schema",
          },
          supportsFiltering: true,
          processingParams: {
            hideIfNoChildren: true,
          },
        },
      },
    ];
  }

  private async createExternalSourceClauses({
    instanceFilter,
    createFilterClauses,
  }: Pick<DefineHierarchyLevelProps, "instanceFilter" | "createFilterClauses">) {
    const [clauses, hiddenClasses] = await Promise.all([
      createFilterClauses({ filter: instanceFilter, contentClass: { fullName: "BisCore.ExternalSource", alias: "this" } }),
      ECSql.createHiddenClassesFilter({ schemaProvider: this.#imodelAccess, baseClassName: "BisCore.ExternalSource" }),
    ]);
    const childCondition = hiddenClasses.createWhereClause("child");
    return {
      ...clauses,
      where: createWhereClause({ conditions: [clauses.where, hiddenClasses.createWhereClause("this")] }),
      supportsFiltering: {
        selector: `
          IFNULL((
            SELECT 1 FROM (
              SELECT 1 FROM BisCore.ExternalSourceGroupGroupsSources rel
              JOIN BisCore.ExternalSource child ON child.ECInstanceId = rel.TargetECInstanceId
              ${createWhereClause({ conditions: ["rel.SourceECInstanceId = this.ECInstanceId", childCondition] })}
              UNION ALL
              SELECT 1 FROM BisCore.ExternalSourceAttachment attachment
              JOIN BisCore.ExternalSource child ON child.ECInstanceId = attachment.Attaches.Id
              ${createWhereClause({ conditions: ["attachment.Parent.Id = this.ECInstanceId", childCondition] })}
            )
            LIMIT 1
          ), 0)
        `,
      },
    };
  }

  private async createElementsNodeChildrenQuery({
    parentNode,
    instanceFilter,
    createSelectClause,
    createFilterClauses,
  }: DefineGenericNodeChildHierarchyLevelProps): Promise<HierarchyLevelDefinition> {
    const sourceIds: string[] = parentNode.extendedData?.sourceIds;
    const [instanceFilterClauses, hiddenClasses] = await Promise.all([
      createFilterClauses({ filter: instanceFilter, contentClass: { fullName: CLASS_NAMES.GeometricElement, alias: "this" } }),
      ECSql.createHiddenClassesFilter({ schemaProvider: this.#imodelAccess, baseClassName: CLASS_NAMES.GeometricElement }),
    ]);
    return [
      {
        fullClassName: CLASS_NAMES.GeometricElement,
        query: {
          ecsql: `
            SELECT
              ${await createSelectClause({
                ecClassId: { selector: "this.ECClassId" },
                ecInstanceId: { selector: "this.ECInstanceId" },
                nodeLabel: {
                  of: {
                    classAlias: "this",
                    className: CLASS_NAMES.GeometricElement,
                  },
                },
                extendedData: {
                  imageId: "icon-item",
                },
                grouping: { byClass: true },
                hasChildren: false,
              })}
            FROM ${instanceFilterClauses.from} this
            JOIN BisCore.ExternalSourceAspect esa ON esa.Element.Id = this.ECInstanceId
            JOIN IdSet(?) sourceIdSet ON sourceIdSet.id = esa.Source.Id
            ${instanceFilterClauses.joins}
            ${createWhereClause({ conditions: [instanceFilterClauses.where, hiddenClasses.createWhereClause("this")] })}
          `,
          bindings: [{ type: "idset", value: sourceIds }],
        },
      },
    ];
  }

  private async createCompositeLabelSelectClause({ externalSourceAlias, repositoryLinkAlias }: { externalSourceAlias: string; repositoryLinkAlias: string }) {
    return ECSql.createConcatenatedValueJsonSelector([
      {
        selector: `IIF(
          ${repositoryLinkAlias}.ECInstanceId IS NOT NULL,
          ${ECSql.createConcatenatedValueJsonSelector([
            {
              selector: await this.#labelsFactory.createSelectClause({
                classAlias: repositoryLinkAlias,
                className: "BisCore.RepositoryLink",
              }),
            },
            {
              type: "String",
              value: " - ",
            },
          ])},
          ''
        )`,
      },
      {
        selector: await this.#labelsFactory.createSelectClause({
          classAlias: externalSourceAlias,
          className: "BisCore.ExternalSource",
        }),
      },
    ]);
  }

  private async isSupported() {
    const query = `
      SELECT 1
      FROM ECDbMeta.ECSchemaDef
      ${createWhereClause({ conditions: ["Name = 'BisCore'", "VersionMajor > 1 OR (VersionMajor = 1 AND VersionMinor > 12)"] })}
    `;

    for await (const _row of this.#imodelAccess.createQueryReader(
      { ecsql: query },
      { restartToken: `${this.#componentName}/${this.#componentId}/is-external-source-supported` },
    )) {
      return true;
    }
    return false;
  }
}
