/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import {
  createDefaultValueFormatter,
  formatConcatenatedValue,
  getClass,
  normalizeFullClassName,
  parseFullClassName,
  parseInstanceLabel,
} from "@itwin/presentation-shared";
import { PropertyGridManager } from "../PropertyGridManager.js";

import type { Content } from "@itwin/presentation-content-react";
import type { DeepReadonly, IInstanceLabelSelectClauseFactory, InstanceKey } from "@itwin/presentation-shared";
import type { ContentIModelAccess } from "./ContentConfiguration.js";

/**
 * Label and class label of the instances whose properties are shown, as shown in the property grid header.
 * @internal
 */
export interface InstanceInfo {
  label: string;
  className: string;
}

const valueFormatter = createDefaultValueFormatter();

/**
 * Loads the label and class label of the instances content is loaded for: instance label and class label of a single
 * instance, or "Multiple items" and class label of their common class, if any, for multiple instances.
 * @internal
 */
export async function loadInstanceInfo(props: {
  content: Content;
  imodelAccess: ContentIModelAccess;
  labelsFactory: IInstanceLabelSelectClauseFactory;
}): Promise<InstanceInfo> {
  const { content, imodelAccess } = props;
  const classNames = [...new Set(content.items.map((item) => normalizeFullClassName(item.primaryKey.className)))];
  const className = classNames.length === 1 ? await getClassLabel(imodelAccess, classNames[0]) : "";
  if (content.items.length !== 1) {
    return { label: content.items.length === 0 ? "" : PropertyGridManager.translate("content.multiple-items"), className };
  }
  return { label: await loadInstanceLabel({ ...props, key: content.items[0].primaryKey }), className };
}

async function getClassLabel(imodelAccess: ContentIModelAccess, className: ReturnType<typeof normalizeFullClassName>) {
  const ecClass = await getClass(imodelAccess, className);
  return ecClass.label ?? ecClass.name;
}

async function loadInstanceLabel(props: {
  key: DeepReadonly<InstanceKey>;
  imodelAccess: ContentIModelAccess;
  labelsFactory: IInstanceLabelSelectClauseFactory;
}) {
  const { key, imodelAccess, labelsFactory } = props;
  const className = normalizeFullClassName(key.className);
  const { schemaName, className: classNameWithoutSchema } = parseFullClassName(className);
  const labelClause = await labelsFactory.createSelectClause({ classAlias: "this", className });
  const reader = imodelAccess.createQueryReader(
    {
      ecsql: `SELECT ${labelClause} AS label FROM [${schemaName}].[${classNameWithoutSchema}] AS this WHERE this.ECInstanceId = ?`,
      bindings: [{ type: "id", value: key.id }],
    },
    { rowFormat: "ECSqlPropertyNames" },
  );
  for await (const row of reader) {
    return formatConcatenatedValue({ value: parseInstanceLabel(row.label), valueFormatter });
  }
  return "";
}
