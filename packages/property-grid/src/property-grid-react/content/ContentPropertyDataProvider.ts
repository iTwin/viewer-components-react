/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { PropertyRecord } from "@itwin/appui-abstract";
import { PropertyDataChangeEvent } from "@itwin/components-react";

import type { IPropertyDataProvider, PropertyData } from "@itwin/components-react";

/**
 * Property data provider that serves property data created from content.
 *
 * Between `startLoading` and `setData` calls, `getData` doesn't resolve. That makes the property grid show a loader,
 * the same way it does with data providers that load data on request.
 * @internal
 */
export class ContentPropertyDataProvider implements IPropertyDataProvider {
  public onDataChanged = new PropertyDataChangeEvent();
  #data = createEmptyPropertyData();
  #loading: { promise: Promise<void>; resolve: () => void } | undefined;

  /** Starts loading data. Data requested from now on is returned when `setData` is called. */
  public startLoading() {
    if (this.#loading) {
      return;
    }
    let resolve = () => {};
    const promise = new Promise<void>((resolvePromise) => (resolve = resolvePromise));
    this.#loading = { promise, resolve };
    this.onDataChanged.raiseEvent();
  }

  /** Sets data and ends loading. `undefined` means there are no properties to show. */
  public setData(data: PropertyData | undefined) {
    this.#data = data ?? createEmptyPropertyData();
    if (!this.#loading) {
      this.onDataChanged.raiseEvent();
      return;
    }
    // everyone is waiting for `getData` already
    this.#loading.resolve();
    this.#loading = undefined;
  }

  public async getData(): Promise<PropertyData> {
    while (this.#loading) {
      await this.#loading.promise;
    }
    return this.#data;
  }
}

function createEmptyPropertyData(): PropertyData {
  return { label: PropertyRecord.fromString(""), categories: [], records: {} };
}
