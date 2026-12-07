/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import type { Id64String } from "@itwin/core-bentley";

/** @internal */
export type SubjectId = Id64String;

/** @internal */
export type ModelId = Id64String;

/** @internal */
export type CategoryId = Id64String;

/** @internal */
export type SubCategoryId = Id64String;

/** @internal */
export type ElementId = Id64String;

/** @internal */
export type ClassificationId = Id64String;

/**
 * Same as `Id64Arg`, but accepts read-only collections.
 * @internal
 */
export type ReadonlyId64Arg = Id64String | ReadonlyArray<Id64String> | ReadonlySet<Id64String>;
