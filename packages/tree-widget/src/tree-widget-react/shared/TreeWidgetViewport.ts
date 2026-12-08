/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { PerModelCategoryVisibility } from "@itwin/core-frontend";

import type { BeEvent, Id64Arg, Id64Set, Id64String } from "@itwin/core-bentley";
import type { IModelConnection, Viewport } from "@itwin/core-frontend";

// iTwin.js Core `Viewport` APIs take mutable `Id64Arg` / `Id64Set` even though they don't modify them, so read-only
// arguments are cast. TODO: remove these casts once https://github.com/iTwin/itwinjs-core/issues/10069 is resolved.
function castAsId64Arg(ids: ReadonlyId64Arg): Id64Arg {
  return ids as Id64Arg;
}

// Before iTwin.js Core 5.16, `setNeverDrawn` / `setAlwaysDrawn` keep the given set and `clearNeverDrawn` / `clearAlwaysDrawn`
// later clear it, so the caller's set is copied. TODO: pass the set as-is once the minimum Core peer dependency is 5.16.
function toId64Set(ids: ReadonlySet<Id64String>): Id64Set {
  return new Set(ids);
}

/**
 * Same as `Id64Arg`, but accepts read-only collections.
 * @public
 */
export type ReadonlyId64Arg = Id64String | ReadonlyArray<Id64String> | ReadonlySet<Id64String>;

/** @public */
export type PerModelCategoryOverride = "show" | "hide" | "none";

/* eslint-disable @typescript-eslint/no-deprecated -- iTwin.js Core 5.16 deprecates these `Viewport` APIs in favor of
`IModelDisplayReference`, which isn't available in older versions. TODO: switch once the minimum Core peer dependency is 5.16. */
/**
 * Creates a `TreeWidgetViewport`.
 * @beta
 */
export function createTreeWidgetViewport(viewport: Viewport): TreeWidgetViewport {
  return {
    get viewType() {
      return viewport.view.is2d() ? "2d" : viewport.view.isSpatialView() ? "3d" : "other";
    },
    get iModel() {
      return viewport.iModel;
    },
    viewsModel: (modelId) => viewport.view.viewsModel(modelId),
    changeModelDisplay: (props) => {
      if (props.display) {
        void viewport.addViewedModels(castAsId64Arg(props.modelIds));
        return;
      }
      viewport.changeModelDisplay(castAsId64Arg(props.modelIds), false);
    },
    viewsCategory: (categoryId) => viewport.view.viewsCategory(categoryId),
    changeCategoryDisplay: (props) => viewport.changeCategoryDisplay(castAsId64Arg(props.categoryIds), props.display, props.enableAllSubCategories, true),
    viewsSubCategory: (subCategoryId) => viewport.isSubCategoryVisible(subCategoryId),
    changeSubCategoryDisplay: (props) => viewport.changeSubCategoryDisplay(props.subCategoryId, props.display),
    get perModelCategoryOverrides() {
      return viewport.perModelCategoryVisibility;
    },
    setPerModelCategoryOverride: (props) => {
      const override =
        props.override === "show"
          ? PerModelCategoryVisibility.Override.Show
          : props.override === "hide"
            ? PerModelCategoryVisibility.Override.Hide
            : PerModelCategoryVisibility.Override.None;
      viewport.perModelCategoryVisibility.setOverride(castAsId64Arg(props.modelIds), castAsId64Arg(props.categoryIds), override);
    },
    getPerModelCategoryOverride: (props) => {
      const override = viewport.perModelCategoryVisibility.getOverride(props.modelId, props.categoryId);
      return override === PerModelCategoryVisibility.Override.Show ? "show" : override === PerModelCategoryVisibility.Override.Hide ? "hide" : "none";
    },
    clearPerModelCategoryOverrides: (props) =>
      viewport.perModelCategoryVisibility.clearOverrides(props?.modelIds !== undefined ? castAsId64Arg(props.modelIds) : undefined),
    get neverDrawn() {
      return viewport.neverDrawn;
    },
    setNeverDrawn: (props) => viewport.setNeverDrawn(toId64Set(props.elementIds)),
    clearNeverDrawn: () => viewport.clearNeverDrawn(),
    get alwaysDrawn() {
      return viewport.alwaysDrawn;
    },
    setAlwaysDrawn: (props) => viewport.setAlwaysDrawn(toId64Set(props.elementIds), props.exclusive),
    clearAlwaysDrawn: () => viewport.clearAlwaysDrawn(),
    get isAlwaysDrawnExclusive() {
      return viewport.isAlwaysDrawnExclusive;
    },
    get onAlwaysDrawnChanged() {
      return viewport.onAlwaysDrawnChanged;
    },
    get onNeverDrawnChanged() {
      return viewport.onNeverDrawnChanged;
    },
    get onDisplayStyleChanged() {
      return viewport.onDisplayStyleChanged;
    },
    get onDisplayedModelsChanged() {
      return viewport.onViewedModelsChanged;
    },
    get onDisplayedCategoriesChanged() {
      return viewport.onViewedCategoriesChanged;
    },
    get onPerModelCategoriesOverridesChanged() {
      return viewport.onViewedCategoriesPerModelChanged;
    },
  };
}
/* eslint-enable @typescript-eslint/no-deprecated */

