/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { useEffect, useMemo, useRef, useState } from "react";
import { trackTime } from "../common/TimeTracker.js";
import { useTelemetryContext } from "../hooks/UseTelemetryContext.js";
import { ContentPropertyDataProvider } from "./ContentPropertyDataProvider.js";
import { createPropertyData } from "./CreatePropertyData.js";
import { loadInstanceInfo } from "./LoadInstanceInfo.js";

import type { PropertyData } from "@itwin/components-react";
import type { Content } from "@itwin/presentation-content-react";
import type { ContentIModelAccess, ResolvedContentConfigurationGetter } from "./ContentConfiguration.js";
import type { InstanceInfo } from "./LoadInstanceInfo.js";

/**
 * Props for `useContentPropertyData` hook.
 * @internal
 */
export interface UseContentPropertyDataProps {
  /** Loaded content, as returned by `@itwin/presentation-content-react` hooks. */
  content: Content | undefined;
  /** Whether content is being loaded. */
  isLoading: boolean;
  imodelAccess: ContentIModelAccess;
  /** Returns content configuration that content is loaded with. Used to get labels factory for the instance label. */
  getResolvedContentConfiguration: ResolvedContentConfigurationGetter;
}

interface MappedContent {
  /** `undefined` when there are no properties to show: there's no content, or mapping it failed. */
  data: PropertyData | undefined;
  instanceInfo: InstanceInfo;
  error?: unknown;
}

/**
 * Maps loaded content to property data served by the returned data provider, and loads information about the
 * instances the content is of. From when content starts loading until its property data is ready, the provider
 * doesn't resolve data requests, so that the property grid shows a loader.
 *
 * Reports `properties-load` performance metric for every load that ends with new content, from when loading starts
 * until property data of the loaded content is ready.
 * @internal
 */
export function useContentPropertyData({ content, isLoading, imodelAccess, getResolvedContentConfiguration }: UseContentPropertyDataProps) {
  const [dataProvider] = useState(() => new ContentPropertyDataProvider());
  const [state, setState] = useState<{ instanceInfo?: InstanceInfo; error?: unknown }>({});
  const { onPerformanceMeasured } = useTelemetryContext();

  // the content is mapped once, even when it's needed again, e.g. when a load ends without new content
  const getMappedContent = useMemo(() => {
    let mapped: Promise<MappedContent> | undefined;
    return async () => (mapped ??= mapContent({ content, imodelAccess, getResolvedContentConfiguration }));
  }, [content, imodelAccess, getResolvedContentConfiguration]);

  const loadTimer = useRef<ReturnType<typeof trackTime> | undefined>(undefined);
  const shown = useRef<MappedContent | undefined>(undefined);
  useEffect(() => {
    if (isLoading) {
      dataProvider.startLoading();
      loadTimer.current ??= trackTime(true, (elapsedTime) => onPerformanceMeasured("properties-load", elapsedTime));
      setState((prev) => (prev.error !== undefined ? { instanceInfo: prev.instanceInfo } : prev));
      return;
    }
    let cancelled = false;
    void (async () => {
      const mapped = await getMappedContent();
      if (cancelled) {
        return;
      }
      // a load that ended without new properties - it failed, or the selection was cleared or didn't need loading -
      // isn't reported
      if (mapped.data && mapped !== shown.current) {
        loadTimer.current?.finish();
      } else {
        loadTimer.current?.dispose();
      }
      loadTimer.current = undefined;
      shown.current = mapped;
      dataProvider.setData(mapped.data);
      setState({ instanceInfo: mapped.instanceInfo, ...(mapped.error !== undefined ? { error: mapped.error } : {}) });
    })();
    return () => {
      cancelled = true;
    };
  }, [dataProvider, getMappedContent, isLoading, onPerformanceMeasured]);

  return { dataProvider, ...state };
}

/** Never rejects - a failure is returned as `error`. */
async function mapContent(props: Pick<UseContentPropertyDataProps, "content" | "imodelAccess" | "getResolvedContentConfiguration">): Promise<MappedContent> {
  const { content, imodelAccess, getResolvedContentConfiguration } = props;
  const noInstanceInfo = { label: "", className: "" };
  if (!content) {
    return { data: undefined, instanceInfo: noInstanceInfo };
  }
  try {
    const [data, instanceInfo] = await Promise.all([
      createPropertyData(content),
      getResolvedContentConfiguration().then(async ({ labelsFactory }) => loadInstanceInfo({ content, imodelAccess, labelsFactory })),
    ]);
    return { data, instanceInfo };
  } catch (error) {
    return { data: undefined, instanceInfo: noInstanceInfo, error };
  }
}
