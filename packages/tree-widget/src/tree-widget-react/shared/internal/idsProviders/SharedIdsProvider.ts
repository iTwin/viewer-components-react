/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { EMPTY, forkJoin, from, map, mergeMap, of, reduce } from "rxjs";
import { Guid } from "@itwin/core-bentley";
import { createSharedIdsProvider as createTreeDefinitionsSharedIdsProvider } from "@itwin/presentation-tree-definitions";
import { fromWithRelease, toObservable, toVoidPromise } from "../Rxjs.js";
import { ChildrenTree, extendObject, getOrCreate } from "../Utils.js";
import { CategoriesContainingParentElementsProvider } from "./CategoriesContainingParentElementsProvider.js";
import { ChildElementsProvider } from "./ChildElementsProvider.js";
import { DescendantsCountProvider } from "./DescendantsCountProvider.js";
import { ModelsAndCategoriesProvider } from "./ModelsAndCategoriesProvider.js";
import { loadSubModeledElements } from "./SubModeledElementsProvider.js";

import type { Observable } from "rxjs";
import type { Id64Set, Id64String } from "@itwin/core-bentley";
import type { LimitingECSqlQueryExecutor } from "@itwin/presentation-hierarchies";
import type { EC, ECSchemaProvider, Props, Subscribable } from "@itwin/presentation-shared";
import type { SharedIdsProvider as TreeDefinitionsSharedIdsProvider } from "@itwin/presentation-tree-definitions";
import type { CategoryId, ElementId, ModelId, SubCategoryId } from "../Types.js";
import type { ParentElementsPath } from "../Utils.js";
import type { ModelInfo } from "./ModelsAndCategoriesProvider.js";
import type { SubModeledElementsData } from "./SubModeledElementsProvider.js";

type ElementModelCategoriesData = ReturnType<TreeDefinitionsSharedIdsProvider["models"]["getData"]> extends Subscribable<infer TData> ? TData : never;

interface ModelCategories {
  allCategories: Set<CategoryId>;
  categoriesOfTopMostElements: Set<CategoryId>;
}

interface CategoriesOfElementsInfo {
  modelCategories: Map<ModelId, ModelCategories>;
  allCategoriesOfTopMostElements: Set<CategoryId>;
}

/** @internal */
export interface SharedIdsProviderProps {
  imodelAccess: ECSchemaProvider & LimitingECSqlQueryExecutor;
  elementClassName: EC.FullClassNameDotNotation;
  excludedElementClassNames?: ReadonlyArray<EC.FullClassNameDotNotation>;
  /** Perspective of models and categories returned by `models.getAllModelsOfPerspective` and `categories.getAllCategoriesOfPerspective`. */
  perspective: "2d" | "3d";
}

type TreeDefinitionsSharedIdsProviderBase = TreeDefinitionsSharedIdsProvider<ElementModelCategoriesData, SubModeledElementsData>;

/**
 * Provides model, category, sub-category and element IDs shared by tree specific ids providers and visibility handlers.
 *
 * Extends `@itwin/presentation-tree-definitions` shared ids provider with additional data required by tree widget.
 * @internal
 */