/**
 * A simplified interface for a Viewport that is used by the Tree Widget to control and determine visibility.
 *
 * Viewport should only display elements. Since elements have model, category and sub-category assigned to them, each of these can affect element visibility.
 *
 * The order of precedence for visibility is:
 * 1. Model visibility - if model is not visible, elements from that model should never be displayed.
 * 2. `neverDrawn` set - elements in that set should never be displayed.
 * 3. `alwaysDrawn` set - elements in that set should always be displayed.
 * 4. Always drawn exclusive flag: if this flag is set to true, only elements in the `alwaysDrawn` set should be displayed.
 * 5. Per-model category visibility overrides:
 * -  if a per-model-category has `Hide` override, elements which have that category and model should not be displayed.
 * -  if a per-model-category has `Show` override, elements which have that category and model should be displayed.
 * 6. Category and sub-category visibility - if element's category or sub-category is turned off, it should not be displayed.
 *
 * Based on this order of precedence, element can only be displayed in these scenarios:
 * - Model is visible *AND* element is in `alwaysDrawn` set.
 * - Model is visible *AND* element is not in `neverDrawn` set *AND* per-model category override is set to show `Show`.
 * - Model is visible *AND* element is not in `neverDrawn` set *AND* per-model category override is not set to `Hide` *AND* category and sub-category are visible.
 * @public
 */
