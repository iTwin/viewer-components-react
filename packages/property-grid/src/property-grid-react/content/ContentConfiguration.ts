/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { createIModelContentConfiguration } from "@itwin/presentation-content";
import { createIModelInstanceLabelSelectClauseFactory } from "@itwin/presentation-shared";
import { PropertyGridManager } from "../PropertyGridManager.js";

import type { ContentConfiguration } from "@itwin/presentation-content";
import type { ECSchemaProvider, ECSqlQueryExecutor } from "@itwin/presentation-shared";

/** @internal */
export type ContentIModelAccess = ECSqlQueryExecutor & ECSchemaProvider;

/**
 * Props for `getContentConfiguration` callback.
 * @beta
 */
export interface GetContentConfigurationProps {
  /** Access to the iModel's schemas and ECSQL queries. */
  imodelAccess: ECSqlQueryExecutor & ECSchemaProvider;
  /**
   * Creates the default configuration and merges the given one into it: fields providers and descriptor transformers
   * are appended to the default ones, and `labelsFactory` replaces the default one.
   */
  extendDefaultConfiguration: (custom: ContentConfiguration) => Promise<ContentConfiguration>;
}

/** @internal */
export type GetContentConfiguration = (props: GetContentConfigurationProps) => Promise<ContentConfiguration>;

/**
 * Content configuration with the labels factory always set.
 * @internal
 */
export type ResolvedContentConfiguration = ContentConfiguration & Required<Pick<ContentConfiguration, "labelsFactory">>;

/**
 * Returns the content configuration of an iModel, with the labels factory always set.
 * @internal
 */
export type ResolvedContentConfigurationGetter = () => Promise<ResolvedContentConfiguration>;

/**
 * Creates a getter of the content configuration of the given iModel. The configuration is created once, when first
 * requested, and shared by everything that needs it: content loading and labels shown outside of content.
 *
 * The labels factory is always set - to the one content is loaded with by default, if the configuration has none -
 * so that labels shown outside of content (in the header and the element list) are created the same way as the ones
 * in content.
 * @internal
 */
export function createResolvedContentConfigurationGetter(props: {
  imodelAccess: ContentIModelAccess;
  getContentConfiguration?: GetContentConfiguration;
}): ResolvedContentConfigurationGetter {
  const { imodelAccess, getContentConfiguration } = props;
  const create = async (): Promise<ResolvedContentConfiguration> => {
    const createDefault = async () => createIModelContentConfiguration({ imodelAccess, localizedStrings: getLocalizedStrings() });
    const configuration = getContentConfiguration
      ? await getContentConfiguration({
          imodelAccess,
          extendDefaultConfiguration: async (custom) => mergeContentConfigurations(await createDefault(), custom),
        })
      : await createDefault();
    return { ...configuration, labelsFactory: configuration.labelsFactory ?? createIModelInstanceLabelSelectClauseFactory({ imodelAccess }) };
  };
  let cached: Promise<ResolvedContentConfiguration> | undefined;
  return async () => {
    if (!cached) {
      cached = create();
      // don't keep a failed configuration, so that the next load tries again
      cached.catch(() => (cached = undefined));
    }
    return cached;
  };
}

/**
 * Appends fields providers and descriptor transformers of `custom` to the ones of `base`. Their run order is
 * defined by their priorities, so appending is enough. `labelsFactory` of `custom` replaces the one of `base`.
 * @internal
 */
export function mergeContentConfigurations(base: ContentConfiguration, custom: ContentConfiguration): ContentConfiguration {
  const labelsFactory = custom.labelsFactory ?? base.labelsFactory;
  return {
    imodelFieldsProviders: [...(base.imodelFieldsProviders ?? []), ...(custom.imodelFieldsProviders ?? [])],
    externalFieldsProviders: [...(base.externalFieldsProviders ?? []), ...(custom.externalFieldsProviders ?? [])],
    descriptorTransformers: [...(base.descriptorTransformers ?? []), ...(custom.descriptorTransformers ?? [])],
    ...(labelsFactory ? { labelsFactory } : {}),
  };
}

/** Labels of categories that the default configuration's BisCore fields providers create. */
function getLocalizedStrings() {
  return {
    sourceInformation: PropertyGridManager.translate("content.bis-core.source-information"),
    modelSource: PropertyGridManager.translate("content.bis-core.model-source"),
    secondarySources: PropertyGridManager.translate("content.bis-core.secondary-sources"),
    documentLink: PropertyGridManager.translate("content.bis-core.document-link"),
  };
}