export interface SharedIdsProvider extends TreeDefinitionsSharedIdsProviderBase {
  readonly models: TreeDefinitionsSharedIdsProviderBase["models"] & {
    /** Starts loading model and category data, if it's not loaded yet. */
    preloadData(): Promise<void>;
    /** Emits a stream of models (excluding sub-models) that contain top-most elements of the specified category. */
    getCategoryTopMostElementModels(props: { categoryId: Id64String }): Observable<ModelId>;
    /**
     * Returns non-private and non-template models of the provider's perspective (`2d` or `3d`).
     *
     * When model data is loaded, returns only models that contain elements. Otherwise, returns all models (including ones
     * without elements) using a cheap query that doesn't trigger loading model data.
     */
    getAllModelsOfPerspective(): Observable<Array<ModelInfo>>;
  };
  readonly subModeledElements: TreeDefinitionsSharedIdsProviderBase["subModeledElements"] & {
    /** Starts loading sub-modeled elements data, if it's not loaded yet. */
    preloadData(): Promise<void>;
    /** Returns whether the specified model contains sub-modeled elements. */
    hasSubModels(props: { modelId: Id64String }): Observable<boolean>;
    /** Returns sub-models of the specified element, models and/or categories. */
    getSubModels(
      props:
        | { elementId: Id64String }
        | { modelIds: Id64Set; categoryIds?: undefined }
        | { categoryIds: Id64Set; modelIds?: undefined }
        | { modelIds: Id64Set; categoryIds: Id64Set; parentElementsPath: ParentElementsPath },
    ): Observable<Id64String>;
  };
  readonly categories: TreeDefinitionsSharedIdsProviderBase["categories"] & {
    /** Returns categories of elements in the specified model, including categories of elements of excluded classes. */
    getCategoriesOfElements(props: { modelId: Id64String; includeOnlyIfCategoryOfTopMostElement?: boolean }): Observable<Id64Set>;
    /** Returns whether the specified category contains elements that have child elements. */
    hasParentElements(props: { categoryId: Id64String }): Observable<boolean>;
    /** Returns categories of top-most elements, including categories of elements of excluded classes. */
    getAllCategoriesOfTopMostElements(): Observable<ReadonlySet<CategoryId>>;
    /**
     * Returns categories of the provider's perspective (`2d` or `3d`).
     *
     * When category data is loaded, returns only categories that contain elements. Otherwise, returns all categories (including
     * ones without elements) using a cheap query that doesn't trigger loading category data.
     */
    getAllCategoriesOfPerspective(): Observable<ReadonlySet<CategoryId>>;
  };
  readonly subCategories: TreeDefinitionsSharedIdsProviderBase["subCategories"] & {
    /** Returns sub-categories of the specified category. */
    getSubCategories(props: { categoryId: Id64String }): Observable<Array<SubCategoryId>>;
  };
  /** Element lookups. */
  readonly elements: {
    /** Returns whether elements may have children that are of excluded classes. */
    canHaveHiddenChildren(): boolean;
    getDescendantsCounts(props: Props<DescendantsCountProvider["getDescendantsCounts"]>): ReturnType<DescendantsCountProvider["getDescendantsCounts"]>;
    getChildElements(props: Props<ChildElementsProvider["getChildElements"]>): ReturnType<ChildElementsProvider["getChildElements"]>;
  };
}

/**
 * Model, category, sub-category and element lookups of `SharedIdsProvider`, exposed by tree specific ids providers.
 * @internal
 */
export type SharedIdsLookups = Pick<SharedIdsProvider, "models" | "subModeledElements" | "categories" | "subCategories" | "elements">;

type PartialSharedIdsLookups = { readonly [TKey in keyof SharedIdsLookups]?: Partial<SharedIdsLookups[TKey]> };

/**
 * Returns lookups of the given `SharedIdsProvider`, to be exposed by tree specific ids providers.
 *
 * `@itwin/presentation-tree-definitions` tree ids providers expose narrowed versions of some of these lookups. They're
 * layered on top of the shared ones, so that any tree specific behavior they add is kept.
 * @internal
 */
export function getSharedIdsLookups({
  sharedIdsProvider,
  treeIdsProvider,
}: {
  sharedIdsProvider: SharedIdsProvider;
  /** A tree specific ids provider, which may expose some or none of the lookups (`object &` allows the latter). */
  treeIdsProvider: object & PartialSharedIdsLookups;
}): SharedIdsLookups {
  const { models, subModeledElements, categories, subCategories, elements } = sharedIdsProvider;
  const sharedLookups: SharedIdsLookups = { models, subModeledElements, categories, subCategories, elements };
  const treeLookups: PartialSharedIdsLookups = treeIdsProvider;
  const getLookup = <TKey extends keyof SharedIdsLookups>(key: TKey) => overrideObject<SharedIdsLookups[TKey]>(sharedLookups[key], treeLookups[key]);
  return {
    models: getLookup("models"),
    subModeledElements: getLookup("subModeledElements"),
    categories: getLookup("categories"),
    subCategories: getLookup("subCategories"),
    elements: getLookup("elements"),
  };
}

