/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { ECSql } from "@itwin/presentation-shared";
import { CLASS_NAMES } from "../../../shared/internal/ClassNameDefinitions.js";
import { createWhereClause, getClassesByPerspective } from "../../../shared/internal/Utils.js";

import type { EC, ECSchemaProvider } from "@itwin/presentation-shared";

/**
 * Creates the ECSQL condition for partitions that promote a model's contents to its parent subject.
 * @internal
 */
export function createContentModelCondition(props: { partitionAlias: string }) {
  return `(
    json_extract(${props.partitionAlias}.JsonProperties, '$.PhysicalPartition.Model.Content') IS NOT NULL
    OR json_extract(${props.partitionAlias}.JsonProperties, '$.GraphicalPartition3d.Model.Content') IS NOT NULL
  )`;
}

/**
 * Builds the ECSQL conditions used to load elements and decide whether a subject or
 * sub-modeled element has children when the tree skips the model node.
 *
 * `modelConditions` excludes private models and models from hidden classes or schemas.
 * `hasContent` checks whether model `m` contains at least one element that would appear
 * in the tree. It uses the same class filters as the element queries so hidden elements
 * alone don't cause the parent to show an expander.
 * @internal
 */
export async function createModelContentFilters(schemaProvider: ECSchemaProvider) {
  const createFilter = async (baseClassName: EC.FullClassNameDotNotation) => ECSql.createHiddenClassesFilter({ schemaProvider, baseClassName });
  const [models, elements, information, drawing, spatial] = await Promise.all([
    createFilter(CLASS_NAMES.Model),
    createFilter(CLASS_NAMES.Element),
    createFilter(CLASS_NAMES.InformationContentElement),
    createFilter(CLASS_NAMES.GeometricElement2d),
    createFilter(CLASS_NAMES.GeometricElement3d),
  ]);
  const filters = {
    [CLASS_NAMES.Element]: elements,
    [CLASS_NAMES.InformationContentElement]: information,
    [CLASS_NAMES.GeometricElement2d]: drawing,
    [CLASS_NAMES.GeometricElement3d]: spatial,
  };
  const geometricModels = `${CLASS_NAMES.GeometricModel2d}, ${CLASS_NAMES.GeometricModel3d}`;
  // Each inner array describes one way element `e` can contribute a child of model `m`.
  // All conditions in a group must hold, but matching any one group is enough.
  // Non-geometric models show root elements. Geometric models show information content
  // directly and use root geometry of the matching dimension to populate category nodes.
  const content = [
    [`m.ECClassId IS NOT (${geometricModels})`, "e.Parent.Id IS NULL", elements.createWhereClause("e")],
    [`m.ECClassId IS (${geometricModels})`, `e.ECClassId IS (${CLASS_NAMES.InformationContentElement})`, information.createWhereClause("e")],
    ...(["2d", "3d"] as const).map((perspective) => {
      const { modelClass, elementClass } = getClassesByPerspective(perspective);
      return [`m.ECClassId IS (${modelClass})`, "e.Parent.Id IS NULL", `e.ECClassId IS (${elementClass})`, filters[elementClass].createWhereClause("e")];
    }),
  ];
  return {
    filters,
    modelConditions: ["NOT m.IsPrivate", models.createWhereClause("m")],
    hasContent: `EXISTS (
      SELECT 1 FROM ${CLASS_NAMES.Element} e
      ${createWhereClause({
        conditions: [
          "e.Model.Id = m.ECInstanceId",
          content.map((conditions) => `(${conditions.filter((condition) => condition !== "").join(" AND ")})`).join(" OR "),
        ],
      })}
    )`,
  };
}
