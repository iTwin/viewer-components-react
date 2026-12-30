/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { useActiveIModelConnection } from "@itwin/appui-react";
import { IModelConnectionProvider } from "@itwin/imodel-components-react";
import { createPropertyGridWidget } from "../../components/PropertyGridWidget.js";
import { TelemetryContextProvider } from "../../hooks/UseTelemetryContext.js";
import { PreferencesContextProvider } from "../../PropertyGridPreferencesContext.js";
import { useContentAccess } from "../UseContentAccess.js";
import { MultiElementPropertyGrid } from "./MultiElementPropertyGrid.js";

import type { Widget } from "@itwin/appui-react";
import type { IModelConnection } from "@itwin/core-frontend";
import type { OmitOverUnion } from "@itwin/presentation-shared";
import type { Selectables } from "@itwin/unified-selection";
import type { PreferencesStorage } from "../../api/PreferencesStorage.js";
import type { TelemetryContextProviderProps } from "../../hooks/UseTelemetryContext.js";
import type { MultiElementPropertyGridProps } from "./MultiElementPropertyGrid.js";

/**
 * Props for `PropertyGridComponent` component.
 * @beta
 */
export type PropertyGridComponentProps = OmitOverUnion<MultiElementPropertyGridProps, "imodelAccess" | "imodelChanged"> &
  TelemetryContextProviderProps & {
    /**
     * Custom storage that should be used for persisting preferences.
     * Defaults to `IModelAppUserPreferencesStorage` that uses `IModelApp.userPreferences`.
     */
    preferencesStorage?: PreferencesStorage;
  };

/**
 * Component that renders properties of instances selected in unified selection, for the active iModel. Content is
 * loaded with `@itwin/presentation-content`, and loaded again when iModel data changes. Values with units are
 * formatted using formats from `IModelApp.formatsProvider`.
 * @beta
 */
export function PropertyGridComponent({ preferencesStorage, onPerformanceMeasured, onFeatureUsed, ...props }: PropertyGridComponentProps) {
  const imodel = useActiveIModelConnection();
  if (!imodel) {
    return null;
  }

  return (
    <IModelConnectionProvider iModelConnection={imodel}>
      <TelemetryContextProvider onPerformanceMeasured={onPerformanceMeasured} onFeatureUsed={onFeatureUsed}>
        <PreferencesContextProvider storage={preferencesStorage}>
          <IModelPropertyGrid {...props} imodel={imodel} />
        </PreferencesContextProvider>
      </TelemetryContextProvider>
    </IModelConnectionProvider>
  );
}

function IModelPropertyGrid({
  imodel,
  ...props
}: OmitOverUnion<MultiElementPropertyGridProps, "imodelAccess" | "imodelChanged"> & { imodel: IModelConnection }) {
  const contentAccess = useContentAccess(imodel);
  return <MultiElementPropertyGrid {...props} {...contentAccess} />;
}

/**
 * Props for `createPropertyGrid`.
 * @beta
 */
export type PropertyGridWidgetProps = PropertyGridComponentProps & {
  /**
   * A custom id to use for the created widget. Should be supplied when creating multiple property grid widgets to
   * make sure they don't conflict with each other in AppUI system.
   *
   * Defaults to `"vcr:PropertyGridComponent-next"`.
   */
  widgetId?: string;
  /** Predicate indicating if the widget should be shown for the current selection set. */
  shouldShow?: (selection: Selectables) => Promise<boolean>;
};

const DEFAULT_WIDGET_ID = "vcr:PropertyGridComponent-next";

/**
 * Creates a property grid widget definition that should be returned from `UiItemsProvider.getWidgets()`. The widget
 * renders `PropertyGridComponent`.
 * @beta
 */
export function createPropertyGrid(props: PropertyGridWidgetProps): Widget {
  const { widgetId: widgetIdProp, selectionStorage, shouldShow, ...propertyGridComponentProps } = props;
  return createPropertyGridWidget({
    widgetId: widgetIdProp ?? DEFAULT_WIDGET_ID,
    selectionStorage,
    shouldShow,
    propertyGridComponent: <PropertyGridComponent {...propertyGridComponentProps} selectionStorage={selectionStorage} />,
  });
}
