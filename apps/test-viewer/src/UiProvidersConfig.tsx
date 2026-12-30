/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { IModelApp } from "@itwin/core-frontend";
import { GeoTools, GeoToolsAddressSearchProvider } from "@itwin/geo-tools-react";
import {
  createDefaultGoogleMapsBaseMaps,
  FeatureInfoUiItemsProvider,
  MapLayersPrefBrowserStorage,
  MapLayersUI,
  MapLayersUiItemsProvider,
} from "@itwin/map-layers";
import { MapLayersFormats } from "@itwin/map-layers-formats";
import { MeasurementActionToolbar, MeasureTools, MeasureToolsUiItemsProvider } from "@itwin/measure-tools-react";
import {
  AddFavoritePropertyContextMenuItem,
  AncestorsNavigationControls,
  CopyPropertyTextContextMenuItem,
  createPropertyGrid,
  PropertyGridManager,
  RemoveFavoritePropertyContextMenuItem,
  ShowHideEmptyValuesSettingsMenuItem,
} from "@itwin/property-grid-react";
import * as PropertyGridNext from "@itwin/property-grid-react/next";
import {
  CategoriesTreeComponent,
  ClassificationsTreeComponent,
  createTreeWidget,
  ExternalSourcesTreeComponent,
  IModelContentTreeComponent,
  ModelsTreeComponent,
  TreeNodeRenameAction,
  LOCALIZATION_NAMESPACES as TreeWidgetLocalizationNamespaces,
} from "@itwin/tree-widget-react";
import { CustomClassificationsTree } from "./components/custom-classifications-tree/CustomClassificationsTree";
import { createLayersUiProvider, initializeLayers } from "./components/LayersWidget";
import {
  CustomizeFormatPropertyContextMenuItem,
  CustomizeFormatPropertyContextMenuItemNext,
} from "./components/quantity-formatting/FormatPropertyContextMenuItem";
import { useViewerOptionsContext } from "./components/ViewerOptions";
import { unifiedSelectionStorage } from "./SelectionStorage";

import type { ComponentProps } from "react";
import type { UiItemsProvider } from "@itwin/appui-react";
import type { TreeDefinition } from "@itwin/tree-widget-react";

export interface UiProvidersConfig {
  initialize: () => Promise<void>;
  getUiItemsProviders: () => UiItemsProvider[];
}

export function getUiProvidersConfig(): UiProvidersConfig {
  const enabledWidgets = new URLSearchParams(document.location.href).get("widgets") ?? import.meta.env.IMJS_ENABLED_WIDGETS ?? undefined;
  const matchingItems = enabledWidgets ? collectSupportedItems(enabledWidgets.split(/[\s;]/)) : [...configuredUiItems.values()];
  return {
    initialize: async () => {
      const promises = matchingItems.map(async (item) => item.initialize());
      await Promise.all(promises);
    },
    getUiItemsProviders() {
      return matchingItems.flatMap((item) => item.createUiItemsProviders());
    },
  };
}

function collectSupportedItems(ids: string[]) {
  const items: UiItem[] = [];
  for (const id of ids) {
    const configuredItem = configuredUiItems.get(id);
    if (!configuredItem) {
      console.warn(`Configuration not found for widget - '${id}'`);
      continue;
    }

    items.push(configuredItem);
  }
  return items;
}

interface UiItem {
  initialize: () => Promise<void>;
  createUiItemsProviders: () => UiItemsProvider[];
}

