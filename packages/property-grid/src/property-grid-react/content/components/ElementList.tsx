/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import "../../components/ElementList.scss";

import classnames from "classnames";
import * as React from "react";
import { List, ListItem, Text } from "@itwin/itwinui-react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Header } from "../../components/Header.js";
import { PropertyGridManager } from "../../PropertyGridManager.js";
import { useInstanceLabels } from "../hooks/UseInstanceLabels.js";

import type { InstanceKey } from "@itwin/presentation-shared";
import type { ContentIModelAccess, ResolvedContentConfigurationGetter } from "../ContentConfiguration.js";

// Initial row height estimate (px). Actual height is theme-dependent, so each row is measured after mount.
const INITIAL_ROW_HEIGHT = 29;

/**
 * Props for `ElementList` component.
 * @internal
 */
export interface ElementListProps {
  imodelAccess: ContentIModelAccess;
  instanceKeys: InstanceKey[];
  /** Returns content configuration that content is loaded with. Used to get labels factory for the element labels. */
  getResolvedContentConfiguration: ResolvedContentConfigurationGetter;
  onBack: () => void;
  onSelect: (instanceKey: InstanceKey) => void;
  className?: string;
}

/**
 * Shows a list of elements to inspect properties for.
 * @internal
 */
export function ElementList({ imodelAccess, instanceKeys, getResolvedContentConfiguration, onBack, onSelect, className }: ElementListProps) {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const { rows, loadMore } = useInstanceLabels({ imodelAccess, instanceKeys, getResolvedContentConfiguration });
  React.useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    loadMore();
    // labels are loaded from scratch whenever any of the inputs of `useInstanceLabels` change
  }, [imodelAccess, instanceKeys, getResolvedContentConfiguration, loadMore]);

  const title = `${PropertyGridManager.translate("element-list.title")} (${instanceKeys.length})`;

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollContainerRef.current,
    estimateSize: () => INITIAL_ROW_HEIGHT,
    overscan: 10,
  });
  const virtualRows = virtualizer.getVirtualItems();

  // request the next page when the user scrolls close to the end of the list; re-runs when rows change, so the
  // following page is requested if the user is still at the end once the current one settles
  const lastVisibleIndex = virtualRows.at(-1)?.index;
  React.useEffect(() => {
    if (lastVisibleIndex !== undefined && lastVisibleIndex >= rows.length - 1) {
      loadMore();
    }
  }, [lastVisibleIndex, rows, loadMore]);

  return (
    <div className={classnames("property-grid-react-element-list", className)}>
      <Header
        onBackButtonClick={onBack}
        title={
          <Text className="property-grid-react-element-list-title" variant="leading">
            {title}
          </Text>
        }
      />
      <List ref={scrollContainerRef} className="property-grid-react-element-list-container">
        <div style={{ height: virtualizer.getTotalSize(), width: "100%", position: "relative", contain: "layout" }}>
          {virtualRows.map((virtualRow) => {
            const dataItem = rows[virtualRow.index];
            return (
              <ListItem
                key={virtualRow.key}
                ref={virtualizer.measureElement}
                data-index={virtualRow.index}
                className="property-grid-react-element-list-item"
                actionable={!!dataItem}
                aria-busy={dataItem ? undefined : true}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${virtualRow.start}px)`,
                }}
                onClick={() => {
                  if (dataItem) {
                    onSelect(dataItem.instanceKey);
                  }
                }}
              >
                {dataItem ? dataItem.label : <ElementLabelSkeleton />}
              </ListItem>
            );
          })}
        </div>
      </List>
    </div>
  );
}

function ElementLabelSkeleton() {
  const [width] = React.useState(() => 20 + Math.floor(Math.random() * 20));
  return <Text isSkeleton aria-hidden="true" style={{ width: `${width}ch`, maxWidth: "100%", height: "1em" }} />;
}