/** Returns `base` with properties of `overrides` taking precedence, keeping getters (e.g. `state`) of both live. */
function overrideObject<T extends object>(base: T, overrides: Partial<T> | undefined): T {
  if (overrides === undefined || overrides === base) {
    return base;
  }
  // the spread only provides the type - all its properties are replaced by the descriptors
  return Object.defineProperties({ ...base }, { ...Object.getOwnPropertyDescriptors(base), ...Object.getOwnPropertyDescriptors(overrides) });
}

/**
 * Creates `SharedIdsProvider`. Data is loaded, cached and tracked by `@itwin/presentation-tree-definitions` shared ids provider.
 * @internal
 */
export function createSharedIdsProvider(props: SharedIdsProviderProps): SharedIdsProvider {
  const { imodelAccess, elementClassName, excludedElementClassNames, perspective } = props;
  const componentId = Guid.createValue();
  const descendantsCountProvider = new DescendantsCountProvider({ elementClassName, componentId, queryExecutor: imodelAccess });
  const childElementsProvider = new ChildElementsProvider({ elementClassName, componentId, queryExecutor: imodelAccess });
  const modelsAndCategoriesProvider = new ModelsAndCategoriesProvider({ componentId, queryExecutor: imodelAccess, perspective });
  const categoriesContainingParentElementsProvider = new CategoriesContainingParentElementsProvider({
    elementClassName,
    componentId,
    queryExecutor: imodelAccess,
  });

  const treeDefinitionsSharedIdsProvider: TreeDefinitionsSharedIdsProviderBase = createTreeDefinitionsSharedIdsProvider({
    imodelAccess,
    elementClassName,
    excludedElementClassNames,
    loadDataOverrides: {
      loadSubModeledElements: () =>
        loadSubModeledElements({
          queryExecutor: imodelAccess,
          componentId,
          elementClassName,
          getNonEmptyModelIds: () => toObservable(treeDefinitionsSharedIdsProvider.models.getAllModels()),
        }),
    },
  });
  const { models, subModeledElements, categories, subCategories } = treeDefinitionsSharedIdsProvider;

  const getElementModelCategories = () => toObservable(models.getData());
  const getModeledElementsInfo = () => toObservable(subModeledElements.getData());

  // Keyed by data object, so that subscribers still go through (batched) `models.getData()`, but the mapping is computed only once.
  const categoriesOfElementsInfoCache = new WeakMap<ElementModelCategoriesData, CategoriesOfElementsInfo>();
  function getCategoriesOfElementsInfo(): Observable<CategoriesOfElementsInfo> {
    return getElementModelCategories().pipe(
      map((data) => {
        let categoriesOfElementsInfo = categoriesOfElementsInfoCache.get(data);
        if (!categoriesOfElementsInfo) {
          categoriesOfElementsInfo = createCategoriesOfElementsInfo(data.categoryModelsInfo);
          categoriesOfElementsInfoCache.set(data, categoriesOfElementsInfo);
        }
        return categoriesOfElementsInfo;
      }),
    );
  }

  function getCategoriesOfElements({
    modelId,
    includeOnlyIfCategoryOfTopMostElement,
  }: {
    modelId: Id64String;
    includeOnlyIfCategoryOfTopMostElement?: boolean;
  }): Observable<Id64Set> {
    return getCategoriesOfElementsInfo().pipe(
      map(({ modelCategories }) => {
        const entry = modelCategories.get(modelId);
        return (includeOnlyIfCategoryOfTopMostElement ? entry?.categoriesOfTopMostElements : entry?.allCategories) ?? new Set();
      }),
    );
  }

  function getCategoryTopMostElementModels({ categoryId }: { categoryId: Id64String }): Observable<ModelId> {
    return toObservable(subModeledElements.getAllSubModeledElements()).pipe(
      mergeMap((excludedSubModels) => toObservable(models.getModels({ categoryId, excludedSubModels, includeOnlyTopMostElementCategory: true }))),
    );
  }

  function hasSubModels({ modelId }: { modelId: Id64String }): Observable<boolean> {
    return getModeledElementsInfo().pipe(map(({ subModelsTree }) => subModelsTree.has(modelId)));
  }

  function getCategoryModeledElements({
    modelIds,
    categoryIds,
    parentElementsPath,
  }: {
    modelIds: Id64Set;
    categoryIds: Id64Set;
    parentElementsPath: ParentElementsPath;
  }): Observable<Id64String> {
    return getModeledElementsInfo().pipe(
      mergeMap(({ subModelsTree }) => {
        const accumulator = new Array<ElementId>();
        const childrenTreeAsArray = new Array<Set<ElementId | CategoryId | ModelId>>();
        childrenTreeAsArray.push(modelIds);
        for (const { categoryIds: parentCategoryId, elementIds } of parentElementsPath) {
          childrenTreeAsArray.push(new Set([parentCategoryId]));
          childrenTreeAsArray.push(new Set(elementIds));
        }
        childrenTreeAsArray.push(categoryIds);
        ChildrenTree.visit({
          tree: subModelsTree,
          accept: ({ treeEntry, key, depth }) => {
            if (depth < childrenTreeAsArray.length) {
              // when entry in children tree does not exist in the childrenTreeAsArray
              // it means that this branch of the tree is not in the path specified by parentElementsPath
              // children can be ignored
              if (!childrenTreeAsArray[depth].has(key)) {
                return { ignoreChildren: true };
              }
              if (depth === childrenTreeAsArray.length - 1) {
                accumulator.push(...treeEntry.directSubModels);
              }
              return { ignoreChildren: false };
            }
            accumulator.push(...treeEntry.directSubModels);
            return { ignoreChildren: false };
          },
        });
        return accumulator;
      }),
    );
  }

  function getSubModels(functionProps: Parameters<SharedIdsProvider["subModeledElements"]["getSubModels"]>[0]): Observable<Id64String> {
    if ("elementId" in functionProps) {
      return getModeledElementsInfo().pipe(
        mergeMap(({ allSubModels, childSubModels }) => {
          if (allSubModels.has(functionProps.elementId)) {
            // If element is a sub-model, it can not be a parent.
            return of(functionProps.elementId);
          }
          // When element does not contain sub-model, return empty array.
          return childSubModels.get(functionProps.elementId) ?? EMPTY;
        }),
      );
    }
    if (functionProps.modelIds) {
      if (functionProps.categoryIds) {
        return getCategoryModeledElements({
          modelIds: functionProps.modelIds,
          categoryIds: functionProps.categoryIds,
          parentElementsPath: functionProps.parentElementsPath,
        });
      }
      return from(functionProps.modelIds).pipe(
        mergeMap((modelId) =>
          hasSubModels({ modelId }).pipe(
            mergeMap((hasModeledElements) => {
              if (!hasModeledElements) {
                return of([]);
              }
              return getCategoriesOfElements({ modelId });
            }),
          ),
        ),
        reduce((acc, categoryIds) => {
          for (const categoryId of categoryIds) {
            acc.add(categoryId);
          }
          return acc;
        }, new Set<CategoryId>()),
        mergeMap((categoryIds) => {
          if (categoryIds.size === 0) {
            return EMPTY;
          }
          return getCategoryModeledElements({ modelIds: functionProps.modelIds, categoryIds, parentElementsPath: [] });
        }),
      );
    }

    return fromWithRelease({ source: functionProps.categoryIds, releaseOnCount: 100 }).pipe(
      mergeMap((categoryId) =>
        getCategoryTopMostElementModels({ categoryId }).pipe(
          mergeMap((modelId) => forkJoin({ hasModeledElements: hasSubModels({ modelId }), modelId: of(modelId) })),
          reduce((acc, { hasModeledElements, modelId }) => {
            if (hasModeledElements) {
              acc.add(modelId);
            }
            return acc;
          }, new Set<ModelId>()),
          mergeMap((modelIds) => {
            if (modelIds.size === 0) {
              return EMPTY;
            }
            return getCategoryModeledElements({ modelIds, categoryIds: new Set([categoryId]), parentElementsPath: [] });
          }),
        ),
      ),
    );
  }

  return extendObject({
    base: treeDefinitionsSharedIdsProvider,
    extension: {
      models: extendObject({
        base: models,
        extension: {
          preloadData: async () => {
            if (models.state !== "not-requested") {
              return;
            }
            try {
              // Also prepare data derived from models data, so that it isn't loaded on first visibility change.
              await Promise.all([
                toVoidPromise(getCategoriesOfElementsInfo()),
                toVoidPromise(categoriesContainingParentElementsProvider.getCategoriesContainingParentElements()),
              ]);
            } catch {}
          },
          getCategoryTopMostElementModels,
          getAllModelsOfPerspective: (): Observable<Array<ModelInfo>> => {
            if (models.state !== "loaded") {
              return modelsAndCategoriesProvider.getAllModels();
            }
            return forkJoin({
              allModels: toObservable(models.getAllModels()),
              planProjectionModels: toObservable(models.getPlanProjectionModels()),
            }).pipe(map(({ allModels, planProjectionModels }) => [...allModels].map((id) => ({ id, isPlanProjection: planProjectionModels.has(id) }))));
          },
        },
      }),
      subModeledElements: extendObject({
        base: subModeledElements,
        extension: {
          preloadData: async () => {
            if (subModeledElements.state !== "not-requested") {
              return;
            }
            try {
              await toVoidPromise(getModeledElementsInfo());
            } catch {}
          },
          hasSubModels,
          getSubModels,
        },
      }),
      categories: extendObject({
        base: categories,
        extension: {
          getCategoriesOfElements,
          getAllCategoriesOfTopMostElements: () =>
            getCategoriesOfElementsInfo().pipe(map(({ allCategoriesOfTopMostElements }) => allCategoriesOfTopMostElements)),
          hasParentElements: ({ categoryId }: { categoryId: Id64String }) =>
            categoriesContainingParentElementsProvider.categoryHasParentElements({ categoryId }),
          getAllCategoriesOfPerspective: (): Observable<ReadonlySet<CategoryId>> => {
            if (categories.state !== "loaded") {
              return modelsAndCategoriesProvider.getAllCategories();
            }
            return toObservable(categories.getAllCategoriesOfElements());
          },
        },
      }),
      subCategories: extendObject({
        base: subCategories,
        extension: {
          getSubCategories: ({ categoryId }: { categoryId: Id64String }) =>
            toObservable(subCategories.getData()).pipe(map(({ categorySubCategories }) => categorySubCategories.get(categoryId) ?? [])),
        },
      }),
      elements: {
        canHaveHiddenChildren: () => !!excludedElementClassNames?.length,
        getDescendantsCounts: (descendantsCountProps: Props<DescendantsCountProvider["getDescendantsCounts"]>) =>
          descendantsCountProvider.getDescendantsCounts(descendantsCountProps),
        getChildElements: (childElementsProps: Props<ChildElementsProvider["getChildElements"]>) => childElementsProvider.getChildElements(childElementsProps),
      },
    },
  });
}

function createCategoriesOfElementsInfo(categoryModelsInfo: ElementModelCategoriesData["categoryModelsInfo"]): CategoriesOfElementsInfo {
  const result: CategoriesOfElementsInfo = { modelCategories: new Map(), allCategoriesOfTopMostElements: new Set() };
  for (const [categoryId, categoryModels] of categoryModelsInfo) {
    for (const { id: modelId, categoryIsOfTopMostElement } of categoryModels) {
      const entry = getOrCreate({
        map: result.modelCategories,
        key: modelId,
        createFunc: (): ModelCategories => ({ allCategories: new Set(), categoriesOfTopMostElements: new Set() }),
      });
      entry.allCategories.add(categoryId);
      if (categoryIsOfTopMostElement) {
        entry.categoriesOfTopMostElements.add(categoryId);
        result.allCategoriesOfTopMostElements.add(categoryId);
      }
    }
  }
  return result;
}
