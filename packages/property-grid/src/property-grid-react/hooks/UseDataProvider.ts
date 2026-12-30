/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { useEffect, useState } from "react";
import { PresentationPropertyDataProvider } from "@itwin/presentation-components";
import { safeDispose } from "../common/SafeDispose.js";
import { trackTime } from "../common/TimeTracker.js";
import { useTelemetryContext } from "./UseTelemetryContext.js";

import type { PropertyDescription } from "@itwin/appui-abstract";
import type { PropertyDataChangeEvent } from "@itwin/components-react";
import type { IModelConnection } from "@itwin/core-frontend";
import type { KeySet, PageOptions, SelectionInfo } from "@itwin/presentation-common";
import type { IPresentationPropertyDataProvider } from "@itwin/presentation-components";

// cspell:words keyselection

/**
 * Props for data provider used by `PropertyGrid`
 * @public
 */
export interface DataProviderProps {
  /** Callback that creates custom data provider that should be used instead of default one. */
  createDataProvider?: (imodel: IModelConnection) => IPresentationPropertyDataProvider;
}

/**
 * Custom hook that creates data provider.
 * @internal
 */
export function useDataProvider({ imodel, createDataProvider }: DataProviderProps & { imodel: IModelConnection }) {
  const [state, setState] = useState<IPresentationPropertyDataProvider>();

  const { onPerformanceMeasured } = useTelemetryContext();

  useEffect(() => {
    const provider = new PerformanceTrackingProvider(
      createDataProvider ? createDataProvider(imodel) : new PresentationPropertyDataProvider({ imodel }),
      (elapsedTime) => {
        onPerformanceMeasured("properties-load", elapsedTime);
      },
    );
    setState(provider);
    return () => {
      provider[Symbol.dispose]();
    };
  }, [imodel, createDataProvider, onPerformanceMeasured]);

  return state;
}

class PerformanceTrackingProvider implements IPresentationPropertyDataProvider {
  public onDataChanged: PropertyDataChangeEvent;
  #wrappedProvider: IPresentationPropertyDataProvider;
  #onDataLoaded: (elapsedTime: number) => void;

  constructor(wrappedProvider: IPresentationPropertyDataProvider, onDataLoaded: (elapsedTime: number) => void) {
    this.#wrappedProvider = wrappedProvider;
    this.#onDataLoaded = onDataLoaded;
    this.onDataChanged = this.#wrappedProvider.onDataChanged;
  }

  /* c8 ignore next 3 */
  public get displayType() {
    return this.#wrappedProvider.displayType;
  }

  public get imodel() {
    return this.#wrappedProvider.imodel;
  }

  public get rulesetId() {
    return this.#wrappedProvider.rulesetId;
  }

  public get keys() {
    return this.#wrappedProvider.keys;
  }
  public set keys(keys: KeySet) {
    this.#wrappedProvider.keys = keys;
  }

  /* c8 ignore next 3 */
  public get selectionInfo() {
    return this.#wrappedProvider.selectionInfo;
  }
  /* c8 ignore next 3 */
  public set keyselectionInfos(selectionInfo: SelectionInfo | undefined) {
    this.#wrappedProvider.selectionInfo = selectionInfo;
  }

  public [Symbol.dispose](): void {
    safeDispose(this.#wrappedProvider);
  }
  /* c8 ignore next */
  public dispose() {}

  /* c8 ignore next 3 */
  public async getContentDescriptor() {
    return this.#wrappedProvider.getContentDescriptor();
  }

  /* c8 ignore next 3 */
  public async getContentSetSize() {
    return this.#wrappedProvider.getContentSetSize();
  }

  /* c8 ignore next 3 */
  public async getContent(pageOptions?: PageOptions | undefined) {
    return this.#wrappedProvider.getContent(pageOptions);
  }

  /* c8 ignore next 3 */
  public async getFieldByPropertyDescription(description: PropertyDescription) {
    return this.#wrappedProvider.getFieldByPropertyDescription(description);
  }

  #lastKeysGuid: string = "";

  public async getData() {
    const hasKeys = this.keys.size > 0;
    const currGuid = this.keys.guid;

    const { finish, dispose } = trackTime(this.#lastKeysGuid !== currGuid && hasKeys, this.#onDataLoaded);
    this.#lastKeysGuid = currGuid;

    const result = await this.#wrappedProvider.getData();

    if (currGuid !== this.keys.guid) {
      dispose();
    }

    finish();
    return result;
  }
}
