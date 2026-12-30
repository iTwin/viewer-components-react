/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { beforeEach, describe, expect, it, vi } from "vitest";
import { PropertyRecord } from "@itwin/appui-abstract";
import { trackTime } from "../../property-grid-react/common/TimeTracker.js";
import * as createPropertyDataModule from "../../property-grid-react/content/CreatePropertyData.js";
import * as loadInstanceInfoModule from "../../property-grid-react/content/LoadInstanceInfo.js";
import { useContentPropertyData } from "../../property-grid-react/content/UseContentPropertyData.js";
import { TelemetryContextProvider } from "../../property-grid-react/hooks/UseTelemetryContext.js";
import { act, renderHook, waitFor } from "../TestUtils.js";

import type { PropsWithChildren } from "react";
import type { PrimitiveValue } from "@itwin/appui-abstract";
import type { Content } from "@itwin/presentation-content-react";
import type { IInstanceLabelSelectClauseFactory } from "@itwin/presentation-shared";
import type * as timeTrackerModule from "../../property-grid-react/common/TimeTracker.js";
import type { ContentIModelAccess } from "../../property-grid-react/content/ContentConfiguration.js";
import type { UseContentPropertyDataProps } from "../../property-grid-react/content/UseContentPropertyData.js";

vi.mock("../../property-grid-react/content/CreatePropertyData.js", async (importOriginal) => {
  const actual = await importOriginal<typeof createPropertyDataModule>();
  return { ...actual, createPropertyData: vi.fn() };
});
vi.mock("../../property-grid-react/content/LoadInstanceInfo.js", () => ({ loadInstanceInfo: vi.fn() }));

vi.mock("../../property-grid-react/common/TimeTracker.js", async (importOriginal) => {
  const actual = await importOriginal<typeof timeTrackerModule>();
  return { ...actual, trackTime: vi.fn(actual.trackTime) };
});

describe("useContentPropertyData", () => {
  const imodelAccess = {} as ContentIModelAccess;
  const labelsFactory = {} as IInstanceLabelSelectClauseFactory;
  const getResolvedContentConfiguration = async () => ({ labelsFactory });
  const firstContent = createContent();
  const secondContent = createContent();
  const onPerformanceMeasured = vi.fn();
  const getName = (content: Content) => (content === firstContent ? "first" : "second");

  beforeEach(() => {
    onPerformanceMeasured.mockReset();
    vi.mocked(trackTime).mockClear();
    vi.mocked(createPropertyDataModule.createPropertyData)
      .mockReset()
      .mockImplementation(async (content) => ({ label: PropertyRecord.fromString(getName(content)), categories: [], records: {} }));
    vi.mocked(loadInstanceInfoModule.loadInstanceInfo)
      .mockReset()
      .mockImplementation(async ({ content }) => ({ label: `${getName(content)} instance`, className: "" }));
  });

  function renderContentPropertyData(initialProps: Partial<UseContentPropertyDataProps>) {
    const wrapper = ({ children }: PropsWithChildren) => (
      <TelemetryContextProvider onPerformanceMeasured={onPerformanceMeasured}>{children}</TelemetryContextProvider>
    );
    return renderHook(useContentPropertyData, {
      initialProps: { content: undefined, isLoading: false, imodelAccess, getResolvedContentConfiguration, ...initialProps },
      wrapper,
      disableStrictMode: true,
    });
  }

  async function getLabel(result: { current: ReturnType<typeof useContentPropertyData> }) {
    const data = await result.current.dataProvider.getData();
    return (data.label.value as PrimitiveValue).displayValue;
  }

  it("maps loaded content, resolving data requests only after content is loaded and mapped", async () => {
    const props = { imodelAccess, getResolvedContentConfiguration };
    const { result, rerender } = renderContentPropertyData({ isLoading: true });
    const onDataChanged = vi.fn();
    result.current.dataProvider.onDataChanged.addListener(onDataChanged);
    const firstLabel = getLabel(result);
    expect(await isPending(firstLabel)).toBe(true);

    rerender({ ...props, content: firstContent, isLoading: false });
    await waitFor(async () => expect(await firstLabel).toBe("first"));
    expect(result.current.instanceInfo).toEqual({ label: "first instance", className: "" });
    expect(loadInstanceInfoModule.loadInstanceInfo).toHaveBeenLastCalledWith({ content: firstContent, imodelAccess, labelsFactory });
    expect(onPerformanceMeasured).toHaveBeenCalledExactlyOnceWith("properties-load", expect.any(Number));

    // data is requested again when the next load starts, and is returned once that load ends
    rerender({ ...props, content: firstContent, isLoading: true });
    expect(onDataChanged).toHaveBeenCalledOnce();
    const secondLabel = getLabel(result);
    expect(await isPending(secondLabel)).toBe(true);

    rerender({ ...props, content: secondContent, isLoading: false });
    await waitFor(async () => expect(await secondLabel).toBe("second"));
    expect(result.current.instanceInfo).toEqual({ label: "second instance", className: "" });
    expect(onPerformanceMeasured).toHaveBeenCalledTimes(2);
  });

  it("neither maps content again nor reports a load that ended without new content", async () => {
    const props = { imodelAccess, getResolvedContentConfiguration };
    const { result, rerender } = renderContentPropertyData({ content: firstContent });
    await waitFor(() => expect(result.current.instanceInfo).toBeDefined());

    // e.g. the same instances got selected again
    rerender({ ...props, content: firstContent, isLoading: true });
    const label = getLabel(result);
    expect(await isPending(label)).toBe(true);
    rerender({ ...props, content: firstContent, isLoading: false });
    await waitFor(async () => expect(await label).toBe("first"));
    expect(createPropertyDataModule.createPropertyData).toHaveBeenCalledOnce();
    expect(onPerformanceMeasured).not.toHaveBeenCalled();
  });

  it("measures a load from its own start when the previous one ended without content", async () => {
    const props = { imodelAccess, getResolvedContentConfiguration };
    const { result, rerender } = renderContentPropertyData({ isLoading: true });
    expect(trackTime).toHaveBeenCalledOnce();

    // the load fails, so there's no content to report the load for
    rerender({ ...props, content: undefined, isLoading: false });
    await waitFor(() => expect(result.current.instanceInfo).toEqual({ label: "", className: "" }));
    rerender({ ...props, content: undefined, isLoading: true });
    expect(trackTime).toHaveBeenCalledTimes(2);

    rerender({ ...props, content: firstContent, isLoading: false });
    await waitFor(async () => expect(await getLabel(result)).toBe("first"));
    expect(onPerformanceMeasured).toHaveBeenCalledExactlyOnceWith("properties-load", expect.any(Number));
  });

  it("returns error when mapping fails and clears it when loading starts again", async () => {
    const props = { imodelAccess, getResolvedContentConfiguration };
    const error = new Error("mapping failed");
    vi.mocked(createPropertyDataModule.createPropertyData).mockRejectedValueOnce(error);
    const { result, rerender } = renderContentPropertyData({ content: firstContent });
    await waitFor(() => expect(result.current.error).toBe(error));

    rerender({ ...props, content: firstContent, isLoading: true });
    await waitFor(() => expect(result.current.error).toBeUndefined());
  });
});

async function isPending(promise: Promise<unknown>) {
  const pending = Symbol("pending");
  // state updates of the hook may land while waiting
  return act(async () => (await Promise.race([promise, new Promise((resolve) => setTimeout(() => resolve(pending)))])) === pending);
}

function createContent(): Content {
  return { descriptor: { categories: {}, fields: {}, sources: [] }, items: [] };
}
