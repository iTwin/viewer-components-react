/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { assert, Guid } from "@itwin/core-bentley";
import { ECSql } from "@itwin/presentation-shared";
import { CLASS_NAMES } from "../../../shared/internal/ClassNameDefinitions.js";
import { isBeSqliteInterruptError } from "../../../shared/internal/hooks/UseErrorState.js";
import { createWhereClause, getOrCreate } from "../../../shared/internal/Utils.js";
import { createContentModelCondition, createModelContentFilters } from "./IModelContentTreeFilters.js";

import type { GuidString, Id64Array, Id64Set, Id64String } from "@itwin/core-bentley";
import type { LimitingECSqlQueryExecutor } from "@itwin/presentation-hierarchies";
import type { ECSchemaProvider } from "@itwin/presentation-shared";
import type { ModelId, SubjectId } from "../../../shared/internal/Types.js";

interface SubjectInfo {
  parentSubjectId: Id64String | undefined;
  hideInHierarchy: boolean;
  childSubjectIds: Id64Set;
  childModelIds: Id64Set;
}

interface ModelInfo {
  categoryIds: Id64Set;
}

/** @internal */
export class IModelContentTreeIdsProvider {
  #subjectInfos: Promise<Map<SubjectId, SubjectInfo>> | undefined;
  #parentSubjectIds: Promise<Id64Array> | undefined; // the list should contain a subject id if its node should be shown as having children
  #modelInfos: Promise<Map<ModelId, ModelInfo>> | undefined;
  #imodelAccess: LimitingECSqlQueryExecutor & ECSchemaProvider;
  #componentId: GuidString;
  #componentName: string;

  constructor(imodelAccess: LimitingECSqlQueryExecutor & ECSchemaProvider, componentId?: GuidString) {
    this.#imodelAccess = imodelAccess;
    this.#componentId = componentId ?? Guid.createValue();
    this.#componentName = "IModelContentTreeIdsProvider";
  }

