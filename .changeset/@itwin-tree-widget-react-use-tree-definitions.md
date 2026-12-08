---
"@itwin/tree-widget-react": minor
---

Models, categories and classifications trees now use hierarchy definitions from `@itwin/presentation-tree-definitions`.

`TreeWidgetViewport` functions now accept read-only ID collections: `changeModelDisplay`, `changeCategoryDisplay`, `setPerModelCategoryOverride` and `clearPerModelCategoryOverrides` take `ReadonlyArray` / `ReadonlySet` of IDs, and `setNeverDrawn` / `setAlwaysDrawn` take a `ReadonlySet`.
