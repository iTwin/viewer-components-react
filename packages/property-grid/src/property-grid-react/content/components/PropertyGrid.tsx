/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { useMemo } from "react";
import { useContent, useUnifiedSelectionContent } from "@itwin/presentation-content-react";
import { normalizeFullClassName } from "@itwin/presentation-shared";
import { PropertyGridManager } from "../../PropertyGridManager.js";
import { createResolvedContentConfigurationGetter } from "../ContentConfiguration.js";
import { PropertyGridContent } from "./PropertyGridContent.js";

import type { InstanceKey, OmitOverUnion } from "@itwin/presentation-shared";
import type { SelectionStorage } from "@itwin/unified-selection";
import type { ResolvedContentConfigurationGetter } from "../ContentConfiguration.js";
import type { PropertyGridContentProps, PropertyGridHeaderProps, PropertyGridRenderProps } from "./Types.js";

/** Props of a property grid that gets content configuration from an already created getter instead of creating it. */
type WithResolvedContentConfiguration<TProps> = OmitOverUnion<TProps, "getContentConfiguration"> & {
  getResolvedContentConfiguration: ResolvedContentConfigurationGetter;
};

/**
 * Props for `PropertyGrid` component.
 * @beta
 */
export type PropertyGridProps = PropertyGridContentProps &
  PropertyGridRenderProps &
  PropertyGridHeaderProps & {
    /** Unified selection storage to get selected instances from. */
    selectionStorage: SelectionStorage;
    /** Maximum number of selected instances to show properties for. Defaults to `100`. */
    instancesLimit?: number;
  };

/**
 * Component that renders properties of instances selected in unified selection. Content is loaded with
 * `@itwin/presentation-content`.
 *
 * Values with units are formatted when rendered, using formats from `IModelApp.formatsProvider`. For that, the
 * component must be rendered within `IModelConnectionProvider` from `@itwin/imodel-components-react`.
 * @beta
 */
export function PropertyGrid({ getContentConfiguration, ...props }: PropertyGridProps) {
  const { imodelAccess } = props;
  const getResolvedContentConfiguration = useMemo(
    () => createResolvedContentConfigurationGetter({ imodelAccess, getContentConfiguration }),
    [imodelAccess, getContentConfiguration],
  );
  return <ConfiguredPropertyGrid {...props} getResolvedContentConfiguration={getResolvedContentConfiguration} />;
}

/**
 * `PropertyGrid` that is given a getter of content configuration, which is shared with other components.
 * @internal
 */
export function ConfiguredPropertyGrid({
  imodelAccess,
  imodelChanged,
  getResolvedContentConfiguration,
  selectionStorage,
  instancesLimit,
  ...props
}: WithResolvedContentConfiguration<PropertyGridProps>) {
  const result = useUnifiedSelectionContent({
    imodelAccess,
    imodelChanged,
    selectionStorage,
    instancesLimit,
    getContentConfiguration: getResolvedContentConfiguration,
  });
  const message = result.isOverLimit
    ? PropertyGridManager.translate("selection.too-many-elements-selected")
    : result.selectedInstancesCount === 0
      ? PropertyGridManager.translate("selection.no-elements-selected")
      : undefined;
  return (
    <PropertyGridContent
      {...props}
      imodelAccess={imodelAccess}
      getResolvedContentConfiguration={getResolvedContentConfiguration}
      result={result}
      message={message}
    />
  );
}

/**
 * Props for `SingleElementPropertyGrid` component.
 * @beta
 */
export type SingleElementPropertyGridProps = PropertyGridContentProps &
  PropertyGridRenderProps &
  PropertyGridHeaderProps & {
    /** Key of the instance to show properties for. */
    instanceKey: InstanceKey;
  };

/**
 * Component that renders properties of a single instance. Content is loaded with `@itwin/presentation-content`.
 *
 * Values with units are formatted when rendered, using formats from `IModelApp.formatsProvider`. For that, the
 * component must be rendered within `IModelConnectionProvider` from `@itwin/imodel-components-react`.
 * @beta
 */
export function SingleElementPropertyGrid({ getContentConfiguration, ...props }: SingleElementPropertyGridProps) {
  const { imodelAccess } = props;
  const getResolvedContentConfiguration = useMemo(
    () => createResolvedContentConfigurationGetter({ imodelAccess, getContentConfiguration }),
    [imodelAccess, getContentConfiguration],
  );
  return <ConfiguredSingleElementPropertyGrid {...props} getResolvedContentConfiguration={getResolvedContentConfiguration} />;
}

/**
 * `SingleElementPropertyGrid` that is given a getter of content configuration, which is shared with other components.
 * @internal
 */
export function ConfiguredSingleElementPropertyGrid({
  imodelAccess,
  imodelChanged,
  getResolvedContentConfiguration,
  instanceKey,
  ...props
}: WithResolvedContentConfiguration<SingleElementPropertyGridProps>) {
  const { className, id } = instanceKey;
  const targets = useMemo(() => [{ primaryClass: normalizeFullClassName(className), instanceIds: [id] }], [className, id]);
  const result = useContent({ imodelAccess, imodelChanged, targets, getContentConfiguration: getResolvedContentConfiguration });
  return <PropertyGridContent {...props} imodelAccess={imodelAccess} getResolvedContentConfiguration={getResolvedContentConfiguration} result={result} />;
}
