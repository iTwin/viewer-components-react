# Change Log - @itwin/property-grid-react

## 2.1.3

### Patch Changes

- [#1910](https://github.com/iTwin/viewer-components-react/pull/1910): Fixed a crash when right-clicking a property on React 19.3.

## 2.1.2

### Patch Changes

- [#1907](https://github.com/iTwin/viewer-components-react/pull/1907): Publish via npm trusted publishing (OIDC); no functional changes.

## 2.1.1

### Patch Changes

- [#1904](https://github.com/iTwin/viewer-components-react/pull/1904): Fixed property grid context menu overflowing the viewport when opened near its edges. The menu now flips and shifts relative to the cursor to stay fully visible.

## 2.1.0

### Minor Changes

- [#1867](https://github.com/iTwin/viewer-components-react/pull/1867): Load selected elements in sorted pages of 100. Scrolling near the end of the list appends skeleton placeholders and loads the next page, instead of loading every label up front.

  The `elements-list-page-load` performance event is emitted for each page. The `elements-list-load` event is no longer emitted.

## 2.0.2

### Patch Changes

- [#1830](https://github.com/iTwin/viewer-components-react/pull/1830): Add virtualization to element list component.

## 2.0.1

### Patch Changes

- [#1818](https://github.com/iTwin/viewer-components-react/pull/1818): Fix element list overriding element labels with outdated ones.

<!-- This log was last generated on Thu, 16 Jul 2026 13:39:19 GMT and should not be manually modified. -->

<!-- Start content -->

## 2.0.0

Thu, 16 Jul 2026 13:39:19 GMT

### Major changes

- Updated property grid component to use `new` editor system by default. If, for some reason, `legacy` editor system should be used, pass in `editorSystem: "legacy"` prop. ([#1692](https://github.com/iTwin/viewer-components-react/pull/1692))
- Bumped `itwinjs-core` peer dependencies to `^5.11.0`. Moved `@itwin/itwinui-react` from direct dependencies to peer dependencies. Removed support for `react` version `17`. ([#1692](https://github.com/iTwin/viewer-components-react/pull/1692))
- Updated `PropertyGridComponent`, `MultiElementPropertyGrid` and `PropertyGrid` components to require `selectionStorage` prop to be passed in. ([#1692](https://github.com/iTwin/viewer-components-react/pull/1692))
- Bump AppUI peer dependencies to `^5.33.0`. ([#1692](https://github.com/iTwin/viewer-components-react/pull/1692))
- Removed handling of deprecated `Presentation.selection` handling. Now property grid components handle selection only through `selectionStorage` passed in through props. ([#1692](https://github.com/iTwin/viewer-components-react/pull/1692))
- Removed deprecated `PropertyGridUiItemsProvider` API. Removed `shouldShow` callback using `Readonly<KeySet>` from `createPropertyGrid` API. `createPropertyGrid` now requires `selectionStorage` to be passed in. ([#1692](https://github.com/iTwin/viewer-components-react/pull/1692))
- Dropped CommonJS modules support. ([#1692](https://github.com/iTwin/viewer-components-react/pull/1692))
- Bump `@itwin/presentation-components` peer dependency to `^6.0.0`. ([#1692](https://github.com/iTwin/viewer-components-react/pull/1692))

## 1.20.0

Fri, 19 Jun 2026 07:57:27 GMT

### Minor changes

- Added `ShowHideEmptyValuesSettingsMenuItem` and `EmptyValuesSettingContext` whose names match the rendered `Show/Hide Empty Values` setting and deprecated `ShowHideNullValuesSettingsMenuItem` and `NullValueSettingContext` in favor of them. Also fixed the setting incorrectly hiding boolean and merged properties. ([#1724](https://github.com/iTwin/viewer-components-react/pull/1724))

### Patches

- Downgrade missing `IModelApp.userPreferences` log from error to warning and deduplicate ([#1718](https://github.com/iTwin/viewer-components-react/pull/1718))

## 1.19.9

Mon, 01 Jun 2026 13:08:04 GMT

### Patches

- Update prop types to use `type` instead of `interface` when building types on top of types coming from dependencies. ([#1685](https://github.com/iTwin/viewer-components-react/pull/1685))

## 1.19.8

Mon, 18 May 2026 18:26:36 GMT

### Patches

- [property-grid] convert `FilteringPropertyGridProps` from interface to type ([#1684](https://github.com/iTwin/viewer-components-react/pull/1684))

## 1.19.7

Thu, 07 May 2026 14:10:55 GMT

### Patches

- Bump dependencies to resolve vulnerabilities ([#1672](https://github.com/iTwin/viewer-components-react/pull/1672))

## 1.19.6

Mon, 09 Feb 2026 12:17:01 GMT

### Patches

- Bump dependencies. ([#1582](https://github.com/iTwin/viewer-components-react/pull/1582))

## 1.19.5

Fri, 17 Oct 2025 15:36:01 GMT

### Patches

- Bump versions of presentation packages. ([#1480](https://github.com/iTwin/viewer-components-react/pull/1480))
- Bump versions of presentation packages. ([#1478](https://github.com/iTwin/viewer-components-react/pull/1478))

## 1.19.4

Wed, 27 Aug 2025 11:06:53 GMT

### Patches

- Open property grid if selection contains something before property grid is added to frontstage ([#1427](https://github.com/iTwin/viewer-components-react/pull/1427))

## 1.19.3

Wed, 20 Aug 2025 13:45:50 GMT

### Patches

- Fix quantity formatting not working in editable property grid. ([#1407](https://github.com/iTwin/viewer-components-react/pull/1407))
- Bump package dependencies. ([#1407](https://github.com/iTwin/viewer-components-react/pull/1407))

## 1.19.2

Fri, 20 Jun 2025 17:05:06 GMT

### Patches

- Update itwinjs-core dependencies to v5.0.0 ([#1349](https://github.com/iTwin/viewer-components-react/pull/1349))

## 1.19.1

Mon, 02 Jun 2025 13:19:21 GMT

### Patches

- Fix property grid not loading data when using `SelectionStorage` directly. ([#1338](https://github.com/iTwin/viewer-components-react/pull/1338))

## 1.19.0

Mon, 19 May 2025 16:58:21 GMT

### Minor changes

- Add support for iTwin.js v5.0 ([#1326](https://github.com/iTwin/viewer-components-react/pull/1326))

## 1.18.1

Mon, 28 Apr 2025 11:04:44 GMT

### Patches

- Reduce `filter-properties` feature reporting duplication. ([#1296](https://github.com/iTwin/viewer-components-react/pull/1296))

## 1.18.0

Fri, 14 Mar 2025 21:21:43 GMT

### Minor changes

- Add an optional `onCopy` prop to `CopyPropertyTextContextMenuItem` to allow supplying a custom value copying function. ([#1233](https://github.com/iTwin/viewer-components-react/pull/1233))
- Add an optional `getParentInstanceKey` prop to `MultiElementPropertyGrid` to allow supplying a custom implementation for getting parent instance key. ([#1233](https://github.com/iTwin/viewer-components-react/pull/1233))

## 1.17.1

Thu, 06 Mar 2025 12:37:44 GMT

### Patches

- Update import to use `@itwin/core-bentley` for types that are reexported by `@itwin/core-common` ([#1232](https://github.com/iTwin/viewer-components-react/pull/1232))

## 1.17.0

Thu, 27 Feb 2025 12:34:52 GMT

### Minor changes

- Introduce `widgetId` prop for `createPropertyWidget` to allow creating multiple property grid widgets in an application. ([#1223](https://github.com/iTwin/viewer-components-react/pull/1223))

## 1.16.0

Fri, 14 Feb 2025 15:54:49 GMT

### Minor changes

- Added optional `selectionStorage` prop to `createPropertyGrid` function and `MultiElementPropertyGrid` component. This allows using `@itwin/unified-selection` to manage selection state, rather than relying on soon-to-be deprecated unified selection API from `@itwin/presentation-frontend`. The prop will be made required in next major release. ([#1184](https://github.com/iTwin/viewer-components-react/pull/1184))

### Patches

- Improve API docs ([#1185](https://github.com/iTwin/viewer-components-react/pull/1185))

## 1.15.0

Wed, 29 Jan 2025 21:54:15 GMT

### Minor changes

- Add support for AppUI 5.x ([#1161](https://github.com/iTwin/viewer-components-react/pull/1161))
- Define `type` and `exports` attributes in `package.json`. The `exports attribute prohibits access to APIs that are not intended to be used by external consumers. The `type: \"module\"` attribute addition moves this package a step closer towards dropping CommonJS support - it's now transpiled from ESM to CommonJS instead of the opposite. ([#1161](https://github.com/iTwin/viewer-components-react/pull/1161))

## 1.14.3

Tue, 07 Jan 2025 12:53:32 GMT

### Patches

- Fix property grid always showing "There are no properties containing non-empty values" message, when initial render is made with hidden empty values. ([#1134](https://github.com/iTwin/viewer-components-react/pull/1134))

## 1.14.2

Wed, 18 Dec 2024 12:42:56 GMT

### Patches

- Bump dependencies ([#1122](https://github.com/iTwin/viewer-components-react/pull/1122))

## 1.14.1

Fri, 15 Nov 2024 15:03:19 GMT

### Patches

- DevDependency update ([#1090](https://github.com/iTwin/viewer-components-react/pull/1090))

## 1.14.0

Tue, 12 Nov 2024 12:57:13 GMT

### Minor changes

- Added access to data provider for action button renderers. ([#1082](https://github.com/iTwin/viewer-components-react/pull/1082))

### Patches

- Fixed ancestor navigation and element list not working with the latest unified selection storage. ([#1078](https://github.com/iTwin/viewer-components-react/pull/1078))

## 1.13.0

Thu, 26 Sep 2024 20:21:11 GMT

### Minor changes

- Deprecated `PropertyGridUiItemsProvider`. Use `createPropertyGrid` as its replacement. ([#1052](https://github.com/iTwin/viewer-components-react/pull/1052))

## 1.12.0

Thu, 01 Aug 2024 16:01:52 GMT

### Minor changes

- Visibility of the widget, when creating it using `PropertyGridUiItemsProvider`, can now be controlled using a `propertyGridProps.shouldShow` predicate, which is invoked on every unified selection change. The default behavior stays the same - show the widget when a node or a non-transient element is selected. ([#1009](https://github.com/iTwin/viewer-components-react/pull/1009))

## 1.11.0

Tue, 23 Jul 2024 13:05:22 GMT

### Minor changes

- Add missing peer dependencies ([#1007](https://github.com/iTwin/viewer-components-react/pull/1007))

## 1.10.0

Tue, 09 Jul 2024 13:20:07 GMT

### Minor changes

- Added an informational message when no properties match given filter. ([#982](https://github.com/iTwin/viewer-components-react/pull/982))

## 1.9.1

Fri, 05 Jul 2024 12:20:16 GMT

### Patches

- Fixed zebra stripping not working in element list with newer `@itwin/itwinui-react` version. ([#977](https://github.com/iTwin/viewer-components-react/pull/977))

## 1.9.0

Mon, 10 Jun 2024 17:40:38 GMT

### Minor changes

- Do not export top level `@internal` API through barrel. ([#885](https://github.com/iTwin/viewer-components-react/pull/885))

## 1.8.0

Mon, 29 Apr 2024 14:59:26 GMT

### Minor changes

- Added ability to track usage of `PropertyWidget` features. ([#819](https://github.com/iTwin/viewer-components-react/pull/819))

## 1.7.0

Wed, 17 Apr 2024 15:50:19 GMT

### Minor changes

- Added ability to track performance of `PropertyGrid` component features. ([#807](https://github.com:iTwin/viewer-components-react.git/pull/807))

## 1.6.1

Thu, 04 Apr 2024 14:19:35 GMT

### Patches

- Removed border appearing around search button. ([#804](https://github.com/iTwin/viewer-components-react/pull/804))

## 1.6.0

Thu, 07 Mar 2024 13:37:08 GMT

### Minor changes

- Added support for `@itwin/presentation-components` version `5.x`. ([#793](https://github.com/iTwin/viewer-components-react/pull/793))
- Bumped `@itwin/itwinui-react` dependency version to `3.x` ([#793](https://github.com/iTwin/viewer-components-react/pull/793))

## 1.5.2

Thu, 29 Feb 2024 19:46:34 GMT

### Patches

- Fixed property widget being focused in a panel when there are more widgets and selection changes ([#780](https://github.com/iTwin/viewer-components-react/pull/780))

## 1.5.1

Thu, 18 Jan 2024 15:05:39 GMT

### Patches

- Update `@itwin/itwinui-react` version to `2.12.19`. ([#720](https://github.com/iTwin/viewer-components-react/pull/720))

## 1.5.0

Thu, 11 Jan 2024 14:32:37 GMT

### Minor changes

- Added React 18 support. ([#724](https://github.com/iTwin/viewer-components-react/pull/724))

## 1.4.1

Thu, 04 Jan 2024 16:26:24 GMT

### Patches

- Fix incorrect `PropertyGrid` title on concurrent `getData()` calls.

## 1.4.0

Fri, 10 Nov 2023 14:46:30 GMT

### Minor changes

- Add filtering support.

## 1.3.0

Tue, 29 Aug 2023 13:48:47 GMT

### Minor changes

- Make selected items list striped.

## 1.2.0

Fri, 25 Aug 2023 14:06:04 GMT

### Minor changes

- Sort selected elements list by label in an ascending order.
- Improved property editing workflow by adding data provider to `onPropertyUpdated` callback arguments.

## 1.1.2

Fri, 18 Aug 2023 11:01:29 GMT

### Patches

- Correctly determine if element has parent element when both are instances of the same class.

## 1.1.1

Thu, 17 Aug 2023 14:42:37 GMT

### Patches

- Fixed `Selected elements` button not appearing sometimes when selection changes quickly.

## 1.1.0

Mon, 07 Aug 2023 13:36:23 GMT

### Minor changes

- Added ability to override behavior of default context menu items.

### Patches

- Fixed scrollbar not appearing when property grid content starts overflowing.

## 1.0.1

Mon, 02 Aug 2023 12:11:36 GMT

### Patches

- Render property grid header even when too many elements are selected.

## 1.0.0

Mon, 31 Jul 2023 14:10:09 GMT

### Breaking changes

- Bumped AppUI peer dependencies to `^4.3.0`.
- Replaced `enableAncestorNavigation` property with `ancestorsNavigationControls` to allow using custom components for ancestors navigation.
- Removed properties used to configure data provider in favor of `createDataProvider` prop for supplying custom data provider.
- Removed properties used for enabling/disabling context menu items in favor of `contextMenuItems` list that is now used to populate context menu.
- Removed `customOnDataChanged` property. `createDataProvider` and `IPresentationPropertyDataProvider.onDataChanged` should be used instead.
- Removed `Show/Hide Empty Values` setting from context menu and moved it to the setting dropdown in header.

### Minor changes

- Refactored preferences storing to allow persisting new settings in the future.
- Added settings dropdown menu inside Property Grid header.

### Patches

- Handle errors thrown from property grid component.
- Persist property grid scroll position when switching between widgets.
- Fixed property grid not hiding empty struct and array properties.
- Improved keyboard navigation when navigating from Property Grid to Element List.

## 0.11.0

Tue, 23 May 2023 13:16:11 GMT

_Version update only_

## 0.10.0

Tue, 02 May 2023 16:12:17 GMT

### Minor changes

- Updated to AppUI 4.0 and Presentation 4.0.

## 0.9.0

Mon, 03 Apr 2023 15:34:07 GMT

### Minor changes

- Updated dependencies: `itwinjs-core@3.7`, `appui@4.0`, `presentation-components@4.0`, `itwinui@2.0`.

## 0.8.1

Thu, 04 Aug 2022 20:07:49 GMT

### Patches

- Created `FilteringPropertyGrid` which is called directly when `disableUnifiedSelection` is `true` or called through `FilteringPropertyGridWithUnifiedSelection` when false.

## 0.8.0

Fri, 22 Jul 2022 18:27:54 GMT

### Minor changes

- Persist show/hide null value toggle per user and not per iTwin/iModel

## 0.7.1

Fri, 08 Jul 2022 13:44:34 GMT

### Patches

- Instead of hiding the down navigation button, show it disabled.

## 0.7.0

Fri, 01 Jul 2022 13:49:17 GMT

### Minor changes

- Added ancestor navigation to the property grid.

## 0.6.0

Mon, 27 Jun 2022 20:00:02 GMT

### Minor changes

- Replaces deprecated `Table` with `MenuItem` from `@itwin/itwinui-react`, and fixes warning about deprecated `findDOMNode` usage.

## 0.5.5

Fri, 24 Jun 2022 16:51:25 GMT

### Patches

- Refresh property grid when frontstage changes with active selection set.

## 0.5.4

Wed, 08 Jun 2022 20:23:10 GMT

### Patches

- Added `persistNullValueToggle` property and the code to store this value in `UserPreferences` if true.

## 0.5.3

Thu, 26 May 2022 15:54:07 GMT

### Patches

- Allow a caller to specify a default priority for `PropertyGridUiItemsProvider`.
- Added option `forcePosition` property to `ContextMenuItemInfo`.

## 0.5.2

Wed, 18 May 2022 18:04:59 GMT

### Patches

- If the property grid is minimized do not force it open.

## 0.5.1

Wed, 18 May 2022 15:36:43 GMT

### Patches

- Fixed misaligned property grid header.
- Support overriding property grid auto child category expansion behavior.

## 0.5.0

Thu, 12 May 2022 16:56:06 GMT

### Minor changes

- Add ability to persist shared favorites via consuming app.

## 0.4.4

Wed, 11 May 2022 17:37:15 GMT

### Patches

- Allow default zone location to be overridden.

## 0.4.3

Tue, 10 May 2022 15:21:40 GMT

### Patches

- Manually bump to 0.4.2 to allow previous commits to be published.

## 0.4.1

Mon, 09 May 2022 18:04:58 GMT

### Patches

- Ensure the multi select property grid option appears if applicable when component first mounts.
- Don't open property grid tab when only transient elements (such as view sections) are selected.
- Fix `PropertyGridUiItemsProvider` when loading into AppUI v1.0.

## 0.4.0

Wed, 06 Apr 2022 13:48:44 GMT

### Minor changes

- Hide property grid by default.

### Patches

- `PropertyGridProps` expanded to allow default location.
- Remove widget control and add temporary support for ui 1.0.

## 0.3.1

Mon, 14 Mar 2022 19:46:44 GMT

### Patches

- Removed react-spring dependency, and replaced grid animation with css.

## 0.3.0

Thu, 17 Feb 2022 17:30:48 GMT

### Minor changes

- Update initialization to be lazy and make arguments optional.

## 0.2.1

Fri, 04 Feb 2022 00:43:35 GMT

### Patches

- Update scss to be pulled from cjs dir.

## 0.2.0

Mon, 24 Jan 2022 19:14:37 GMT

### Minor changes

- Bump to official iTwin.js 3.0 release.

## 0.1.2

Wed, 19 Jan 2022 17:39:40 GMT

### Patches

- Updated to latest rc, dev-185, and updated deps.

## 0.1.1

Wed, 12 Jan 2022 13:59:35 GMT

### Patches

- iTwin.js 3.0 first rc.
