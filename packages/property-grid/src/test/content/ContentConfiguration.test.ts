/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { beforeEach, describe, expect, it, vi } from "vitest";
import * as content from "@itwin/presentation-content";
import { createResolvedContentConfigurationGetter, mergeContentConfigurations } from "../../property-grid-react/content/ContentConfiguration.js";
import { PropertyGridManager } from "../../property-grid-react/PropertyGridManager.js";

import type { ContentConfiguration } from "@itwin/presentation-content";
import type { IInstanceLabelSelectClauseFactory } from "@itwin/presentation-shared";
import type { ContentIModelAccess } from "../../property-grid-react/content/ContentConfiguration.js";

type DescriptorTransformer = NonNullable<ContentConfiguration["descriptorTransformers"]>[number];
type IModelFieldsProvider = NonNullable<ContentConfiguration["imodelFieldsProviders"]>[number];

vi.mock("@itwin/presentation-content", async (importOriginal) => {
  const actual = await importOriginal<typeof content>();
  return { ...actual, createIModelContentConfiguration: vi.fn() };
});

const defaultTransformer = { transform: async () => {} } as DescriptorTransformer;
const defaultProvider = { id: "default_v1", getContribution: async () => undefined } satisfies IModelFieldsProvider;
const defaultLabelsFactory = { createSelectClause: async () => "default" } as IInstanceLabelSelectClauseFactory;

describe("mergeContentConfigurations", () => {
  it("appends custom providers and transformers to the base ones and replaces labels factory", () => {
    const customTransformer = { transform: async () => {} } as DescriptorTransformer;
    const customProvider = { id: "custom_v1", getContribution: async () => undefined } satisfies IModelFieldsProvider;
    const customLabelsFactory = { createSelectClause: async () => "custom" } as IInstanceLabelSelectClauseFactory;
    const base = { imodelFieldsProviders: [defaultProvider], descriptorTransformers: [defaultTransformer], labelsFactory: defaultLabelsFactory };
    expect(mergeContentConfigurations(base, { imodelFieldsProviders: [customProvider], descriptorTransformers: [customTransformer] })).toEqual({
      imodelFieldsProviders: [defaultProvider, customProvider],
      externalFieldsProviders: [],
      descriptorTransformers: [defaultTransformer, customTransformer],
      labelsFactory: defaultLabelsFactory,
    });
    expect(mergeContentConfigurations(base, { labelsFactory: customLabelsFactory }).labelsFactory).toBe(customLabelsFactory);
  });
});

describe("createResolvedContentConfigurationGetter", () => {
  const defaultConfiguration: ContentConfiguration = { descriptorTransformers: [defaultTransformer] };
  const imodelAccess = {} as ContentIModelAccess;

  beforeEach(() => {
    vi.spyOn(PropertyGridManager, "translate").mockImplementation((key) => key);
    vi.mocked(content.createIModelContentConfiguration).mockReset().mockResolvedValue(defaultConfiguration);
  });

  it("creates default configuration with localized category labels once", async () => {
    vi.spyOn(PropertyGridManager, "translate").mockImplementation((key) => `localized ${key}`);
    const getConfiguration = createResolvedContentConfigurationGetter({ imodelAccess });
    const configuration = await getConfiguration();
    expect(configuration).toEqual({ ...defaultConfiguration, labelsFactory: expect.anything() });
    expect(await getConfiguration()).toBe(configuration);
    expect(content.createIModelContentConfiguration).toHaveBeenCalledExactlyOnceWith({
      imodelAccess,
      localizedStrings: {
        sourceInformation: "localized content.bis-core.source-information",
        modelSource: "localized content.bis-core.model-source",
        secondarySources: "localized content.bis-core.secondary-sources",
        documentLink: "localized content.bis-core.document-link",
      },
    });
  });

  it("extends default configuration with the custom one", async () => {
    const customProvider = { id: "custom_v1", getContribution: async () => undefined } satisfies IModelFieldsProvider;
    const getConfiguration = createResolvedContentConfigurationGetter({
      imodelAccess,
      getContentConfiguration: async ({ extendDefaultConfiguration }) => extendDefaultConfiguration({ imodelFieldsProviders: [customProvider] }),
    });
    expect(await getConfiguration()).toEqual({
      imodelFieldsProviders: [customProvider],
      externalFieldsProviders: [],
      descriptorTransformers: [defaultTransformer],
      labelsFactory: expect.anything(),
    });
  });

  it("uses custom configuration without creating the default one", async () => {
    const customConfiguration: ContentConfiguration = { labelsFactory: defaultLabelsFactory };
    const getConfiguration = createResolvedContentConfigurationGetter({ imodelAccess, getContentConfiguration: async () => customConfiguration });
    expect(await getConfiguration()).toEqual(customConfiguration);
    expect((await getConfiguration()).labelsFactory).toBe(defaultLabelsFactory);
    expect(content.createIModelContentConfiguration).not.toHaveBeenCalled();
  });

  it("creates configuration again after a failure", async () => {
    vi.mocked(content.createIModelContentConfiguration).mockRejectedValueOnce(new Error("failed"));
    const getConfiguration = createResolvedContentConfigurationGetter({ imodelAccess });
    await expect(getConfiguration()).rejects.toThrow("failed");
    expect(await getConfiguration()).toMatchObject(defaultConfiguration);
  });
});