export interface TreeWidgetViewport {
  /**
   * The type of the view. Generally it should be either `3d` or `2d`.
   *
   * The `other` value is reserved for edge cases when viewport doesn't show any elements, e.g. a blank viewport.
   */
  viewType: "2d" | "3d" | "other";
  /** The iModel of this Viewport. */
  iModel: IModelConnection;
  /**
   * Should return true if model specified by `modelId` is visible in the viewport.
   *
   * Model display should not take into account its' child elements display.
   *
   * When model is not displayed, all elements that have that model should not be shown in the viewport.
   */
  viewsModel: (modelId: Id64String) => boolean;
  /**
   * Should add or remove a set of models from those models currently displayed in this viewport.
   *
   * **NOTE** When turning model display to:
   * - `true`, model display should be turned on. This does not mean that any elements should be turned on, it only means that
   * model visibility should not interfere with elements visibility.
   * - `false`, model display should be turned off. All elements which have that model should not be displayed in the viewport.
   */
  changeModelDisplay: (props: { modelIds: ReadonlyId64Arg; display: boolean }) => void;
  /**
   * Should return true if category specified by `categoryId` is visible in the viewport.
   *
   * Category display should not take into account its' child elements or sub-categories display.
   *
   * When category is not displayed, all elements and sub-categories which have that category should not be shown in the viewport.
   *
   * **NOTE** Elements might still be visible if per-model category `Show` override or `alwaysDrawn` set makes them visible.
   */
  viewsCategory: (categoryId: Id64String) => boolean;
  /**
   * Should enable or disable display of elements belonging to a set of categories specified by Id.
   *
   * Visibility of individual sub-categories belonging to a category can be controlled separately through the use of `changeSubCategoryDisplay`.
   *
   * By default, enabling display of a category does not affect display of sub-categories thereof which have been set to be invisible.
   *
   * Changing category visibility should not change per-model category overrides.
   *
   * **NOTE** When turning category display to:
   * - `true`, category display should be turned on. All elements which have specified category should be turned on if model is visible,
   * category does not have per-model `hide` override and element is not in the `neverDrawn` set.
   * - `false`, category and its' sub-categories display should be turned off. All elements which have that category should not be displayed in the viewport,
   * unless element has per-model category `Show` override, or is in the `alwaysDrawn` set.
   */
  changeCategoryDisplay: (props: { categoryIds: ReadonlyId64Arg; display: boolean; enableAllSubCategories?: boolean }) => void;
  /**
   * Should return true if sub-category specified by `subCategoryId` is visible in the viewport.
   *
   * Sub-category display should not take into account its' child elements.
   *
   * When sub-category is not displayed, all elements that have that sub-category should not be shown in the viewport, unless they have per-model category `Show` override or are in the `alwaysDrawn` list.
   */
  viewsSubCategory: (subCategoryId: Id64String) => boolean;
  /**
   * Should enable or disable display of elements belonging to sub-category specified by Id.
   *
   * Changing sub-category display should not change category display.
   *
   * **NOTE** When turning sub-category display to:
   * - `true`, sub-category display should be turned on. All elements which have specified sub-category should be turned on if model and category are visible,
   * category does not have per-model `hide` override and element is not in the `neverDrawn` set.
   * - `false`, sub-category display should be turned off. All elements that have that sub-category should not be displayed in the viewport,
   * unless element has per-model category `Show` override, or is in the `alwaysDrawn` set.
   */
  changeSubCategoryDisplay: (props: { subCategoryId: Id64String; display: boolean }) => void;
  /** Returns an iterable of per-model-category overrides. */
  perModelCategoryOverrides: Readonly<Iterable<{ modelId: Id64String; categoryId: Id64String; visible: boolean }>>;
  /** Should change the override state of one or more categories for one or more models. */
  setPerModelCategoryOverride: (props: { modelIds: ReadonlyId64Arg; categoryIds: ReadonlyId64Arg; override: PerModelCategoryOverride }) => void;
  /** Should return the per-model category override. */
  getPerModelCategoryOverride: (props: { modelId: Id64String; categoryId: Id64String }) => PerModelCategoryOverride;
  /** Should remove per-model category override for the specified models. */
  clearPerModelCategoryOverrides: (props?: { modelIds?: ReadonlyId64Arg }) => void;
  /**
   * Ids of elements which should not be displayed.
   *
   * This set takes precedence over category and sub-category display, per-model category overrides, and the `alwaysDrawn` set.
   */
  neverDrawn: ReadonlySet<Id64String> | undefined;
  /** Ids of elements which should not be displayed in the viewport, regardless of category and sub-category visibility. */
  setNeverDrawn: (props: { elementIds: ReadonlySet<Id64String> }) => void;
  /** Should clear the set of never-drawn elements. */
  clearNeverDrawn: () => void;
  /**
   * Ids of elements which should be displayed.
   *
   * Elements in this set should be displayed only when model is displayed as well.
   *
   * This set takes precedence over category and sub-category display and per-model category override.
   */
  alwaysDrawn: ReadonlySet<Id64String> | undefined;
  /**
   * Ids of elements which should be displayed in the viewport, regardless of category and sub-category visibility.
   *
   * These elements should be displayed only when their models are displayed as well.
   *
   * When the `exclusive` prop is set to `true`, only the specified elements should be drawn.
   */
  setAlwaysDrawn: (props: { elementIds: ReadonlySet<Id64String>; exclusive?: boolean }) => void;
  /** Should clear the set of always-drawn elements. */
  clearAlwaysDrawn: () => void;
  /**
   * Should return true if elements in the [[alwaysDrawn]] set are the *only* elements that are displayed when their models are visible.
   *
   * Should be set to true when `setAlwaysDrawn` is called with `exclusive` flag. Should be set to false
   * when `setAlwaysDrawn` is called with `exclusive` set to `false` or `undefined`, or when `clearAlwaysDrawn` is called.
   */
  readonly isAlwaysDrawnExclusive: boolean;
  /** Event that should be raised when set of always-drawn elements changes. */
  onAlwaysDrawnChanged: BeEvent<() => void>;
  /** Event that should be raised when set of never-drawn elements changes. */
  onNeverDrawnChanged: BeEvent<() => void>;
  /** Event that should be raised when per-model category overrides changes. */
  onPerModelCategoriesOverridesChanged: BeEvent<() => void>;
  /** Event that should be raised when category display changes. */
  onDisplayedCategoriesChanged: BeEvent<() => void>;
  /** Event that should be raised when model display changes. */
  onDisplayedModelsChanged: BeEvent<() => void>;
  /** Event that should be raised when view changes between `2d`, `3d` or `other`. */
  onDisplayStyleChanged: BeEvent<() => void>;
}