const configuredUiItems = new Map<string, UiItem>([
  [
    "tree-widget",
    {
      initialize: async () => {
        await Promise.all(TreeWidgetLocalizationNamespaces.map(async (ns) => IModelApp.localization.registerNamespace(ns)));
      },
      createUiItemsProviders: () => [
        {
          id: "TreeWidgetUIProvider",
          getWidgets: () => {
            const trees: TreeDefinition[] = [
              {
                id: ModelsTreeComponent.id,
                // eslint-disable-next-line @typescript-eslint/unbound-method
                getLabel: ModelsTreeComponent.getLabel,
                isSearchable: true,
                render: (props) => (
                  <ModelsTreeWithOptions
                    hierarchyConfig={{
                      subjects: {
                        root: "exclude",
                      },
                    }}
                    searchText={props.searchText}
                    selectionStorage={unifiedSelectionStorage}
                    selectionMode={"extended"}
                    onPerformanceMeasured={props.onPerformanceMeasured}
                    onFeatureUsed={props.onFeatureUsed}
                    treeLabel={props.treeLabel}
                  />
                ),
              },
              {
                id: CategoriesTreeComponent.id,
                // eslint-disable-next-line @typescript-eslint/unbound-method
                getLabel: CategoriesTreeComponent.getLabel,
                isSearchable: true,
                render: (props) => (
                  <CategoriesTreeComponent
                    searchText={props.searchText}
                    selectionStorage={unifiedSelectionStorage}
                    onPerformanceMeasured={props.onPerformanceMeasured}
                    onFeatureUsed={props.onFeatureUsed}
                    treeLabel={props.treeLabel}
                    hierarchyConfig={{ elements: { nodes: "include" } }}
                  />
                ),
              },
              {
                id: IModelContentTreeComponent.id,
                // eslint-disable-next-line @typescript-eslint/unbound-method
                getLabel: IModelContentTreeComponent.getLabel,
                render: (props) => (
                  <IModelContentTreeComponent
                    hierarchyConfig={{
                      hideRootSubject: true,
                    }}
                    selectionStorage={unifiedSelectionStorage}
                    onPerformanceMeasured={props.onPerformanceMeasured}
                    onFeatureUsed={props.onFeatureUsed}
                    treeLabel={props.treeLabel}
                  />
                ),
              },
              {
                id: ExternalSourcesTreeComponent.id,
                // eslint-disable-next-line @typescript-eslint/unbound-method
                getLabel: ExternalSourcesTreeComponent.getLabel,
                render: (props) => (
                  <ExternalSourcesTreeComponent
                    selectionStorage={unifiedSelectionStorage}
                    onPerformanceMeasured={props.onPerformanceMeasured}
                    onFeatureUsed={props.onFeatureUsed}
                    treeLabel={props.treeLabel}
                  />
                ),
              },
              {
                id: ClassificationsTreeComponent.id,
                getLabel: () => "Classifications tree",
                isSearchable: true,
                render: (props) => (
                  <ClassificationsTreeComponent
                    searchText={props.searchText}
                    selectionStorage={unifiedSelectionStorage}
                    hierarchyConfig={{ rootClassificationSystemCode: "50k classifications" }}
                    getMenuActions={({ targetNode }) => [<TreeNodeRenameAction key={"renameAction"} node={targetNode} />]}
                    getEditingProps={(node) => ({
                      onLabelChanged: (newLabel: string) => {
                        console.log("node label changed", node, newLabel);
                      },
                    })}
                    treeLabel={props.treeLabel}
                  />
                ),
                shouldShow: async (imodel) => ClassificationsTreeComponent.isSupportedByIModel(imodel),
              },
              {
                id: "CustomClassificationsTree",
                getLabel: () => "Custom Classifications tree",
                isSearchable: true,
                render: (props) => <CustomClassificationsTree searchText={props.searchText} />,
              },
            ];
            return [
              createTreeWidget({
                localization: IModelApp.localization,
                trees,
                onPerformanceMeasured: (feature: string, elapsedTime: number) => {
                  console.log(`TreeWidget [${feature}] took ${elapsedTime} ms`);
                },
                onFeatureUsed: (feature: string) => {
                  console.log(`TreeWidget [${feature}] used`);
                },
              }),
            ];
          },
        },
      ],
    },
  ],
  [
    "property-grid",
    {
      initialize: async () => PropertyGridManager.initialize(),
      createUiItemsProviders: () => [
        {
          id: "PropertyGridUIProvider",
          getWidgets: () => {
            return [
              createPropertyGrid({
                autoExpandChildCategories: true,
                ancestorsNavigationControls: (props) => <AncestorsNavigationControls {...props} />,
                contextMenuItems: [
                  (props) => <AddFavoritePropertyContextMenuItem {...props} />,
                  (props) => <RemoveFavoritePropertyContextMenuItem {...props} />,
                  (props) => <CopyPropertyTextContextMenuItem {...props} />,
                  (props) => <CustomizeFormatPropertyContextMenuItem {...props} />,
                ],
                settingsMenuItems: [(props) => <ShowHideEmptyValuesSettingsMenuItem {...props} persist={true} />],
                onPerformanceMeasured: (feature, elapsedTime) => {
                  console.log(`PropertyGrid [${feature}] took ${elapsedTime} ms`);
                },
                onFeatureUsed: (feature) => {
                  console.log(`PropertyGrid [${feature}] used`);
                },
                selectionStorage: unifiedSelectionStorage,
                isPropertyEditingEnabled: true,
                onPropertyUpdated: async ({ newValue }) => {
                  console.log(`Updated new value`, newValue);
                  return true;
                },
              }),
            ];
          },
        },
      ],
    },
  ],
  [
    // property grid built on `@itwin/presentation-content`, for comparing it with the `property-grid` one
    "property-grid-new",
    {
      initialize: async () => PropertyGridManager.initialize(),
      createUiItemsProviders: () => [
        {
          id: "PropertyGridNewUIProvider",
          getWidgets: () => {
            return [
              {
                ...PropertyGridNext.createPropertyGrid({
                  autoExpandChildCategories: true,
                  ancestorsNavigationControls: (props) => <PropertyGridNext.AncestorsNavigationControls {...props} />,
                  contextMenuItems: [
                    (props) => <PropertyGridNext.CopyPropertyTextContextMenuItem {...props} />,
                    (props) => <CustomizeFormatPropertyContextMenuItemNext {...props} />,
                  ],
                  settingsMenuItems: [(props) => <PropertyGridNext.ShowHideEmptyValuesSettingsMenuItem {...props} persist={true} />],
                  onPerformanceMeasured: (feature, elapsedTime) => {
                    console.log(`PropertyGrid (next) [${feature}] took ${elapsedTime} ms`);
                  },
                  onFeatureUsed: (feature) => {
                    console.log(`PropertyGrid (next) [${feature}] used`);
                  },
                  selectionStorage: unifiedSelectionStorage,
                }),
                label: "Properties (new)",
              },
            ];
          },
        },
      ],
    },
  ],
  [
    "measure-tools",
    {
      initialize: async () => {
        await MeasureTools.startup();
        MeasurementActionToolbar.setDefaultActionProvider();
      },
      createUiItemsProviders: () => [
        new MeasureToolsUiItemsProvider({
          measurementFormattingProps: {
            distance: {
              bearing: {
                koqName: "Nonexistent.BEARING", // Intentionally non existent KoQ to fallback to default bearing formatting by the tool
                persistenceUnitName: "Units.RAD",
              },
            },
          },
        }),
      ],
    },
  ],
  [
    "map-layers",
    {
      initialize: async () => {
        await MapLayersFormats.initialize();
        await MapLayersUI.initialize({ iTwinConfig: new MapLayersPrefBrowserStorage() });
      },
      createUiItemsProviders: () => {
        return [new MapLayersUiItemsProvider({ baseMapLayers: createDefaultGoogleMapsBaseMaps() }), new FeatureInfoUiItemsProvider({})];
      },
    },
  ],
  [
    "geo-tools",
    {
      initialize: async () => {
        await GeoTools.initialize();
      },
      // TODO: Use next line to use Google API
      // createUiItemsProviders: () => [new GeoToolsAddressSearchProvider(new GoogleAddressProvider)],
      createUiItemsProviders: () => [new GeoToolsAddressSearchProvider()],
    },
  ],
  [
    "layers-widget",
    {
      initialize: async () => {
        await initializeLayers();
      },
      createUiItemsProviders: () => [createLayersUiProvider()],
    },
  ],
]);

function ModelsTreeWithOptions(props: ComponentProps<typeof ModelsTreeComponent>) {
  const { disableNodesSelection } = useViewerOptionsContext();
  return <ModelsTreeComponent {...props} selectionPredicate={disableNodesSelection ? disabledSelectionPredicate : undefined} />;
}

function disabledSelectionPredicate() {
  return false;
}