  private async *querySubjects(modelConditions: string[]): AsyncIterableIterator<{
    id: SubjectId;
    parentId?: SubjectId;
    targetPartitionId?: ModelId;
    hideInHierarchy: boolean;
  }> {
    try {
      const subjectsQuery = `
        SELECT
          s.ECInstanceId id,
          s.Parent.Id parentId,
          (
            SELECT m.ECInstanceId
            FROM ${CLASS_NAMES.Model} m
            JOIN ${CLASS_NAMES.InformationPartitionElement} p ON p.ECInstanceId = m.ModeledElement.Id
            ${createWhereClause({ conditions: ["m.ECInstanceId = HexToId(json_extract(s.JsonProperties, '$.Subject.Model.TargetPartition'))", ...modelConditions] })}
          ) targetPartitionId,
          CASE
            WHEN (
              json_extract(s.JsonProperties, '$.Subject.Job.Bridge') IS NOT NULL
              OR json_extract(s.JsonProperties, '$.Subject.Model.Type') = 'Hierarchy'
            ) THEN 1
            ELSE 0
          END hideInHierarchy
        FROM ${CLASS_NAMES.Subject} s
      `;
      for await (const row of this.#imodelAccess.createQueryReader(
        { ecsql: subjectsQuery },
        { rowFormat: "ECSqlPropertyNames", limit: "unbounded", restartToken: `${this.#componentName}/${this.#componentId}/subjects` },
      )) {
        yield { id: row.id, parentId: row.parentId, targetPartitionId: row.targetPartitionId, hideInHierarchy: !!row.hideInHierarchy };
      }
    } catch (error) {
      if (!isBeSqliteInterruptError(error)) {
        throw error;
      }
    }
  }

  private async *queryModels(modelConditions: string[]): AsyncIterableIterator<{ id: ModelId; parentId: SubjectId }> {
    try {
      const modelsQuery = `
        SELECT p.ECInstanceId id, p.Parent.Id parentId
        FROM ${CLASS_NAMES.InformationPartitionElement} p
        INNER JOIN ${CLASS_NAMES.Model} m ON m.ModeledElement.Id = p.ECInstanceId
        ${createWhereClause({ conditions: modelConditions })}
      `;
      for await (const row of this.#imodelAccess.createQueryReader(
        { ecsql: modelsQuery },
        { rowFormat: "ECSqlPropertyNames", limit: "unbounded", restartToken: `${this.#componentName}/${this.#componentId}/models` },
      )) {
        yield { id: row.id, parentId: row.parentId };
      }
    } catch (error) {
      if (!isBeSqliteInterruptError(error)) {
        throw error;
      }
    }
  }

  private async getSubjectInfos() {
    this.#subjectInfos ??= (async () => {
      const { modelConditions, hasContent } = await createModelContentFilters(this.#imodelAccess);
      const partitionConditions = [...modelConditions, `NOT ${createContentModelCondition({ partitionAlias: "p" })} OR ${hasContent}`];
      const [subjectInfos, targetPartitionSubjects] = await Promise.all([
        (async () => {
          const result = new Map<SubjectId, SubjectInfo>();
          for await (const subject of this.querySubjects(partitionConditions)) {
            const subjectInfo: SubjectInfo = {
              parentSubjectId: subject.parentId,
              hideInHierarchy: subject.hideInHierarchy,
              childSubjectIds: new Set(),
              childModelIds: new Set(),
            };
            if (subject.targetPartitionId) {
              subjectInfo.childModelIds.add(subject.targetPartitionId);
            }
            result.set(subject.id, subjectInfo);
          }
          return result;
        })(),
        (async () => {
          const result = new Map<ModelId, Set<SubjectId>>();
          for await (const model of this.queryModels(partitionConditions)) {
            const set = getOrCreate({ map: result, key: model.id, createFunc: () => new Set<SubjectId>() });
            set.add(model.parentId);
          }
          return result;
        })(),
      ]);

      for (const [subjectId, { parentSubjectId }] of subjectInfos) {
        if (parentSubjectId) {
          const parentSubjectInfo = subjectInfos.get(parentSubjectId);
          assert(!!parentSubjectInfo);
          parentSubjectInfo.childSubjectIds.add(subjectId);
        }
      }

      for (const [partitionId, subjectIds] of targetPartitionSubjects) {
        for (const subjectId of subjectIds) {
          const subjectInfo = subjectInfos.get(subjectId);
          assert(!!subjectInfo);
          subjectInfo.childModelIds.add(partitionId);
        }
      }

      return subjectInfos;
    })();
    return this.#subjectInfos;
  }

  /** Returns IDs of subjects with a model or a visible child subject, including promoted children. */
  public async getParentSubjectIds(): Promise<Id64Array> {
    this.#parentSubjectIds ??= (async () => {
      const subjectInfos = await this.getSubjectInfos();
      const parentSubjectIds = new Set<SubjectId>();
      for (const [subjectId, subjectInfo] of subjectInfos) {
        if (subjectInfo.childModelIds.size) {
          parentSubjectIds.add(subjectId);
        } else if (subjectInfo.hideInHierarchy) {
          continue;
        }
        // A visible subject (or a promoted model) is a child of the first visible ancestor.
        let parentId = subjectInfo.parentSubjectId;
        while (parentId) {
          parentSubjectIds.add(parentId);
          const parent = subjectInfos.get(parentId);
          parentId = parent?.hideInHierarchy ? parent.parentSubjectId : undefined;
        }
      }
      return [...parentSubjectIds];
    })();
    return this.#parentSubjectIds;
  }

  /**
   * Returns child subjects of the specified parent subjects as they're displayed in the hierarchy - taking into
   * account `hideInHierarchy` flag.
   */
  public async getChildSubjectIds(parentSubjectIds: Id64Array): Promise<Id64Array> {
    const childSubjectIds = new Array<SubjectId>();
    const subjectInfos = await this.getSubjectInfos();
    parentSubjectIds.forEach((subjectId) => {
      forEachChildSubject(subjectInfos, subjectId, (childSubjectId, childSubjectInfo) => {
        if (!childSubjectInfo.hideInHierarchy) {
          childSubjectIds.push(childSubjectId);
          return "break";
        }
        return "continue";
      });
    });
    return childSubjectIds;
  }

  /** Returns ECInstanceIDs of Models under specific parent Subjects as they are displayed in the hierarchy. */
  public async getChildSubjectModelIds(parentSubjectIds: Id64Array): Promise<Id64Array> {
    const subjectInfos = await this.getSubjectInfos();

    const hiddenSubjectIds = new Array<SubjectId>();
    for (const subjectId of parentSubjectIds) {
      forEachChildSubject(subjectInfos, subjectId, (childSubjectId, childSubjectInfo) => {
        if (childSubjectInfo.hideInHierarchy) {
          hiddenSubjectIds.push(childSubjectId);
          return "continue";
        }
        return "break";
      });
    }

    const modelIds = new Array<ModelId>();
    const addModelsForExistingSubject = (subjectId: Id64String) => {
      const subjectInfo = subjectInfos.get(subjectId);
      if (!subjectInfo) {
        return;
      }
      for (const modelId of subjectInfo.childModelIds) {
        modelIds.push(modelId);
      }
    };

    for (const subjectId of parentSubjectIds) {
      addModelsForExistingSubject(subjectId);
    }

    for (const subjectId of hiddenSubjectIds) {
      addModelsForExistingSubject(subjectId);
    }
    return modelIds;
  }

  private async *queryModelCategories(): AsyncIterableIterator<{ modelId: Id64String; categoryId: Id64String }> {
    try {
      const queries = await Promise.all(
        [CLASS_NAMES.GeometricElement3d, CLASS_NAMES.GeometricElement2d].map(async (elementClass) => {
          const filter = await ECSql.createHiddenClassesFilter({ schemaProvider: this.#imodelAccess, baseClassName: elementClass });
          return `
            SELECT e.Model.Id modelId, e.Category.Id categoryId
            FROM ${elementClass} e
            ${createWhereClause({ conditions: ["e.Parent.Id IS NULL", filter.createWhereClause("e")] })}
            GROUP BY e.Model.Id, e.Category.Id
          `;
        }),
      );
      for await (const row of this.#imodelAccess.createQueryReader(
        { ecsql: queries.join(" UNION ALL ") },
        { rowFormat: "ECSqlPropertyNames", limit: "unbounded", restartToken: `${this.#componentName}/${this.#componentId}/model-categories` },
      )) {
        yield { modelId: row.modelId, categoryId: row.categoryId };
      }
    } catch (error) {
      if (!isBeSqliteInterruptError(error)) {
        throw error;
      }
    }
  }

  private async getModelInfos() {
    this.#modelInfos ??= (async () => {
      const modelInfos = new Map<ModelId, { categoryIds: Id64Set; elementCount: number }>();
      for await (const { modelId, categoryId } of this.queryModelCategories()) {
        const entry = modelInfos.get(modelId);
        if (entry) {
          entry.categoryIds.add(categoryId);
        } else {
          modelInfos.set(modelId, { categoryIds: new Set([categoryId]), elementCount: 0 });
        }
      }
      return modelInfos;
    })();
    return this.#modelInfos;
  }

  public async getModelCategoryIds(modelIds: Id64Array): Promise<Id64Array> {
    const modelInfos = await this.getModelInfos();
    return modelIds.map((modelId) => modelInfos.get(modelId)?.categoryIds).flatMap((categories) => (categories ? [...categories] : []));
  }
}

function forEachChildSubject(
  subjectInfos: Map<SubjectId, SubjectInfo>,
  parentSubject: SubjectId | SubjectInfo,
  cb: (childSubjectId: Id64String, childSubjectInfo: SubjectInfo) => "break" | "continue",
) {
  const parentSubjectInfo = typeof parentSubject === "string" ? subjectInfos.get(parentSubject) : parentSubject;
  if (!parentSubjectInfo) {
    return;
  }
  for (const childSubjectId of parentSubjectInfo.childSubjectIds) {
    const childSubjectInfo = subjectInfos.get(childSubjectId)!;
    if (cb(childSubjectId, childSubjectInfo) === "break") {
      continue;
    }
    forEachChildSubject(subjectInfos, childSubjectInfo, cb);
  }
}
