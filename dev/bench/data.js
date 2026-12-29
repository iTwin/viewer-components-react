window.BENCHMARK_DATA = {
  "lastUpdate": 1798560569067,
  "repoUrl": "https://github.com/iTwin/viewer-components-react",
  "entries": {
    "Tree-Widget benchmark": [
      {
        "commit": {
          "author": {
            "name": "iTwin",
            "username": "iTwin"
          },
          "committer": {
            "name": "iTwin",
            "username": "iTwin"
          },
          "id": "d60709aa383d111fc93184b990976178bd02a46a",
          "message": "Add performance tests",
          "timestamp": "2025-05-05T14:27:08Z",
          "url": "https://github.com/iTwin/viewer-components-react/pull/1310/commits/d60709aa383d111fc93184b990976178bd02a46a"
        },
        "date": 1746638211025,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2422.39,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1681,
            "unit": "ms",
            "extra": "count: 7\nmax: 1681\np95: 1681\nmedian: 31"
          },
          {
            "name": "categories tree creates initial filtered view for 5k items",
            "value": 178.46,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 5k items (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 2\nmax: 45\np95: 45\nmedian: 40.5"
          },
          {
            "name": "categories tree changes visibility for 5k items",
            "value": 2032.8,
            "unit": "ms"
          },
          {
            "name": "categories tree changes visibility for 5k items (P95 of main thread blocks)",
            "value": 212,
            "unit": "ms",
            "extra": "count: 21\nmax: 304\np95: 212\nmedian: 34"
          },
          {
            "name": "categories tree changes visibility for 50k items",
            "value": 24876.9,
            "unit": "ms"
          },
          {
            "name": "categories tree changes visibility for 50k items (P95 of main thread blocks)",
            "value": 2028,
            "unit": "ms",
            "extra": "count: 27\nmax: 6942\np95: 2028\nmedian: 36"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2305.42,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 360,
            "unit": "ms",
            "extra": "count: 11\nmax: 360\np95: 360\nmedian: 35"
          },
          {
            "name": "models tree creates initial filtered view for 5k target items",
            "value": 156.82,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 5k target items (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changes visibility for 5k items",
            "value": 10053.66,
            "unit": "ms"
          },
          {
            "name": "models tree changes visibility for 5k items (P95 of main thread blocks)",
            "value": 421,
            "unit": "ms",
            "extra": "count: 10\nmax: 421\np95: 421\nmedian: 28"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ccdccffd2d9c2e1cafead78c1b57744eb6abeca5",
          "message": "Add performance tests (#1310)\n\n* Add performance tests\n\n* Run prettier and lint\n\n* Run extract\n\n* add benchmark command to root package.json\n\n* Create initial gh pages branch with data\n\n* Remove autopush\n\n* Update apps/performance-tests/src/tree-widget/StatelessHierarchyProvider.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Adress comments\n\n* Remove IS_REACT_ACT_ENVIRONMENT\n\n* Eslint fix\n\n* Update apps/performance-tests/src/util/Datasets.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update apps/performance-tests/src/util/Datasets.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Adress comments\n\n* Run lint\n\n* Adress comments\n\n* Update apps/performance-tests/src/tree-widget/VisibilityUtilities.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Adjust how definition container id is retrieved\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-05-14T08:46:51-04:00",
          "tree_id": "cb906ce514a7503781e70cdbfe262f83a38724f3",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ccdccffd2d9c2e1cafead78c1b57744eb6abeca5"
        },
        "date": 1747227378443,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2344.12,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1677,
            "unit": "ms",
            "extra": "count: 6\nmax: 1677\np95: 1677\nmedian: 35"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9722.96,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3263,
            "unit": "ms",
            "extra": "count: 18\nmax: 3263\np95: 3263\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6967.95,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4280,
            "unit": "ms",
            "extra": "count: 7\nmax: 4280\np95: 4280\nmedian: 43"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2302.16,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 368,
            "unit": "ms",
            "extra": "count: 10\nmax: 368\np95: 368\nmedian: 33.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48154.59,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 284,
            "unit": "ms",
            "extra": "count: 14\nmax: 284\np95: 284\nmedian: 40"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48020.48,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 356,
            "unit": "ms",
            "extra": "count: 16\nmax: 356\np95: 356\nmedian: 30"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 46572.02,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 252,
            "unit": "ms",
            "extra": "count: 17\nmax: 252\np95: 252\nmedian: 29"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49901.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 477,
            "unit": "ms",
            "extra": "count: 19\nmax: 477\np95: 477\nmedian: 32"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mdastous-bentley@users.noreply.github.com",
            "name": "Michel D'Astous",
            "username": "mdastous-bentley"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2ea00ead2c5c4a297907b64456a0b5c9628a251",
          "message": "Google Maps support (#1304)\n\n* wip\n\n* get viewer working\n\n* wip\n\n* fix build\n\n* wip\n\n* fix tests\n\n* clean up\n\n* wip\n\n* fixed deprecated properties\n\n* code clean up\n\n* code clean up\n\n* update presentation deps to versions that properly support core @ 5.0-rc\n\n* Removed `import *` from map-layers-formats\n\n* beachball change\n\n* pnpm change\n\n* update root readme to mention itwinjs 5 compatible pkgs\n\n* revert file\n\n---------\n\nCo-authored-by: Arun George <aruniverse@users.noreply.github.com>\nCo-authored-by: Grigas Petraitis <35135765+grigasp@users.noreply.github.com>\nCo-authored-by: Arun George <11051042+aruniverse@users.noreply.github.com>",
          "timestamp": "2025-05-14T17:09:33-04:00",
          "tree_id": "dfb6511ac887bf8eeea842659f48e10fa07401c6",
          "url": "https://github.com/iTwin/viewer-components-react/commit/d2ea00ead2c5c4a297907b64456a0b5c9628a251"
        },
        "date": 1747257497562,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2354.11,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1641,
            "unit": "ms",
            "extra": "count: 4\nmax: 1641\np95: 1641\nmedian: 106"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10864.18,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 4369,
            "unit": "ms",
            "extra": "count: 19\nmax: 4369\np95: 4369\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7059.2,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3878,
            "unit": "ms",
            "extra": "count: 7\nmax: 3878\np95: 3878\nmedian: 56"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2179.79,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 261,
            "unit": "ms",
            "extra": "count: 9\nmax: 261\np95: 261\nmedian: 27"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 44622.29,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 278,
            "unit": "ms",
            "extra": "count: 14\nmax: 278\np95: 278\nmedian: 40"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 45259.93,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 248,
            "unit": "ms",
            "extra": "count: 14\nmax: 248\np95: 248\nmedian: 31.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 45230.2,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 267,
            "unit": "ms",
            "extra": "count: 17\nmax: 267\np95: 267\nmedian: 34"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48001.91,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 499,
            "unit": "ms",
            "extra": "count: 16\nmax: 499\np95: 499\nmedian: 50"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "63987cc2d20b2a258819d4ac76774deaf7b627b1",
          "message": "applying package updates",
          "timestamp": "2025-05-15T05:33:32Z",
          "tree_id": "0f9f03451972efae84e42f594bf11b9209d66d90",
          "url": "https://github.com/iTwin/viewer-components-react/commit/63987cc2d20b2a258819d4ac76774deaf7b627b1"
        },
        "date": 1747287807659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2382.83,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1652,
            "unit": "ms",
            "extra": "count: 4\nmax: 1652\np95: 1652\nmedian: 111"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 15457.25,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 738,
            "unit": "ms",
            "extra": "count: 37\nmax: 4506\np95: 738\nmedian: 62"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7399.18,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4199,
            "unit": "ms",
            "extra": "count: 8\nmax: 4199\np95: 4199\nmedian: 64.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2406.92,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 183,
            "unit": "ms",
            "extra": "count: 12\nmax: 183\np95: 183\nmedian: 41"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 53988.17,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 110,
            "unit": "ms",
            "extra": "count: 25\nmax: 315\np95: 110\nmedian: 44"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 53633.73,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 138,
            "unit": "ms",
            "extra": "count: 26\nmax: 327\np95: 138\nmedian: 53.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 53491.59,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 113,
            "unit": "ms",
            "extra": "count: 25\nmax: 286\np95: 113\nmedian: 40"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 54435.06,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 341,
            "unit": "ms",
            "extra": "count: 22\nmax: 489\np95: 341\nmedian: 57.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "11051042+aruniverse@users.noreply.github.com",
            "name": "Arun George",
            "username": "aruniverse"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8365a53de8e40dcbf9dc35882f8480219099afe5",
          "message": "[tree-widget] [property-grid] add peers on itwinjs 5 (#1326)",
          "timestamp": "2025-05-19T07:43:07-04:00",
          "tree_id": "7f4d226e78d95c24ba105d653c72ae2e237fc40a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/8365a53de8e40dcbf9dc35882f8480219099afe5"
        },
        "date": 1747655598665,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2520.3,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1670,
            "unit": "ms",
            "extra": "count: 9\nmax: 1670\np95: 1670\nmedian: 34"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 14672.48,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 793,
            "unit": "ms",
            "extra": "count: 36\nmax: 2720\np95: 793\nmedian: 67.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6654.13,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3204,
            "unit": "ms",
            "extra": "count: 9\nmax: 3204\np95: 3204\nmedian: 54"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2413.35,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 332,
            "unit": "ms",
            "extra": "count: 16\nmax: 332\np95: 332\nmedian: 35.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 57423.32,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 147,
            "unit": "ms",
            "extra": "count: 24\nmax: 319\np95: 147\nmedian: 47.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 55985.68,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 313,
            "unit": "ms",
            "extra": "count: 20\nmax: 313\np95: 313\nmedian: 63.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 53717.1,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 110,
            "unit": "ms",
            "extra": "count: 23\nmax: 284\np95: 110\nmedian: 38"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 54101.55,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 382,
            "unit": "ms",
            "extra": "count: 22\nmax: 497\np95: 382\nmedian: 59.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "de399eff2271081277c75a3ce8a73cd776cdf7ed",
          "message": "applying package updates",
          "timestamp": "2025-05-19T16:58:21Z",
          "tree_id": "750b087e521710ed927b661d36ab7e1f9132637b",
          "url": "https://github.com/iTwin/viewer-components-react/commit/de399eff2271081277c75a3ce8a73cd776cdf7ed"
        },
        "date": 1747674528179,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2376.45,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1685,
            "unit": "ms",
            "extra": "count: 7\nmax: 1685\np95: 1685\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 14834.22,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 746,
            "unit": "ms",
            "extra": "count: 39\nmax: 3818\np95: 746\nmedian: 65"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7788.89,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 5068,
            "unit": "ms",
            "extra": "count: 8\nmax: 5068\np95: 5068\nmedian: 42.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2270.06,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 90,
            "unit": "ms",
            "extra": "count: 16\nmax: 90\np95: 90\nmedian: 34"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 53519.33,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 109,
            "unit": "ms",
            "extra": "count: 22\nmax: 324\np95: 109\nmedian: 42.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 57418.05,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 119,
            "unit": "ms",
            "extra": "count: 22\nmax: 345\np95: 119\nmedian: 46.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 57269.61,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 298,
            "unit": "ms",
            "extra": "count: 20\nmax: 298\np95: 298\nmedian: 78.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 58776.95,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 401,
            "unit": "ms",
            "extra": "count: 27\nmax: 513\np95: 401\nmedian: 52"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ca930b1fc0f70467cf3fbe714517e0ee4adccd9d",
          "message": "Update `getFilteredPaths` documentation (#1335)\n\n* Add comments\n\n* Run extract and changeset\n\n* Update doc clarity\n\n* Update readme\n\n* Update extractions\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/UseModelsTree.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/UseModelsTree.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/UseModelsTree.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/UseModelsTree.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/UseModelsTree.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/UseModelsTree.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/README.md\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/README.md\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update change/@itwin-tree-widget-react-4979d818-712d-4f2a-b27e-ac9adef6517b.json\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update snippets\n\n* Update apps/learning-snippets/src/test/tree-widget/FilteredPaths.test.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update apps/learning-snippets/src/test/tree-widget/FilteredPaths.test.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update apps/learning-snippets/src/test/tree-widget/FilteredPaths.test.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* run update extractions\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-06-02T15:03:10+03:00",
          "tree_id": "4c5960bb7662170fa5545c24487cb8300360abd1",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ca930b1fc0f70467cf3fbe714517e0ee4adccd9d"
        },
        "date": 1748866398148,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2342.38,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1682,
            "unit": "ms",
            "extra": "count: 6\nmax: 1682\np95: 1682\nmedian: 31.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 13509.62,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 782,
            "unit": "ms",
            "extra": "count: 33\nmax: 2625\np95: 782\nmedian: 62"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7980.43,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4719,
            "unit": "ms",
            "extra": "count: 8\nmax: 4719\np95: 4719\nmedian: 57.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2268.14,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 222,
            "unit": "ms",
            "extra": "count: 13\nmax: 222\np95: 222\nmedian: 36"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 53035.23,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 128,
            "unit": "ms",
            "extra": "count: 22\nmax: 295\np95: 128\nmedian: 42"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 53410.07,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 286,
            "unit": "ms",
            "extra": "count: 20\nmax: 286\np95: 286\nmedian: 69.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 53260.16,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 109,
            "unit": "ms",
            "extra": "count: 24\nmax: 365\np95: 109\nmedian: 42.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 54236.91,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 356,
            "unit": "ms",
            "extra": "count: 24\nmax: 515\np95: 356\nmedian: 60.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "4c5463565344a77cfd1b7e1811e4ef76037f8f66",
          "message": "applying package updates",
          "timestamp": "2025-06-02T13:19:21Z",
          "tree_id": "207f7c33b51e22713353ae15b6a232a3da3ca981",
          "url": "https://github.com/iTwin/viewer-components-react/commit/4c5463565344a77cfd1b7e1811e4ef76037f8f66"
        },
        "date": 1748870995608,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2410.6,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1703,
            "unit": "ms",
            "extra": "count: 6\nmax: 1703\np95: 1703\nmedian: 30.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 13754.09,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 774,
            "unit": "ms",
            "extra": "count: 35\nmax: 2585\np95: 774\nmedian: 65"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7361.63,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4542,
            "unit": "ms",
            "extra": "count: 7\nmax: 4542\np95: 4542\nmedian: 40"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2349.12,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 282,
            "unit": "ms",
            "extra": "count: 14\nmax: 282\np95: 282\nmedian: 34.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 54805.25,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 347,
            "unit": "ms",
            "extra": "count: 20\nmax: 347\np95: 347\nmedian: 66"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 55206.83,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 113,
            "unit": "ms",
            "extra": "count: 21\nmax: 313\np95: 113\nmedian: 57"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 54753.75,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 132,
            "unit": "ms",
            "extra": "count: 22\nmax: 361\np95: 132\nmedian: 60"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 58931.82,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 496,
            "unit": "ms",
            "extra": "count: 22\nmax: 508\np95: 496\nmedian: 61"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6bb80f1c9307809d157332ba5a1438e062e0eb58",
          "message": "Bump itwinjs-core dependencies to v5.0.0 (#1349)\n\n* Bump itwinjs-core dependencies to v5.0.0\n\n* Add changefile\n\n* Run extract api\n\n* Undo import change update",
          "timestamp": "2025-06-20T13:35:27+03:00",
          "tree_id": "13d25169b39380b030fae9d52520b69294e4cfa3",
          "url": "https://github.com/iTwin/viewer-components-react/commit/6bb80f1c9307809d157332ba5a1438e062e0eb58"
        },
        "date": 1750416313374,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2510.66,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1686,
            "unit": "ms",
            "extra": "count: 6\nmax: 1686\np95: 1686\nmedian: 67.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10433.74,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3502,
            "unit": "ms",
            "extra": "count: 17\nmax: 3502\np95: 3502\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6665.74,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3980,
            "unit": "ms",
            "extra": "count: 7\nmax: 3980\np95: 3980\nmedian: 39"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2239.55,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 14\nmax: 77\np95: 77\nmedian: 32"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 51880.27,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 294,
            "unit": "ms",
            "extra": "count: 12\nmax: 294\np95: 294\nmedian: 33.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 50770.24,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 382,
            "unit": "ms",
            "extra": "count: 14\nmax: 382\np95: 382\nmedian: 32.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 50632.69,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 275,
            "unit": "ms",
            "extra": "count: 13\nmax: 275\np95: 275\nmedian: 38"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 52375.19,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 490,
            "unit": "ms",
            "extra": "count: 19\nmax: 490\np95: 490\nmedian: 39"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "834cdd649d3bbd9971d42e4023c886abe62bebca",
          "message": "Bump fast-xml-parser from 4.3.6 to 4.4.1 in /packages/itwin/tree-widget (#1351)\n\nBumps [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) from 4.3.6 to 4.4.1.\n- [Release notes](https://github.com/NaturalIntelligence/fast-xml-parser/releases)\n- [Changelog](https://github.com/NaturalIntelligence/fast-xml-parser/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/NaturalIntelligence/fast-xml-parser/compare/v4.3.6...v4.4.1)\n\n---\nupdated-dependencies:\n- dependency-name: fast-xml-parser\n  dependency-version: 4.4.1\n  dependency-type: direct:development\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-20T11:12:02Z",
          "tree_id": "36f132870a92182529a01bd9324af8bb2e88e417",
          "url": "https://github.com/iTwin/viewer-components-react/commit/834cdd649d3bbd9971d42e4023c886abe62bebca"
        },
        "date": 1750418492423,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2539.61,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1729,
            "unit": "ms",
            "extra": "count: 6\nmax: 1729\np95: 1729\nmedian: 66.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9643.12,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2931,
            "unit": "ms",
            "extra": "count: 18\nmax: 2931\np95: 2931\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6850.5,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3575,
            "unit": "ms",
            "extra": "count: 9\nmax: 3575\np95: 3575\nmedian: 52"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2300.17,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 305,
            "unit": "ms",
            "extra": "count: 14\nmax: 305\np95: 305\nmedian: 35"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 50046.13,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 285,
            "unit": "ms",
            "extra": "count: 14\nmax: 285\np95: 285\nmedian: 37"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 50137.95,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 277,
            "unit": "ms",
            "extra": "count: 13\nmax: 277\np95: 277\nmedian: 33"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 50754.25,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 268,
            "unit": "ms",
            "extra": "count: 13\nmax: 268\np95: 268\nmedian: 40"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 50722.52,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 488,
            "unit": "ms",
            "extra": "count: 18\nmax: 488\np95: 488\nmedian: 47.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "352f29c44afbada8234be295a67125f538e3b438",
          "message": "applying package updates",
          "timestamp": "2025-06-20T17:05:06Z",
          "tree_id": "6fd130b8beedabdeab71a06bc729963705419899",
          "url": "https://github.com/iTwin/viewer-components-react/commit/352f29c44afbada8234be295a67125f538e3b438"
        },
        "date": 1750439617367,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2362.32,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1608,
            "unit": "ms",
            "extra": "count: 8\nmax: 1608\np95: 1608\nmedian: 30.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 8791.66,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2705,
            "unit": "ms",
            "extra": "count: 17\nmax: 2705\np95: 2705\nmedian: 29"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6116.68,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2994,
            "unit": "ms",
            "extra": "count: 9\nmax: 2994\np95: 2994\nmedian: 34"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2128.03,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 71,
            "unit": "ms",
            "extra": "count: 12\nmax: 71\np95: 71\nmedian: 33.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 45078.69,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 251,
            "unit": "ms",
            "extra": "count: 11\nmax: 251\np95: 251\nmedian: 27"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 44934.69,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 235,
            "unit": "ms",
            "extra": "count: 15\nmax: 235\np95: 235\nmedian: 34"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 44676.15,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 235,
            "unit": "ms",
            "extra": "count: 12\nmax: 235\np95: 235\nmedian: 28.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 45649.8,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 447,
            "unit": "ms",
            "extra": "count: 14\nmax: 447\np95: 447\nmedian: 35.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "96beca02d7274f6ae5e846feee0d8b31e78f8036",
          "message": "Category count query fix (#1364)\n\n* Fix category count query throwing error with large imodels\n\n* Add changeset\n\n* Fix unit test\n\n* Adjust tests\n\n* Add comment\n\n* Adress comment\n\n* Increase waitFor timeout for large imodel test\n\n* Increase waitFor timeout for large imodel test",
          "timestamp": "2025-07-03T14:52:39+03:00",
          "tree_id": "1cb44a2a2b1ddc33f8eca3bbaa65abaccf9e002a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/96beca02d7274f6ae5e846feee0d8b31e78f8036"
        },
        "date": 1751544112007,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2452.54,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1663,
            "unit": "ms",
            "extra": "count: 7\nmax: 1663\np95: 1663\nmedian: 39"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9030.65,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2554,
            "unit": "ms",
            "extra": "count: 15\nmax: 2554\np95: 2554\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6555.08,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3831,
            "unit": "ms",
            "extra": "count: 7\nmax: 3831\np95: 3831\nmedian: 39"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2262.07,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 289,
            "unit": "ms",
            "extra": "count: 10\nmax: 289\np95: 289\nmedian: 37.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 50003.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 279,
            "unit": "ms",
            "extra": "count: 13\nmax: 279\np95: 279\nmedian: 37"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 46806.21,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 239,
            "unit": "ms",
            "extra": "count: 14\nmax: 239\np95: 239\nmedian: 34"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48085.98,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 243,
            "unit": "ms",
            "extra": "count: 14\nmax: 243\np95: 243\nmedian: 38"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49137.77,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 476,
            "unit": "ms",
            "extra": "count: 18\nmax: 476\np95: 476\nmedian: 38.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "358152a41bbb49c65445c5a4c9dfbd639edad74e",
          "message": "[test-viewer] Dependencies bump (#1368)\n\n* Bump test-viewer dependencies\n\n* change\n\n* Update script\n\n* Update screenshots\n\n* Fix e2e screenshots\n\n* change",
          "timestamp": "2025-07-04T18:13:26+03:00",
          "tree_id": "d2e63bb57c26716c4ce9a9529bda89f570de0577",
          "url": "https://github.com/iTwin/viewer-components-react/commit/358152a41bbb49c65445c5a4c9dfbd639edad74e"
        },
        "date": 1751642541458,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2436.07,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1669,
            "unit": "ms",
            "extra": "count: 6\nmax: 1669\np95: 1669\nmedian: 31.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9782.74,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3234,
            "unit": "ms",
            "extra": "count: 17\nmax: 3234\np95: 3234\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6789.27,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3577,
            "unit": "ms",
            "extra": "count: 8\nmax: 3577\np95: 3577\nmedian: 45.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2189.81,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 201,
            "unit": "ms",
            "extra": "count: 13\nmax: 201\np95: 201\nmedian: 45"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 46993.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 263,
            "unit": "ms",
            "extra": "count: 11\nmax: 263\np95: 263\nmedian: 32"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49489.62,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 380,
            "unit": "ms",
            "extra": "count: 13\nmax: 380\np95: 380\nmedian: 30"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 50123.1,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 267,
            "unit": "ms",
            "extra": "count: 14\nmax: 267\np95: 267\nmedian: 35"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49644.01,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 471,
            "unit": "ms",
            "extra": "count: 15\nmax: 471\np95: 471\nmedian: 39"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "146bf78378956cfbbf5bd72fd8d3a9e913cac491",
          "message": "Skip failing release test (#1370)\n\n* Skip test\n\n* Skip failing test",
          "timestamp": "2025-07-07T18:10:36Z",
          "tree_id": "602c305538583e1fa34af5e6cad07c0cef0874c9",
          "url": "https://github.com/iTwin/viewer-components-react/commit/146bf78378956cfbbf5bd72fd8d3a9e913cac491"
        },
        "date": 1751912373085,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2541.28,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1640,
            "unit": "ms",
            "extra": "count: 8\nmax: 1640\np95: 1640\nmedian: 37"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 8980.25,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2585,
            "unit": "ms",
            "extra": "count: 18\nmax: 2585\np95: 2585\nmedian: 30.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6906.36,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3673,
            "unit": "ms",
            "extra": "count: 9\nmax: 3673\np95: 3673\nmedian: 32"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2239.98,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 290,
            "unit": "ms",
            "extra": "count: 12\nmax: 290\np95: 290\nmedian: 31.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 47834.58,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 273,
            "unit": "ms",
            "extra": "count: 12\nmax: 273\np95: 273\nmedian: 37"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47459.73,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 254,
            "unit": "ms",
            "extra": "count: 14\nmax: 254\np95: 254\nmedian: 29.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 46941.77,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 255,
            "unit": "ms",
            "extra": "count: 13\nmax: 255\np95: 255\nmedian: 34"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 47915.99,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 475,
            "unit": "ms",
            "extra": "count: 15\nmax: 475\np95: 475\nmedian: 42"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "20cd7635c386e05e74b856a1118381d2cf0449dc",
          "message": "applying package updates",
          "timestamp": "2025-07-07T19:55:02Z",
          "tree_id": "4f5d7dba6bbe6b586a9eb78fbc7cea295c119f17",
          "url": "https://github.com/iTwin/viewer-components-react/commit/20cd7635c386e05e74b856a1118381d2cf0449dc"
        },
        "date": 1751918663356,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2517.68,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1674,
            "unit": "ms",
            "extra": "count: 9\nmax: 1674\np95: 1674\nmedian: 33"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10325.27,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3623,
            "unit": "ms",
            "extra": "count: 17\nmax: 3623\np95: 3623\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6828.65,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3566,
            "unit": "ms",
            "extra": "count: 8\nmax: 3566\np95: 3566\nmedian: 56.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2180.67,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 69,
            "unit": "ms",
            "extra": "count: 13\nmax: 69\np95: 69\nmedian: 30"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49737.57,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 300,
            "unit": "ms",
            "extra": "count: 10\nmax: 300\np95: 300\nmedian: 68"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49359.69,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 265,
            "unit": "ms",
            "extra": "count: 16\nmax: 265\np95: 265\nmedian: 46.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 50086.26,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 271,
            "unit": "ms",
            "extra": "count: 15\nmax: 271\np95: 271\nmedian: 33"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 52097.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 493,
            "unit": "ms",
            "extra": "count: 17\nmax: 493\np95: 493\nmedian: 42"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45a43724fbcdd432bb5a55aafb1d5e9a2d837a29",
          "message": "Move integration test to performance tests (#1371)\n\n* Move integration test to performance tests\n\n* Update apps/performance-tests/src/tree-widget/VisibilityUtilities.ts\n\nCo-authored-by: Saulius Skliutas <24278440+saskliutas@users.noreply.github.com>\n\n* Simplify condition\n\n---------\n\nCo-authored-by: Saulius Skliutas <24278440+saskliutas@users.noreply.github.com>",
          "timestamp": "2025-07-09T11:36:46+03:00",
          "tree_id": "4cd51dfe5660e905912c63c7b695c5b14c012424",
          "url": "https://github.com/iTwin/viewer-components-react/commit/45a43724fbcdd432bb5a55aafb1d5e9a2d837a29"
        },
        "date": 1752050779014,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2501.62,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1646,
            "unit": "ms",
            "extra": "count: 9\nmax: 1646\np95: 1646\nmedian: 37"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9365.94,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2999,
            "unit": "ms",
            "extra": "count: 17\nmax: 2999\np95: 2999\nmedian: 30"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7222.64,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3997,
            "unit": "ms",
            "extra": "count: 7\nmax: 3997\np95: 3997\nmedian: 63"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2269.65,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 296,
            "unit": "ms",
            "extra": "count: 13\nmax: 296\np95: 296\nmedian: 36"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15964.56,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 3781,
            "unit": "ms",
            "extra": "count: 11\nmax: 3781\np95: 3781\nmedian: 35"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48831.79,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 289,
            "unit": "ms",
            "extra": "count: 10\nmax: 289\np95: 289\nmedian: 53.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47639.33,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 254,
            "unit": "ms",
            "extra": "count: 18\nmax: 254\np95: 254\nmedian: 36"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48088.83,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 247,
            "unit": "ms",
            "extra": "count: 13\nmax: 247\np95: 247\nmedian: 34"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48109.13,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 452,
            "unit": "ms",
            "extra": "count: 14\nmax: 452\np95: 452\nmedian: 48"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ffeaba0dd2c6e5c62e89f25da999ec229a5f3c58",
          "message": "[Tree widget]: Add missing peers (#1376)\n\n* Add missing peer dependencies\n\n* change",
          "timestamp": "2025-07-14T14:37:32+03:00",
          "tree_id": "301a600363ae6a7d586d76564ad04cee5be462ba",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ffeaba0dd2c6e5c62e89f25da999ec229a5f3c58"
        },
        "date": 1752493615777,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2467.36,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1647,
            "unit": "ms",
            "extra": "count: 7\nmax: 1647\np95: 1647\nmedian: 32"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9277.26,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2781,
            "unit": "ms",
            "extra": "count: 17\nmax: 2781\np95: 2781\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6782.91,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3572,
            "unit": "ms",
            "extra": "count: 10\nmax: 3572\np95: 3572\nmedian: 43"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2241.72,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 365,
            "unit": "ms",
            "extra": "count: 9\nmax: 365\np95: 365\nmedian: 31"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15092.44,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4159,
            "unit": "ms",
            "extra": "count: 11\nmax: 4159\np95: 4159\nmedian: 65"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48788.79,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 270,
            "unit": "ms",
            "extra": "count: 11\nmax: 270\np95: 270\nmedian: 34"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48610.02,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 255,
            "unit": "ms",
            "extra": "count: 14\nmax: 255\np95: 255\nmedian: 51"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48140.07,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 254,
            "unit": "ms",
            "extra": "count: 14\nmax: 254\np95: 254\nmedian: 35.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49445.49,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 487,
            "unit": "ms",
            "extra": "count: 14\nmax: 487\np95: 487\nmedian: 34.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "a6bcc7cea107ade0d570d9a36d0a5166e125ec64",
          "message": "applying package updates",
          "timestamp": "2025-07-14T12:38:56Z",
          "tree_id": "86ce4b42adb99f098f904d6abc5ed5eab6fb5db6",
          "url": "https://github.com/iTwin/viewer-components-react/commit/a6bcc7cea107ade0d570d9a36d0a5166e125ec64"
        },
        "date": 1752497305341,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2585.57,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1706,
            "unit": "ms",
            "extra": "count: 8\nmax: 1706\np95: 1706\nmedian: 32.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9419.95,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2969,
            "unit": "ms",
            "extra": "count: 16\nmax: 2969\np95: 2969\nmedian: 30.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6678.6,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3471,
            "unit": "ms",
            "extra": "count: 9\nmax: 3471\np95: 3471\nmedian: 32"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2215.98,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 296,
            "unit": "ms",
            "extra": "count: 9\nmax: 296\np95: 296\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15076.67,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4137,
            "unit": "ms",
            "extra": "count: 10\nmax: 4137\np95: 4137\nmedian: 452.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48100.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 315,
            "unit": "ms",
            "extra": "count: 14\nmax: 315\np95: 315\nmedian: 41"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47944.53,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 257,
            "unit": "ms",
            "extra": "count: 16\nmax: 257\np95: 257\nmedian: 36"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 47758.17,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 254,
            "unit": "ms",
            "extra": "count: 17\nmax: 254\np95: 254\nmedian: 35"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49644.76,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 463,
            "unit": "ms",
            "extra": "count: 13\nmax: 463\np95: 463\nmedian: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "716fac477486d6a6ee5461677d6436d1230665b4",
          "message": "Update @itwin/presentation-hierarchies and @itwin/presentation-hierarchies-react dependency versions (#1379)\n\n* Update package versions\n\n* Fix takeUntil issues",
          "timestamp": "2025-07-18T10:48:05-04:00",
          "tree_id": "c6514ca526585b8cf3948ea66afb214a5fd345aa",
          "url": "https://github.com/iTwin/viewer-components-react/commit/716fac477486d6a6ee5461677d6436d1230665b4"
        },
        "date": 1752850693991,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2454.59,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1702,
            "unit": "ms",
            "extra": "count: 6\nmax: 1702\np95: 1702\nmedian: 31.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9659.61,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2930,
            "unit": "ms",
            "extra": "count: 16\nmax: 2930\np95: 2930\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6238.52,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3044,
            "unit": "ms",
            "extra": "count: 9\nmax: 3044\np95: 3044\nmedian: 37"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2369.63,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 296,
            "unit": "ms",
            "extra": "count: 13\nmax: 296\np95: 296\nmedian: 32"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 16918.55,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4022,
            "unit": "ms",
            "extra": "count: 11\nmax: 4022\np95: 4022\nmedian: 38"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 52548.79,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 296,
            "unit": "ms",
            "extra": "count: 17\nmax: 296\np95: 296\nmedian: 33"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 52680.16,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 295,
            "unit": "ms",
            "extra": "count: 13\nmax: 295\np95: 295\nmedian: 46"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 52862.2,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 287,
            "unit": "ms",
            "extra": "count: 15\nmax: 287\np95: 287\nmedian: 44"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 53453.63,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 498,
            "unit": "ms",
            "extra": "count: 17\nmax: 498\np95: 498\nmedian: 37"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8394f55100949c152f6061b3844a27e62986f7d5",
          "message": "Add prettier to the pipeline (#1384)\n\n* Add prettier\n\n* Add changeset",
          "timestamp": "2025-07-23T07:02:23-04:00",
          "tree_id": "10d585a6424af141f902da7fed1667e563f3fc76",
          "url": "https://github.com/iTwin/viewer-components-react/commit/8394f55100949c152f6061b3844a27e62986f7d5"
        },
        "date": 1753269117113,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2383.69,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1647,
            "unit": "ms",
            "extra": "count: 7\nmax: 1647\np95: 1647\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10170.41,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3858,
            "unit": "ms",
            "extra": "count: 18\nmax: 3858\np95: 3858\nmedian: 30.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6741.61,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3685,
            "unit": "ms",
            "extra": "count: 10\nmax: 3685\np95: 3685\nmedian: 43"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2307.68,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 381,
            "unit": "ms",
            "extra": "count: 13\nmax: 381\np95: 381\nmedian: 30"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15397.87,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4536,
            "unit": "ms",
            "extra": "count: 12\nmax: 4536\np95: 4536\nmedian: 61"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 50388.61,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 297,
            "unit": "ms",
            "extra": "count: 11\nmax: 297\np95: 297\nmedian: 43"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48193.28,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 266,
            "unit": "ms",
            "extra": "count: 13\nmax: 266\np95: 266\nmedian: 50"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48822.67,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 270,
            "unit": "ms",
            "extra": "count: 15\nmax: 270\np95: 270\nmedian: 31"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48712.43,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 479,
            "unit": "ms",
            "extra": "count: 16\nmax: 479\np95: 479\nmedian: 44"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b00fd369efde15ccabbecae582777139e4fac126",
          "message": "[Tree-widget]: Fix categories tree visibility inversion incorrectly changing per model category override (#1381)\n\n* Fix categories tree inversion incorrectly changing per model category override.\n\n* Refactor category inversion logic\n\n* Adress comment",
          "timestamp": "2025-07-23T12:23:00Z",
          "tree_id": "21143b31180c6d7c293b812cde3453a51f9ccdd5",
          "url": "https://github.com/iTwin/viewer-components-react/commit/b00fd369efde15ccabbecae582777139e4fac126"
        },
        "date": 1753273952367,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2425.02,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1714,
            "unit": "ms",
            "extra": "count: 5\nmax: 1714\np95: 1714\nmedian: 38"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10754.61,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3847,
            "unit": "ms",
            "extra": "count: 18\nmax: 3847\np95: 3847\nmedian: 33.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6596.2,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3256,
            "unit": "ms",
            "extra": "count: 8\nmax: 3256\np95: 3256\nmedian: 44"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2400.52,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 313,
            "unit": "ms",
            "extra": "count: 15\nmax: 313\np95: 313\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 16723.53,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 3898,
            "unit": "ms",
            "extra": "count: 10\nmax: 3898\np95: 3898\nmedian: 55.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49284.74,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 270,
            "unit": "ms",
            "extra": "count: 15\nmax: 270\np95: 270\nmedian: 30"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48927.2,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 255,
            "unit": "ms",
            "extra": "count: 12\nmax: 255\np95: 255\nmedian: 37.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49537.32,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 264,
            "unit": "ms",
            "extra": "count: 15\nmax: 264\np95: 264\nmedian: 35"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 50109.61,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 476,
            "unit": "ms",
            "extra": "count: 14\nmax: 476\np95: 476\nmedian: 52"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "6e71184dad6598b1e92f07c88aba0cafdb8b3cbf",
          "message": "applying package updates",
          "timestamp": "2025-07-24T16:07:32Z",
          "tree_id": "e6040096c272f1d54e24c58f533a2155b00cd105",
          "url": "https://github.com/iTwin/viewer-components-react/commit/6e71184dad6598b1e92f07c88aba0cafdb8b3cbf"
        },
        "date": 1753373867222,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2458.25,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1697,
            "unit": "ms",
            "extra": "count: 7\nmax: 1697\np95: 1697\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10188.05,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3437,
            "unit": "ms",
            "extra": "count: 16\nmax: 3437\np95: 3437\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6316.99,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3072,
            "unit": "ms",
            "extra": "count: 9\nmax: 3072\np95: 3072\nmedian: 46"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2350.41,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 314,
            "unit": "ms",
            "extra": "count: 15\nmax: 314\np95: 314\nmedian: 32"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15935.16,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4544,
            "unit": "ms",
            "extra": "count: 11\nmax: 4544\np95: 4544\nmedian: 79"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 53510.4,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 307,
            "unit": "ms",
            "extra": "count: 13\nmax: 307\np95: 307\nmedian: 33"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 52809.22,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 283,
            "unit": "ms",
            "extra": "count: 15\nmax: 283\np95: 283\nmedian: 48"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 54634.7,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 302,
            "unit": "ms",
            "extra": "count: 14\nmax: 302\np95: 302\nmedian: 39.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 55387.59,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 543,
            "unit": "ms",
            "extra": "count: 18\nmax: 543\np95: 543\nmedian: 38"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4bec3e01cbe01fe9843f6bd54b43f9cba333536f",
          "message": "[Tree-widget]: Add option to get a smaller part of models tree (#1375)\n\n* Add subsetTree\n\n* Run extract api and changeset\n\n* Bump perentation-hierarchies version\n\n* Fix merge problems\n\n* Add back new line\n\n* Change subsetTreeConfig to getSubsetTreePaths\n\n* Rename getSubsetTreePaths to getSubTreePaths\n\n* Update name\n\n* Adress comments\n\n* Bump hierarchies versions and update comments\n\n* Update packages/itwin/tree-widget/public/locales/en/TreeWidget.json\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Add tests\n\n* Adress comments\n\n* Remove wait For\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-07-30T08:16:59-04:00",
          "tree_id": "efbb09a9d9bca7ac43e1ce957a2fb52ced2baf80",
          "url": "https://github.com/iTwin/viewer-components-react/commit/4bec3e01cbe01fe9843f6bd54b43f9cba333536f"
        },
        "date": 1753878389337,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2618.24,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1781,
            "unit": "ms",
            "extra": "count: 9\nmax: 1781\np95: 1781\nmedian: 32"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9049.54,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2575,
            "unit": "ms",
            "extra": "count: 20\nmax: 2575\np95: 2575\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6810.02,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3519,
            "unit": "ms",
            "extra": "count: 8\nmax: 3519\np95: 3519\nmedian: 47.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2309.29,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 340,
            "unit": "ms",
            "extra": "count: 12\nmax: 340\np95: 340\nmedian: 34.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 16142.39,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4546,
            "unit": "ms",
            "extra": "count: 11\nmax: 4546\np95: 4546\nmedian: 74"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48217.1,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 271,
            "unit": "ms",
            "extra": "count: 12\nmax: 271\np95: 271\nmedian: 41.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47863.5,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 255,
            "unit": "ms",
            "extra": "count: 16\nmax: 255\np95: 255\nmedian: 35"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48469.77,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 259,
            "unit": "ms",
            "extra": "count: 15\nmax: 259\np95: 259\nmedian: 36"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49334.29,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 471,
            "unit": "ms",
            "extra": "count: 15\nmax: 471\np95: 471\nmedian: 43"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "583279de3e961dc1bf5c63599acfbc795a462729",
          "message": "applying package updates",
          "timestamp": "2025-07-30T13:10:01Z",
          "tree_id": "1b303f4f383061e26070dc504fcc6c125693dd01",
          "url": "https://github.com/iTwin/viewer-components-react/commit/583279de3e961dc1bf5c63599acfbc795a462729"
        },
        "date": 1753881570513,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2444.81,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1686,
            "unit": "ms",
            "extra": "count: 7\nmax: 1686\np95: 1686\nmedian: 34"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10356.38,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3998,
            "unit": "ms",
            "extra": "count: 15\nmax: 3998\np95: 3998\nmedian: 29"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6596.02,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3390,
            "unit": "ms",
            "extra": "count: 8\nmax: 3390\np95: 3390\nmedian: 52"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2308.47,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 332,
            "unit": "ms",
            "extra": "count: 11\nmax: 332\np95: 332\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 14602.88,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4088,
            "unit": "ms",
            "extra": "count: 11\nmax: 4088\np95: 4088\nmedian: 61"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49329.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 369,
            "unit": "ms",
            "extra": "count: 10\nmax: 369\np95: 369\nmedian: 64.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48541.95,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 246,
            "unit": "ms",
            "extra": "count: 14\nmax: 246\np95: 246\nmedian: 41"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48429.92,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 237,
            "unit": "ms",
            "extra": "count: 18\nmax: 237\np95: 237\nmedian: 32"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49451.71,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 500,
            "unit": "ms",
            "extra": "count: 15\nmax: 500\np95: 500\nmedian: 38"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04dbd95e32655bd3fbbce950f79c8595d60480bc",
          "message": "[Tree-widget]: Add learning snippet for `getSubTreePaths` (#1388)\n\n* Add learning snippet\n\n* Add change file\n\n* Run prettier\n\n* Update apps/learning-snippets/src/test/tree-widget/SubTreePaths.test.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update apps/learning-snippets/src/test/tree-widget/SubTreePaths.test.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Run check-extractions\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-07-31T15:29:36+03:00",
          "tree_id": "ed5e3ebe338da69390a0b5043f04d95d6cf6b197",
          "url": "https://github.com/iTwin/viewer-components-react/commit/04dbd95e32655bd3fbbce950f79c8595d60480bc"
        },
        "date": 1753965558641,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2442.84,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1678,
            "unit": "ms",
            "extra": "count: 6\nmax: 1678\np95: 1678\nmedian: 35.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9582.91,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3084,
            "unit": "ms",
            "extra": "count: 18\nmax: 3084\np95: 3084\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7059.12,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3823,
            "unit": "ms",
            "extra": "count: 9\nmax: 3823\np95: 3823\nmedian: 61"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2359.78,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 320,
            "unit": "ms",
            "extra": "count: 13\nmax: 320\np95: 320\nmedian: 41"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15449.45,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4179,
            "unit": "ms",
            "extra": "count: 12\nmax: 4179\np95: 4179\nmedian: 51"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 51303.86,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 296,
            "unit": "ms",
            "extra": "count: 13\nmax: 296\np95: 296\nmedian: 39"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47227.46,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 265,
            "unit": "ms",
            "extra": "count: 15\nmax: 265\np95: 265\nmedian: 35"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 47298.42,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 242,
            "unit": "ms",
            "extra": "count: 10\nmax: 242\np95: 242\nmedian: 55.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 47483.64,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 474,
            "unit": "ms",
            "extra": "count: 14\nmax: 474\np95: 474\nmedian: 44"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "297d985c3f7f8177abcc1d0a35209f6a286e2bf6",
          "message": "[Tree-widget]: Fix auto-expand when using getSubTreePaths together with filtering (#1391)\n\n* Fix subTree autoExpand\n\n* Add changeset\n\n* Remove getSubTreePaths from test app\n\n* Update tests\n\n* Make test stable",
          "timestamp": "2025-08-06T10:57:39+03:00",
          "tree_id": "2963c1c611a9b69a01bc57157337805f1ea30b5e",
          "url": "https://github.com/iTwin/viewer-components-react/commit/297d985c3f7f8177abcc1d0a35209f6a286e2bf6"
        },
        "date": 1754467617638,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2540.41,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1644,
            "unit": "ms",
            "extra": "count: 10\nmax: 1644\np95: 1644\nmedian: 35.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9643.47,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3171,
            "unit": "ms",
            "extra": "count: 16\nmax: 3171\np95: 3171\nmedian: 29.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6248.19,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2986,
            "unit": "ms",
            "extra": "count: 8\nmax: 2986\np95: 2986\nmedian: 44"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2342.32,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 297,
            "unit": "ms",
            "extra": "count: 13\nmax: 297\np95: 297\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15197.19,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4126,
            "unit": "ms",
            "extra": "count: 12\nmax: 4126\np95: 4126\nmedian: 47.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 47974.94,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 269,
            "unit": "ms",
            "extra": "count: 14\nmax: 269\np95: 269\nmedian: 43.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48082.67,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 255,
            "unit": "ms",
            "extra": "count: 13\nmax: 255\np95: 255\nmedian: 29"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48098.47,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 254,
            "unit": "ms",
            "extra": "count: 13\nmax: 254\np95: 254\nmedian: 49"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48851.42,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 459,
            "unit": "ms",
            "extra": "count: 13\nmax: 459\np95: 459\nmedian: 45"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "82986aeb2b5e10cb53912c9ddafed17be5b7f7ef",
          "message": "applying package updates",
          "timestamp": "2025-08-06T10:14:27Z",
          "tree_id": "bf7b1d060fb3a6bfccbddfb553a26642b5b115a1",
          "url": "https://github.com/iTwin/viewer-components-react/commit/82986aeb2b5e10cb53912c9ddafed17be5b7f7ef"
        },
        "date": 1754475830496,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2424.95,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1677,
            "unit": "ms",
            "extra": "count: 6\nmax: 1677\np95: 1677\nmedian: 31.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10101.51,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3655,
            "unit": "ms",
            "extra": "count: 19\nmax: 3655\np95: 3655\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7437.8,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4692,
            "unit": "ms",
            "extra": "count: 8\nmax: 4692\np95: 4692\nmedian: 54.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2256.18,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 356,
            "unit": "ms",
            "extra": "count: 10\nmax: 356\np95: 356\nmedian: 32.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15017.9,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4170,
            "unit": "ms",
            "extra": "count: 11\nmax: 4170\np95: 4170\nmedian: 60"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48475.84,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 285,
            "unit": "ms",
            "extra": "count: 13\nmax: 285\np95: 285\nmedian: 46"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47551.4,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 249,
            "unit": "ms",
            "extra": "count: 18\nmax: 249\np95: 249\nmedian: 35.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 47470.88,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 238,
            "unit": "ms",
            "extra": "count: 12\nmax: 238\np95: 238\nmedian: 47"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 47753.21,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 486,
            "unit": "ms",
            "extra": "count: 15\nmax: 486\np95: 486\nmedian: 63"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "481f02ca133c5cc43b058a881fc8ce7fa9daf0c4",
          "message": "[Tree widget]: Support custom tree node actions (#1395)\n\n* Add ability to render custom actions in Tree components\n\n* change\n\n* Update change/@itwin-tree-widget-react-c716863c-3bc7-4d61-8c40-789c56f2a818.json\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-08-06T16:27:46+03:00",
          "tree_id": "65ff7f733cbc9f9c6f8788719ead288a07402c9c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/481f02ca133c5cc43b058a881fc8ce7fa9daf0c4"
        },
        "date": 1754487460156,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2530.82,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1729,
            "unit": "ms",
            "extra": "count: 9\nmax: 1729\np95: 1729\nmedian: 32"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9454.45,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2744,
            "unit": "ms",
            "extra": "count: 17\nmax: 2744\np95: 2744\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6376.75,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3091,
            "unit": "ms",
            "extra": "count: 7\nmax: 3091\np95: 3091\nmedian: 56"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2235.42,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 163,
            "unit": "ms",
            "extra": "count: 11\nmax: 163\np95: 163\nmedian: 34"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 17390.98,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4134,
            "unit": "ms",
            "extra": "count: 10\nmax: 4134\np95: 4134\nmedian: 60"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 51425.35,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 312,
            "unit": "ms",
            "extra": "count: 14\nmax: 312\np95: 312\nmedian: 33.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 51400,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 280,
            "unit": "ms",
            "extra": "count: 14\nmax: 280\np95: 280\nmedian: 56.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 51466.88,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 274,
            "unit": "ms",
            "extra": "count: 12\nmax: 274\np95: 274\nmedian: 53.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 52527.16,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 487,
            "unit": "ms",
            "extra": "count: 20\nmax: 487\np95: 487\nmedian: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "44c526a05bed480f36cadaef52b023f1de0b284d",
          "message": "applying package updates",
          "timestamp": "2025-08-06T13:46:52Z",
          "tree_id": "a490f5c8a1f579ff58d72b46fcf3c75f51f4096c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/44c526a05bed480f36cadaef52b023f1de0b284d"
        },
        "date": 1754488576802,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2531.49,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1669,
            "unit": "ms",
            "extra": "count: 8\nmax: 1669\np95: 1669\nmedian: 35"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9514.55,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3190,
            "unit": "ms",
            "extra": "count: 17\nmax: 3190\np95: 3190\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6326.05,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3111,
            "unit": "ms",
            "extra": "count: 8\nmax: 3111\np95: 3111\nmedian: 53"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2216.81,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 296,
            "unit": "ms",
            "extra": "count: 9\nmax: 296\np95: 296\nmedian: 40"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15535.35,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4401,
            "unit": "ms",
            "extra": "count: 11\nmax: 4401\np95: 4401\nmedian: 53"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 45866.25,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 252,
            "unit": "ms",
            "extra": "count: 12\nmax: 252\np95: 252\nmedian: 33"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 46551.95,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 246,
            "unit": "ms",
            "extra": "count: 12\nmax: 246\np95: 246\nmedian: 48"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 46068.5,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 244,
            "unit": "ms",
            "extra": "count: 15\nmax: 244\np95: 244\nmedian: 30"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 46772.99,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 469,
            "unit": "ms",
            "extra": "count: 14\nmax: 469\np95: 469\nmedian: 36"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9158a7f82f1c69be0e7913bc1d3bb2f435a5f10",
          "message": "Tree widget: Make model category elements query chunks smaller (#1396)\n\n* Make model-category-elements query chunks smaller (2900 -> 100)\n\n* change",
          "timestamp": "2025-08-07T12:16:42+03:00",
          "tree_id": "5d11dcae60e56a70e72e6c2729ccde11eac04bf9",
          "url": "https://github.com/iTwin/viewer-components-react/commit/d9158a7f82f1c69be0e7913bc1d3bb2f435a5f10"
        },
        "date": 1754558759239,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2378.31,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1664,
            "unit": "ms",
            "extra": "count: 7\nmax: 1664\np95: 1664\nmedian: 30"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10293.04,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3939,
            "unit": "ms",
            "extra": "count: 19\nmax: 3939\np95: 3939\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6586.62,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3585,
            "unit": "ms",
            "extra": "count: 9\nmax: 3585\np95: 3585\nmedian: 47"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2278.02,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 301,
            "unit": "ms",
            "extra": "count: 12\nmax: 301\np95: 301\nmedian: 37"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15972.23,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4061,
            "unit": "ms",
            "extra": "count: 9\nmax: 4061\np95: 4061\nmedian: 111"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 47627.94,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 264,
            "unit": "ms",
            "extra": "count: 18\nmax: 264\np95: 264\nmedian: 31"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47020.22,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 250,
            "unit": "ms",
            "extra": "count: 12\nmax: 250\np95: 250\nmedian: 61.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 46524.38,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 247,
            "unit": "ms",
            "extra": "count: 12\nmax: 247\np95: 247\nmedian: 54"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48991.91,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 490,
            "unit": "ms",
            "extra": "count: 17\nmax: 490\np95: 490\nmedian: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "0b54955dbcaa8e37e977ebd80ed4e72418514e6e",
          "message": "applying package updates",
          "timestamp": "2025-08-07T12:12:57Z",
          "tree_id": "f411a373ee74d7129700d62c62637b051bb73c19",
          "url": "https://github.com/iTwin/viewer-components-react/commit/0b54955dbcaa8e37e977ebd80ed4e72418514e6e"
        },
        "date": 1754569361564,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2408.11,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1684,
            "unit": "ms",
            "extra": "count: 5\nmax: 1684\np95: 1684\nmedian: 38"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10382.99,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3866,
            "unit": "ms",
            "extra": "count: 17\nmax: 3866\np95: 3866\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7408.29,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4255,
            "unit": "ms",
            "extra": "count: 10\nmax: 4255\np95: 4255\nmedian: 35.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2293.53,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 302,
            "unit": "ms",
            "extra": "count: 13\nmax: 302\np95: 302\nmedian: 34"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15973.31,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4320,
            "unit": "ms",
            "extra": "count: 16\nmax: 4320\np95: 4320\nmedian: 73.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49458.98,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 289,
            "unit": "ms",
            "extra": "count: 14\nmax: 289\np95: 289\nmedian: 41.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 51197.61,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 265,
            "unit": "ms",
            "extra": "count: 15\nmax: 265\np95: 265\nmedian: 39"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49706.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 392,
            "unit": "ms",
            "extra": "count: 12\nmax: 392\np95: 392\nmedian: 42"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 50487.15,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 493,
            "unit": "ms",
            "extra": "count: 17\nmax: 493\np95: 493\nmedian: 38"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas Petraitis",
            "username": "grigasp"
          },
          "committer": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas Petraitis",
            "username": "grigasp"
          },
          "distinct": true,
          "id": "067937bf5048479d756e6eb2c6ec335e6bef4468",
          "message": "Models tree: Stop unnecessarily executing an expensive model elements' count query, whose results we weren't even using",
          "timestamp": "2025-08-07T20:48:15+03:00",
          "tree_id": "71e56e46adf14f76a57f8577fc70c16209b28e5d",
          "url": "https://github.com/iTwin/viewer-components-react/commit/067937bf5048479d756e6eb2c6ec335e6bef4468"
        },
        "date": 1754589474761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2554.9,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1668,
            "unit": "ms",
            "extra": "count: 8\nmax: 1668\np95: 1668\nmedian: 31.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9570.06,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3086,
            "unit": "ms",
            "extra": "count: 15\nmax: 3086\np95: 3086\nmedian: 30"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6751.21,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3515,
            "unit": "ms",
            "extra": "count: 8\nmax: 3515\np95: 3515\nmedian: 41.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2242.79,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 202,
            "unit": "ms",
            "extra": "count: 10\nmax: 202\np95: 202\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 14837.36,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4143,
            "unit": "ms",
            "extra": "count: 11\nmax: 4143\np95: 4143\nmedian: 65"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48817.1,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 287,
            "unit": "ms",
            "extra": "count: 14\nmax: 287\np95: 287\nmedian: 49.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 51044.54,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 275,
            "unit": "ms",
            "extra": "count: 12\nmax: 275\np95: 275\nmedian: 57"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48310.94,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 261,
            "unit": "ms",
            "extra": "count: 13\nmax: 261\np95: 261\nmedian: 43"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49452.75,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 472,
            "unit": "ms",
            "extra": "count: 15\nmax: 472\np95: 472\nmedian: 45"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "eb966b87278e99bee5b5273ab075a91785159e4a",
          "message": "applying package updates",
          "timestamp": "2025-08-07T18:43:06Z",
          "tree_id": "4c173e41bb319e1a8b4046886d52e6d65ff9bb69",
          "url": "https://github.com/iTwin/viewer-components-react/commit/eb966b87278e99bee5b5273ab075a91785159e4a"
        },
        "date": 1754592767107,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2553.03,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1659,
            "unit": "ms",
            "extra": "count: 10\nmax: 1659\np95: 1659\nmedian: 33"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10742.36,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 4021,
            "unit": "ms",
            "extra": "count: 16\nmax: 4021\np95: 4021\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7081.46,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4401,
            "unit": "ms",
            "extra": "count: 7\nmax: 4401\np95: 4401\nmedian: 35"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2225.56,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 173,
            "unit": "ms",
            "extra": "count: 12\nmax: 173\np95: 173\nmedian: 33.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15355.21,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4176,
            "unit": "ms",
            "extra": "count: 11\nmax: 4176\np95: 4176\nmedian: 60"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 50326.31,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 293,
            "unit": "ms",
            "extra": "count: 16\nmax: 293\np95: 293\nmedian: 31"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48735.48,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 273,
            "unit": "ms",
            "extra": "count: 13\nmax: 273\np95: 273\nmedian: 35"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49357.9,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 268,
            "unit": "ms",
            "extra": "count: 16\nmax: 268\np95: 268\nmedian: 30.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 53039.41,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 498,
            "unit": "ms",
            "extra": "count: 12\nmax: 498\np95: 498\nmedian: 63.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2871a30c65e1c6fa31eedbae362620df73db5e7",
          "message": "Tree widget: Allow returning `undefined` paths from `getFilteredPaths` prop function (#1417)\n\n* Models tree: Don't filter the tree when `getFilteredPaths` returns `undefined`\n\n* Don't disable filtering button if `getFilteredPaths` is defined\n\n* Only apply matches highlighting on filter targets\n\n* prettier\n\n* fix tests\n\n* grouping nodes don't get `filteredChildrenIdentifierPaths` attribute - we still need to recurse into their children",
          "timestamp": "2025-08-21T13:21:12+03:00",
          "tree_id": "11dc8da965597ec990a8bed469488b7498d3d5fd",
          "url": "https://github.com/iTwin/viewer-components-react/commit/f2871a30c65e1c6fa31eedbae362620df73db5e7"
        },
        "date": 1755772288505,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2494.5,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1689,
            "unit": "ms",
            "extra": "count: 6\nmax: 1689\np95: 1689\nmedian: 33"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9940.55,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3391,
            "unit": "ms",
            "extra": "count: 17\nmax: 3391\np95: 3391\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6431.18,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3165,
            "unit": "ms",
            "extra": "count: 8\nmax: 3165\np95: 3165\nmedian: 55.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2269.22,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 145,
            "unit": "ms",
            "extra": "count: 11\nmax: 145\np95: 145\nmedian: 38"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 16265.16,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4408,
            "unit": "ms",
            "extra": "count: 11\nmax: 4408\np95: 4408\nmedian: 659"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 50096.99,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 293,
            "unit": "ms",
            "extra": "count: 14\nmax: 293\np95: 293\nmedian: 33"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 50217.59,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 280,
            "unit": "ms",
            "extra": "count: 16\nmax: 280\np95: 280\nmedian: 37"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49953.15,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 283,
            "unit": "ms",
            "extra": "count: 12\nmax: 283\np95: 283\nmedian: 53.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 51232.78,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 495,
            "unit": "ms",
            "extra": "count: 14\nmax: 495\np95: 495\nmedian: 39"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "0fc3841be5af1109bdc48fc397ef6125e673ecfa",
          "message": "applying package updates",
          "timestamp": "2025-08-21T11:00:38Z",
          "tree_id": "f5dac11cd58f559977938727b1625d2885879df8",
          "url": "https://github.com/iTwin/viewer-components-react/commit/0fc3841be5af1109bdc48fc397ef6125e673ecfa"
        },
        "date": 1755774643358,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2540.59,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1708,
            "unit": "ms",
            "extra": "count: 6\nmax: 1708\np95: 1708\nmedian: 35"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9110.9,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2572,
            "unit": "ms",
            "extra": "count: 18\nmax: 2572\np95: 2572\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7006.21,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3721,
            "unit": "ms",
            "extra": "count: 8\nmax: 3721\np95: 3721\nmedian: 43"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2301.14,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 307,
            "unit": "ms",
            "extra": "count: 14\nmax: 307\np95: 307\nmedian: 36"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15655.34,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4198,
            "unit": "ms",
            "extra": "count: 11\nmax: 4198\np95: 4198\nmedian: 71"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 51017.23,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 274,
            "unit": "ms",
            "extra": "count: 15\nmax: 274\np95: 274\nmedian: 35"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 50829.47,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 371,
            "unit": "ms",
            "extra": "count: 12\nmax: 371\np95: 371\nmedian: 38.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 50646.54,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 269,
            "unit": "ms",
            "extra": "count: 16\nmax: 269\np95: 269\nmedian: 33"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 51199.66,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 498,
            "unit": "ms",
            "extra": "count: 16\nmax: 498\np95: 498\nmedian: 37"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "269adae6c9d1949d651eb1341b29bf594f6bfc66",
          "message": "[Tree widget]: Preserve non-filtered tree ids cache (#1431)\n\n* Preserve models and categories tree cache on filter change.\n\n* Add changeset\n\n* Fix lint problems\n\n* Fix act warning",
          "timestamp": "2025-08-28T21:13:16+03:00",
          "tree_id": "32423fc4eda20060b38be8ce7d4f690726ba7502",
          "url": "https://github.com/iTwin/viewer-components-react/commit/269adae6c9d1949d651eb1341b29bf594f6bfc66"
        },
        "date": 1756405435871,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2531.87,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1708,
            "unit": "ms",
            "extra": "count: 6\nmax: 1708\np95: 1708\nmedian: 30.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 11019.25,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 4011,
            "unit": "ms",
            "extra": "count: 15\nmax: 4011\np95: 4011\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6777.88,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3329,
            "unit": "ms",
            "extra": "count: 9\nmax: 3329\np95: 3329\nmedian: 33"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2377.49,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 302,
            "unit": "ms",
            "extra": "count: 14\nmax: 302\np95: 302\nmedian: 31"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15651.32,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4230,
            "unit": "ms",
            "extra": "count: 11\nmax: 4230\np95: 4230\nmedian: 80"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 53265.32,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 302,
            "unit": "ms",
            "extra": "count: 11\nmax: 302\np95: 302\nmedian: 48"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 53569.8,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 289,
            "unit": "ms",
            "extra": "count: 12\nmax: 289\np95: 289\nmedian: 60"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 53107.66,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 301,
            "unit": "ms",
            "extra": "count: 13\nmax: 301\np95: 301\nmedian: 34"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 53839.71,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 511,
            "unit": "ms",
            "extra": "count: 18\nmax: 511\np95: 511\nmedian: 41"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "4157251f07410906294b18d74b090246b9dff370",
          "message": "applying package updates",
          "timestamp": "2025-08-28T19:47:46Z",
          "tree_id": "cca201d75f89dd2b7b207b15acdaff2a854ac5d6",
          "url": "https://github.com/iTwin/viewer-components-react/commit/4157251f07410906294b18d74b090246b9dff370"
        },
        "date": 1756411062345,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2558.78,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1719,
            "unit": "ms",
            "extra": "count: 9\nmax: 1719\np95: 1719\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10403.21,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3627,
            "unit": "ms",
            "extra": "count: 18\nmax: 3627\np95: 3627\nmedian: 33.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6924.38,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3575,
            "unit": "ms",
            "extra": "count: 8\nmax: 3575\np95: 3575\nmedian: 45.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2298.36,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 304,
            "unit": "ms",
            "extra": "count: 14\nmax: 304\np95: 304\nmedian: 31.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15595.63,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4276,
            "unit": "ms",
            "extra": "count: 10\nmax: 4276\np95: 4276\nmedian: 425.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48890.84,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 263,
            "unit": "ms",
            "extra": "count: 13\nmax: 263\np95: 263\nmedian: 61"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 50146.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 278,
            "unit": "ms",
            "extra": "count: 13\nmax: 278\np95: 278\nmedian: 33"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48778.14,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 256,
            "unit": "ms",
            "extra": "count: 15\nmax: 256\np95: 256\nmedian: 35"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 47584.54,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 474,
            "unit": "ms",
            "extra": "count: 15\nmax: 474\np95: 474\nmedian: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab5578d906f30883327aca85593bdc80db814fab",
          "message": "Add cspell to CI (#1435)\n\n* Add cspell\n\n* Add maplayers to cspell words\n\n* Add changesets",
          "timestamp": "2025-09-02T14:31:57+03:00",
          "tree_id": "6be96b7602b6901190577c00b25a32c99401383b",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ab5578d906f30883327aca85593bdc80db814fab"
        },
        "date": 1756813355375,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2567.46,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1738,
            "unit": "ms",
            "extra": "count: 9\nmax: 1738\np95: 1738\nmedian: 32"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 11065.28,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 4143,
            "unit": "ms",
            "extra": "count: 17\nmax: 4143\np95: 4143\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7401.37,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3973,
            "unit": "ms",
            "extra": "count: 10\nmax: 3973\np95: 3973\nmedian: 32.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2369.47,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 304,
            "unit": "ms",
            "extra": "count: 13\nmax: 304\np95: 304\nmedian: 30"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 16059.18,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4270,
            "unit": "ms",
            "extra": "count: 11\nmax: 4270\np95: 4270\nmedian: 72"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 52444.19,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 423,
            "unit": "ms",
            "extra": "count: 14\nmax: 423\np95: 423\nmedian: 40"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 52559.7,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 291,
            "unit": "ms",
            "extra": "count: 15\nmax: 291\np95: 291\nmedian: 35"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 52637.42,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 280,
            "unit": "ms",
            "extra": "count: 13\nmax: 280\np95: 280\nmedian: 38"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 52263.12,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 510,
            "unit": "ms",
            "extra": "count: 12\nmax: 510\np95: 510\nmedian: 47"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "928c52eefbb504eb05918754ded635dfdae6d315",
          "message": "applying package updates",
          "timestamp": "2025-09-02T13:55:23Z",
          "tree_id": "ef40b8b530cbcbace3a03a36d6c1676aed9b9898",
          "url": "https://github.com/iTwin/viewer-components-react/commit/928c52eefbb504eb05918754ded635dfdae6d315"
        },
        "date": 1756821917146,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2555.95,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1690,
            "unit": "ms",
            "extra": "count: 8\nmax: 1690\np95: 1690\nmedian: 32"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9334.14,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2826,
            "unit": "ms",
            "extra": "count: 18\nmax: 2826\np95: 2826\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6266.28,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2975,
            "unit": "ms",
            "extra": "count: 8\nmax: 2975\np95: 2975\nmedian: 57.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2207.25,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 289,
            "unit": "ms",
            "extra": "count: 10\nmax: 289\np95: 289\nmedian: 32"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15126.53,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4127,
            "unit": "ms",
            "extra": "count: 11\nmax: 4127\np95: 4127\nmedian: 61"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49256.19,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 283,
            "unit": "ms",
            "extra": "count: 14\nmax: 283\np95: 283\nmedian: 34.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49369.5,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 256,
            "unit": "ms",
            "extra": "count: 15\nmax: 256\np95: 256\nmedian: 42"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49592.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 247,
            "unit": "ms",
            "extra": "count: 18\nmax: 247\np95: 247\nmedian: 30.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 50848.53,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 489,
            "unit": "ms",
            "extra": "count: 12\nmax: 489\np95: 489\nmedian: 49"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6de2da24ad79161b33a3fbbe632a942a68fcf43",
          "message": "[Tree widget]: Fix child element visibility problem in models tree (#1452)\n\n* Fix child element visibility problem\n\n* Adjust test name\n\n* Run prettier\n\n* Update change/@itwin-tree-widget-react-19ac682c-463b-4c62-b5cf-f36a1606bda6.json\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Apply suggestions\n\n* Fix rename issue\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-09-15T17:49:00+03:00",
          "tree_id": "793e38ec9ef0f63c49b383ada47e5f6484c54e2b",
          "url": "https://github.com/iTwin/viewer-components-react/commit/f6de2da24ad79161b33a3fbbe632a942a68fcf43"
        },
        "date": 1757948682739,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2500.4,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1676,
            "unit": "ms",
            "extra": "count: 6\nmax: 1676\np95: 1676\nmedian: 67"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 8864.03,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2545,
            "unit": "ms",
            "extra": "count: 15\nmax: 2545\np95: 2545\nmedian: 29"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6233.66,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3013,
            "unit": "ms",
            "extra": "count: 7\nmax: 3013\np95: 3013\nmedian: 48"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2255.88,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 330,
            "unit": "ms",
            "extra": "count: 9\nmax: 330\np95: 330\nmedian: 37"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 15743.45,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 3817,
            "unit": "ms",
            "extra": "count: 10\nmax: 3817\np95: 3817\nmedian: 47"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 46751.48,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 275,
            "unit": "ms",
            "extra": "count: 14\nmax: 275\np95: 275\nmedian: 38.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47221.83,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 258,
            "unit": "ms",
            "extra": "count: 12\nmax: 258\np95: 258\nmedian: 32.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 46555.25,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 239,
            "unit": "ms",
            "extra": "count: 14\nmax: 239\np95: 239\nmedian: 49.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 47382.72,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 563,
            "unit": "ms",
            "extra": "count: 13\nmax: 563\np95: 563\nmedian: 47"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44c679e3eaea98d771a40868ebb42875a4dd4cbf",
          "message": "[Tree-widget]: Fix AlwaysDrawn query being executed too often (#1439)\n\n* Add cspell\n\n* Add maplayers to cspell words\n\n* Add changesets\n\n* Try fix always never draw requerying\n\n* Update test\n\n* Add exports\n\n* Apply changes\n\n* Add changeset\n\n* Fix tests and remove exports\n\n* Apply suggestion for changeset\n\n* Remove .only from test\n\n* Fix issues\n\n* Remove unused import\n\n* Remove #suppressionCount",
          "timestamp": "2025-09-16T12:52:22+03:00",
          "tree_id": "d628d95e3a06add9a8dc0f618fd5a68fbdbdae20",
          "url": "https://github.com/iTwin/viewer-components-react/commit/44c679e3eaea98d771a40868ebb42875a4dd4cbf"
        },
        "date": 1758016931234,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2424.1,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1700,
            "unit": "ms",
            "extra": "count: 7\nmax: 1700\np95: 1700\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10008.33,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3531,
            "unit": "ms",
            "extra": "count: 16\nmax: 3531\np95: 3531\nmedian: 29.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7622.59,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4934,
            "unit": "ms",
            "extra": "count: 7\nmax: 4934\np95: 4934\nmedian: 46"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2230.13,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 252,
            "unit": "ms",
            "extra": "count: 12\nmax: 252\np95: 252\nmedian: 31.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 17310.24,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 5412,
            "unit": "ms",
            "extra": "count: 12\nmax: 5412\np95: 5412\nmedian: 64"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49953.47,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 273,
            "unit": "ms",
            "extra": "count: 15\nmax: 273\np95: 273\nmedian: 33"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49893.33,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 284,
            "unit": "ms",
            "extra": "count: 18\nmax: 284\np95: 284\nmedian: 45"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 50666.28,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 275,
            "unit": "ms",
            "extra": "count: 15\nmax: 275\np95: 275\nmedian: 40"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 51188.77,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 495,
            "unit": "ms",
            "extra": "count: 14\nmax: 495\np95: 495\nmedian: 34"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "e8b44ff5a9fd5a44294afcb251517d6a88ea4d2f",
          "message": "applying package updates",
          "timestamp": "2025-09-16T11:13:44Z",
          "tree_id": "48cc5be63dae71e0ee211bb68ef12a8c97fe0cef",
          "url": "https://github.com/iTwin/viewer-components-react/commit/e8b44ff5a9fd5a44294afcb251517d6a88ea4d2f"
        },
        "date": 1758021801627,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2523.11,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1670,
            "unit": "ms",
            "extra": "count: 6\nmax: 1670\np95: 1670\nmedian: 69.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9032.29,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 727,
            "unit": "ms",
            "extra": "count: 22\nmax: 2564\np95: 727\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6099.02,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2897,
            "unit": "ms",
            "extra": "count: 9\nmax: 2897\np95: 2897\nmedian: 33"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2259.31,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 294,
            "unit": "ms",
            "extra": "count: 12\nmax: 294\np95: 294\nmedian: 36"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 16418.84,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 4654,
            "unit": "ms",
            "extra": "count: 12\nmax: 4654\np95: 4654\nmedian: 47.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 47756.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 266,
            "unit": "ms",
            "extra": "count: 14\nmax: 266\np95: 266\nmedian: 35.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49655.08,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 272,
            "unit": "ms",
            "extra": "count: 12\nmax: 272\np95: 272\nmedian: 40"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48214.3,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 257,
            "unit": "ms",
            "extra": "count: 17\nmax: 257\np95: 257\nmedian: 39"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48603.3,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 478,
            "unit": "ms",
            "extra": "count: 18\nmax: 478\np95: 478\nmedian: 41.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98475bec25818d5e9f2d912032d6f74c9fd4c1e2",
          "message": "Tree widget: Add \"loading\" state to `TreeNodeCheckboxState` type (#1458)",
          "timestamp": "2025-09-24T09:50:44+03:00",
          "tree_id": "80de863caadc35b7227656fd8758f0e21c49ad48",
          "url": "https://github.com/iTwin/viewer-components-react/commit/98475bec25818d5e9f2d912032d6f74c9fd4c1e2"
        },
        "date": 1758697240443,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2376.32,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1693,
            "unit": "ms",
            "extra": "count: 7\nmax: 1693\np95: 1693\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10188.03,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3912,
            "unit": "ms",
            "extra": "count: 17\nmax: 3912\np95: 3912\nmedian: 30"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6815.96,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3722,
            "unit": "ms",
            "extra": "count: 9\nmax: 3722\np95: 3722\nmedian: 53"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2297.2,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 213,
            "unit": "ms",
            "extra": "count: 10\nmax: 213\np95: 213\nmedian: 32.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 16630.37,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 5100,
            "unit": "ms",
            "extra": "count: 10\nmax: 5100\np95: 5100\nmedian: 388"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48372.17,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 274,
            "unit": "ms",
            "extra": "count: 14\nmax: 274\np95: 274\nmedian: 35.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48534.85,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 266,
            "unit": "ms",
            "extra": "count: 16\nmax: 266\np95: 266\nmedian: 38"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48517.74,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 265,
            "unit": "ms",
            "extra": "count: 15\nmax: 265\np95: 265\nmedian: 37"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49134.46,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 464,
            "unit": "ms",
            "extra": "count: 14\nmax: 464\np95: 464\nmedian: 37.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90a099db2f8e5db9771f93c6babb100d7b11e3a7",
          "message": "Fix model visibility not loading (#1461)",
          "timestamp": "2025-09-24T11:53:30Z",
          "tree_id": "aee2a084f140469bccdca80d5dae65a851ad03d1",
          "url": "https://github.com/iTwin/viewer-components-react/commit/90a099db2f8e5db9771f93c6babb100d7b11e3a7"
        },
        "date": 1758715414943,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2580.03,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1663,
            "unit": "ms",
            "extra": "count: 9\nmax: 1663\np95: 1663\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10808.3,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 4152,
            "unit": "ms",
            "extra": "count: 17\nmax: 4152\np95: 4152\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6368.76,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3069,
            "unit": "ms",
            "extra": "count: 8\nmax: 3069\np95: 3069\nmedian: 57.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2202.46,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 214,
            "unit": "ms",
            "extra": "count: 13\nmax: 214\np95: 214\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 19591.39,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6365,
            "unit": "ms",
            "extra": "count: 13\nmax: 6365\np95: 6365\nmedian: 34"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49682.05,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 273,
            "unit": "ms",
            "extra": "count: 13\nmax: 273\np95: 273\nmedian: 34"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49347.16,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 272,
            "unit": "ms",
            "extra": "count: 12\nmax: 272\np95: 272\nmedian: 52.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49332.13,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 269,
            "unit": "ms",
            "extra": "count: 13\nmax: 269\np95: 269\nmedian: 34"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49929.62,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 485,
            "unit": "ms",
            "extra": "count: 16\nmax: 485\np95: 485\nmedian: 35"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ebfb498e79d48a468585ffd2438a5117096d0c9",
          "message": "[Tree widget]: Reduce models tree visibility icon flickering (#1462)\n\n* Adjust how event handler fires events\n\n* Move check to a different place\n\n* Undo comment\n\n* Add internal tag\n\n* Fix issues\n\n* Revert some changes\n\n* Fix problems\n\n* Apply suggestions\n\n* Try to fix no elements in sequence issue",
          "timestamp": "2025-09-30T16:33:39+03:00",
          "tree_id": "b3335c695ab01f161eb680eaa825813ffae5fea0",
          "url": "https://github.com/iTwin/viewer-components-react/commit/2ebfb498e79d48a468585ffd2438a5117096d0c9"
        },
        "date": 1759239803069,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2520.08,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1697,
            "unit": "ms",
            "extra": "count: 8\nmax: 1697\np95: 1697\nmedian: 30.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9633.38,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3174,
            "unit": "ms",
            "extra": "count: 18\nmax: 3174\np95: 3174\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6200.21,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2928,
            "unit": "ms",
            "extra": "count: 7\nmax: 2928\np95: 2928\nmedian: 62"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2260.34,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 299,
            "unit": "ms",
            "extra": "count: 11\nmax: 299\np95: 299\nmedian: 35"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 19272.28,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6295,
            "unit": "ms",
            "extra": "count: 14\nmax: 6295\np95: 6295\nmedian: 51"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49167.81,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 272,
            "unit": "ms",
            "extra": "count: 15\nmax: 272\np95: 272\nmedian: 47"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49881.58,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 264,
            "unit": "ms",
            "extra": "count: 13\nmax: 264\np95: 264\nmedian: 35"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49125.84,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 270,
            "unit": "ms",
            "extra": "count: 17\nmax: 270\np95: 270\nmedian: 38"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49955.99,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 487,
            "unit": "ms",
            "extra": "count: 18\nmax: 487\np95: 487\nmedian: 33"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "e8ded234bb1e93765233a7a4b0db42b618d11fae",
          "message": "applying package updates",
          "timestamp": "2025-10-03T11:22:06Z",
          "tree_id": "ef8a92c4140bf7d239950d9a3e877f1bf9b1dcea",
          "url": "https://github.com/iTwin/viewer-components-react/commit/e8ded234bb1e93765233a7a4b0db42b618d11fae"
        },
        "date": 1759491120148,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2559.09,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1683,
            "unit": "ms",
            "extra": "count: 8\nmax: 1683\np95: 1683\nmedian: 35.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9077.43,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2610,
            "unit": "ms",
            "extra": "count: 19\nmax: 2610\np95: 2610\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6706.47,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3435,
            "unit": "ms",
            "extra": "count: 8\nmax: 3435\np95: 3435\nmedian: 44"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2253.3,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 299,
            "unit": "ms",
            "extra": "count: 8\nmax: 299\np95: 299\nmedian: 41"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 19110.7,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6280,
            "unit": "ms",
            "extra": "count: 13\nmax: 6280\np95: 6280\nmedian: 74"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48705.44,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 269,
            "unit": "ms",
            "extra": "count: 13\nmax: 269\np95: 269\nmedian: 46"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48868.97,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 261,
            "unit": "ms",
            "extra": "count: 9\nmax: 261\np95: 261\nmedian: 75"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49572.05,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 262,
            "unit": "ms",
            "extra": "count: 16\nmax: 262\np95: 262\nmedian: 31.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49240.68,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 474,
            "unit": "ms",
            "extra": "count: 16\nmax: 474\np95: 474\nmedian: 34.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "8680dc341dc9c97890bfc5171a409ab7a12ad5c7",
          "message": "applying package updates",
          "timestamp": "2025-10-07T08:45:30Z",
          "tree_id": "5e8a02d9f358752a8c86049de812ff75242115d0",
          "url": "https://github.com/iTwin/viewer-components-react/commit/8680dc341dc9c97890bfc5171a409ab7a12ad5c7"
        },
        "date": 1759827323999,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2512.7,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1665,
            "unit": "ms",
            "extra": "count: 6\nmax: 1665\np95: 1665\nmedian: 31.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10981,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 4301,
            "unit": "ms",
            "extra": "count: 17\nmax: 4301\np95: 4301\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6975.83,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3740,
            "unit": "ms",
            "extra": "count: 9\nmax: 3740\np95: 3740\nmedian: 57"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2205.92,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 99,
            "unit": "ms",
            "extra": "count: 12\nmax: 99\np95: 99\nmedian: 29.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 19870.07,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6737,
            "unit": "ms",
            "extra": "count: 14\nmax: 6737\np95: 6737\nmedian: 55"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49743.59,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 278,
            "unit": "ms",
            "extra": "count: 14\nmax: 278\np95: 278\nmedian: 46"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 50648.88,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 270,
            "unit": "ms",
            "extra": "count: 14\nmax: 270\np95: 270\nmedian: 50.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 48123.4,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 250,
            "unit": "ms",
            "extra": "count: 15\nmax: 250\np95: 250\nmedian: 32"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48609.92,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 489,
            "unit": "ms",
            "extra": "count: 13\nmax: 489\np95: 489\nmedian: 63"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0bd80a5ed0db4bfbff66aa998dafee771fd9745",
          "message": "[Tree widget]: Fix visibility tests (#1468)\n\n* Fix visibility tests\n\n* Add import back",
          "timestamp": "2025-10-07T21:07:33+03:00",
          "tree_id": "28d8470f264afa11448d839ceea0319199d73ead",
          "url": "https://github.com/iTwin/viewer-components-react/commit/e0bd80a5ed0db4bfbff66aa998dafee771fd9745"
        },
        "date": 1759861047453,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2543.96,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1673,
            "unit": "ms",
            "extra": "count: 8\nmax: 1673\np95: 1673\nmedian: 30.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9437.42,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2644,
            "unit": "ms",
            "extra": "count: 19\nmax: 2644\np95: 2644\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6947.24,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3715,
            "unit": "ms",
            "extra": "count: 7\nmax: 3715\np95: 3715\nmedian: 64"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2237.76,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 343,
            "unit": "ms",
            "extra": "count: 11\nmax: 343\np95: 343\nmedian: 42"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 18852.43,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 5889,
            "unit": "ms",
            "extra": "count: 11\nmax: 5889\np95: 5889\nmedian: 847"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48145.26,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 261,
            "unit": "ms",
            "extra": "count: 19\nmax: 261\np95: 261\nmedian: 30"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47570.5,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 242,
            "unit": "ms",
            "extra": "count: 17\nmax: 242\np95: 242\nmedian: 32"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 46673.08,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 242,
            "unit": "ms",
            "extra": "count: 13\nmax: 242\np95: 242\nmedian: 30"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 47461.01,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 468,
            "unit": "ms",
            "extra": "count: 15\nmax: 468\np95: 468\nmedian: 36"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b04345408875fe8747296c0902ed5fdecbd7c22b",
          "message": "[Tree widget]: Prerequisite for children visibility changes (#1472)\n\n* Prerequisite for children visibility changes\n\n* Cleanup\n\n* Prettier\n\n* Change getVisibilityChangeTargets to accept node\n\n* Fix isFiltered to hasDirectNonFilteredTargets\n\n* Prettier\n\n* Apply suggestion\n\n* Add back getElementDisplayStatus\n\n* Address comments\n\n* Change filtered tree to accept correct nodes\n\n* Fix lint issues",
          "timestamp": "2025-10-10T15:10:15+03:00",
          "tree_id": "245ecbdf3007eea6760d6d9103a293217f898f45",
          "url": "https://github.com/iTwin/viewer-components-react/commit/b04345408875fe8747296c0902ed5fdecbd7c22b"
        },
        "date": 1760098830026,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2627.16,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1725,
            "unit": "ms",
            "extra": "count: 7\nmax: 1725\np95: 1725\nmedian: 40"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10031.99,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3309,
            "unit": "ms",
            "extra": "count: 17\nmax: 3309\np95: 3309\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7555.14,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4160,
            "unit": "ms",
            "extra": "count: 9\nmax: 4160\np95: 4160\nmedian: 33"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2285.56,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 299,
            "unit": "ms",
            "extra": "count: 11\nmax: 299\np95: 299\nmedian: 32"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 20004.14,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6795,
            "unit": "ms",
            "extra": "count: 12\nmax: 6795\np95: 6795\nmedian: 415.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 51500.01,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 304,
            "unit": "ms",
            "extra": "count: 13\nmax: 304\np95: 304\nmedian: 59"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 50964.45,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 276,
            "unit": "ms",
            "extra": "count: 13\nmax: 276\np95: 276\nmedian: 72"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 52143.72,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 282,
            "unit": "ms",
            "extra": "count: 13\nmax: 282\np95: 282\nmedian: 32"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 53085.74,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 491,
            "unit": "ms",
            "extra": "count: 16\nmax: 491\np95: 491\nmedian: 32.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ce3b8b2a99667d9085a009bf1ab852285d72edb",
          "message": "Test viewer: Update dependencies (#1475)\n\n* Update test viewer's deps (core, presentation. itwinui)\n\n* fix click position in `shows outlines when focused using keyboard` test",
          "timestamp": "2025-10-13T10:15:21Z",
          "tree_id": "0a388bd2917bbdf7ffc13efb602acb909ce52dee",
          "url": "https://github.com/iTwin/viewer-components-react/commit/5ce3b8b2a99667d9085a009bf1ab852285d72edb"
        },
        "date": 1760351094889,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2486.06,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1711,
            "unit": "ms",
            "extra": "count: 7\nmax: 1711\np95: 1711\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9425.32,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3083,
            "unit": "ms",
            "extra": "count: 17\nmax: 3083\np95: 3083\nmedian: 30"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6663.95,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3412,
            "unit": "ms",
            "extra": "count: 9\nmax: 3412\np95: 3412\nmedian: 56"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2192.65,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 213,
            "unit": "ms",
            "extra": "count: 9\nmax: 213\np95: 213\nmedian: 32"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 19028.06,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6614,
            "unit": "ms",
            "extra": "count: 12\nmax: 6614\np95: 6614\nmedian: 392"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 47467.42,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 366,
            "unit": "ms",
            "extra": "count: 13\nmax: 366\np95: 366\nmedian: 35"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47453.47,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 267,
            "unit": "ms",
            "extra": "count: 15\nmax: 267\np95: 267\nmedian: 41"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 47254.24,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 254,
            "unit": "ms",
            "extra": "count: 16\nmax: 254\np95: 254\nmedian: 38"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48056.59,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 474,
            "unit": "ms",
            "extra": "count: 14\nmax: 474\np95: 474\nmedian: 47.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "fac613d3a61eb742f4691c1e79d035565b4b5636",
          "message": "applying package updates",
          "timestamp": "2025-10-13T14:06:11Z",
          "tree_id": "7266b22cff246345030430cb72a23f64fef64180",
          "url": "https://github.com/iTwin/viewer-components-react/commit/fac613d3a61eb742f4691c1e79d035565b4b5636"
        },
        "date": 1760364959274,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2454.82,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1689,
            "unit": "ms",
            "extra": "count: 7\nmax: 1689\np95: 1689\nmedian: 34"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10084.58,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3697,
            "unit": "ms",
            "extra": "count: 19\nmax: 3697\np95: 3697\nmedian: 30"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7093.51,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3921,
            "unit": "ms",
            "extra": "count: 5\nmax: 3921\np95: 3921\nmedian: 529"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2264.72,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 295,
            "unit": "ms",
            "extra": "count: 13\nmax: 295\np95: 295\nmedian: 37"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 18977.1,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6522,
            "unit": "ms",
            "extra": "count: 11\nmax: 6522\np95: 6522\nmedian: 718"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 48942.89,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 295,
            "unit": "ms",
            "extra": "count: 11\nmax: 295\np95: 295\nmedian: 36"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 48042.19,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 273,
            "unit": "ms",
            "extra": "count: 14\nmax: 273\np95: 273\nmedian: 48.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 47152.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 372,
            "unit": "ms",
            "extra": "count: 14\nmax: 372\np95: 372\nmedian: 32.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 48641.75,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 475,
            "unit": "ms",
            "extra": "count: 19\nmax: 475\np95: 475\nmedian: 38"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d14f5282b9b47591fc49a29ac3eb0403277eb390",
          "message": "[Tree widget]: Prerequisite for children visibility changes pt.2 (#1473)\n\n* Change always never drawn element info to store children tree\n\n* Fix test problems\n\n* Fix cspell problem\n\n* Resolve comments\n\n* Address comments\n\n* Update comment\n\n* Address comments\n\n* Run prettier\n\n* Apply suggestions\n\n* Fix import",
          "timestamp": "2025-10-14T13:04:42Z",
          "tree_id": "81d17dd444c3587f00d53f12e356a26955a6ec3c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/d14f5282b9b47591fc49a29ac3eb0403277eb390"
        },
        "date": 1760447689586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2429.93,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1670,
            "unit": "ms",
            "extra": "count: 7\nmax: 1670\np95: 1670\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9657.03,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3323,
            "unit": "ms",
            "extra": "count: 17\nmax: 3323\np95: 3323\nmedian: 30"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6688.94,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3502,
            "unit": "ms",
            "extra": "count: 9\nmax: 3502\np95: 3502\nmedian: 56"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2269.64,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 349,
            "unit": "ms",
            "extra": "count: 11\nmax: 349\np95: 349\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 18597.6,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 5853,
            "unit": "ms",
            "extra": "count: 12\nmax: 5853\np95: 5853\nmedian: 430"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 47911.37,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 278,
            "unit": "ms",
            "extra": "count: 18\nmax: 278\np95: 278\nmedian: 40.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 51957.85,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 384,
            "unit": "ms",
            "extra": "count: 12\nmax: 384\np95: 384\nmedian: 40"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 52132.69,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 284,
            "unit": "ms",
            "extra": "count: 15\nmax: 284\np95: 284\nmedian: 31"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 53757.81,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 521,
            "unit": "ms",
            "extra": "count: 24\nmax: 655\np95: 521\nmedian: 34.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "63cb59418fc98739c5f95c440157ff457636aec6",
          "message": "[Tree widget & Property grid]: Replace `_` usage with `#` (#1476)\n\n* Replace `_` usage with `#`\n\n* Fix missed files",
          "timestamp": "2025-10-15T09:35:30+03:00",
          "tree_id": "4304dc50b59d708503b47bff0efd8105f0fd6314",
          "url": "https://github.com/iTwin/viewer-components-react/commit/63cb59418fc98739c5f95c440157ff457636aec6"
        },
        "date": 1760510755949,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2464.04,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1703,
            "unit": "ms",
            "extra": "count: 4\nmax: 1703\np95: 1703\nmedian: 151.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10114.97,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3412,
            "unit": "ms",
            "extra": "count: 19\nmax: 3412\np95: 3412\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7466.71,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4097,
            "unit": "ms",
            "extra": "count: 9\nmax: 4097\np95: 4097\nmedian: 57"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2309.54,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 290,
            "unit": "ms",
            "extra": "count: 15\nmax: 290\np95: 290\nmedian: 46"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 20185.38,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6271,
            "unit": "ms",
            "extra": "count: 12\nmax: 6271\np95: 6271\nmedian: 416.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 51081.92,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 310,
            "unit": "ms",
            "extra": "count: 16\nmax: 310\np95: 310\nmedian: 35"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 51521.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 292,
            "unit": "ms",
            "extra": "count: 15\nmax: 292\np95: 292\nmedian: 39"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49355.14,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 271,
            "unit": "ms",
            "extra": "count: 12\nmax: 271\np95: 271\nmedian: 45.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 51195.87,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 1121,
            "unit": "ms",
            "extra": "count: 19\nmax: 1121\np95: 1121\nmedian: 38"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9195eabf5029dd473682bba04a4c7a7bf2648c69",
          "message": "[Tree widget]: Fix restart token cancelling queries (#1478)\n\n* Fix restart token cancelling queries\n\n* prettier\n\n* Add componentId to executed queries\n\n* Add buffer number\n\n* Fix import order\n\n* add componentId to useCategoriesTreeButtonProps\n\n* Address comments\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/ModelsTreeDefinition.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/external-sources-tree/ExternalSourcesTree.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Address comments\n\n* Add comments\n\n* Update presentation packages versions\n\n* Add changeset\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-10-17T09:04:04-04:00",
          "tree_id": "d9b244a388e910863ec3ab79f0adc5dcee7a7851",
          "url": "https://github.com/iTwin/viewer-components-react/commit/9195eabf5029dd473682bba04a4c7a7bf2648c69"
        },
        "date": 1760706930871,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2503.15,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1769,
            "unit": "ms",
            "extra": "count: 6\nmax: 1769\np95: 1769\nmedian: 36.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 13905.45,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 760,
            "unit": "ms",
            "extra": "count: 35\nmax: 2690\np95: 760\nmedian: 63"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6877.27,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3762,
            "unit": "ms",
            "extra": "count: 9\nmax: 3762\np95: 3762\nmedian: 51"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2383.43,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 240,
            "unit": "ms",
            "extra": "count: 17\nmax: 240\np95: 240\nmedian: 39"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 22903.09,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6605,
            "unit": "ms",
            "extra": "count: 15\nmax: 6605\np95: 6605\nmedian: 40"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 60396.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 145,
            "unit": "ms",
            "extra": "count: 26\nmax: 336\np95: 145\nmedian: 41.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 57369.4,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 155,
            "unit": "ms",
            "extra": "count: 22\nmax: 324\np95: 155\nmedian: 63"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 57459.31,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 152,
            "unit": "ms",
            "extra": "count: 23\nmax: 325\np95: 152\nmedian: 59"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 61125.01,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 283,
            "unit": "ms",
            "extra": "count: 30\nmax: 1136\np95: 283\nmedian: 52"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2338988197f6d82b0d626d07a93c9a290208bde",
          "message": "[Tree widget & Property grid]: Bump versions of presentation packages (#1480)\n\n* Bump versions of presentation packages\n\n* Add changeset\n\n* Provide different component id when requesting sub tree paths",
          "timestamp": "2025-10-17T15:13:58Z",
          "tree_id": "cf9850398fdc9de3f000f17fe0f541b1810fc279",
          "url": "https://github.com/iTwin/viewer-components-react/commit/e2338988197f6d82b0d626d07a93c9a290208bde"
        },
        "date": 1760714612370,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2360.12,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1669,
            "unit": "ms",
            "extra": "count: 6\nmax: 1669\np95: 1669\nmedian: 30.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9614.77,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3311,
            "unit": "ms",
            "extra": "count: 20\nmax: 3311\np95: 3311\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6166.46,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2967,
            "unit": "ms",
            "extra": "count: 9\nmax: 2967\np95: 2967\nmedian: 49"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2233.64,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 328,
            "unit": "ms",
            "extra": "count: 12\nmax: 328\np95: 328\nmedian: 36.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 18815.19,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 5871,
            "unit": "ms",
            "extra": "count: 11\nmax: 5871\np95: 5871\nmedian: 827"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 47211.33,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 268,
            "unit": "ms",
            "extra": "count: 14\nmax: 268\np95: 268\nmedian: 62"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 47109.94,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 266,
            "unit": "ms",
            "extra": "count: 12\nmax: 266\np95: 266\nmedian: 33"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 47099.11,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 378,
            "unit": "ms",
            "extra": "count: 14\nmax: 378\np95: 378\nmedian: 30"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 49006.82,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 1240,
            "unit": "ms",
            "extra": "count: 20\nmax: 1240\np95: 1240\nmedian: 36"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "ca3c258dd650134355430ffe58430c0a551b45f7",
          "message": "applying package updates",
          "timestamp": "2025-10-17T15:36:01Z",
          "tree_id": "2040fc98b8d1e49cac28bc0e8f82629fed490cb7",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ca3c258dd650134355430ffe58430c0a551b45f7"
        },
        "date": 1760715973364,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2387.08,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1680,
            "unit": "ms",
            "extra": "count: 7\nmax: 1680\np95: 1680\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9950,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3413,
            "unit": "ms",
            "extra": "count: 20\nmax: 3413\np95: 3413\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6219.88,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2981,
            "unit": "ms",
            "extra": "count: 8\nmax: 2981\np95: 2981\nmedian: 56"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2275.67,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 293,
            "unit": "ms",
            "extra": "count: 13\nmax: 293\np95: 293\nmedian: 34"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 20358.86,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 7169,
            "unit": "ms",
            "extra": "count: 12\nmax: 7169\np95: 7169\nmedian: 453"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 49489.45,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 285,
            "unit": "ms",
            "extra": "count: 15\nmax: 285\np95: 285\nmedian: 59"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 50352.83,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 287,
            "unit": "ms",
            "extra": "count: 13\nmax: 287\np95: 287\nmedian: 50"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49049.41,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 258,
            "unit": "ms",
            "extra": "count: 14\nmax: 258\np95: 258\nmedian: 34"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 52173.67,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 1067,
            "unit": "ms",
            "extra": "count: 17\nmax: 1067\np95: 1067\nmedian: 44"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8f5f801d727e61d1376d23a551be9721f5c7ac17",
          "message": "[Models tree]: Fix restartToken problem with category elements count query (#1484)\n\n* Fix restart problem\n\n* Add changeset",
          "timestamp": "2025-10-22T07:53:22Z",
          "tree_id": "09e486645441a3e89c67473e4a50491c6718abb2",
          "url": "https://github.com/iTwin/viewer-components-react/commit/8f5f801d727e61d1376d23a551be9721f5c7ac17"
        },
        "date": 1761120208217,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2449.24,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1686,
            "unit": "ms",
            "extra": "count: 5\nmax: 1686\np95: 1686\nmedian: 37"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9774.12,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3315,
            "unit": "ms",
            "extra": "count: 17\nmax: 3315\np95: 3315\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7752.92,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4516,
            "unit": "ms",
            "extra": "count: 7\nmax: 4516\np95: 4516\nmedian: 62"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2172.89,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 12\nmax: 84\np95: 84\nmedian: 28.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 19777.8,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6509,
            "unit": "ms",
            "extra": "count: 13\nmax: 6509\np95: 6509\nmedian: 66"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 50284.72,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 323,
            "unit": "ms",
            "extra": "count: 15\nmax: 323\np95: 323\nmedian: 40"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49576.54,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 390,
            "unit": "ms",
            "extra": "count: 13\nmax: 390\np95: 390\nmedian: 53"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49809.09,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 263,
            "unit": "ms",
            "extra": "count: 14\nmax: 263\np95: 263\nmedian: 29.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 52265.12,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 288,
            "unit": "ms",
            "extra": "count: 22\nmax: 829\np95: 288\nmedian: 48.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "b61e6e8c6ea055a5347ebec7c0e21bc5a6f83fc1",
          "message": "applying package updates",
          "timestamp": "2025-10-22T08:09:53Z",
          "tree_id": "805f42c48fae34ece683246a9cd35aa997efb885",
          "url": "https://github.com/iTwin/viewer-components-react/commit/b61e6e8c6ea055a5347ebec7c0e21bc5a6f83fc1"
        },
        "date": 1761121206774,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2488.48,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1675,
            "unit": "ms",
            "extra": "count: 7\nmax: 1675\np95: 1675\nmedian: 32"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9414.7,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2934,
            "unit": "ms",
            "extra": "count: 18\nmax: 2934\np95: 2934\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7012.02,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3756,
            "unit": "ms",
            "extra": "count: 10\nmax: 3756\np95: 3756\nmedian: 42.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2244.72,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 294,
            "unit": "ms",
            "extra": "count: 11\nmax: 294\np95: 294\nmedian: 35"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 20008.87,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6432,
            "unit": "ms",
            "extra": "count: 12\nmax: 6432\np95: 6432\nmedian: 562.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 50047.69,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 292,
            "unit": "ms",
            "extra": "count: 12\nmax: 292\np95: 292\nmedian: 68.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 49043.78,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 276,
            "unit": "ms",
            "extra": "count: 15\nmax: 276\np95: 276\nmedian: 61"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 49417.34,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 264,
            "unit": "ms",
            "extra": "count: 11\nmax: 264\np95: 264\nmedian: 71"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 51273.39,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 284,
            "unit": "ms",
            "extra": "count: 21\nmax: 922\np95: 284\nmedian: 36"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3304757bff254fb6aefb6218bef82c6401f2625b",
          "message": "Prettier: change import sorter plugin (#1488)\n\n* Add configuration\n\n* Fix imports in files\n\n* Fix css not being affected and remove extension recommendations\n\n* Add change files\n\n* Change built in modules to be sorted like all others\n\n* Ignore readme files when ordering imports\n\n* Change importOrderTypeScriptVersion value",
          "timestamp": "2025-10-24T10:17:23+03:00",
          "tree_id": "3b76a9b0bb8df49c48e7a3473e55b117c1813975",
          "url": "https://github.com/iTwin/viewer-components-react/commit/3304757bff254fb6aefb6218bef82c6401f2625b"
        },
        "date": 1761290885033,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2600.1,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1733,
            "unit": "ms",
            "extra": "count: 7\nmax: 1733\np95: 1733\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10498.91,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3760,
            "unit": "ms",
            "extra": "count: 17\nmax: 3760\np95: 3760\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7220.08,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3797,
            "unit": "ms",
            "extra": "count: 9\nmax: 3797\np95: 3797\nmedian: 57"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2308.46,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 275,
            "unit": "ms",
            "extra": "count: 13\nmax: 275\np95: 275\nmedian: 34"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 21208.19,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6613,
            "unit": "ms",
            "extra": "count: 13\nmax: 6613\np95: 6613\nmedian: 78"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 53952.38,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 316,
            "unit": "ms",
            "extra": "count: 18\nmax: 316\np95: 316\nmedian: 40"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 53660.4,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 439,
            "unit": "ms",
            "extra": "count: 14\nmax: 439\np95: 439\nmedian: 47"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 54130.31,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 298,
            "unit": "ms",
            "extra": "count: 15\nmax: 298\np95: 298\nmedian: 33"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 56512.15,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 1138,
            "unit": "ms",
            "extra": "count: 20\nmax: 1138\np95: 1138\nmedian: 34.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b7994eefa45055e8dc32554d0c06a330ec0b3b8",
          "message": "[Tree widget]: Add option to show categories that don't contain any elements (#1486)\n\n* Add option to show categories that don't contain any elements\n\n* Run prettier\n\n* Add internal defaultCategoriesTreeHierarchyConfiguration export\n\n* Add applyElementsFilter\n\n* Add option to provide hierarchyConfig to CategoriesTreeComponent & explain change better",
          "timestamp": "2025-10-24T16:37:53+03:00",
          "tree_id": "cbc924f2902a67600b58fd62dd7d92ee6f50ae94",
          "url": "https://github.com/iTwin/viewer-components-react/commit/5b7994eefa45055e8dc32554d0c06a330ec0b3b8"
        },
        "date": 1761313698575,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2500.77,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1657,
            "unit": "ms",
            "extra": "count: 8\nmax: 1657\np95: 1657\nmedian: 31.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 10701.19,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3984,
            "unit": "ms",
            "extra": "count: 16\nmax: 3984\np95: 3984\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7238.74,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3921,
            "unit": "ms",
            "extra": "count: 8\nmax: 3921\np95: 3921\nmedian: 58"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 2266.9,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 221,
            "unit": "ms",
            "extra": "count: 11\nmax: 221\np95: 221\nmedian: 42"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 20674.09,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6830,
            "unit": "ms",
            "extra": "count: 13\nmax: 6830\np95: 6830\nmedian: 70"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 51530.06,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 301,
            "unit": "ms",
            "extra": "count: 13\nmax: 301\np95: 301\nmedian: 82"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 51247.72,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 303,
            "unit": "ms",
            "extra": "count: 13\nmax: 303\np95: 303\nmedian: 40"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 51096.99,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 281,
            "unit": "ms",
            "extra": "count: 11\nmax: 281\np95: 281\nmedian: 66"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 53374.69,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 1150,
            "unit": "ms",
            "extra": "count: 18\nmax: 1150\np95: 1150\nmedian: 36"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "deee011ffb942a80d484dd4c9f7461d5f761d878",
          "message": "Cleanup performance tests (#1487)\n\n* Cleanup performance tests\n\n* Add datasets file changes\n\n* Make pipeline run on performance test changes\n\n* Fix dataset creation\n\n* Fix issues with checking visibility\n\n* Fix import order",
          "timestamp": "2025-10-28T12:10:48+02:00",
          "tree_id": "0aa6befa9e663ba26dc1cb72f0d07cd3062b1c9c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/deee011ffb942a80d484dd4c9f7461d5f761d878"
        },
        "date": 1761646648840,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2230.25,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1518,
            "unit": "ms",
            "extra": "count: 5\nmax: 1518\np95: 1518\nmedian: 31"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 13977.05,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 8069,
            "unit": "ms",
            "extra": "count: 4\nmax: 8069\np95: 8069\nmedian: 1126"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 9861.82,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 6161,
            "unit": "ms",
            "extra": "count: 4\nmax: 6161\np95: 6161\nmedian: 1364"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 945.89,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 142,
            "unit": "ms",
            "extra": "count: 8\nmax: 142\np95: 142\nmedian: 26.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 31873.02,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 11265,
            "unit": "ms",
            "extra": "count: 10\nmax: 11265\np95: 11265\nmedian: 526.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 16269.79,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 4896,
            "unit": "ms",
            "extra": "count: 11\nmax: 4896\np95: 4896\nmedian: 900"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 16316.63,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 7796,
            "unit": "ms",
            "extra": "count: 10\nmax: 7796\np95: 7796\nmedian: 915.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 15849.97,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 7337,
            "unit": "ms",
            "extra": "count: 10\nmax: 7337\np95: 7337\nmedian: 884"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 17166.64,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 5039,
            "unit": "ms",
            "extra": "count: 13\nmax: 5039\np95: 5039\nmedian: 904"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51671c7f2de3d35cfb211872c1e65155ae88802b",
          "message": "Analyze perf test datasets (#1493)",
          "timestamp": "2025-10-29T10:07:46+02:00",
          "tree_id": "7bdb9d8c948fa972219e058689ed41aad78b93fd",
          "url": "https://github.com/iTwin/viewer-components-react/commit/51671c7f2de3d35cfb211872c1e65155ae88802b"
        },
        "date": 1761725688722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 2588.6,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 1774,
            "unit": "ms",
            "extra": "count: 6\nmax: 1774\np95: 1774\nmedian: 29"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 9915.17,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3390,
            "unit": "ms",
            "extra": "count: 5\nmax: 3390\np95: 3390\nmedian: 743"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8688.74,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4326,
            "unit": "ms",
            "extra": "count: 5\nmax: 4326\np95: 4326\nmedian: 947"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1066.48,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 136,
            "unit": "ms",
            "extra": "count: 9\nmax: 136\np95: 136\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 35702.52,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 13772,
            "unit": "ms",
            "extra": "count: 10\nmax: 13772\np95: 13772\nmedian: 409"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 18910.75,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 9193,
            "unit": "ms",
            "extra": "count: 11\nmax: 9193\np95: 9193\nmedian: 976"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 19526,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 9945,
            "unit": "ms",
            "extra": "count: 11\nmax: 9945\np95: 9945\nmedian: 978"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 19028.33,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 9391,
            "unit": "ms",
            "extra": "count: 10\nmax: 9391\np95: 9391\nmedian: 1000.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 20626.99,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 6028,
            "unit": "ms",
            "extra": "count: 13\nmax: 6028\np95: 6028\nmedian: 1000"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76476ab75ef9a0e842b76d33a0b73f015b711511",
          "message": "[Tree widget]: Change caches of models and categories tree to use observables (#1494)\n\n* Change models and categories tree cache to query using observables\n\n* Add change file\n\n* Change to patch change file\n\n* Change promises to observables\n\n* Run prettier\n\n* Use forkJoin\n\n* Change getCategoryElementsCount to observable\n\n* Update patch message",
          "timestamp": "2025-10-31T08:49:46+02:00",
          "tree_id": "b3cd24975c038c46b3da13175bd23dd78f21e84a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/76476ab75ef9a0e842b76d33a0b73f015b711511"
        },
        "date": 1761893829177,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 4205.03,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 3512,
            "unit": "ms",
            "extra": "count: 5\nmax: 3512\np95: 3512\nmedian: 36"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 15745.96,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3434,
            "unit": "ms",
            "extra": "count: 19\nmax: 3434\np95: 3434\nmedian: 30"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 9428.42,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4294,
            "unit": "ms",
            "extra": "count: 5\nmax: 4294\np95: 4294\nmedian: 1384"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 988.05,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 111,
            "unit": "ms",
            "extra": "count: 10\nmax: 111\np95: 111\nmedian: 30.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 31098.83,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 12175,
            "unit": "ms",
            "extra": "count: 11\nmax: 12175\np95: 12175\nmedian: 132"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 21480.8,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 9485,
            "unit": "ms",
            "extra": "count: 11\nmax: 9485\np95: 9485\nmedian: 1217"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 21188.28,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 9310,
            "unit": "ms",
            "extra": "count: 11\nmax: 9310\np95: 9310\nmedian: 1188"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 21909.9,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 5710,
            "unit": "ms",
            "extra": "count: 12\nmax: 5710\np95: 5710\nmedian: 1228.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 22625.4,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 5828,
            "unit": "ms",
            "extra": "count: 14\nmax: 5828\np95: 5828\nmedian: 1259"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ca518d982efe132c0cda9e3db82b97cfb5055e5",
          "message": "Adjust performance tests (#1496)",
          "timestamp": "2025-10-31T09:15:16Z",
          "tree_id": "728f5777f01c5bb296ac9bb3f996185431c6cc60",
          "url": "https://github.com/iTwin/viewer-components-react/commit/5ca518d982efe132c0cda9e3db82b97cfb5055e5"
        },
        "date": 1761902521750,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 4024.65,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 3325,
            "unit": "ms",
            "extra": "count: 6\nmax: 3325\np95: 3325\nmedian: 38.5"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 4193.4,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 3330,
            "unit": "ms",
            "extra": "count: 1\nmax: 3330\np95: 3330\nmedian: 3330"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6646.73,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3836,
            "unit": "ms",
            "extra": "count: 2\nmax: 3836\np95: 3836\nmedian: 2698.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 994.51,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 104,
            "unit": "ms",
            "extra": "count: 12\nmax: 104\np95: 104\nmedian: 31"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 21027.83,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6655,
            "unit": "ms",
            "extra": "count: 16\nmax: 6655\np95: 6655\nmedian: 50"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2713.62,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 127,
            "unit": "ms",
            "extra": "count: 2\nmax: 127\np95: 127\nmedian: 75.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2764.93,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 113,
            "unit": "ms",
            "extra": "count: 1\nmax: 113\np95: 113\nmedian: 113"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2934.03,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 3\nmax: 85\np95: 85\nmedian: 55"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 3240.69,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 421,
            "unit": "ms",
            "extra": "count: 5\nmax: 421\np95: 421\nmedian: 59"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "43886789+MartynasStrazdas@users.noreply.github.com",
            "name": "Martynas",
            "username": "MartynasStrazdas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "70397d85f2c152c407c389c828ae746bc602f259",
          "message": "[Tree-widget]: fix scroll not persisting on widget change (#1497)\n\n* fix\n\n* change",
          "timestamp": "2025-10-31T14:56:53+02:00",
          "tree_id": "0ca9189b2c49eb982d1adf2452aa06856ed2d67e",
          "url": "https://github.com/iTwin/viewer-components-react/commit/70397d85f2c152c407c389c828ae746bc602f259"
        },
        "date": 1761915823297,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 4132.04,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 3335,
            "unit": "ms",
            "extra": "count: 9\nmax: 3335\np95: 3335\nmedian: 34"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 5329.17,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 4378,
            "unit": "ms",
            "extra": "count: 2\nmax: 4378\np95: 4378\nmedian: 2199.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7855.69,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 4953,
            "unit": "ms",
            "extra": "count: 2\nmax: 4953\np95: 4953\nmedian: 3317"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1004.44,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 115,
            "unit": "ms",
            "extra": "count: 11\nmax: 115\np95: 115\nmedian: 30"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 21035.69,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6839,
            "unit": "ms",
            "extra": "count: 15\nmax: 6839\np95: 6839\nmedian: 54"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3011.06,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3189.27,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 139,
            "unit": "ms",
            "extra": "count: 3\nmax: 139\np95: 139\nmedian: 29"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3126.75,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 136,
            "unit": "ms",
            "extra": "count: 2\nmax: 136\np95: 136\nmedian: 83"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 3915.54,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 286,
            "unit": "ms",
            "extra": "count: 6\nmax: 286\np95: 286\nmedian: 128.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "2a672f5d3189532643ee360ccdd2466982c52e4c",
          "message": "applying package updates",
          "timestamp": "2025-11-03T07:50:14Z",
          "tree_id": "5aa0917837334f4df2ae6df1273085090fd1fbac",
          "url": "https://github.com/iTwin/viewer-components-react/commit/2a672f5d3189532643ee360ccdd2466982c52e4c"
        },
        "date": 1762156619168,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 4055.32,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 3407,
            "unit": "ms",
            "extra": "count: 5\nmax: 3407\np95: 3407\nmedian: 32"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories",
            "value": 3847.99,
            "unit": "ms"
          },
          {
            "name": "categories tree changing category visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 2881,
            "unit": "ms",
            "extra": "count: 1\nmax: 2881\np95: 2881\nmedian: 2881"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 6611.34,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 3625,
            "unit": "ms",
            "extra": "count: 2\nmax: 3625\np95: 3625\nmedian: 2644"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1130.92,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 113,
            "unit": "ms",
            "extra": "count: 12\nmax: 113\np95: 113\nmedian: 40"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 21756.24,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6962,
            "unit": "ms",
            "extra": "count: 16\nmax: 6962\np95: 6962\nmedian: 59"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2880.34,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 126,
            "unit": "ms",
            "extra": "count: 1\nmax: 126\np95: 126\nmedian: 126"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3284.06,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 150,
            "unit": "ms",
            "extra": "count: 2\nmax: 150\np95: 150\nmedian: 91.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3192.62,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 156,
            "unit": "ms",
            "extra": "count: 2\nmax: 156\np95: 156\nmedian: 93.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 3483.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 320,
            "unit": "ms",
            "extra": "count: 7\nmax: 320\np95: 320\nmedian: 56"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95e7eada08073af0f60d357352862d96894e1502",
          "message": "Change perf tests (#1500)",
          "timestamp": "2025-11-04T15:47:10+02:00",
          "tree_id": "521f3e2ab868d499059a26c5bdf2a85ee2ca59d6",
          "url": "https://github.com/iTwin/viewer-components-react/commit/95e7eada08073af0f60d357352862d96894e1502"
        },
        "date": 1762264439829,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 3813.46,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 3167,
            "unit": "ms",
            "extra": "count: 4\nmax: 3167\np95: 3167\nmedian: 137.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 8050.18,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 6760,
            "unit": "ms",
            "extra": "count: 2\nmax: 6760\np95: 6760\nmedian: 3518.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 10050.55,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 6993,
            "unit": "ms",
            "extra": "count: 3\nmax: 6993\np95: 6993\nmedian: 1608"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 971.71,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 113,
            "unit": "ms",
            "extra": "count: 10\nmax: 113\np95: 113\nmedian: 31.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 20305.08,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 6008,
            "unit": "ms",
            "extra": "count: 13\nmax: 6008\np95: 6008\nmedian: 54"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2919.3,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3145.15,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 148,
            "unit": "ms",
            "extra": "count: 1\nmax: 148\np95: 148\nmedian: 148"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3021.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 147,
            "unit": "ms",
            "extra": "count: 2\nmax: 147\np95: 147\nmedian: 85.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 3671.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 311,
            "unit": "ms",
            "extra": "count: 5\nmax: 311\np95: 311\nmedian: 150"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15a94dc04b5b7664947e764d56a0503e26fd6e83",
          "message": "[Tree widget]: Reduce main thread blockage when determining visibility (#1499)\n\n* Reduce main thread blockage\n\n* Fix\n\n* Add release\n\n* Address comments\n\n* Prettier\n\n* Address comments",
          "timestamp": "2025-11-07T09:13:16+02:00",
          "tree_id": "6b49dbe3d1963f09fe65c561ddd45668b13196d0",
          "url": "https://github.com/iTwin/viewer-components-react/commit/15a94dc04b5b7664947e764d56a0503e26fd6e83"
        },
        "date": 1762499962815,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1390.44,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 319,
            "unit": "ms",
            "extra": "count: 7\nmax: 319\np95: 319\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 5676.1,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 2\nmax: 54\np95: 54\nmedian: 38"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8036.46,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 93,
            "unit": "ms",
            "extra": "count: 51\nmax: 220\np95: 93\nmedian: 49"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 850.8,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 7\nmax: 85\np95: 85\nmedian: 29"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 9420.64,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 89,
            "unit": "ms",
            "extra": "count: 13\nmax: 89\np95: 89\nmedian: 27"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2459.27,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2506.41,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2528.16,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 3105.36,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 89,
            "unit": "ms",
            "extra": "count: 8\nmax: 89\np95: 89\nmedian: 39.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36aa209cbd1aaed8c8e8a9aabeafab469c254b65",
          "message": "[Tree widget]: Fix element visibility ignoring children elements (#1477)\n\n* Update child elements visibility\n\n* Merge fixes\n\n* Run prettier\n\n* Run changeset\n\n* Remove api changes\n\n* Set parentInstanceNodesIds up to nearest model\n\n* Run prettier\n\n* Address comments\n\n* Run prettier\n\n* Add retry to performance tests\n\n* Run prettier\n\n* Fix bugs\n\n* Fix merge issue\n\n* Remove redundant changes\n\n* Add parentIds to tests\n\n* Add tests\n\n* Run pnpm install\n\n* Make each children query restart token unique\n\n* Rename tests\n\n* Add comments\n\n* Add more comments\n\n* Add more comments\n\n* Run pnpm install\n\n* Run fresh install\n\n* Remove test-utilities from dev dependencies\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/internal/ModelsTreeIdsCache.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/internal/ModelsTreeIdsCache.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/internal/ModelsTreeIdsCache.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/internal/ModelsTreeIdsCache.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/ModelsTreeDefinition.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/ModelsTreeDefinition.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/internal/FilteredTree.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Update packages/itwin/tree-widget/src/tree-widget-react/components/trees/models-tree/internal/FilteredTree.ts\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Address some comments\n\n* Add comment\n\n* Address comments\n\n* Return a single promise instead of array of promises\n\n* Address comments\n\n* Update element nodes query to be more efficient\n\n* Remove changes from lock file\n\n* Undo changes to lock files\n\n* Undo root lock file changes\n\n* Run prettier\n\n* Add release main thread after validating visibility\n\n* Remove toArray, replace with takeLast\n\n* Prettier\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-11-13T11:12:24+02:00",
          "tree_id": "37064461e7940a185a4c8dd843dce97a0f51033c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/36aa209cbd1aaed8c8e8a9aabeafab469c254b65"
        },
        "date": 1763025506426,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1460.72,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 417,
            "unit": "ms",
            "extra": "count: 8\nmax: 417\np95: 417\nmedian: 30.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 5775.82,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 1\nmax: 51\np95: 51\nmedian: 51"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7932.08,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 83,
            "unit": "ms",
            "extra": "count: 34\nmax: 109\np95: 83\nmedian: 39.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 804.27,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 68,
            "unit": "ms",
            "extra": "count: 7\nmax: 68\np95: 68\nmedian: 28"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 7893.99,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 89,
            "unit": "ms",
            "extra": "count: 1\nmax: 89\np95: 89\nmedian: 89"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2368.24,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2492.52,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2634.18,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4574.42,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 78,
            "unit": "ms",
            "extra": "count: 6\nmax: 78\np95: 78\nmedian: 44.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "9f6e677eea55e0abea0c62265b44b8d9bafa8676",
          "message": "applying package updates",
          "timestamp": "2025-11-13T09:36:43Z",
          "tree_id": "6119a4c2c9cfb22df00e3b59b4122cbeadfa1c8c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/9f6e677eea55e0abea0c62265b44b8d9bafa8676"
        },
        "date": 1763026962420,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1333.65,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 281,
            "unit": "ms",
            "extra": "count: 9\nmax: 281\np95: 281\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 7562.56,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 2\nmax: 57\np95: 57\nmedian: 40"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 10759.7,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 97,
            "unit": "ms",
            "extra": "count: 66\nmax: 136\np95: 97\nmedian: 61.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 817.99,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 144,
            "unit": "ms",
            "extra": "count: 5\nmax: 144\np95: 144\nmedian: 43"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 7821.27,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 82,
            "unit": "ms",
            "extra": "count: 3\nmax: 82\np95: 82\nmedian: 38"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2369.85,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2624.12,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 121,
            "unit": "ms",
            "extra": "count: 1\nmax: 121\np95: 121\nmedian: 121"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2489.13,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4443.8,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 67,
            "unit": "ms",
            "extra": "count: 7\nmax: 67\np95: 67\nmedian: 47"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c74b50f8eeddf07052b467eb891d188f2435a387",
          "message": "[Tree widget]: Fix subjects/models having partial visibility when always drawn exclusive is true (#1514)\n\n* Fix\n\n* Adjust changeset\n\n* Update change/@itwin-tree-widget-react-a3a14fab-9f88-4b7a-a33b-d8d2e7e04083.json\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2025-11-18T14:11:25Z",
          "tree_id": "5e8abb8155d6d062062a000eadbb375bb4fb795e",
          "url": "https://github.com/iTwin/viewer-components-react/commit/c74b50f8eeddf07052b467eb891d188f2435a387"
        },
        "date": 1763475469549,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1421.49,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 303,
            "unit": "ms",
            "extra": "count: 8\nmax: 303\np95: 303\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6112.83,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 2\nmax: 59\np95: 59\nmedian: 42"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8574.76,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 100,
            "unit": "ms",
            "extra": "count: 38\nmax: 126\np95: 100\nmedian: 40.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 863.83,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 108,
            "unit": "ms",
            "extra": "count: 6\nmax: 108\np95: 108\nmedian: 59.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 9197.99,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 91,
            "unit": "ms",
            "extra": "count: 2\nmax: 91\np95: 91\nmedian: 58"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2613.6,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2872.26,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2997.01,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 132,
            "unit": "ms",
            "extra": "count: 1\nmax: 132\np95: 132\nmedian: 132"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 5204.91,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 7\nmax: 84\np95: 84\nmedian: 60"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "34a1a3a3bb709965069db990b9a023b8aeba26fc",
          "message": "applying package updates",
          "timestamp": "2025-11-18T15:20:07Z",
          "tree_id": "44321d4c2e2fd1c9b7a128e8a3236249e1fd82db",
          "url": "https://github.com/iTwin/viewer-components-react/commit/34a1a3a3bb709965069db990b9a023b8aeba26fc"
        },
        "date": 1763479645151,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1789.81,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 249,
            "unit": "ms",
            "extra": "count: 9\nmax: 249\np95: 249\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6391.2,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 2\nmax: 63\np95: 63\nmedian: 61"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 13069.77,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 170,
            "unit": "ms",
            "extra": "count: 47\nmax: 282\np95: 170\nmedian: 53"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1146.17,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 103,
            "unit": "ms",
            "extra": "count: 12\nmax: 103\np95: 103\nmedian: 52"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 13005.43,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 113,
            "unit": "ms",
            "extra": "count: 13\nmax: 113\np95: 113\nmedian: 35"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 4237.97,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 4\nmax: 54\np95: 54\nmedian: 25"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 4149.26,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 3\nmax: 63\np95: 63\nmedian: 42"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 4179.76,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 153,
            "unit": "ms",
            "extra": "count: 2\nmax: 153\np95: 153\nmedian: 99.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 7512.91,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 126,
            "unit": "ms",
            "extra": "count: 10\nmax: 126\np95: 126\nmedian: 66"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58fc2bcf609603602a3f198dae190e0667229777",
          "message": "[tree-widget] Do not setState in render (#1519)\n\n* Avoid setState in render\n\n* change",
          "timestamp": "2025-11-20T13:02:48+02:00",
          "tree_id": "442dbec4ca3ac0b4333b5eb41f3a7c3e729ba2d8",
          "url": "https://github.com/iTwin/viewer-components-react/commit/58fc2bcf609603602a3f198dae190e0667229777"
        },
        "date": 1763636966249,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1739.43,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 367,
            "unit": "ms",
            "extra": "count: 8\nmax: 367\np95: 367\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6288.71,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 1\nmax: 54\np95: 54\nmedian: 54"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 10978.62,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 143,
            "unit": "ms",
            "extra": "count: 43\nmax: 270\np95: 143\nmedian: 43"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1014.78,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 218,
            "unit": "ms",
            "extra": "count: 8\nmax: 218\np95: 218\nmedian: 30"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11461.05,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 10\nmax: 84\np95: 84\nmedian: 31.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3720.18,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 123,
            "unit": "ms",
            "extra": "count: 2\nmax: 123\np95: 123\nmedian: 72"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3724.2,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 2\nmax: 66\np95: 66\nmedian: 52"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3741.15,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 2\nmax: 59\np95: 59\nmedian: 47.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 7086.73,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 190,
            "unit": "ms",
            "extra": "count: 12\nmax: 190\np95: 190\nmedian: 61.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "7fad74da69ba115868c73e8e77c7ee9916d40222",
          "message": "applying package updates",
          "timestamp": "2025-11-20T11:23:23Z",
          "tree_id": "b255b44f5cdd5e0b85b8783a9240f73ad307ed2c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/7fad74da69ba115868c73e8e77c7ee9916d40222"
        },
        "date": 1763638177198,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1493.83,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 434,
            "unit": "ms",
            "extra": "count: 8\nmax: 434\np95: 434\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6115.28,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 1\nmax: 54\np95: 54\nmedian: 54"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7517.59,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 25\nmax: 110\np95: 85\nmedian: 34"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 961.01,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 91,
            "unit": "ms",
            "extra": "count: 9\nmax: 91\np95: 91\nmedian: 35"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8512.31,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 90,
            "unit": "ms",
            "extra": "count: 5\nmax: 90\np95: 90\nmedian: 24"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3008.11,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2702.33,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2900.11,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4850.04,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 79,
            "unit": "ms",
            "extra": "count: 6\nmax: 79\np95: 79\nmedian: 73"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb63266c0640ef6be59aa3b53920b3a362534b31",
          "message": "Models tree: Improve performance of loading element nodes (#1544)",
          "timestamp": "2026-01-13T15:24:03+02:00",
          "tree_id": "1919fe900826af20672e0ef15305f48e5571394a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/fb63266c0640ef6be59aa3b53920b3a362534b31"
        },
        "date": 1768311026246,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1338.6,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 304,
            "unit": "ms",
            "extra": "count: 8\nmax: 304\np95: 304\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6201.75,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 2\nmax: 49\np95: 49\nmedian: 36"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8110.45,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 87,
            "unit": "ms",
            "extra": "count: 36\nmax: 105\np95: 87\nmedian: 38.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 799.93,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 69,
            "unit": "ms",
            "extra": "count: 8\nmax: 69\np95: 69\nmedian: 27.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 7873.02,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 78,
            "unit": "ms",
            "extra": "count: 2\nmax: 78\np95: 78\nmedian: 50"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2418.64,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2999.18,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2787.4,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4557.07,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 81,
            "unit": "ms",
            "extra": "count: 8\nmax: 81\np95: 81\nmedian: 55"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b14e9b74e626792b50062e6d8046fc3cd60cd85",
          "message": "[Tree widget]: Fix test failures with `NODE_ENV=development` (#1546)\n\n* [Tree widget]: Fix test failures with `NODE_ENV=development`\n\n* Simplify useTransientState mock\n\n* Add change file\n\n* Add NODE_ENV=development when running tests",
          "timestamp": "2026-01-14T12:44:00+02:00",
          "tree_id": "8e8ae5fdf4fe7b63c2af865b3ee84a0fc620cf8a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/4b14e9b74e626792b50062e6d8046fc3cd60cd85"
        },
        "date": 1768387795925,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1498.76,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 442,
            "unit": "ms",
            "extra": "count: 9\nmax: 442\np95: 442\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 5121.32,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 44,
            "unit": "ms",
            "extra": "count: 2\nmax: 44\np95: 44\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7402.97,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 25\nmax: 114\np95: 84\nmedian: 33"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 846.19,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 104,
            "unit": "ms",
            "extra": "count: 6\nmax: 104\np95: 104\nmedian: 28"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8068.14,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 75,
            "unit": "ms",
            "extra": "count: 3\nmax: 75\np95: 75\nmedian: 23"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2443.66,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2531.45,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2525.71,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4797.47,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 87,
            "unit": "ms",
            "extra": "count: 7\nmax: 87\np95: 87\nmedian: 67"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "b47659cb89669d60e7b077fe293d29f41189d39e",
          "message": "applying package updates",
          "timestamp": "2026-01-15T14:30:28Z",
          "tree_id": "1374eea7957fa149eb5fdeecd1a939a05949181a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/b47659cb89669d60e7b077fe293d29f41189d39e"
        },
        "date": 1768487870298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1839.26,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 337,
            "unit": "ms",
            "extra": "count: 8\nmax: 337\np95: 337\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6432.22,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 2\nmax: 59\np95: 59\nmedian: 40"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 11435.93,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 171,
            "unit": "ms",
            "extra": "count: 41\nmax: 224\np95: 171\nmedian: 45"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1004.03,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 90,
            "unit": "ms",
            "extra": "count: 11\nmax: 90\np95: 90\nmedian: 32"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 12553.3,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 91,
            "unit": "ms",
            "extra": "count: 15\nmax: 91\np95: 91\nmedian: 37"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 4219.9,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 149,
            "unit": "ms",
            "extra": "count: 2\nmax: 149\np95: 149\nmedian: 88"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3874.01,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 4\nmax: 45\np95: 45\nmedian: 35.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3840.61,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 7453.21,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 150,
            "unit": "ms",
            "extra": "count: 10\nmax: 150\np95: 150\nmedian: 63"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3922007f320b2b0c54f68fcec1fd7240ed510e7d",
          "message": "[Tree widget]: Adjust categories tree visibility handling (#1556)\n\n* [Tree widget]: Adjust categories tree visibility handling\n\n* Remove .only\n\n* Prettier & test adjustment\n\n* Remove unused import\n\n* Address comments\n\n* Remove unused import\n\n* Update change/@itwin-tree-widget-react-8ba9612f-dcb9-4a41-a749-fe3bde8da80e.json\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Address comments\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2026-01-21T14:30:15+02:00",
          "tree_id": "929a5308d227133488ad3bbb45da45d16f74ab08",
          "url": "https://github.com/iTwin/viewer-components-react/commit/3922007f320b2b0c54f68fcec1fd7240ed510e7d"
        },
        "date": 1768998994057,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1533.87,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 483,
            "unit": "ms",
            "extra": "count: 9\nmax: 483\np95: 483\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6033.93,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 2\nmax: 48\np95: 48\nmedian: 35"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8554.59,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 101,
            "unit": "ms",
            "extra": "count: 39\nmax: 114\np95: 101\nmedian: 41"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 859.08,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 111,
            "unit": "ms",
            "extra": "count: 6\nmax: 111\np95: 111\nmedian: 38.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8812.92,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 86,
            "unit": "ms",
            "extra": "count: 1\nmax: 86\np95: 86\nmedian: 86"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2607.46,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2931.92,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2637.37,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 5153.25,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 7\nmax: 85\np95: 85\nmedian: 62"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "11560d19889805c973c87917334339bcef34b419",
          "message": "applying package updates",
          "timestamp": "2026-01-21T12:50:36Z",
          "tree_id": "973e8ab93a6cf391dc3496cb79d2adc55f52e829",
          "url": "https://github.com/iTwin/viewer-components-react/commit/11560d19889805c973c87917334339bcef34b419"
        },
        "date": 1769000205767,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1493.98,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 428,
            "unit": "ms",
            "extra": "count: 7\nmax: 428\np95: 428\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6242.92,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 1\nmax: 59\np95: 59\nmedian: 59"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8593.38,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 100,
            "unit": "ms",
            "extra": "count: 38\nmax: 109\np95: 100\nmedian: 40.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 811.37,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 113,
            "unit": "ms",
            "extra": "count: 6\nmax: 113\np95: 113\nmedian: 46.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8441.29,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 76,
            "unit": "ms",
            "extra": "count: 2\nmax: 76\np95: 76\nmedian: 50"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2589.93,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2451.98,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2448.77,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4677.05,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 76,
            "unit": "ms",
            "extra": "count: 8\nmax: 76\np95: 76\nmedian: 49"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bc403ccdd23103781e5c6ebde1eb039641752ff",
          "message": "[tree-widget] Bump depdencies (#1583)\n\n* Bump tree-widget dependencies\n\n* change\n\n* Update screenshots\n\n* spell\n\n* Update screenshots\n\n* Remove disable",
          "timestamp": "2026-02-05T16:24:03+02:00",
          "tree_id": "c13999847bbef0e41ffc94bbee89dcf45c4be3da",
          "url": "https://github.com/iTwin/viewer-components-react/commit/8bc403ccdd23103781e5c6ebde1eb039641752ff"
        },
        "date": 1770301808559,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1379.49,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 306,
            "unit": "ms",
            "extra": "count: 6\nmax: 306\np95: 306\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6016.78,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 1\nmax: 50\np95: 50\nmedian: 50"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8179.21,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 103,
            "unit": "ms",
            "extra": "count: 35\nmax: 208\np95: 103\nmedian: 39"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 816.76,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 107,
            "unit": "ms",
            "extra": "count: 5\nmax: 107\np95: 107\nmedian: 66"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8066.48,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 2\nmax: 85\np95: 85\nmedian: 54"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2502.53,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2521.43,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2467.98,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4918.88,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 8\nmax: 64\np95: 64\nmedian: 53.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b928bf2f22cee51c9a2c56efae821773310937c",
          "message": "Models tree: use cached category ids to query model children (#1585)\n\n* Models tree: use cached category ids to query model children.\n\n* Prettier\n\n* Fix issue with empty models\n\n* Fix spacing\n\n* Run queries for child categories in batches\n\n* Add back comment\n\n* Run batches if necessary\n\n* Prettier\n\n* Use inVirtualSet\n\n* Remove unused import",
          "timestamp": "2026-02-05T17:30:48+02:00",
          "tree_id": "d525f57d9a933da2b9cadb9d6bce67409599f0ad",
          "url": "https://github.com/iTwin/viewer-components-react/commit/5b928bf2f22cee51c9a2c56efae821773310937c"
        },
        "date": 1770305864555,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1838.23,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 454,
            "unit": "ms",
            "extra": "count: 9\nmax: 454\np95: 454\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6926.63,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 1\nmax: 64\np95: 64\nmedian: 64"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 11718.19,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 139,
            "unit": "ms",
            "extra": "count: 47\nmax: 166\np95: 139\nmedian: 46"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1099.84,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 121,
            "unit": "ms",
            "extra": "count: 12\nmax: 121\np95: 121\nmedian: 29"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11753.46,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 82,
            "unit": "ms",
            "extra": "count: 10\nmax: 82\np95: 82\nmedian: 42"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 4108.49,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 133,
            "unit": "ms",
            "extra": "count: 2\nmax: 133\np95: 133\nmedian: 77"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 4276.17,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 102,
            "unit": "ms",
            "extra": "count: 3\nmax: 102\np95: 102\nmedian: 32"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3997.4,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 69,
            "unit": "ms",
            "extra": "count: 3\nmax: 69\np95: 69\nmedian: 39"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 7601.06,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 127,
            "unit": "ms",
            "extra": "count: 12\nmax: 127\np95: 127\nmedian: 53"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "997a4dcb37a39aa930e7daac55cdcf985f10270e",
          "message": "Bump tool dependencies (#1587)\n\n* Bump tools dependencies\n\n* prettier\n\n* lint\n\n* Update property-grid screenshots\n\n* Update tree-widget screenshots\n\n* prettier",
          "timestamp": "2026-02-09T13:50:27+02:00",
          "tree_id": "29e407e6a1298da44c2f9e7cd76a02843a8de61e",
          "url": "https://github.com/iTwin/viewer-components-react/commit/997a4dcb37a39aa930e7daac55cdcf985f10270e"
        },
        "date": 1770638501337,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1749.03,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 318,
            "unit": "ms",
            "extra": "count: 8\nmax: 318\np95: 318\nmedian: 36"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6499.5,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 1\nmax: 53\np95: 53\nmedian: 53"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 126904.66,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2062,
            "unit": "ms",
            "extra": "count: 107\nmax: 2265\np95: 2062\nmedian: 1192"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 959.38,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 165,
            "unit": "ms",
            "extra": "count: 9\nmax: 165\np95: 165\nmedian: 30"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11672.27,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 14\nmax: 85\np95: 85\nmedian: 35"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3691.2,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 2\nmax: 29\np95: 29\nmedian: 27.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3534.74,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 2\nmax: 51\np95: 51\nmedian: 41"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3653.27,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 3\nmax: 57\np95: 57\nmedian: 43"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 6829.94,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 106,
            "unit": "ms",
            "extra": "count: 11\nmax: 106\np95: 106\nmedian: 68"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "46e1c6ab1b3d34c2015fa9f42e460bf4bd575d2d",
          "message": "applying package updates",
          "timestamp": "2026-02-09T12:17:02Z",
          "tree_id": "2923666cfb1853f41cf1ef4563904e5d9ef5835e",
          "url": "https://github.com/iTwin/viewer-components-react/commit/46e1c6ab1b3d34c2015fa9f42e460bf4bd575d2d"
        },
        "date": 1770640036202,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1543.89,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 439,
            "unit": "ms",
            "extra": "count: 9\nmax: 439\np95: 439\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 5116.26,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 1\nmax: 45\np95: 45\nmedian: 45"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 120101.68,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 1994,
            "unit": "ms",
            "extra": "count: 105\nmax: 2187\np95: 1994\nmedian: 1143"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 845.28,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 135,
            "unit": "ms",
            "extra": "count: 8\nmax: 135\np95: 135\nmedian: 28.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 7820.95,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 79,
            "unit": "ms",
            "extra": "count: 3\nmax: 79\np95: 79\nmedian: 30"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2453.44,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 108,
            "unit": "ms",
            "extra": "count: 1\nmax: 108\np95: 108\nmedian: 108"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2364.73,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2416.07,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 113,
            "unit": "ms",
            "extra": "count: 1\nmax: 113\np95: 113\nmedian: 113"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4707.54,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 143,
            "unit": "ms",
            "extra": "count: 8\nmax: 143\np95: 143\nmedian: 78"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb283e5a7fecb66d613182b9b73ee3a34ee040fc",
          "message": "Bump fast-xml-parser from 5.3.4 to 5.3.6 in /packages/itwin/tree-widget (#1604)\n\nBumps [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) from 5.3.4 to 5.3.6.\n- [Release notes](https://github.com/NaturalIntelligence/fast-xml-parser/releases)\n- [Changelog](https://github.com/NaturalIntelligence/fast-xml-parser/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/NaturalIntelligence/fast-xml-parser/compare/v5.3.4...v5.3.6)\n\n---\nupdated-dependencies:\n- dependency-name: fast-xml-parser\n  dependency-version: 5.3.6\n  dependency-type: direct:development\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-23T09:08:16Z",
          "tree_id": "044fd83b497c8b0263b161a12c99466a9040a85d",
          "url": "https://github.com/iTwin/viewer-components-react/commit/eb283e5a7fecb66d613182b9b73ee3a34ee040fc"
        },
        "date": 1771838371313,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1732.12,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 352,
            "unit": "ms",
            "extra": "count: 8\nmax: 352\np95: 352\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6151.52,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 47,
            "unit": "ms",
            "extra": "count: 2\nmax: 47\np95: 47\nmedian: 35"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 125444.64,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 2048,
            "unit": "ms",
            "extra": "count: 111\nmax: 2260\np95: 2048\nmedian: 1136"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 939.9,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 118,
            "unit": "ms",
            "extra": "count: 11\nmax: 118\np95: 118\nmedian: 27"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11904.36,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 83,
            "unit": "ms",
            "extra": "count: 15\nmax: 83\np95: 83\nmedian: 33"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3935.92,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 129,
            "unit": "ms",
            "extra": "count: 1\nmax: 129\np95: 129\nmedian: 129"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3820.28,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 75,
            "unit": "ms",
            "extra": "count: 3\nmax: 75\np95: 75\nmedian: 70"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 4008.77,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 82,
            "unit": "ms",
            "extra": "count: 2\nmax: 82\np95: 82\nmedian: 58"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 7425.71,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 156,
            "unit": "ms",
            "extra": "count: 9\nmax: 156\np95: 156\nmedian: 64"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c32b4dfa2668f154b1df232e8b673751e35a45b5",
          "message": "Tree widget: Consume the latest iTwin.js Core patch that improves performance of category display changes (#1605)\n\n* Consume the latest iTwin.js Core patch that improves performance of category display changes\n\n* Bump iTwin.js Core devDependencies for property grid and test utilities\n\n* Set the `batchNotify` flag when calling `changeCategoryDisplay` in perf tests",
          "timestamp": "2026-02-23T15:06:08Z",
          "tree_id": "cc6fdc24c6b5702b8ebfa1d31568f2947e1fa36d",
          "url": "https://github.com/iTwin/viewer-components-react/commit/c32b4dfa2668f154b1df232e8b673751e35a45b5"
        },
        "date": 1771859686223,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1566.42,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 409,
            "unit": "ms",
            "extra": "count: 8\nmax: 409\np95: 409\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 7656.51,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 1\nmax: 64\np95: 64\nmedian: 64"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 10059.87,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 81,
            "unit": "ms",
            "extra": "count: 49\nmax: 133\np95: 81\nmedian: 55"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 865.08,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 107,
            "unit": "ms",
            "extra": "count: 8\nmax: 107\np95: 107\nmedian: 28.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 7755.3,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 87,
            "unit": "ms",
            "extra": "count: 2\nmax: 87\np95: 87\nmedian: 54.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2340.51,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2541.8,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2260.56,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4428.5,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 95,
            "unit": "ms",
            "extra": "count: 7\nmax: 95\np95: 95\nmedian: 58"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "2696e32b26c0899105948e0889939989615c1676",
          "message": "applying package updates",
          "timestamp": "2026-02-24T07:54:06Z",
          "tree_id": "75cc5e0ff60a09ab92ea9dd83ed4f733e6273ded",
          "url": "https://github.com/iTwin/viewer-components-react/commit/2696e32b26c0899105948e0889939989615c1676"
        },
        "date": 1771920174122,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1379.54,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 199,
            "unit": "ms",
            "extra": "count: 7\nmax: 199\np95: 199\nmedian: 48"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 5550.83,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 1\nmax: 52\np95: 52\nmedian: 52"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7772.12,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 91,
            "unit": "ms",
            "extra": "count: 26\nmax: 102\np95: 91\nmedian: 34.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 828.22,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 81,
            "unit": "ms",
            "extra": "count: 9\nmax: 81\np95: 81\nmedian: 31"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8444.18,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 95,
            "unit": "ms",
            "extra": "count: 2\nmax: 95\np95: 95\nmedian: 59"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2541.5,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2529.66,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2497.25,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 5291.67,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 80,
            "unit": "ms",
            "extra": "count: 7\nmax: 80\np95: 80\nmedian: 65"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "660f2442b1d33958f963d09c05268de60d61fe83",
          "message": "Bump fast-xml-parser from 5.3.6 to 5.3.8 in /packages/itwin/tree-widget (#1614)\n\nBumps [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) from 5.3.6 to 5.3.8.\n- [Release notes](https://github.com/NaturalIntelligence/fast-xml-parser/releases)\n- [Changelog](https://github.com/NaturalIntelligence/fast-xml-parser/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/NaturalIntelligence/fast-xml-parser/compare/v5.3.6...v5.3.8)\n\n---\nupdated-dependencies:\n- dependency-name: fast-xml-parser\n  dependency-version: 5.3.8\n  dependency-type: direct:development\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-02T09:02:15+02:00",
          "tree_id": "6db93eb71f382c7e9a22c219f4d138e12576d43e",
          "url": "https://github.com/iTwin/viewer-components-react/commit/660f2442b1d33958f963d09c05268de60d61fe83"
        },
        "date": 1772435518625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1713.55,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 317,
            "unit": "ms",
            "extra": "count: 6\nmax: 317\np95: 317\nmedian: 31.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 7764.96,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 1\nmax: 63\np95: 63\nmedian: 63"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 11718.66,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 163,
            "unit": "ms",
            "extra": "count: 49\nmax: 243\np95: 163\nmedian: 46"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1100.89,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 82,
            "unit": "ms",
            "extra": "count: 12\nmax: 82\np95: 82\nmedian: 37"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 12250.55,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 81,
            "unit": "ms",
            "extra": "count: 10\nmax: 81\np95: 81\nmedian: 47"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 4077.63,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 99,
            "unit": "ms",
            "extra": "count: 3\nmax: 99\np95: 99\nmedian: 48"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 4021.28,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 4\nmax: 65\np95: 65\nmedian: 35.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3853.83,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 94,
            "unit": "ms",
            "extra": "count: 2\nmax: 94\np95: 94\nmedian: 65.5"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 7368.33,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 152,
            "unit": "ms",
            "extra": "count: 10\nmax: 152\np95: 152\nmedian: 80.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9935a806db3027f13ae3e132bfba07f0badb1115",
          "message": "[Tree widget]: No tooltip on touch devices (#1615)\n\n* Remove tooltip and hover effect on touch devices\n\n* change\n\n* Cleanup css\n\n* update change file\n\n* prettier\n\n* empty",
          "timestamp": "2026-03-03T15:33:13+02:00",
          "tree_id": "7f2a392acb0ebcc2d0ed1fc8dcb3f8cb8ed14028",
          "url": "https://github.com/iTwin/viewer-components-react/commit/9935a806db3027f13ae3e132bfba07f0badb1115"
        },
        "date": 1772545337061,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1474.17,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 241,
            "unit": "ms",
            "extra": "count: 8\nmax: 241\np95: 241\nmedian: 39"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6034.21,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 1\nmax: 55\np95: 55\nmedian: 55"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8582.26,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 104,
            "unit": "ms",
            "extra": "count: 32\nmax: 115\np95: 104\nmedian: 40.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 913.87,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 86,
            "unit": "ms",
            "extra": "count: 9\nmax: 86\np95: 86\nmedian: 33"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8814.86,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 107,
            "unit": "ms",
            "extra": "count: 5\nmax: 107\np95: 107\nmedian: 28"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2681.14,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2760.63,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2484.55,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4822.8,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 6\nmax: 77\np95: 77\nmedian: 49.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "ee0b60bb99fa776c94652d0ba6630675e0236edd",
          "message": "applying package updates",
          "timestamp": "2026-03-06T19:28:38Z",
          "tree_id": "cc1a327077bdf46129a485e72d3c2c62c4006d1c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ee0b60bb99fa776c94652d0ba6630675e0236edd"
        },
        "date": 1772825946340,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1785.21,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 265,
            "unit": "ms",
            "extra": "count: 6\nmax: 265\np95: 265\nmedian: 54.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 6868.57,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 1\nmax: 59\np95: 59\nmedian: 59"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 11939.73,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 151,
            "unit": "ms",
            "extra": "count: 41\nmax: 249\np95: 151\nmedian: 48"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1045.69,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 97,
            "unit": "ms",
            "extra": "count: 12\nmax: 97\np95: 97\nmedian: 32.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 12498.92,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 120,
            "unit": "ms",
            "extra": "count: 13\nmax: 120\np95: 120\nmedian: 34"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3804.16,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3926.68,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 67,
            "unit": "ms",
            "extra": "count: 3\nmax: 67\np95: 67\nmedian: 37"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3818.96,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 3\nmax: 66\np95: 66\nmedian: 44"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 7221.38,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 116,
            "unit": "ms",
            "extra": "count: 10\nmax: 116\np95: 116\nmedian: 67"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9008b8ce028719f34fb929708f131f8b6ad9f42c",
          "message": "Bump dependencies (#1623)\n\n* Bump iTwin.js core to `5.7.0`\n\n* change",
          "timestamp": "2026-03-10T17:44:27Z",
          "tree_id": "ccf57c1bed9f86aa746eadcbcf6bd5407dfb6728",
          "url": "https://github.com/iTwin/viewer-components-react/commit/9008b8ce028719f34fb929708f131f8b6ad9f42c"
        },
        "date": 1773165187160,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1922,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 526,
            "unit": "ms",
            "extra": "count: 9\nmax: 526\np95: 526\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 3067.75,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 1\nmax: 45\np95: 45\nmedian: 45"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 7188.33,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 218,
            "unit": "ms",
            "extra": "count: 12\nmax: 218\np95: 218\nmedian: 114.5"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 912.11,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 92,
            "unit": "ms",
            "extra": "count: 8\nmax: 92\np95: 92\nmedian: 32.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 10794.3,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 11\nmax: 77\np95: 77\nmedian: 38"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3290.29,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 100,
            "unit": "ms",
            "extra": "count: 1\nmax: 100\np95: 100\nmedian: 100"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3289.52,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 2\nmax: 50\np95: 50\nmedian: 47.5"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3275.3,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 107,
            "unit": "ms",
            "extra": "count: 1\nmax: 107\np95: 107\nmedian: 107"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 6216.78,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 114,
            "unit": "ms",
            "extra": "count: 11\nmax: 114\np95: 114\nmedian: 65"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6e2bb9285459ddb36cc5befd0edd7b82acc2e40",
          "message": "Bump fast-xml-parser from 5.3.8 to 5.5.6 in /packages/itwin/tree-widget (#1627)\n\n* Bump fast-xml-parser from 5.3.8 to 5.5.6 in /packages/itwin/tree-widget\n\nBumps [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) from 5.3.8 to 5.5.6.\n- [Release notes](https://github.com/NaturalIntelligence/fast-xml-parser/releases)\n- [Changelog](https://github.com/NaturalIntelligence/fast-xml-parser/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/NaturalIntelligence/fast-xml-parser/compare/v5.3.8...v5.5.6)\n\n---\nupdated-dependencies:\n- dependency-name: fast-xml-parser\n  dependency-version: 5.5.6\n  dependency-type: direct:development\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* react to breaking change\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2026-03-18T06:21:35Z",
          "tree_id": "434cf5aee7ddcf13bc1521be46bd9c517df7ca69",
          "url": "https://github.com/iTwin/viewer-components-react/commit/d6e2bb9285459ddb36cc5befd0edd7b82acc2e40"
        },
        "date": 1773815421436,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1443.12,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 304,
            "unit": "ms",
            "extra": "count: 7\nmax: 304\np95: 304\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2409.7,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 44,
            "unit": "ms",
            "extra": "count: 2\nmax: 44\np95: 44\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5138.79,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 116,
            "unit": "ms",
            "extra": "count: 7\nmax: 116\np95: 116\nmedian: 63"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 847.52,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 91,
            "unit": "ms",
            "extra": "count: 8\nmax: 91\np95: 91\nmedian: 29"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8997.89,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 211,
            "unit": "ms",
            "extra": "count: 7\nmax: 211\np95: 211\nmedian: 36"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2502.78,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2678.81,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 121,
            "unit": "ms",
            "extra": "count: 1\nmax: 121\np95: 121\nmedian: 121"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2642,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 127,
            "unit": "ms",
            "extra": "count: 1\nmax: 127\np95: 127\nmedian: 127"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4982.59,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 187,
            "unit": "ms",
            "extra": "count: 7\nmax: 187\np95: 187\nmedian: 82"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9c4d33461eba891e8bd90adc2fbdc7f1a0c879db",
          "message": "Bump fast-xml-parser from 5.5.6 to 5.5.7 in /packages/itwin/tree-widget (#1632)\n\nBumps [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) from 5.5.6 to 5.5.7.\n- [Release notes](https://github.com/NaturalIntelligence/fast-xml-parser/releases)\n- [Changelog](https://github.com/NaturalIntelligence/fast-xml-parser/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/NaturalIntelligence/fast-xml-parser/compare/v5.5.6...v5.5.7)\n\n---\nupdated-dependencies:\n- dependency-name: fast-xml-parser\n  dependency-version: 5.5.7\n  dependency-type: direct:development\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2026-03-20T05:32:42Z",
          "tree_id": "00406b52d01354fbad6bee254d89e0842dee1d4b",
          "url": "https://github.com/iTwin/viewer-components-react/commit/9c4d33461eba891e8bd90adc2fbdc7f1a0c879db"
        },
        "date": 1773985270085,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1574.92,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 470,
            "unit": "ms",
            "extra": "count: 9\nmax: 470\np95: 470\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2385.04,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 1\nmax: 40\np95: 40\nmedian: 40"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5003.5,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 108,
            "unit": "ms",
            "extra": "count: 7\nmax: 108\np95: 108\nmedian: 60"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 823.64,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 144,
            "unit": "ms",
            "extra": "count: 7\nmax: 144\np95: 144\nmedian: 25"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8413.44,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 154,
            "unit": "ms",
            "extra": "count: 7\nmax: 154\np95: 154\nmedian: 28"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2514.81,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 110,
            "unit": "ms",
            "extra": "count: 1\nmax: 110\np95: 110\nmedian: 110"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2476.85,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 111,
            "unit": "ms",
            "extra": "count: 1\nmax: 111\np95: 111\nmedian: 111"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2556.44,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 122,
            "unit": "ms",
            "extra": "count: 1\nmax: 122\np95: 122\nmedian: 122"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4697.06,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 193,
            "unit": "ms",
            "extra": "count: 8\nmax: 193\np95: 193\nmedian: 78"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "159923895+Modeeeeeee@users.noreply.github.com",
            "name": "Modeeeeeee",
            "username": "Modeeeeeee"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "704f627e303e46ec04bb147756592368bf97aa09",
          "message": "[Tree widget]: Re-enable sticky checkbox positioning during horizontal scroll (#1637)\n\n* Add fix to the sticky eye\n\n* Fix right padding/margin being a bit too much\n\n* Run pnpm change\n\n* Update change/@itwin-tree-widget-react-44db7073-bdd1-47b2-9573-f2a6b470baf9.json\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>\n\n* Screenshots\n\n* Flaky tests\n\n* Fix issue with keyboard navigation around the checkbox container\n\n* Fix\n\n* Update test screenshots\n\n* Fix prettier\n\n---------\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>\nCo-authored-by: Saulius.Skliutas <24278440+saskliutas@users.noreply.github.com>",
          "timestamp": "2026-03-27T11:42:23+02:00",
          "tree_id": "c9b881fb03fb9428e39f0decb1d52330bd7d00fe",
          "url": "https://github.com/iTwin/viewer-components-react/commit/704f627e303e46ec04bb147756592368bf97aa09"
        },
        "date": 1774605063655,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1610.08,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 477,
            "unit": "ms",
            "extra": "count: 9\nmax: 477\np95: 477\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2437.7,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 39,
            "unit": "ms",
            "extra": "count: 2\nmax: 39\np95: 39\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5217.15,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 112,
            "unit": "ms",
            "extra": "count: 7\nmax: 112\np95: 112\nmedian: 70"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 836.94,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 140,
            "unit": "ms",
            "extra": "count: 7\nmax: 140\np95: 140\nmedian: 27"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8805.83,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 94,
            "unit": "ms",
            "extra": "count: 2\nmax: 94\np95: 94\nmedian: 59.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2652.28,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2955.96,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 124,
            "unit": "ms",
            "extra": "count: 1\nmax: 124\np95: 124\nmedian: 124"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2476.84,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4941.95,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 83,
            "unit": "ms",
            "extra": "count: 7\nmax: 83\np95: 83\nmedian: 50"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "e9cda65a577e117b7accaa286a385b306b153ef4",
          "message": "applying package updates",
          "timestamp": "2026-03-27T09:58:42Z",
          "tree_id": "16c6b105bce37b42173701f5d7774e7a78f326ab",
          "url": "https://github.com/iTwin/viewer-components-react/commit/e9cda65a577e117b7accaa286a385b306b153ef4"
        },
        "date": 1774606038432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1496.49,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 274,
            "unit": "ms",
            "extra": "count: 9\nmax: 274\np95: 274\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2538.45,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 1\nmax: 50\np95: 50\nmedian: 50"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5383.66,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 114,
            "unit": "ms",
            "extra": "count: 7\nmax: 114\np95: 114\nmedian: 63"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 901.81,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 164,
            "unit": "ms",
            "extra": "count: 8\nmax: 164\np95: 164\nmedian: 29"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8631.93,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 3\nmax: 84\np95: 84\nmedian: 22"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2704.07,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2641.07,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2483.37,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 5277.34,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 79,
            "unit": "ms",
            "extra": "count: 7\nmax: 79\np95: 79\nmedian: 61"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b54a5ded7f82113afd3e24241eee7e84e2b7f518",
          "message": "[Learning snippets & Perf tests]: Migrate to `vitest` (#1640)\n\n* [Learning snippets & perf tests]: Migrate to `vitest`\n\n* Return empty line\n\n* Update apps/performance-tests/package.json\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>\n\n* Lock file\n\n* Use globalSetup\n\n* Execute setup once\n\n* Rename main to setup and simplify\n\n* Bring back TreeWidget.initialize()\n\n---------\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2026-04-09T13:18:02+03:00",
          "tree_id": "d0b6ef6999383db8e6dbf2c6c394c52fe3eb186a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/b54a5ded7f82113afd3e24241eee7e84e2b7f518"
        },
        "date": 1775730410680,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1028,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 125,
            "unit": "ms",
            "extra": "count: 12\nmax: 125\np95: 125\nmedian: 34.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 12140,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 96,
            "unit": "ms",
            "extra": "count: 10\nmax: 96\np95: 96\nmedian: 28.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3972,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 5\nmax: 72\np95: 72\nmedian: 34"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3814,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 56,
            "unit": "ms",
            "extra": "count: 2\nmax: 56\np95: 56\nmedian: 46"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3988,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 99,
            "unit": "ms",
            "extra": "count: 1\nmax: 99\np95: 99\nmedian: 99"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 5057,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 99,
            "unit": "ms",
            "extra": "count: 7\nmax: 99\np95: 99\nmedian: 67"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1426,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 277,
            "unit": "ms",
            "extra": "count: 8\nmax: 277\np95: 277\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2884,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 1\nmax: 37\np95: 37\nmedian: 37"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5751,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 126,
            "unit": "ms",
            "extra": "count: 10\nmax: 126\np95: 126\nmedian: 75.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas",
            "username": "grigasp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0b632e5f4d1889ca0fa717afa3b83756d3ecbdd",
          "message": "Stop using `@itwin/presentation-testing` (#1670)\n\n* add `initializeCore` and `terminateCore` utils to `test-utilities`\n\n* use `test-utilities` instead of `@itwin/presentation-testing` in `vcr-performance-tests`\n\n* use `test-utilities` instead of `@itwin/presentation-testing` in `learning-snippets`\n\n* use `test-utilities` instead of `@itwin/presentation-testing` in `@itwin/tree-widget-react`\n\n* import `HierarchyCacheMode` from `test-utilities`\n\n* cspell\n\n* extract-api\n\n* Fix `performance-tests` build\n\n* update learning snippets\n\n* change\n\n* more cleanup\n\n* cleanup\n\n* Fix tree-widget build not finding test-utilities\n\n* update lockfile\n\n* copy `test-utilities` to e2e tests docker container\n\n* copy `pnpm-workspace.yaml` to docker container\n\n* increase `hookTimeout`\n\n* Update apps/learning-snippets/src/utils/IModelUtils.ts\n\nCo-authored-by: JonasDov <100586436+JonasDov@users.noreply.github.com>\n\n* remove unnecessary `@itwin/presentation-backend` dep\n\n---------\n\nCo-authored-by: JonasDov <100586436+JonasDov@users.noreply.github.com>",
          "timestamp": "2026-05-05T12:39:27+03:00",
          "tree_id": "cd4c21d7fb078da23561d2997d9adcc3202de461",
          "url": "https://github.com/iTwin/viewer-components-react/commit/a0b632e5f4d1889ca0fa717afa3b83756d3ecbdd"
        },
        "date": 1777974512849,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 981,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 115,
            "unit": "ms",
            "extra": "count: 10\nmax: 115\np95: 115\nmedian: 40.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 12417,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 15\nmax: 85\np95: 85\nmedian: 35"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 4005,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 4\nmax: 84\np95: 84\nmedian: 35.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2769,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2821,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 5095,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 93,
            "unit": "ms",
            "extra": "count: 6\nmax: 93\np95: 93\nmedian: 60"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1392,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 287,
            "unit": "ms",
            "extra": "count: 8\nmax: 287\np95: 287\nmedian: 32.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2855,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 42,
            "unit": "ms",
            "extra": "count: 2\nmax: 42\np95: 42\nmedian: 33"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5720,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 119,
            "unit": "ms",
            "extra": "count: 7\nmax: 119\np95: 119\nmedian: 72"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "ea20f6ccc0081ef39dc36d0625f53a0c293804ee",
          "message": "applying package updates",
          "timestamp": "2026-05-07T07:30:43Z",
          "tree_id": "dd8f3e43862631c99e12285fad596bcb339d8131",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ea20f6ccc0081ef39dc36d0625f53a0c293804ee"
        },
        "date": 1778139603156,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1034,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 107,
            "unit": "ms",
            "extra": "count: 10\nmax: 107\np95: 107\nmedian: 43.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 13764,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 86,
            "unit": "ms",
            "extra": "count: 12\nmax: 86\np95: 86\nmedian: 27.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 4426,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 88,
            "unit": "ms",
            "extra": "count: 4\nmax: 88\np95: 88\nmedian: 39.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3013,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3281,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 5825,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 106,
            "unit": "ms",
            "extra": "count: 7\nmax: 106\np95: 106\nmedian: 49"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1391,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 255,
            "unit": "ms",
            "extra": "count: 9\nmax: 255\np95: 255\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2999,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 1\nmax: 54\np95: 54\nmedian: 54"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5947,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 115,
            "unit": "ms",
            "extra": "count: 8\nmax: 115\np95: 115\nmedian: 75.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fba4049d2c3f7712cd8e7d9a062982d8373d50f3",
          "message": "Bump dependencies (#1672)\n\n* Bump dependencies to resolve vulnerabilities\n\n* change\n\n* Fix build\n\n* lint\n\n* lint\n\n* Update extractions\n\n* Bump\n\n* change\n\n* Fix e2e build",
          "timestamp": "2026-05-07T16:40:35+03:00",
          "tree_id": "0846d35a9b76574f704208cafdb672f547ba3e08",
          "url": "https://github.com/iTwin/viewer-components-react/commit/fba4049d2c3f7712cd8e7d9a062982d8373d50f3"
        },
        "date": 1778161681199,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1075,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 129,
            "unit": "ms",
            "extra": "count: 12\nmax: 129\np95: 129\nmedian: 43"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11592,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 81,
            "unit": "ms",
            "extra": "count: 11\nmax: 81\np95: 81\nmedian: 36"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3406,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 32,
            "unit": "ms",
            "extra": "count: 3\nmax: 32\np95: 32\nmedian: 27"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3169,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2873,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4524,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 81,
            "unit": "ms",
            "extra": "count: 6\nmax: 81\np95: 81\nmedian: 61"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1780,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 398,
            "unit": "ms",
            "extra": "count: 9\nmax: 398\np95: 398\nmedian: 30"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 3524,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 1\nmax: 54\np95: 54\nmedian: 54"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8675,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 289,
            "unit": "ms",
            "extra": "count: 14\nmax: 289\np95: 289\nmedian: 149.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "95908aa0ec3706d0ea79eb5be4769d2ea2fbfb70",
          "message": "applying package updates",
          "timestamp": "2026-05-07T14:10:55Z",
          "tree_id": "0b6f5bec00211773e2c159eec79da347998c11d8",
          "url": "https://github.com/iTwin/viewer-components-react/commit/95908aa0ec3706d0ea79eb5be4769d2ea2fbfb70"
        },
        "date": 1778163492538,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1066,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 118,
            "unit": "ms",
            "extra": "count: 11\nmax: 118\np95: 118\nmedian: 41"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11794,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 95,
            "unit": "ms",
            "extra": "count: 12\nmax: 95\np95: 95\nmedian: 35.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3566,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 129,
            "unit": "ms",
            "extra": "count: 2\nmax: 129\np95: 129\nmedian: 78"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3168,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3118,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4981,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 99,
            "unit": "ms",
            "extra": "count: 7\nmax: 99\np95: 99\nmedian: 76"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1469,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 283,
            "unit": "ms",
            "extra": "count: 8\nmax: 283\np95: 283\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2815,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 1\nmax: 60\np95: 60\nmedian: 60"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5749,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 126,
            "unit": "ms",
            "extra": "count: 9\nmax: 126\np95: 126\nmedian: 77"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3aed6fe52954d1261f9c3ea9fcb75a526a3e92e",
          "message": "Remove usage of deprecated iModel editing APIs (#1676)\n\n* Remove usage of deprecated iModel editing APIs\n\n* Prettier\n\n* Commit analyze",
          "timestamp": "2026-05-12T09:48:23+03:00",
          "tree_id": "e498513c416d0a3808b0bccfd8d7332a93fba7b7",
          "url": "https://github.com/iTwin/viewer-components-react/commit/b3aed6fe52954d1261f9c3ea9fcb75a526a3e92e"
        },
        "date": 1778568968987,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1149,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 145,
            "unit": "ms",
            "extra": "count: 11\nmax: 145\np95: 145\nmedian: 59"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11595,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 86,
            "unit": "ms",
            "extra": "count: 11\nmax: 86\np95: 86\nmedian: 38"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3551,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 135,
            "unit": "ms",
            "extra": "count: 2\nmax: 135\np95: 135\nmedian: 80.5"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2910,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3276,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4933,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 100,
            "unit": "ms",
            "extra": "count: 9\nmax: 100\np95: 100\nmedian: 52"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1892,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 345,
            "unit": "ms",
            "extra": "count: 8\nmax: 345\np95: 345\nmedian: 34.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 3834,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 1\nmax: 55\np95: 55\nmedian: 55"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8997,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 186,
            "unit": "ms",
            "extra": "count: 13\nmax: 186\np95: 186\nmedian: 152"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc6226c0709192fd04bd80430afbde8097574d48",
          "message": "[test-viewer] Bump iTwinUI (#1736)\n\n* Bump iTwinUI\n\n* Update test-viewer deps",
          "timestamp": "2026-07-14T17:23:21+03:00",
          "tree_id": "5a3554dece9aeb0539507bab6eeca6c31c0b127c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/cc6226c0709192fd04bd80430afbde8097574d48"
        },
        "date": 1784039431535,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1044,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 116,
            "unit": "ms",
            "extra": "count: 12\nmax: 116\np95: 116\nmedian: 31.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11201,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 81,
            "unit": "ms",
            "extra": "count: 13\nmax: 81\np95: 81\nmedian: 31"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2971,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2835,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3018,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4642,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 8\nmax: 84\np95: 84\nmedian: 64.5"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1457,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 279,
            "unit": "ms",
            "extra": "count: 8\nmax: 279\np95: 279\nmedian: 34"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2796,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 56,
            "unit": "ms",
            "extra": "count: 1\nmax: 56\np95: 56\nmedian: 56"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5791,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 125,
            "unit": "ms",
            "extra": "count: 9\nmax: 125\np95: 125\nmedian: 78"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2d966e0df536d724a8dd050b18bbca8b33acbe4c",
          "message": "[property-grid]: Version 2.0 (#1692)\n\n* Bump peer dependencies\n\n* change\n\n* [property-grid]: Remove deprecated APIs (#1693)\n\n* Remove deprecated APIs\n\n* change\n\n* Update packages/itwin/property-grid/src/property-grid-react/PropertyGridUiItemsProvider.tsx\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* [property-grid] Remove `Presentation.selection` handling (#1695)\n\n* Remove deprecated unified selection handling\n\n* change\n\n* Reduce nesting\n\n* [property-grid] Remove cjs build (#1696)\n\n* Remove cjs build\n\n* change\n\n* [property-grid] Switch to `new` editor system (#1697)\n\n* Switch to new editor system in property grid by default\n\n* change\n\n* Update change/@itwin-property-grid-react-27363ac7-09b3-46b8-9466-3769277cf108.json\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>\n\n* Fix test\n\n* selectionStorage is not optional\n\n* Bump dependencies\n\n* Fix test\n\n* Update extractions\n\n* Cleanup\n\n* Add back change file\n\n---------\n\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2026-07-16T16:19:42+03:00",
          "tree_id": "932d1b085888235fb43fb217556f4cb1da74ed3a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/2d966e0df536d724a8dd050b18bbca8b33acbe4c"
        },
        "date": 1784208411777,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1069,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 157,
            "unit": "ms",
            "extra": "count: 13\nmax: 157\np95: 157\nmedian: 34"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 10662,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 10\nmax: 77\np95: 77\nmedian: 29.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3066,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 118,
            "unit": "ms",
            "extra": "count: 1\nmax: 118\np95: 118\nmedian: 118"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2687,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3019,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4644,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 94,
            "unit": "ms",
            "extra": "count: 8\nmax: 94\np95: 94\nmedian: 57.5"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1765,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 335,
            "unit": "ms",
            "extra": "count: 7\nmax: 335\np95: 335\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 3557,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 1\nmax: 58\np95: 58\nmedian: 58"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 8447,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 283,
            "unit": "ms",
            "extra": "count: 12\nmax: 283\np95: 283\nmedian: 140"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "imodeljs-admin@users.noreply.github.com",
            "name": "imodeljs-admin",
            "username": "imodeljs-admin"
          },
          "distinct": true,
          "id": "1cf1f1d42a7cf6a8726c36e878030f39fee686ed",
          "message": "applying package updates",
          "timestamp": "2026-07-16T13:39:19Z",
          "tree_id": "7b3b24e2ec855ab6073edc5c38d88779db025a15",
          "url": "https://github.com/iTwin/viewer-components-react/commit/1cf1f1d42a7cf6a8726c36e878030f39fee686ed"
        },
        "date": 1784209609057,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 893,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 124,
            "unit": "ms",
            "extra": "count: 7\nmax: 124\np95: 124\nmedian: 65"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8443,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 87,
            "unit": "ms",
            "extra": "count: 3\nmax: 87\np95: 87\nmedian: 25"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3297,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3156,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2997,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 5031,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 96,
            "unit": "ms",
            "extra": "count: 7\nmax: 96\np95: 96\nmedian: 73"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1622,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 484,
            "unit": "ms",
            "extra": "count: 7\nmax: 484\np95: 484\nmedian: 31"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2798,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 1\nmax: 54\np95: 54\nmedian: 54"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5723,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 122,
            "unit": "ms",
            "extra": "count: 9\nmax: 122\np95: 122\nmedian: 72"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4c6fe1ce99c119d567f991c6400c4a1b754668a",
          "message": "Reduce nesting (#1749)",
          "timestamp": "2026-07-27T10:29:56-04:00",
          "tree_id": "31f3155898cf56f6a87417908bf5666f03aad76a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/e4c6fe1ce99c119d567f991c6400c4a1b754668a"
        },
        "date": 1785163067063,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1059,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 97,
            "unit": "ms",
            "extra": "count: 12\nmax: 97\np95: 97\nmedian: 45"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 11119,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 10\nmax: 84\np95: 84\nmedian: 36.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3096,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 123,
            "unit": "ms",
            "extra": "count: 1\nmax: 123\np95: 123\nmedian: 123"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2625,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2706,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4817,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 96,
            "unit": "ms",
            "extra": "count: 8\nmax: 96\np95: 96\nmedian: 61.5"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1424,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 278,
            "unit": "ms",
            "extra": "count: 10\nmax: 278\np95: 278\nmedian: 34.5"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 3160,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 1\nmax: 41\np95: 41\nmedian: 41"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5719,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 131,
            "unit": "ms",
            "extra": "count: 11\nmax: 131\np95: 131\nmedian: 73"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8df07d4faf794d05cbd75ddaa1709053a807f2ba",
          "message": "Use `changesets` instead of `beachball` (#1757)\n\n* Use `changesets` instead of `beachball`\n\n* Fix comments\n\n* prettier\n\n* Fix check package versions\n\n* docs\n\n* test\n\n* remove test\n\n* Update .github/CODEOWNERS\n\nCo-authored-by: Saulius Skliutas <24278440+saskliutas@users.noreply.github.com>\n\n* Remove [publish docs]\n\n* Move condition under step instead of job\n\n---------\n\nCo-authored-by: Saulius Skliutas <24278440+saskliutas@users.noreply.github.com>",
          "timestamp": "2026-08-03T17:23:18+03:00",
          "tree_id": "4e35c55192d45cbc1fac3d4bd353b77e111ebfbd",
          "url": "https://github.com/iTwin/viewer-components-react/commit/8df07d4faf794d05cbd75ddaa1709053a807f2ba"
        },
        "date": 1785767427541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 1071,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 95,
            "unit": "ms",
            "extra": "count: 12\nmax: 95\np95: 95\nmedian: 42"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 12371,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 12\nmax: 85\np95: 85\nmedian: 37.5"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 3371,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 123,
            "unit": "ms",
            "extra": "count: 1\nmax: 123\np95: 123\nmedian: 123"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 3344,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 3301,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4669,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 89,
            "unit": "ms",
            "extra": "count: 7\nmax: 89\np95: 89\nmedian: 64"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1515,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 303,
            "unit": "ms",
            "extra": "count: 9\nmax: 303\np95: 303\nmedian: 35"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2811,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 1\nmax: 57\np95: 57\nmedian: 57"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5886,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 126,
            "unit": "ms",
            "extra": "count: 7\nmax: 126\np95: 126\nmedian: 78"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00e162234f61d7d2c93e95f3a1d2ef9712bdec73",
          "message": "[property-grid & tree-widget]: Upgrade TypeScript to 7.0 (#1772)\n\n* Agent Host changes for agents/typescript-70-upgrade-property-grid-tree-widget\n\n* Add TypeScript declaration files for property grid and tree widget\n\n* Refactor tree widget components for TypeScript 7.0 compatibility\n\nUpdate components to align with TypeScript 7.0 standards and remove deprecated code. Adjust API documentation accordingly.\n\n* Upgrade TypeScript and update test utilities dependencies\n\n* Update TypeScript version and adjust tree widget components accordingly",
          "timestamp": "2026-08-11T15:29:46+03:00",
          "tree_id": "1db394d3bc967a53283f7aee4eec4070b5183840",
          "url": "https://github.com/iTwin/viewer-components-react/commit/00e162234f61d7d2c93e95f3a1d2ef9712bdec73"
        },
        "date": 1786451768111,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 783,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 7\nmax: 49\np95: 49\nmedian: 36"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 6439,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 83,
            "unit": "ms",
            "extra": "count: 1\nmax: 83\np95: 83\nmedian: 83"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2568,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 103,
            "unit": "ms",
            "extra": "count: 1\nmax: 103\np95: 103\nmedian: 103"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2461,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2423,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4034,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 97,
            "unit": "ms",
            "extra": "count: 8\nmax: 97\np95: 97\nmedian: 48"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1784,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 666,
            "unit": "ms",
            "extra": "count: 7\nmax: 666\np95: 666\nmedian: 35"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2475,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 1\nmax: 55\np95: 55\nmedian: 55"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 5183,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 118,
            "unit": "ms",
            "extra": "count: 8\nmax: 118\np95: 118\nmedian: 57.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "24278440+saskliutas@users.noreply.github.com",
            "name": "Saulius Skliutas",
            "username": "saskliutas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "275b9e7f343dad803796946c7c2d9f915ea59262",
          "message": "Replace `prettier` with `oxfmt` (#1776)\n\n* Migrate prettier to oxfmt\n\n* Use latest version\n\n* Fix extractions validation\n\n* Format\n\n* Cleanup",
          "timestamp": "2026-08-13T10:38:40+03:00",
          "tree_id": "f17974de11f05f50ddff5096c1271b5aa24d73c0",
          "url": "https://github.com/iTwin/viewer-components-react/commit/275b9e7f343dad803796946c7c2d9f915ea59262"
        },
        "date": 1786607079597,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 743,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 67,
            "unit": "ms",
            "extra": "count: 5\nmax: 67\np95: 67\nmedian: 44"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 6248,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 1\nmax: 77\np95: 77\nmedian: 77"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2475,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 106,
            "unit": "ms",
            "extra": "count: 1\nmax: 106\np95: 106\nmedian: 106"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2371,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2293,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 3817,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 67,
            "unit": "ms",
            "extra": "count: 7\nmax: 67\np95: 67\nmedian: 50"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1456,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 349,
            "unit": "ms",
            "extra": "count: 8\nmax: 349\np95: 349\nmedian: 39"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2428,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 1\nmax: 41\np95: 41\nmedian: 41"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 4882,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 104,
            "unit": "ms",
            "extra": "count: 7\nmax: 104\np95: 104\nmedian: 58"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87df32076e3cf8d29e9aa0dc49121a8e31995a14",
          "message": "Bump happy-dom from 20.10.6 to 21.0.4 in /apps/performance-tests (#1851)\n\nBumps [happy-dom](https://github.com/capricorn86/happy-dom) from 20.10.6 to 21.0.4.\n- [Release notes](https://github.com/capricorn86/happy-dom/releases)\n- [Commits](https://github.com/capricorn86/happy-dom/compare/v20.10.6...v21.0.4)\n\n---\nupdated-dependencies:\n- dependency-name: happy-dom\n  dependency-version: 21.0.4\n  dependency-type: direct:development\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-04T14:22:13Z",
          "tree_id": "9bf26349e7d7f188b5b6bf21ffe6476898324b02",
          "url": "https://github.com/iTwin/viewer-components-react/commit/87df32076e3cf8d29e9aa0dc49121a8e31995a14"
        },
        "date": 1793802477424,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree creates initial filtered view for 50k target items",
            "value": 831,
            "unit": "ms"
          },
          {
            "name": "models tree creates initial filtered view for 50k target items (P95 of main thread blocks)",
            "value": 94,
            "unit": "ms",
            "extra": "count: 8\nmax: 94\np95: 94\nmedian: 38.5"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories",
            "value": 8351,
            "unit": "ms"
          },
          {
            "name": "models tree validates categories visibility for imodel with 50k categories (P95 of main thread blocks)",
            "value": 61,
            "unit": "ms",
            "extra": "count: 7\nmax: 61\np95: 61\nmedian: 29"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements",
            "value": 2811,
            "unit": "ms"
          },
          {
            "name": "models tree changing model visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 88,
            "unit": "ms",
            "extra": "count: 1\nmax: 88\np95: 88\nmedian: 88"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements",
            "value": 2792,
            "unit": "ms"
          },
          {
            "name": "models tree changing category visibility changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 3\nmax: 52\np95: 52\nmedian: 27"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements",
            "value": 2798,
            "unit": "ms"
          },
          {
            "name": "models tree changing per-model-category override changes visibility for 50k elements (P95 of main thread blocks)",
            "value": 96,
            "unit": "ms",
            "extra": "count: 1\nmax: 96\np95: 96\nmedian: 96"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements",
            "value": 4745,
            "unit": "ms"
          },
          {
            "name": "models tree changing element visibility changes only parent nodes visibility with 50k elements (P95 of main thread blocks)",
            "value": 101,
            "unit": "ms",
            "extra": "count: 10\nmax: 101\np95: 101\nmedian: 36"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items",
            "value": 1444,
            "unit": "ms"
          },
          {
            "name": "categories tree creates initial filtered view for 50k items (P95 of main thread blocks)",
            "value": 518,
            "unit": "ms",
            "extra": "count: 6\nmax: 518\np95: 518\nmedian: 35"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories",
            "value": 2173,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k subCategories (P95 of main thread blocks)",
            "value": 32,
            "unit": "ms",
            "extra": "count: 1\nmax: 32\np95: 32\nmedian: 32"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories",
            "value": 4346,
            "unit": "ms"
          },
          {
            "name": "categories tree changing definition container visibility changes visibility for 50k categories (P95 of main thread blocks)",
            "value": 87,
            "unit": "ms",
            "extra": "count: 6\nmax: 87\np95: 87\nmedian: 46.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas Petraitis",
            "username": "grigasp"
          },
          "committer": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas Petraitis",
            "username": "grigasp"
          },
          "distinct": true,
          "id": "73b443fa075051f8973963751dab05b5643f515e",
          "message": "exit prerelease mode",
          "timestamp": "2026-11-06T15:59:32+02:00",
          "tree_id": "0e31f2a1f10825fe17f300dbae8348b85534d7d7",
          "url": "https://github.com/iTwin/viewer-components-react/commit/73b443fa075051f8973963751dab05b5643f515e"
        },
        "date": 1793976351127,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 576,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 32,
            "unit": "ms",
            "extra": "count: 1\nmax: 32\np95: 32\nmedian: 32"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 79630,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 2\nmax: 30\np95: 30\nmedian: 27.5"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1697,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 62,
            "unit": "ms",
            "extra": "count: 13\nmax: 62\np95: 62\nmedian: 35"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 1725,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 127,
            "unit": "ms",
            "extra": "count: 5\nmax: 127\np95: 127\nmedian: 36"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 165,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 2\nmax: 50\np95: 50\nmedian: 36"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 1801,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 30883,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 2\nmax: 31\np95: 31\nmedian: 27.5"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1258,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 75,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1747,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 346,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1153,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1073,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 34,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1663,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 33,
            "unit": "ms",
            "extra": "count: 4\nmax: 33\np95: 33\nmedian: 30.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 38824,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 3\nmax: 49\np95: 49\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1647,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 3762,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 62,
            "unit": "ms",
            "extra": "count: 3\nmax: 62\np95: 62\nmedian: 61"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 39124,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 32,
            "unit": "ms",
            "extra": "count: 2\nmax: 32\np95: 32\nmedian: 28"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 1918,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 45,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 4775,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 10\nmax: 45\np95: 45\nmedian: 32.5"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 676,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 4\nmax: 66\np95: 66\nmedian: 26.5"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 3751,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 3\nmax: 35\np95: 35\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 3622,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 951,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 324,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 822,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 84174,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 34,
            "unit": "ms",
            "extra": "count: 3\nmax: 34\np95: 34\nmedian: 26"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 4736,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 75,
            "unit": "ms",
            "extra": "count: 13\nmax: 75\np95: 75\nmedian: 33"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 664,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 47,
            "unit": "ms",
            "extra": "count: 3\nmax: 47\np95: 47\nmedian: 26"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 4223,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 1\nmax: 28\np95: 28\nmedian: 28"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 85039,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 33,
            "unit": "ms",
            "extra": "count: 4\nmax: 33\np95: 33\nmedian: 28.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 5006,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 100,
            "unit": "ms",
            "extra": "count: 12\nmax: 100\np95: 100\nmedian: 31.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 647,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 2\nmax: 48\np95: 48\nmedian: 39.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 5591,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1541,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 158,
            "unit": "ms",
            "extra": "count: 9\nmax: 158\np95: 158\nmedian: 33"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 43096,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 14209,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 2\nmax: 25\np95: 25\nmedian: 23.5"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 6387,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 4234,
            "unit": "ms",
            "extra": "count: 7\nmax: 4234\np95: 4234\nmedian: 32"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 121,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 2504,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 56,
            "unit": "ms",
            "extra": "count: 2\nmax: 56\np95: 56\nmedian: 43"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 14812,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 6981,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 4734,
            "unit": "ms",
            "extra": "count: 9\nmax: 4734\np95: 4734\nmedian: 27"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 121,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2393,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 38,
            "unit": "ms",
            "extra": "count: 2\nmax: 38\np95: 38\nmedian: 37"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38288322+imodeljs-admin@users.noreply.github.com",
            "name": "iTwin.js admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8dc7caddbbb8b196927273f4b1037ce3d4898742",
          "message": "Release packages (#1863)\n\n* Release packages\n\n* Update changelog\n\n---------\n\nCo-authored-by: JonasDov <100586436+JonasDov@users.noreply.github.com>",
          "timestamp": "2026-11-06T17:20:11+02:00",
          "tree_id": "ae7b01009417677fa6ab5f2401ca0484984082af",
          "url": "https://github.com/iTwin/viewer-components-react/commit/8dc7caddbbb8b196927273f4b1037ce3d4898742"
        },
        "date": 1793980850444,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 561,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 39,
            "unit": "ms",
            "extra": "count: 1\nmax: 39\np95: 39\nmedian: 39"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 72457,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 2\nmax: 26\np95: 26\nmedian: 25"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1499,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 10\nmax: 59\np95: 59\nmedian: 34.5"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 1905,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 107,
            "unit": "ms",
            "extra": "count: 7\nmax: 107\np95: 107\nmedian: 38"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 140,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 1\nmax: 59\np95: 59\nmedian: 59"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 1889,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 27137,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 5\nmax: 45\np95: 45\nmedian: 25"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1286,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 64,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1827,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 56,
            "unit": "ms",
            "extra": "count: 1\nmax: 56\np95: 56\nmedian: 56"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 343,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 2\nmax: 30\np95: 30\nmedian: 26"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1174,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1262,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 35,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1622,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 3\nmax: 31\np95: 31\nmedian: 24"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 32883,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 4\nmax: 35\np95: 35\nmedian: 28.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1605,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4524,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 12\nmax: 59\np95: 59\nmedian: 29.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 32903,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 4\nmax: 57\np95: 57\nmedian: 30"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2022,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 1\nmax: 30\np95: 30\nmedian: 30"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 5946,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 12\nmax: 57\np95: 57\nmedian: 27"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 693,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 5\nmax: 49\np95: 49\nmedian: 43"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 3488,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 3\nmax: 35\np95: 35\nmedian: 34"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 3458,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1039,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 331,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 957,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 74499,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 6\nmax: 29\np95: 29\nmedian: 24.5"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 4805,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 13\nmax: 77\np95: 77\nmedian: 39"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 651,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 2\nmax: 50\np95: 50\nmedian: 40.5"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 4389,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 74832,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 2\nmax: 24\np95: 24\nmedian: 22.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 5016,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 78,
            "unit": "ms",
            "extra": "count: 12\nmax: 78\np95: 78\nmedian: 37"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 651,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 2\nmax: 55\np95: 55\nmedian: 38.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 6397,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1553,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 145,
            "unit": "ms",
            "extra": "count: 9\nmax: 145\np95: 145\nmedian: 33"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 38827,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 9680,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 5976,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 3827,
            "unit": "ms",
            "extra": "count: 8\nmax: 3827\np95: 3827\nmedian: 30.5"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 124,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 2627,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 2\nmax: 60\np95: 60\nmedian: 55.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 10164,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 2\nmax: 31\np95: 31\nmedian: 28"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 5623,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 3151,
            "unit": "ms",
            "extra": "count: 12\nmax: 3151\np95: 3151\nmedian: 28"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 112,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2424,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 2\nmax: 41\np95: 41\nmedian: 40"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas Petraitis",
            "username": "grigasp"
          },
          "committer": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas Petraitis",
            "username": "grigasp"
          },
          "distinct": true,
          "id": "76c7b05774014002048e01c089c7a255f66e1423",
          "message": "Tree widget: Fix migration guide link",
          "timestamp": "2026-11-06T17:29:24+02:00",
          "tree_id": "d6a1e0dd554077df40d30bab05fad7e7d960e991",
          "url": "https://github.com/iTwin/viewer-components-react/commit/76c7b05774014002048e01c089c7a255f66e1423"
        },
        "date": 1793981714409,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 671,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 1\nmax: 43\np95: 43\nmedian: 43"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 77541,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 1\nmax: 28\np95: 28\nmedian: 28"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1940,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 97,
            "unit": "ms",
            "extra": "count: 13\nmax: 97\np95: 97\nmedian: 39"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2073,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 139,
            "unit": "ms",
            "extra": "count: 7\nmax: 139\np95: 139\nmedian: 34"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 182,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 2\nmax: 52\np95: 52\nmedian: 39"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2333,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 3\nmax: 28\np95: 28\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 30254,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 3\nmax: 51\np95: 51\nmedian: 39"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1220,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 90,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1928,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 403,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1466,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1403,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1917,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 4\nmax: 45\np95: 45\nmedian: 37.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 36234,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 4\nmax: 43\np95: 43\nmedian: 30.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1869,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4800,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 79,
            "unit": "ms",
            "extra": "count: 11\nmax: 79\np95: 79\nmedian: 34"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 36394,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 4\nmax: 48\np95: 48\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2206,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 1\nmax: 55\np95: 55\nmedian: 55"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 6206,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 12\nmax: 64\np95: 64\nmedian: 27"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 797,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 74,
            "unit": "ms",
            "extra": "count: 8\nmax: 74\np95: 74\nmedian: 29.5"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 4394,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 67,
            "unit": "ms",
            "extra": "count: 7\nmax: 67\np95: 67\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 4308,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 4\nmax: 30\np95: 30\nmedian: 28.5"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1058,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 335,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 986,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 80619,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 33,
            "unit": "ms",
            "extra": "count: 5\nmax: 33\np95: 33\nmedian: 28"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 5484,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 130,
            "unit": "ms",
            "extra": "count: 11\nmax: 130\np95: 130\nmedian: 37"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 760,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 3\nmax: 49\np95: 49\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5082,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 1\nmax: 46\np95: 46\nmedian: 46"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 80977,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 4\nmax: 45\np95: 45\nmedian: 37.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 5872,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 102,
            "unit": "ms",
            "extra": "count: 11\nmax: 102\np95: 102\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 743,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 2\nmax: 52\np95: 52\nmedian: 40"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 7209,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 174,
            "unit": "ms",
            "extra": "count: 1\nmax: 174\np95: 174\nmedian: 174"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1838,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 181,
            "unit": "ms",
            "extra": "count: 12\nmax: 181\np95: 181\nmedian: 40.5"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 41238,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 13626,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 33,
            "unit": "ms",
            "extra": "count: 2\nmax: 33\np95: 33\nmedian: 30.5"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 8101,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 5566,
            "unit": "ms",
            "extra": "count: 11\nmax: 5566\np95: 5566\nmedian: 27"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 139,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 2\nmax: 24\np95: 24\nmedian: 23"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 2975,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 62,
            "unit": "ms",
            "extra": "count: 4\nmax: 62\np95: 62\nmedian: 47.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 14258,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 2\nmax: 28\np95: 28\nmedian: 26"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8519,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 3259,
            "unit": "ms",
            "extra": "count: 11\nmax: 3259\np95: 3259\nmedian: 33"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 136,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 2\nmax: 23\np95: 23\nmedian: 22.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2867,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 71,
            "unit": "ms",
            "extra": "count: 3\nmax: 71\np95: 71\nmedian: 54"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas Petraitis",
            "username": "grigasp"
          },
          "committer": {
            "email": "35135765+grigasp@users.noreply.github.com",
            "name": "Grigas Petraitis",
            "username": "grigasp"
          },
          "distinct": true,
          "id": "512fba203b0ce20106cfdcd4ff7300410c612850",
          "message": "Tree widget: Fix migration guide link (again)",
          "timestamp": "2026-11-06T17:33:37+02:00",
          "tree_id": "9a98f57c7a17ccaaef54eaa27cec12dbca90d9a5",
          "url": "https://github.com/iTwin/viewer-components-react/commit/512fba203b0ce20106cfdcd4ff7300410c612850"
        },
        "date": 1793982487525,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 852,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 3\nmax: 55\np95: 55\nmedian: 23"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 88297,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 2\nmax: 40\np95: 40\nmedian: 32"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2421,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 109,
            "unit": "ms",
            "extra": "count: 14\nmax: 109\np95: 109\nmedian: 38.5"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2689,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 176,
            "unit": "ms",
            "extra": "count: 10\nmax: 176\np95: 176\nmedian: 37.5"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 218,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 3\nmax: 63\np95: 63\nmedian: 30"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2642,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 35021,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 4\nmax: 66\np95: 66\nmedian: 42.5"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1508,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 114,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 2379,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 115,
            "unit": "ms",
            "extra": "count: 1\nmax: 115\np95: 115\nmedian: 115"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 480,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 2\nmax: 43\np95: 43\nmedian: 34"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1665,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1580,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 43,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 2251,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 4\nmax: 59\np95: 59\nmedian: 42.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 43965,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 7\nmax: 64\np95: 64\nmedian: 50"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 2398,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 87,
            "unit": "ms",
            "extra": "count: 2\nmax: 87\np95: 87\nmedian: 54"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 5704,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 12\nmax: 84\np95: 84\nmedian: 28.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 44699,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 7\nmax: 53\np95: 53\nmedian: 40"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2565,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 1\nmax: 48\np95: 48\nmedian: 48"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 7634,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 94,
            "unit": "ms",
            "extra": "count: 21\nmax: 135\np95: 94\nmedian: 31"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 980,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 83,
            "unit": "ms",
            "extra": "count: 7\nmax: 83\np95: 83\nmedian: 34"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 5897,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 17\nmax: 63\np95: 63\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 5683,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 10\nmax: 51\np95: 51\nmedian: 25.5"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1229,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 3\nmax: 28\np95: 28\nmedian: 24"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 359,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 32,
            "unit": "ms",
            "extra": "count: 1\nmax: 32\np95: 32\nmedian: 32"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1102,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 34,
            "unit": "ms",
            "extra": "count: 1\nmax: 34\np95: 34\nmedian: 34"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 91940,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 69,
            "unit": "ms",
            "extra": "count: 7\nmax: 69\np95: 69\nmedian: 32"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 6441,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 99,
            "unit": "ms",
            "extra": "count: 17\nmax: 99\np95: 99\nmedian: 41"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 825,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 61,
            "unit": "ms",
            "extra": "count: 2\nmax: 61\np95: 61\nmedian: 51"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5907,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 1\nmax: 35\np95: 35\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 93287,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 4\nmax: 65\np95: 65\nmedian: 48"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 7410,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 103,
            "unit": "ms",
            "extra": "count: 22\nmax: 167\np95: 103\nmedian: 37.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 862,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 76,
            "unit": "ms",
            "extra": "count: 2\nmax: 76\np95: 76\nmedian: 61"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 8533,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 2\nmax: 31\np95: 31\nmedian: 26.5"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2355,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 204,
            "unit": "ms",
            "extra": "count: 11\nmax: 204\np95: 204\nmedian: 56"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 48637,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 18395,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 2\nmax: 50\np95: 50\nmedian: 47.5"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 11249,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 8103,
            "unit": "ms",
            "extra": "count: 19\nmax: 8103\np95: 8103\nmedian: 33"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 180,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 3\nmax: 28\np95: 28\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 3795,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 6\nmax: 63\np95: 63\nmedian: 53.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 19281,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 39,
            "unit": "ms",
            "extra": "count: 6\nmax: 39\np95: 39\nmedian: 32.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 13005,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 10199,
            "unit": "ms",
            "extra": "count: 14\nmax: 10199\np95: 10199\nmedian: 32.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 161,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 3630,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 4\nmax: 55\np95: 55\nmedian: 51.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c47b915fe9efb5b1128b0cd89ba57c1bfae6616",
          "message": "Bump vite from 8.1.3 to 8.1.6 in /apps/performance-tests (#1841)\n\nBumps [vite](https://github.com/vitejs/vite/tree/HEAD/packages/vite) from 8.1.3 to 8.1.6.\n- [Release notes](https://github.com/vitejs/vite/releases)\n- [Changelog](https://github.com/vitejs/vite/blob/v8.1.6/packages/vite/CHANGELOG.md)\n- [Commits](https://github.com/vitejs/vite/commits/v8.1.6/packages/vite)\n\n---\nupdated-dependencies:\n- dependency-name: vite\n  dependency-version: 8.1.6\n  dependency-type: direct:development\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Grigas <35135765+grigasp@users.noreply.github.com>",
          "timestamp": "2026-11-09T07:34:04Z",
          "tree_id": "a2820f42d93121c39fc6d8079a21123355b2aab3",
          "url": "https://github.com/iTwin/viewer-components-react/commit/8c47b915fe9efb5b1128b0cd89ba57c1bfae6616"
        },
        "date": 1794212393469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 675,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 2\nmax: 46\np95: 46\nmedian: 36.5"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 76977,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1841,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 80,
            "unit": "ms",
            "extra": "count: 9\nmax: 80\np95: 80\nmedian: 38"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2143,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 173,
            "unit": "ms",
            "extra": "count: 5\nmax: 173\np95: 173\nmedian: 35"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 173,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 74,
            "unit": "ms",
            "extra": "count: 2\nmax: 74\np95: 74\nmedian: 49"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2095,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 29590,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 4\nmax: 52\np95: 52\nmedian: 35.5"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1235,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 87,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1789,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 381,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 34,
            "unit": "ms",
            "extra": "count: 3\nmax: 34\np95: 34\nmedian: 28"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1503,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 102,
            "unit": "ms",
            "extra": "count: 1\nmax: 102\np95: 102\nmedian: 102"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1384,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1899,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 5\nmax: 50\np95: 50\nmedian: 38"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 36083,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 5\nmax: 46\np95: 46\nmedian: 28"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1853,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 44,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4684,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 9\nmax: 77\np95: 77\nmedian: 38"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 36157,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 5\nmax: 49\np95: 49\nmedian: 32"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2215,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 1\nmax: 40\np95: 40\nmedian: 40"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 5948,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 83,
            "unit": "ms",
            "extra": "count: 13\nmax: 83\np95: 83\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 776,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 7\nmax: 72\np95: 72\nmedian: 31"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 4314,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 6\nmax: 40\np95: 40\nmedian: 32.5"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 4224,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 2\nmax: 30\np95: 30\nmedian: 25.5"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1034,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 331,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 962,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 79928,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 5\nmax: 45\np95: 45\nmedian: 36"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 5411,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 97,
            "unit": "ms",
            "extra": "count: 14\nmax: 97\np95: 97\nmedian: 39"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 741,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 3\nmax: 57\np95: 57\nmedian: 26"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 4945,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 80570,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 4\nmax: 40\np95: 40\nmedian: 33"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 5793,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 110,
            "unit": "ms",
            "extra": "count: 11\nmax: 110\np95: 110\nmedian: 39"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 771,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 2\nmax: 46\np95: 46\nmedian: 37"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 7001,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 151,
            "unit": "ms",
            "extra": "count: 2\nmax: 151\np95: 151\nmedian: 86"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1871,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 183,
            "unit": "ms",
            "extra": "count: 13\nmax: 183\np95: 183\nmedian: 38"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 41139,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 13593,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 36,
            "unit": "ms",
            "extra": "count: 2\nmax: 36\np95: 36\nmedian: 31.5"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 8308,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 5776,
            "unit": "ms",
            "extra": "count: 11\nmax: 5776\np95: 5776\nmedian: 32"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 136,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 2921,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 4\nmax: 49\np95: 49\nmedian: 47.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 14187,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 4\nmax: 37\np95: 37\nmedian: 31.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8667,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 6301,
            "unit": "ms",
            "extra": "count: 9\nmax: 6301\np95: 6301\nmedian: 32"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 132,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2815,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 42,
            "unit": "ms",
            "extra": "count: 2\nmax: 42\np95: 42\nmedian: 40.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eadcf7e440770d8500a4661d8c176cf2fbaccd0b",
          "message": "Adjust changelog message (#1865)",
          "timestamp": "2026-11-09T10:34:52+02:00",
          "tree_id": "12ffbd6762803fce8d7b280146e155b88c46b666",
          "url": "https://github.com/iTwin/viewer-components-react/commit/eadcf7e440770d8500a4661d8c176cf2fbaccd0b"
        },
        "date": 1794215750424,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 561,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 2\nmax: 37\np95: 37\nmedian: 31.5"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 71037,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1466,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 8\nmax: 60\np95: 60\nmedian: 35.5"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 1819,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 137,
            "unit": "ms",
            "extra": "count: 4\nmax: 137\np95: 137\nmedian: 39.5"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 146,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 1\nmax: 66\np95: 66\nmedian: 66"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 1673,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 27509,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 61,
            "unit": "ms",
            "extra": "count: 3\nmax: 61\np95: 61\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1314,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 68,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1872,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 340,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1474,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 1\nmax: 58\np95: 58\nmedian: 58"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1164,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 39,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1517,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 3\nmax: 26\np95: 26\nmedian: 25"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 34984,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 2\nmax: 29\np95: 29\nmedian: 28"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1520,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4090,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 56,
            "unit": "ms",
            "extra": "count: 5\nmax: 56\np95: 56\nmedian: 24"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 31752,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 3\nmax: 27\np95: 27\nmedian: 24"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2000,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 34,
            "unit": "ms",
            "extra": "count: 1\nmax: 34\np95: 34\nmedian: 34"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 5196,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 9\nmax: 58\np95: 58\nmedian: 35"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 661,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 61,
            "unit": "ms",
            "extra": "count: 4\nmax: 61\np95: 61\nmedian: 29.5"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 3178,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 2\nmax: 28\np95: 28\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 3079,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1046,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 301,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1000,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 1\nmax: 35\np95: 35\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 72758,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 2\nmax: 26\np95: 26\nmedian: 25.5"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 4634,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 9\nmax: 72\np95: 72\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 660,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 2\nmax: 51\np95: 51\nmedian: 40"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4328,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 6\nmax: 64\np95: 64\nmedian: 27.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 72737,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 4805,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 75,
            "unit": "ms",
            "extra": "count: 11\nmax: 75\np95: 75\nmedian: 34"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 621,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 47,
            "unit": "ms",
            "extra": "count: 1\nmax: 47\np95: 47\nmedian: 47"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 5903,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1492,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 150,
            "unit": "ms",
            "extra": "count: 9\nmax: 150\np95: 150\nmedian: 34"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 37463,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 9123,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 1\nmax: 35\np95: 35\nmedian: 35"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 5750,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 3591,
            "unit": "ms",
            "extra": "count: 7\nmax: 3591\np95: 3591\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 108,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 2358,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 3\nmax: 40\np95: 40\nmedian: 38"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 9629,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 5486,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 3210,
            "unit": "ms",
            "extra": "count: 8\nmax: 3210\np95: 3210\nmedian: 26"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 109,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2336,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 4\nmax: 48\np95: 48\nmedian: 32.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "43886789+MartynasStrazdas@users.noreply.github.com",
            "name": "Martynas",
            "username": "MartynasStrazdas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f9aaa45587de5d687e32ab8aee66bb8719019c5",
          "message": "[Tree-widget]: fix tree widget header skeleton sizes (#1886)\n\n* fix header skeleton sizes\n\n* change\n\n* reduce threshold\n\n* test: update component screenshots\n\n* change the classname to reflect what the skeleton is trying to mimic\n\n---------\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-24T10:31:53Z",
          "tree_id": "3988631a2a480f4a321de9f68b57d70795677798",
          "url": "https://github.com/iTwin/viewer-components-react/commit/0f9aaa45587de5d687e32ab8aee66bb8719019c5"
        },
        "date": 1795519583417,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 851,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 56,
            "unit": "ms",
            "extra": "count: 2\nmax: 56\np95: 56\nmedian: 39.5"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 88873,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 2\nmax: 40\np95: 40\nmedian: 35.5"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2469,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 94,
            "unit": "ms",
            "extra": "count: 14\nmax: 94\np95: 94\nmedian: 39"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2621,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 155,
            "unit": "ms",
            "extra": "count: 9\nmax: 155\np95: 155\nmedian: 37"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 223,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 3\nmax: 66\np95: 66\nmedian: 32"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2710,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 1\nmax: 26\np95: 26\nmedian: 26"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 35104,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 5\nmax: 65\np95: 65\nmedian: 47"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1478,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 111,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 2432,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 130,
            "unit": "ms",
            "extra": "count: 1\nmax: 130\np95: 130\nmedian: 130"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 498,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 4\nmax: 58\np95: 58\nmedian: 36.5"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1611,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1576,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 41,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 2391,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 61,
            "unit": "ms",
            "extra": "count: 4\nmax: 61\np95: 61\nmedian: 43"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 44468,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 68,
            "unit": "ms",
            "extra": "count: 5\nmax: 68\np95: 68\nmedian: 41"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 2478,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 3\nmax: 37\np95: 37\nmedian: 36"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 5846,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 137,
            "unit": "ms",
            "extra": "count: 14\nmax: 137\np95: 137\nmedian: 28.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 45359,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 78,
            "unit": "ms",
            "extra": "count: 7\nmax: 78\np95: 78\nmedian: 40"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2688,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 2\nmax: 43\np95: 43\nmedian: 33"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 7340,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 21\nmax: 95\np95: 72\nmedian: 32"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 1002,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 83,
            "unit": "ms",
            "extra": "count: 9\nmax: 83\np95: 83\nmedian: 33"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 5956,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 17\nmax: 60\np95: 60\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 5666,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 10\nmax: 51\np95: 51\nmedian: 26.5"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1236,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 4\nmax: 27\np95: 27\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 379,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 39,
            "unit": "ms",
            "extra": "count: 1\nmax: 39\np95: 39\nmedian: 39"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1104,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 1\nmax: 35\np95: 35\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 92457,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 74,
            "unit": "ms",
            "extra": "count: 8\nmax: 74\np95: 74\nmedian: 30.5"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 6516,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 103,
            "unit": "ms",
            "extra": "count: 16\nmax: 103\np95: 103\nmedian: 37.5"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 853,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 3\nmax: 72\np95: 72\nmedian: 39"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5943,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 1\nmax: 37\np95: 37\nmedian: 37"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 94432,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 190,
            "unit": "ms",
            "extra": "count: 9\nmax: 190\np95: 190\nmedian: 41"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 7247,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 141,
            "unit": "ms",
            "extra": "count: 17\nmax: 141\np95: 141\nmedian: 41"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 860,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 82,
            "unit": "ms",
            "extra": "count: 2\nmax: 82\np95: 82\nmedian: 59"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 8436,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 42,
            "unit": "ms",
            "extra": "count: 1\nmax: 42\np95: 42\nmedian: 42"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2345,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 232,
            "unit": "ms",
            "extra": "count: 11\nmax: 232\np95: 232\nmedian: 51"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 47974,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 2\nmax: 26\np95: 26\nmedian: 25"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 18190,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 3\nmax: 48\np95: 48\nmedian: 41"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 10815,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 7749,
            "unit": "ms",
            "extra": "count: 16\nmax: 7749\np95: 7749\nmedian: 35"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 172,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 2\nmax: 25\np95: 25\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 3824,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 5\nmax: 55\np95: 55\nmedian: 48"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 19279,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 5\nmax: 54\np95: 54\nmedian: 31"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 12862,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 10057,
            "unit": "ms",
            "extra": "count: 14\nmax: 10057\np95: 10057\nmedian: 34"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 158,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 3605,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 3\nmax: 58\np95: 58\nmedian: 56"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a082bd89eeffb9a97aca5cf1da2cbba387a0cf92",
          "message": "[Tree widget]: reduce header buttons loading time (#1889)\n\n* [Tree widget]: reduce header buttons loading time\n\n* Fix comments\n\n* add isLoaded to public api",
          "timestamp": "2026-11-24T14:17:35+02:00",
          "tree_id": "d0ed8650f602f27553bdd61e8d5dd34a01817db7",
          "url": "https://github.com/iTwin/viewer-components-react/commit/a082bd89eeffb9a97aca5cf1da2cbba387a0cf92"
        },
        "date": 1795525087262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 575,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 32,
            "unit": "ms",
            "extra": "count: 2\nmax: 32\np95: 32\nmedian: 27.5"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 72366,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 2\nmax: 25\np95: 25\nmedian: 23.5"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1494,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 13\nmax: 66\np95: 66\nmedian: 34"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 1845,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 210,
            "unit": "ms",
            "extra": "count: 5\nmax: 210\np95: 210\nmedian: 37"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 152,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 68,
            "unit": "ms",
            "extra": "count: 1\nmax: 68\np95: 68\nmedian: 68"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 1826,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 27363,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 4\nmax: 50\np95: 50\nmedian: 29"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1294,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 68,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1871,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 1\nmax: 43\np95: 43\nmedian: 43"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 338,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 34,
            "unit": "ms",
            "extra": "count: 4\nmax: 34\np95: 34\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1217,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 2\nmax: 41\np95: 41\nmedian: 40"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1211,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 36,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1671,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 2\nmax: 26\np95: 26\nmedian: 24.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 32342,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 3\nmax: 37\np95: 37\nmedian: 32"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1700,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 2\nmax: 29\np95: 29\nmedian: 25.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4371,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 9\nmax: 63\np95: 63\nmedian: 29"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 32658,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 1\nmax: 29\np95: 29\nmedian: 29"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 1942,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 5597,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 61,
            "unit": "ms",
            "extra": "count: 14\nmax: 61\np95: 61\nmedian: 29.5"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 653,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 5\nmax: 45\np95: 45\nmedian: 37"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 3430,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 4\nmax: 37\np95: 37\nmedian: 26.5"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 3288,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1006,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 313,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 951,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 74652,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 3\nmax: 27\np95: 27\nmedian: 23"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 4748,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 178,
            "unit": "ms",
            "extra": "count: 12\nmax: 178\np95: 178\nmedian: 36"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 657,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 42,
            "unit": "ms",
            "extra": "count: 2\nmax: 42\np95: 42\nmedian: 34"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 4407,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 75074,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 4\nmax: 28\np95: 28\nmedian: 26.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 5141,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 136,
            "unit": "ms",
            "extra": "count: 12\nmax: 136\np95: 136\nmedian: 33.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 727,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 3\nmax: 85\np95: 85\nmedian: 72"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 6333,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 143,
            "unit": "ms",
            "extra": "count: 1\nmax: 143\np95: 143\nmedian: 143"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1537,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 149,
            "unit": "ms",
            "extra": "count: 10\nmax: 149\np95: 149\nmedian: 32.5"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 38289,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 9484,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 1\nmax: 26\np95: 26\nmedian: 26"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 6051,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 3663,
            "unit": "ms",
            "extra": "count: 8\nmax: 3663\np95: 3663\nmedian: 30.5"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 117,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 2646,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 68,
            "unit": "ms",
            "extra": "count: 4\nmax: 68\np95: 68\nmedian: 46"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 10279,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 3\nmax: 28\np95: 28\nmedian: 26"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 5636,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 3230,
            "unit": "ms",
            "extra": "count: 10\nmax: 3230\np95: 3230\nmedian: 32.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 122,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2531,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 47,
            "unit": "ms",
            "extra": "count: 3\nmax: 47\np95: 47\nmedian: 41"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38288322+imodeljs-admin@users.noreply.github.com",
            "name": "iTwin.js admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba422ee46bbb731c2e93a98f6d536cee78d34dcf",
          "message": "Release packages (#1890)",
          "timestamp": "2026-11-26T11:07:51+02:00",
          "tree_id": "0040d99c200106f142bd11be17c04bdd1e7d8a31",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ba422ee46bbb731c2e93a98f6d536cee78d34dcf"
        },
        "date": 1795703923060,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 673,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 1\nmax: 46\np95: 46\nmedian: 46"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 82313,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1917,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 71,
            "unit": "ms",
            "extra": "count: 12\nmax: 71\np95: 71\nmedian: 36"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 1911,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 165,
            "unit": "ms",
            "extra": "count: 5\nmax: 165\np95: 165\nmedian: 37"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 178,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 2\nmax: 51\np95: 51\nmedian: 38"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 1982,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 32241,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 6\nmax: 58\np95: 58\nmedian: 34"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1111,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 86,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1664,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 402,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 4\nmax: 31\np95: 31\nmedian: 27.5"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1308,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1284,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 36,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1857,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 47,
            "unit": "ms",
            "extra": "count: 4\nmax: 47\np95: 47\nmedian: 36.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 41339,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 39,
            "unit": "ms",
            "extra": "count: 6\nmax: 39\np95: 39\nmedian: 34.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1861,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 2\nmax: 23\np95: 23\nmedian: 22.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 3989,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 6\nmax: 77\np95: 77\nmedian: 49"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 41732,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 5\nmax: 66\np95: 66\nmedian: 53"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 1978,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 4917,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 7\nmax: 60\np95: 60\nmedian: 35"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 786,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 6\nmax: 57\np95: 57\nmedian: 39.5"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 4156,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 6\nmax: 41\np95: 41\nmedian: 25.5"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 4117,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 1\nmax: 29\np95: 29\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1008,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 331,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 949,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 36,
            "unit": "ms",
            "extra": "count: 1\nmax: 36\np95: 36\nmedian: 36"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 86624,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 6\nmax: 35\np95: 35\nmedian: 26.5"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 5063,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 119,
            "unit": "ms",
            "extra": "count: 13\nmax: 119\np95: 119\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 697,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 3\nmax: 41\np95: 41\nmedian: 29"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 4690,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 87532,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 4\nmax: 46\np95: 46\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 5508,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 156,
            "unit": "ms",
            "extra": "count: 15\nmax: 156\np95: 156\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 691,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 2\nmax: 50\np95: 50\nmedian: 40.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 5923,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 158,
            "unit": "ms",
            "extra": "count: 2\nmax: 158\np95: 158\nmedian: 93"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1817,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 185,
            "unit": "ms",
            "extra": "count: 11\nmax: 185\np95: 185\nmedian: 42"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 44954,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 15623,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 2\nmax: 41\np95: 41\nmedian: 31"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 7773,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 2815,
            "unit": "ms",
            "extra": "count: 11\nmax: 2815\np95: 2815\nmedian: 28"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 135,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 2\nmax: 23\np95: 23\nmedian: 22"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 2673,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 3\nmax: 43\np95: 43\nmedian: 42"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 16082,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 3\nmax: 52\np95: 52\nmedian: 40"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8517,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 6345,
            "unit": "ms",
            "extra": "count: 9\nmax: 6345\np95: 6345\nmedian: 31"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 127,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2546,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 3\nmax: 60\np95: 60\nmedian: 48"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "988d0f2cf09758f30ee733889eb306434c12d398",
          "message": "[Tree widget]: show disabled button (#1893)\n\n* [Tree widget]: show disabled button while loading\n\n* Scope node\n\n* Fix test\n\n* use component instead of function\n\n* remove check not related to our lib\n\n* Always render the same tooltip when disabled\n\n* Remove excessive expectations\n\n* remove unhover from cspell\n\n* add screenshots\n\n* Remove test\n\n* use force: true\n\n* use click\n\n* use `useId`",
          "timestamp": "2026-12-01T11:23:41+02:00",
          "tree_id": "5a68bfd8e4c4fddca1cfae9c1b33c2c2232bcb50",
          "url": "https://github.com/iTwin/viewer-components-react/commit/988d0f2cf09758f30ee733889eb306434c12d398"
        },
        "date": 1796120152433,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 840,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 2\nmax: 54\np95: 54\nmedian: 40"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 84946,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 2\nmax: 30\np95: 30\nmedian: 25.5"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2305,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 99,
            "unit": "ms",
            "extra": "count: 14\nmax: 99\np95: 99\nmedian: 37.5"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2660,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 221,
            "unit": "ms",
            "extra": "count: 9\nmax: 221\np95: 221\nmedian: 36"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 225,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 3\nmax: 58\np95: 58\nmedian: 35"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2610,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 1\nmax: 26\np95: 26\nmedian: 26"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 33521,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 4\nmax: 65\np95: 65\nmedian: 47.5"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1509,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 116,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 1\nmax: 26\np95: 26\nmedian: 26"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 2345,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 480,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 3\nmax: 54\np95: 54\nmedian: 49"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1634,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1540,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 45,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 2353,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 5\nmax: 58\np95: 58\nmedian: 48"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 42125,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 90,
            "unit": "ms",
            "extra": "count: 5\nmax: 90\np95: 90\nmedian: 45"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 2148,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 5833,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 180,
            "unit": "ms",
            "extra": "count: 14\nmax: 180\np95: 180\nmedian: 31.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 42628,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 44,
            "unit": "ms",
            "extra": "count: 5\nmax: 44\np95: 44\nmedian: 30"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2488,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 1\nmax: 51\np95: 51\nmedian: 51"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 7506,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 110,
            "unit": "ms",
            "extra": "count: 25\nmax: 148\np95: 110\nmedian: 33"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 972,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 78,
            "unit": "ms",
            "extra": "count: 8\nmax: 78\np95: 78\nmedian: 34"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 5433,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 12\nmax: 54\np95: 54\nmedian: 27.5"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 5290,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 38,
            "unit": "ms",
            "extra": "count: 8\nmax: 38\np95: 38\nmedian: 24.5"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1245,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 3\nmax: 27\np95: 27\nmedian: 23"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 355,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1136,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 1\nmax: 31\np95: 31\nmedian: 31"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 88532,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 7\nmax: 59\np95: 59\nmedian: 31"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 6519,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 107,
            "unit": "ms",
            "extra": "count: 15\nmax: 107\np95: 107\nmedian: 37"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 882,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 3\nmax: 60\np95: 60\nmedian: 40"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5741,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 2\nmax: 50\np95: 50\nmedian: 39"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 89747,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 201,
            "unit": "ms",
            "extra": "count: 8\nmax: 201\np95: 201\nmedian: 36"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 7562,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 336,
            "unit": "ms",
            "extra": "count: 18\nmax: 336\np95: 336\nmedian: 35.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 883,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 3\nmax: 66\np95: 66\nmedian: 47"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 8465,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 6\nmax: 59\np95: 59\nmedian: 30.5"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2269,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 226,
            "unit": "ms",
            "extra": "count: 11\nmax: 226\np95: 226\nmedian: 53"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 45694,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 17371,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 2\nmax: 41\np95: 41\nmedian: 39"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 10761,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 7743,
            "unit": "ms",
            "extra": "count: 17\nmax: 7743\np95: 7743\nmedian: 32"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 172,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 3\nmax: 24\np95: 24\nmedian: 23"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 3659,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 67,
            "unit": "ms",
            "extra": "count: 4\nmax: 67\np95: 67\nmedian: 58.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 18388,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 36,
            "unit": "ms",
            "extra": "count: 6\nmax: 36\np95: 36\nmedian: 30.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 12361,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 9536,
            "unit": "ms",
            "extra": "count: 18\nmax: 9536\np95: 9536\nmedian: 32.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 176,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 2\nmax: 25\np95: 25\nmedian: 24.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 3473,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 5\nmax: 55\np95: 55\nmedian: 31"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "43886789+MartynasStrazdas@users.noreply.github.com",
            "name": "Martynas",
            "username": "MartynasStrazdas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28b74d2bb4b50901f9645da3a801093828eab81c",
          "message": "[tree-widget]: extend icons peer to v1 (#1900)\n\n* update icons\n\n* adjust change message\n\n* update codeowners",
          "timestamp": "2026-12-03T14:09:30Z",
          "tree_id": "56fd8e3b6e9e34e5e55deea897c9fe9c7051825f",
          "url": "https://github.com/iTwin/viewer-components-react/commit/28b74d2bb4b50901f9645da3a801093828eab81c"
        },
        "date": 1796309768846,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 687,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 1\nmax: 43\np95: 43\nmedian: 43"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 77759,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 2\nmax: 31\np95: 31\nmedian: 29"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1870,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 9\nmax: 46\np95: 46\nmedian: 34"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2192,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 154,
            "unit": "ms",
            "extra": "count: 5\nmax: 154\np95: 154\nmedian: 36"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 173,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 2\nmax: 43\np95: 43\nmedian: 33.5"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2109,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 30037,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 5\nmax: 48\np95: 48\nmedian: 31"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1240,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 89,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1911,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 399,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 2\nmax: 27\np95: 27\nmedian: 25"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1509,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 106,
            "unit": "ms",
            "extra": "count: 1\nmax: 106\np95: 106\nmedian: 106"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1368,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 40,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1919,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 6\nmax: 43\np95: 43\nmedian: 37"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 37679,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 6\nmax: 55\np95: 55\nmedian: 34.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1844,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4793,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 11\nmax: 59\np95: 59\nmedian: 28"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 37803,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 61,
            "unit": "ms",
            "extra": "count: 4\nmax: 61\np95: 61\nmedian: 33"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2294,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 3\nmax: 51\np95: 51\nmedian: 36"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 6159,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 74,
            "unit": "ms",
            "extra": "count: 15\nmax: 74\np95: 74\nmedian: 28"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 859,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 82,
            "unit": "ms",
            "extra": "count: 7\nmax: 82\np95: 82\nmedian: 32"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 4431,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 6\nmax: 43\np95: 43\nmedian: 25.5"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 4322,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 2\nmax: 25\np95: 25\nmedian: 23"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1040,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 328,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 979,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 81069,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 39,
            "unit": "ms",
            "extra": "count: 5\nmax: 39\np95: 39\nmedian: 33"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 5508,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 96,
            "unit": "ms",
            "extra": "count: 14\nmax: 96\np95: 96\nmedian: 35.5"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 746,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 2\nmax: 50\np95: 50\nmedian: 38.5"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5031,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 1\nmax: 31\np95: 31\nmedian: 31"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 81962,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 4\nmax: 37\np95: 37\nmedian: 30"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 6083,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 157,
            "unit": "ms",
            "extra": "count: 15\nmax: 157\np95: 157\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 746,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 2\nmax: 52\np95: 52\nmedian: 38.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 6963,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1986,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 155,
            "unit": "ms",
            "extra": "count: 10\nmax: 155\np95: 155\nmedian: 43.5"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 42705,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 13879,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 2\nmax: 40\np95: 40\nmedian: 38"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 7851,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 2795,
            "unit": "ms",
            "extra": "count: 15\nmax: 2795\np95: 2795\nmedian: 34"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 143,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 2\nmax: 25\np95: 25\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 3045,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 6\nmax: 53\np95: 53\nmedian: 31"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 14510,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 36,
            "unit": "ms",
            "extra": "count: 2\nmax: 36\np95: 36\nmedian: 31"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8073,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 5357,
            "unit": "ms",
            "extra": "count: 12\nmax: 5357\np95: 5357\nmedian: 33"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 136,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 2\nmax: 24\np95: 24\nmedian: 22.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2970,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 3\nmax: 53\np95: 53\nmedian: 52"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38288322+imodeljs-admin@users.noreply.github.com",
            "name": "iTwin.js admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f1120d0c440bd453768a2e8df2af6ba21f63a1d",
          "message": "Release packages (#1894)",
          "timestamp": "2026-12-03T17:14:43+02:00",
          "tree_id": "11e37fc4c2b768f51d06356c82c840f27a4dcf50",
          "url": "https://github.com/iTwin/viewer-components-react/commit/9f1120d0c440bd453768a2e8df2af6ba21f63a1d"
        },
        "date": 1796313743008,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 700,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 47,
            "unit": "ms",
            "extra": "count: 2\nmax: 47\np95: 47\nmedian: 34.5"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 79621,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 2\nmax: 22\np95: 22\nmedian: 21.5"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2061,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 76,
            "unit": "ms",
            "extra": "count: 11\nmax: 76\np95: 76\nmedian: 32"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2168,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 173,
            "unit": "ms",
            "extra": "count: 7\nmax: 173\np95: 173\nmedian: 38"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 183,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 2\nmax: 49\np95: 49\nmedian: 37.5"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2293,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 30581,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 5\nmax: 57\np95: 57\nmedian: 47"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1248,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 87,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1960,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 1\nmax: 26\np95: 26\nmedian: 26"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 422,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 3\nmax: 40\np95: 40\nmedian: 31"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1408,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1390,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 38,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1994,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 6\nmax: 53\np95: 53\nmedian: 42"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 37900,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 3\nmax: 63\np95: 63\nmedian: 50"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1909,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4980,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 70,
            "unit": "ms",
            "extra": "count: 10\nmax: 70\np95: 70\nmedian: 37"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 38201,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 3\nmax: 48\np95: 48\nmedian: 33"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2392,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 2\nmax: 84\np95: 84\nmedian: 61.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 6430,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 15\nmax: 53\np95: 53\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 882,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 7\nmax: 84\np95: 84\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 4472,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 6\nmax: 43\np95: 43\nmedian: 24.5"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 4385,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 1\nmax: 29\np95: 29\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1080,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 2\nmax: 27\np95: 27\nmedian: 24.5"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 343,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 1\nmax: 29\np95: 29\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1010,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 83641,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 7\nmax: 52\np95: 52\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 5782,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 101,
            "unit": "ms",
            "extra": "count: 13\nmax: 101\np95: 101\nmedian: 50"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 811,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 3\nmax: 65\np95: 65\nmedian: 31"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5227,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 1\nmax: 50\np95: 50\nmedian: 50"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 84447,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 44,
            "unit": "ms",
            "extra": "count: 7\nmax: 44\np95: 44\nmedian: 40"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 6289,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 144,
            "unit": "ms",
            "extra": "count: 15\nmax: 144\np95: 144\nmedian: 39"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 776,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 74,
            "unit": "ms",
            "extra": "count: 2\nmax: 74\np95: 74\nmedian: 52.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 7334,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 1\nmax: 35\np95: 35\nmedian: 35"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2026,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 167,
            "unit": "ms",
            "extra": "count: 11\nmax: 167\np95: 167\nmedian: 44"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 43428,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 14404,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 3\nmax: 35\np95: 35\nmedian: 30"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 8364,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 5799,
            "unit": "ms",
            "extra": "count: 12\nmax: 5799\np95: 5799\nmedian: 28"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 151,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 3\nmax: 27\np95: 27\nmedian: 25"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 3186,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 71,
            "unit": "ms",
            "extra": "count: 5\nmax: 71\np95: 71\nmedian: 52"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 14983,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 33,
            "unit": "ms",
            "extra": "count: 2\nmax: 33\np95: 33\nmedian: 28.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8585,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 5766,
            "unit": "ms",
            "extra": "count: 15\nmax: 5766\np95: 5766\nmedian: 34"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 148,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 3\nmax: 30\np95: 30\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 3093,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 5\nmax: 50\np95: 50\nmedian: 30"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f61f5f20b02cb1270a47c7904b1a1f9a139b681",
          "message": "[Tree widget]: use race for specific hierarchy level (#1905)\n\n* [Tree widget]: use race for specific hierarchy level\n\n* Adjust\n\n* Use else if",
          "timestamp": "2026-12-04T14:33:46+02:00",
          "tree_id": "0e5b151fb1143672e16f59eadd7a0ff783dd1349",
          "url": "https://github.com/iTwin/viewer-components-react/commit/2f61f5f20b02cb1270a47c7904b1a1f9a139b681"
        },
        "date": 1796390463082,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 692,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 1\nmax: 50\np95: 50\nmedian: 50"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 78592,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2143,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 90,
            "unit": "ms",
            "extra": "count: 13\nmax: 90\np95: 90\nmedian: 39"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2323,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 150,
            "unit": "ms",
            "extra": "count: 10\nmax: 150\np95: 150\nmedian: 32.5"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 203,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 70,
            "unit": "ms",
            "extra": "count: 2\nmax: 70\np95: 70\nmedian: 45.5"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2204,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 1\nmax: 43\np95: 43\nmedian: 43"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 30203,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 5\nmax: 55\np95: 55\nmedian: 39"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1309,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 85,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 2118,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 435,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 34,
            "unit": "ms",
            "extra": "count: 4\nmax: 34\np95: 34\nmedian: 28.5"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1446,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1419,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 37,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1924,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 42,
            "unit": "ms",
            "extra": "count: 6\nmax: 42\np95: 42\nmedian: 29"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 38133,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 5\nmax: 63\np95: 63\nmedian: 32"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1905,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 45,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 5098,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 96,
            "unit": "ms",
            "extra": "count: 11\nmax: 96\np95: 96\nmedian: 29"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 38943,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 5\nmax: 55\np95: 55\nmedian: 34"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2382,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 67,
            "unit": "ms",
            "extra": "count: 1\nmax: 67\np95: 67\nmedian: 67"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 6649,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 73,
            "unit": "ms",
            "extra": "count: 18\nmax: 73\np95: 73\nmedian: 31.5"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 912,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 5\nmax: 85\np95: 85\nmedian: 32"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 4556,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 50,
            "unit": "ms",
            "extra": "count: 7\nmax: 50\np95: 50\nmedian: 24"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 4422,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 3\nmax: 30\np95: 30\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1092,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 2\nmax: 26\np95: 26\nmedian: 24"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 351,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1029,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 1\nmax: 40\np95: 40\nmedian: 40"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 83396,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 6\nmax: 51\np95: 51\nmedian: 34.5"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 5770,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 98,
            "unit": "ms",
            "extra": "count: 17\nmax: 98\np95: 98\nmedian: 38"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 789,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 77,
            "unit": "ms",
            "extra": "count: 2\nmax: 77\np95: 77\nmedian: 57"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5164,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 1\nmax: 35\np95: 35\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 82805,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 44,
            "unit": "ms",
            "extra": "count: 4\nmax: 44\np95: 44\nmedian: 33"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 6442,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 194,
            "unit": "ms",
            "extra": "count: 13\nmax: 194\np95: 194\nmedian: 43"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 781,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 55,
            "unit": "ms",
            "extra": "count: 2\nmax: 55\np95: 55\nmedian: 54"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 7566,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 33,
            "unit": "ms",
            "extra": "count: 1\nmax: 33\np95: 33\nmedian: 33"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2055,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 169,
            "unit": "ms",
            "extra": "count: 10\nmax: 169\np95: 169\nmedian: 43.5"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 43157,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 14089,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 2\nmax: 51\np95: 51\nmedian: 40"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 8487,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 3064,
            "unit": "ms",
            "extra": "count: 12\nmax: 3064\np95: 3064\nmedian: 33"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 150,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 3\nmax: 27\np95: 27\nmedian: 25"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 3192,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 5\nmax: 54\np95: 54\nmedian: 37"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 14760,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 2\nmax: 29\np95: 29\nmedian: 27.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8532,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 5891,
            "unit": "ms",
            "extra": "count: 11\nmax: 5891\np95: 5891\nmedian: 31"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 146,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 2\nmax: 28\np95: 28\nmedian: 25.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 3115,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 102,
            "unit": "ms",
            "extra": "count: 5\nmax: 102\np95: 102\nmedian: 43"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38288322+imodeljs-admin@users.noreply.github.com",
            "name": "iTwin.js admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba742e0958c58c23179efd5fa0654b3d510d2dd0",
          "message": "Release packages (#1906)",
          "timestamp": "2026-12-04T15:31:20-05:00",
          "tree_id": "fd342cd315f5b2271792533f14cb945d055cf89e",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ba742e0958c58c23179efd5fa0654b3d510d2dd0"
        },
        "date": 1796419544200,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 833,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 3\nmax: 53\np95: 53\nmedian: 23"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 87676,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 1\nmax: 31\np95: 31\nmedian: 31"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2685,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 85,
            "unit": "ms",
            "extra": "count: 17\nmax: 85\np95: 85\nmedian: 37"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2493,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 191,
            "unit": "ms",
            "extra": "count: 6\nmax: 191\np95: 191\nmedian: 35.5"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 211,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 3\nmax: 57\np95: 57\nmedian: 30"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2815,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 62,
            "unit": "ms",
            "extra": "count: 4\nmax: 62\np95: 62\nmedian: 33"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 34448,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 4\nmax: 65\np95: 65\nmedian: 47.5"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1466,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 116,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 2332,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 32,
            "unit": "ms",
            "extra": "count: 2\nmax: 32\np95: 32\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 493,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 4\nmax: 46\np95: 46\nmedian: 42.5"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1784,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 112,
            "unit": "ms",
            "extra": "count: 1\nmax: 112\np95: 112\nmedian: 112"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1585,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 45,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 2374,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 6\nmax: 63\np95: 63\nmedian: 46"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 44856,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 110,
            "unit": "ms",
            "extra": "count: 7\nmax: 110\np95: 110\nmedian: 37"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 2279,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 98,
            "unit": "ms",
            "extra": "count: 1\nmax: 98\np95: 98\nmedian: 98"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 5840,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 81,
            "unit": "ms",
            "extra": "count: 15\nmax: 81\np95: 81\nmedian: 28"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 45178,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 6\nmax: 72\np95: 72\nmedian: 41"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2708,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 47,
            "unit": "ms",
            "extra": "count: 3\nmax: 47\np95: 47\nmedian: 29"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 7247,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 116,
            "unit": "ms",
            "extra": "count: 20\nmax: 116\np95: 116\nmedian: 32"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 1017,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 48,
            "unit": "ms",
            "extra": "count: 10\nmax: 48\np95: 48\nmedian: 36.5"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 6027,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 16\nmax: 60\np95: 60\nmedian: 28.5"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 5729,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 10\nmax: 46\np95: 46\nmedian: 25.5"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1196,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 2\nmax: 26\np95: 26\nmedian: 24.5"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 344,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1093,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 1\nmax: 35\np95: 35\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 91048,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 6\nmax: 57\np95: 57\nmedian: 42.5"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 6457,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 266,
            "unit": "ms",
            "extra": "count: 15\nmax: 266\np95: 266\nmedian: 41"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 836,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 3\nmax: 72\np95: 72\nmedian: 42"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5936,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 39,
            "unit": "ms",
            "extra": "count: 3\nmax: 39\np95: 39\nmedian: 38"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 92674,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 71,
            "unit": "ms",
            "extra": "count: 9\nmax: 71\np95: 71\nmedian: 38"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 7165,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 138,
            "unit": "ms",
            "extra": "count: 15\nmax: 138\np95: 138\nmedian: 37"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 834,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 3\nmax: 65\np95: 65\nmedian: 37"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 8270,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 39,
            "unit": "ms",
            "extra": "count: 1\nmax: 39\np95: 39\nmedian: 39"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2451,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 205,
            "unit": "ms",
            "extra": "count: 11\nmax: 205\np95: 205\nmedian: 51"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 48124,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 2\nmax: 27\np95: 27\nmedian: 26.5"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 18554,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 3\nmax: 49\np95: 49\nmedian: 37"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 11876,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 8987,
            "unit": "ms",
            "extra": "count: 14\nmax: 8987\np95: 8987\nmedian: 36.5"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 181,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 2\nmax: 23\np95: 23\nmedian: 22.5"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 3774,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 4\nmax: 58\np95: 58\nmedian: 41.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 19516,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 2\nmax: 37\np95: 37\nmedian: 36.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 12706,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 5066,
            "unit": "ms",
            "extra": "count: 15\nmax: 5066\np95: 5066\nmedian: 32"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 157,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 3639,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 5\nmax: 63\np95: 63\nmedian: 46"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad9a4fcb528fa03618ecb9880145f6581e768980",
          "message": "[Tree widget]: changing category does not change unrelated elements (#1909)\n\n* [Tree widget]: changing category does not change unrelated elements\n\n* Add two more tests",
          "timestamp": "2026-12-08T12:53:56+02:00",
          "tree_id": "ad47399f225db80477709888f9247946ce7ec18c",
          "url": "https://github.com/iTwin/viewer-components-react/commit/ad9a4fcb528fa03618ecb9880145f6581e768980"
        },
        "date": 1796730450270,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 844,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 56,
            "unit": "ms",
            "extra": "count: 2\nmax: 56\np95: 56\nmedian: 45.5"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 87029,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 38,
            "unit": "ms",
            "extra": "count: 1\nmax: 38\np95: 38\nmedian: 38"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2783,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 86,
            "unit": "ms",
            "extra": "count: 14\nmax: 86\np95: 86\nmedian: 45"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2331,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 156,
            "unit": "ms",
            "extra": "count: 4\nmax: 156\np95: 156\nmedian: 64.5"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 277,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 74,
            "unit": "ms",
            "extra": "count: 3\nmax: 74\np95: 74\nmedian: 72"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2558,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 34520,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 67,
            "unit": "ms",
            "extra": "count: 6\nmax: 67\np95: 67\nmedian: 46.5"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1495,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 136,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 2273,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 21,
            "unit": "ms",
            "extra": "count: 1\nmax: 21\np95: 21\nmedian: 21"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 498,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 36,
            "unit": "ms",
            "extra": "count: 2\nmax: 36\np95: 36\nmedian: 34"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1654,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1560,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 39,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 2322,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 6\nmax: 57\np95: 57\nmedian: 45.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 44986,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 73,
            "unit": "ms",
            "extra": "count: 5\nmax: 73\np95: 73\nmedian: 38"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 2259,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 97,
            "unit": "ms",
            "extra": "count: 2\nmax: 97\np95: 97\nmedian: 60.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 5665,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 90,
            "unit": "ms",
            "extra": "count: 16\nmax: 90\np95: 90\nmedian: 31.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 45258,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 5\nmax: 40\np95: 40\nmedian: 38"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2471,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 7045,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 98,
            "unit": "ms",
            "extra": "count: 18\nmax: 98\np95: 98\nmedian: 29.5"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 1067,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 63,
            "unit": "ms",
            "extra": "count: 7\nmax: 63\np95: 63\nmedian: 30"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 5899,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 14\nmax: 60\np95: 60\nmedian: 28"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 5766,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 56,
            "unit": "ms",
            "extra": "count: 10\nmax: 56\np95: 56\nmedian: 25.5"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1233,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 2\nmax: 27\np95: 27\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 348,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 1\nmax: 26\np95: 26\nmedian: 26"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1100,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 1\nmax: 30\np95: 30\nmedian: 30"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 90220,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 70,
            "unit": "ms",
            "extra": "count: 7\nmax: 70\np95: 70\nmedian: 33"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 6323,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 104,
            "unit": "ms",
            "extra": "count: 14\nmax: 104\np95: 104\nmedian: 35"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 984,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 88,
            "unit": "ms",
            "extra": "count: 4\nmax: 88\np95: 88\nmedian: 48.5"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 6053,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 36,
            "unit": "ms",
            "extra": "count: 2\nmax: 36\np95: 36\nmedian: 29.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 92446,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 166,
            "unit": "ms",
            "extra": "count: 11\nmax: 166\np95: 166\nmedian: 40"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 7012,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 184,
            "unit": "ms",
            "extra": "count: 14\nmax: 184\np95: 184\nmedian: 39.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 952,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 69,
            "unit": "ms",
            "extra": "count: 3\nmax: 69\np95: 69\nmedian: 66"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 8258,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 33,
            "unit": "ms",
            "extra": "count: 2\nmax: 33\np95: 33\nmedian: 27.5"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2091,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 132,
            "unit": "ms",
            "extra": "count: 11\nmax: 132\np95: 132\nmedian: 28"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 48164,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 18588,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 2\nmax: 66\np95: 66\nmedian: 61.5"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 8120,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 4453,
            "unit": "ms",
            "extra": "count: 18\nmax: 4453\np95: 4453\nmedian: 33.5"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 171,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 4082,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 69,
            "unit": "ms",
            "extra": "count: 5\nmax: 69\np95: 69\nmedian: 55"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 19508,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 2\nmax: 43\np95: 43\nmedian: 42.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8217,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 4581,
            "unit": "ms",
            "extra": "count: 18\nmax: 4581\np95: 4581\nmedian: 37.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 166,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 4093,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 4\nmax: 54\np95: 54\nmedian: 43.5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38288322+imodeljs-admin@users.noreply.github.com",
            "name": "iTwin.js admin",
            "username": "imodeljs-admin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0aac3decaa5d378d6de7ce631ff941a353e813a4",
          "message": "Release packages (#1911)",
          "timestamp": "2026-12-08T13:09:32+02:00",
          "tree_id": "435e1519f607794ac962bc3922f4898e537c206a",
          "url": "https://github.com/iTwin/viewer-components-react/commit/0aac3decaa5d378d6de7ce631ff941a353e813a4"
        },
        "date": 1796730661526,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 614,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 3\nmax: 41\np95: 41\nmedian: 30"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 73438,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 1692,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 10\nmax: 72\np95: 72\nmedian: 31.5"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 1852,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 92,
            "unit": "ms",
            "extra": "count: 6\nmax: 92\np95: 92\nmedian: 30"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 229,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 72,
            "unit": "ms",
            "extra": "count: 3\nmax: 72\np95: 72\nmedian: 56"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 1846,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 27681,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 3\nmax: 40\np95: 40\nmedian: 33"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1304,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 87,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 1963,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 74,
            "unit": "ms",
            "extra": "count: 1\nmax: 74\np95: 74\nmedian: 74"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 356,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 28,
            "unit": "ms",
            "extra": "count: 1\nmax: 28\np95: 28\nmedian: 28"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1252,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1252,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 35,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 1685,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 4\nmax: 57\np95: 57\nmedian: 30.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 32828,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 2\nmax: 40\np95: 40\nmedian: 30.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 1667,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 4692,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 16\nmax: 65\np95: 65\nmedian: 32.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 33096,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 4\nmax: 45\np95: 45\nmedian: 30"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 1962,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 22,
            "unit": "ms",
            "extra": "count: 1\nmax: 22\np95: 22\nmedian: 22"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 6071,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 19\nmax: 65\np95: 65\nmedian: 32"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 837,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 74,
            "unit": "ms",
            "extra": "count: 6\nmax: 74\np95: 74\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 3639,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 6\nmax: 30\np95: 30\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 3607,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 1\nmax: 26\np95: 26\nmedian: 26"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1037,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 326,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 988,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 74772,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 4\nmax: 25\np95: 25\nmedian: 22.5"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 4847,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 86,
            "unit": "ms",
            "extra": "count: 9\nmax: 86\np95: 86\nmedian: 33"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 788,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 83,
            "unit": "ms",
            "extra": "count: 3\nmax: 83\np95: 83\nmedian: 40"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 4483,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 76022,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 2\nmax: 26\np95: 26\nmedian: 25"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 5404,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 209,
            "unit": "ms",
            "extra": "count: 10\nmax: 209\np95: 209\nmedian: 37.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 811,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 3\nmax: 58\np95: 58\nmedian: 54"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 6399,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 1\nmax: 26\np95: 26\nmedian: 26"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 1433,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 76,
            "unit": "ms",
            "extra": "count: 3\nmax: 76\np95: 76\nmedian: 44"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 39581,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 10830,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 31,
            "unit": "ms",
            "extra": "count: 1\nmax: 31\np95: 31\nmedian: 31"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 4991,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 2324,
            "unit": "ms",
            "extra": "count: 9\nmax: 2324\np95: 2324\nmedian: 26"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 121,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 2745,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 4\nmax: 58\np95: 58\nmedian: 43.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 11421,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 4758,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 2000,
            "unit": "ms",
            "extra": "count: 10\nmax: 2000\np95: 2000\nmedian: 31.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 110,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 2660,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 3\nmax: 60\np95: 60\nmedian: 50"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100586436+JonasDov@users.noreply.github.com",
            "name": "JonasDov",
            "username": "JonasDov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88d405ec473a0c143b21a48765e8eb954e061d58",
          "message": "[Tree widget]: don't show hidden classes in imodel content and external sources trees (#1919)\n\n* [Tree widget]: don't show hidden classes in imodel content and external sources trees\n\n* screenshot\n\n* `isContentModel` change to function\n\n* rename to informationContentQueryProps",
          "timestamp": "2026-12-17T16:17:39+02:00",
          "tree_id": "26096d25336a8025554ba0f9093dadeaff9cf7e8",
          "url": "https://github.com/iTwin/viewer-components-react/commit/88d405ec473a0c143b21a48765e8eb954e061d58"
        },
        "date": 1797520218784,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 856,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 2\nmax: 64\np95: 64\nmedian: 43"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 85778,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 3\nmax: 35\np95: 35\nmedian: 27"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2743,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 80,
            "unit": "ms",
            "extra": "count: 16\nmax: 80\np95: 80\nmedian: 35.5"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2498,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 119,
            "unit": "ms",
            "extra": "count: 10\nmax: 119\np95: 119\nmedian: 39"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 314,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 97,
            "unit": "ms",
            "extra": "count: 3\nmax: 97\np95: 97\nmedian: 72"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2539,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 33629,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 76,
            "unit": "ms",
            "extra": "count: 5\nmax: 76\np95: 76\nmedian: 51"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1487,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 132,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 1\nmax: 29\np95: 29\nmedian: 29"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 2289,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 493,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 44,
            "unit": "ms",
            "extra": "count: 4\nmax: 44\np95: 44\nmedian: 31.5"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1578,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1531,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 39,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 2283,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 69,
            "unit": "ms",
            "extra": "count: 6\nmax: 69\np95: 69\nmedian: 49.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 43589,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 5\nmax: 51\np95: 51\nmedian: 42"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 2248,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 40,
            "unit": "ms",
            "extra": "count: 2\nmax: 40\np95: 40\nmedian: 33.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 5689,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 14\nmax: 65\np95: 65\nmedian: 30"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 44119,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 5\nmax: 53\np95: 53\nmedian: 38"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2369,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 1\nmax: 46\np95: 46\nmedian: 46"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 7621,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 60,
            "unit": "ms",
            "extra": "count: 22\nmax: 141\np95: 60\nmedian: 31.5"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 1087,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 62,
            "unit": "ms",
            "extra": "count: 8\nmax: 62\np95: 62\nmedian: 29.5"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 5644,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 12\nmax: 54\np95: 54\nmedian: 26.5"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 5516,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 45,
            "unit": "ms",
            "extra": "count: 9\nmax: 45\np95: 45\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1247,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 4\nmax: 29\np95: 29\nmedian: 26"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 355,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1105,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 33,
            "unit": "ms",
            "extra": "count: 1\nmax: 33\np95: 33\nmedian: 33"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 89483,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 7\nmax: 41\np95: 41\nmedian: 36"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 6442,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 112,
            "unit": "ms",
            "extra": "count: 16\nmax: 112\np95: 112\nmedian: 36.5"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 1027,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 80,
            "unit": "ms",
            "extra": "count: 4\nmax: 80\np95: 80\nmedian: 56.5"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 5996,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 3\nmax: 41\np95: 41\nmedian: 25"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 91132,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 58,
            "unit": "ms",
            "extra": "count: 10\nmax: 58\np95: 58\nmedian: 42"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 7076,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 138,
            "unit": "ms",
            "extra": "count: 14\nmax: 138\np95: 138\nmedian: 36.5"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 1044,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 91,
            "unit": "ms",
            "extra": "count: 3\nmax: 91\np95: 91\nmedian: 62"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 8430,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 41,
            "unit": "ms",
            "extra": "count: 2\nmax: 41\np95: 41\nmedian: 35"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2099,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 135,
            "unit": "ms",
            "extra": "count: 8\nmax: 135\np95: 135\nmedian: 31.5"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 47928,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 2\nmax: 26\np95: 26\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 18073,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 49,
            "unit": "ms",
            "extra": "count: 3\nmax: 49\np95: 49\nmedian: 46"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 7806,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 4135,
            "unit": "ms",
            "extra": "count: 17\nmax: 4135\np95: 4135\nmedian: 36"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 180,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 2\nmax: 25\np95: 25\nmedian: 24.5"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 3836,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 70,
            "unit": "ms",
            "extra": "count: 4\nmax: 70\np95: 70\nmedian: 51.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 18770,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 32,
            "unit": "ms",
            "extra": "count: 3\nmax: 32\np95: 32\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8472,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 4961,
            "unit": "ms",
            "extra": "count: 15\nmax: 4961\np95: 4961\nmedian: 38"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 166,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 2\nmax: 25\np95: 25\nmedian: 24"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 3922,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 59,
            "unit": "ms",
            "extra": "count: 7\nmax: 59\np95: 59\nmedian: 27"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "43886789+MartynasStrazdas@users.noreply.github.com",
            "name": "Martynas",
            "username": "MartynasStrazdas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4d87bb9d7aa4a29f72aca63bc41b59cd372c6cb",
          "message": "update deps (#1921)",
          "timestamp": "2026-12-29T15:16:47Z",
          "tree_id": "ffdfac071077d4a0f48893c8028b3d76f8fc5165",
          "url": "https://github.com/iTwin/viewer-components-react/commit/e4d87bb9d7aa4a29f72aca63bc41b59cd372c6cb"
        },
        "date": 1798560566938,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "models tree 50k 3D elements search > get search paths",
            "value": 824,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > get search paths (P95 of main thread blocks)",
            "value": 54,
            "unit": "ms",
            "extra": "count: 2\nmax: 54\np95: 54\nmedian: 46"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths",
            "value": 85808,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 35,
            "unit": "ms",
            "extra": "count: 2\nmax: 35\np95: 35\nmedian: 29"
          },
          {
            "name": "models tree 50k categories > collect nodes",
            "value": 2670,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 84,
            "unit": "ms",
            "extra": "count: 12\nmax: 84\np95: 84\nmedian: 37"
          },
          {
            "name": "models tree 50k categories > validate initial visibility",
            "value": 2243,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 143,
            "unit": "ms",
            "extra": "count: 7\nmax: 143\np95: 143\nmedian: 33"
          },
          {
            "name": "models tree 50k categories > change visibility",
            "value": 278,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 71,
            "unit": "ms",
            "extra": "count: 4\nmax: 71\np95: 71\nmedian: 50.5"
          },
          {
            "name": "models tree 50k categories > validate changed visibility",
            "value": 2702,
            "unit": "ms"
          },
          {
            "name": "models tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 57,
            "unit": "ms",
            "extra": "count: 4\nmax: 57\np95: 57\nmedian: 27"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes",
            "value": 33661,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > collect nodes (P95 of main thread blocks)",
            "value": 65,
            "unit": "ms",
            "extra": "count: 4\nmax: 65\np95: 65\nmedian: 38"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility",
            "value": 1452,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility",
            "value": 141,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change model visibility (P95 of main thread blocks)",
            "value": 29,
            "unit": "ms",
            "extra": "count: 1\nmax: 29\np95: 29\nmedian: 29"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility",
            "value": 2247,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed model visibility (P95 of main thread blocks)",
            "value": 24,
            "unit": "ms",
            "extra": "count: 1\nmax: 24\np95: 24\nmedian: 24"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility",
            "value": 475,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change category node visibility (P95 of main thread blocks)",
            "value": 37,
            "unit": "ms",
            "extra": "count: 3\nmax: 37\np95: 37\nmedian: 23"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility",
            "value": 1759,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed category visibility (P95 of main thread blocks)",
            "value": 111,
            "unit": "ms",
            "extra": "count: 2\nmax: 111\np95: 111\nmedian: 69"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override",
            "value": 1545,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate per-model category override (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility",
            "value": 43,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > change element visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility",
            "value": 2302,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D elements > validate changed element visibility (P95 of main thread blocks)",
            "value": 51,
            "unit": "ms",
            "extra": "count: 5\nmax: 51\np95: 51\nmedian: 45"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes",
            "value": 43955,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > collect nodes (P95 of main thread blocks)",
            "value": 78,
            "unit": "ms",
            "extra": "count: 5\nmax: 78\np95: 78\nmedian: 52"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility",
            "value": 2090,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate initial visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility",
            "value": 51,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility",
            "value": 5627,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories > validate changed visibility (P95 of main thread blocks)",
            "value": 100,
            "unit": "ms",
            "extra": "count: 16\nmax: 100\np95: 100\nmedian: 30"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes",
            "value": 44443,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 7\nmax: 64\np95: 64\nmedian: 41"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility",
            "value": 2472,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 121,
            "unit": "ms",
            "extra": "count: 2\nmax: 121\np95: 121\nmedian: 78.5"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility",
            "value": 50,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility",
            "value": 7112,
            "unit": "ms"
          },
          {
            "name": "models tree 50k 3D child elements with different categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 90,
            "unit": "ms",
            "extra": "count: 16\nmax: 90\np95: 90\nmedian: 28.5"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths",
            "value": 1068,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > get search paths (P95 of main thread blocks)",
            "value": 66,
            "unit": "ms",
            "extra": "count: 7\nmax: 66\np95: 66\nmedian: 30"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths",
            "value": 5935,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 15\nmax: 64\np95: 64\nmedian: 29"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes",
            "value": 5702,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > collect nodes (P95 of main thread blocks)",
            "value": 53,
            "unit": "ms",
            "extra": "count: 10\nmax: 53\np95: 53\nmedian: 25.5"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility",
            "value": 1214,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate initial visibility (P95 of main thread blocks)",
            "value": 26,
            "unit": "ms",
            "extra": "count: 4\nmax: 26\np95: 26\nmedian: 23"
          },
          {
            "name": "categories tree 50k subCategories > change visibility",
            "value": 348,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > change visibility (P95 of main thread blocks)",
            "value": 23,
            "unit": "ms",
            "extra": "count: 1\nmax: 23\np95: 23\nmedian: 23"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility",
            "value": 1084,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k subCategories > validate changed visibility (P95 of main thread blocks)",
            "value": 27,
            "unit": "ms",
            "extra": "count: 1\nmax: 27\np95: 27\nmedian: 27"
          },
          {
            "name": "categories tree 50k categories > collect nodes",
            "value": 89039,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > collect nodes (P95 of main thread blocks)",
            "value": 43,
            "unit": "ms",
            "extra": "count: 9\nmax: 43\np95: 43\nmedian: 28"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility",
            "value": 6208,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate initial visibility (P95 of main thread blocks)",
            "value": 102,
            "unit": "ms",
            "extra": "count: 11\nmax: 102\np95: 102\nmedian: 34"
          },
          {
            "name": "categories tree 50k categories > change visibility",
            "value": 980,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > change visibility (P95 of main thread blocks)",
            "value": 87,
            "unit": "ms",
            "extra": "count: 3\nmax: 87\np95: 87\nmedian: 56"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility",
            "value": 6021,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories > validate changed visibility (P95 of main thread blocks)",
            "value": 34,
            "unit": "ms",
            "extra": "count: 2\nmax: 34\np95: 34\nmedian: 30"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes",
            "value": 90196,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 52,
            "unit": "ms",
            "extra": "count: 5\nmax: 52\np95: 52\nmedian: 39"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility",
            "value": 6914,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 223,
            "unit": "ms",
            "extra": "count: 13\nmax: 223\np95: 223\nmedian: 36"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility",
            "value": 980,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 80,
            "unit": "ms",
            "extra": "count: 3\nmax: 80\np95: 80\nmedian: 63"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility",
            "value": 8334,
            "unit": "ms"
          },
          {
            "name": "categories tree 50k categories and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 34,
            "unit": "ms",
            "extra": "count: 2\nmax: 34\np95: 34\nmedian: 28"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths",
            "value": 2077,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > get search paths (P95 of main thread blocks)",
            "value": 134,
            "unit": "ms",
            "extra": "count: 10\nmax: 134\np95: 134\nmedian: 30.5"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths",
            "value": 47625,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications search > load hierarchy from search paths (P95 of main thread blocks)",
            "value": 30,
            "unit": "ms",
            "extra": "count: 1\nmax: 30\np95: 30\nmedian: 30"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes",
            "value": 18295,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > collect nodes (P95 of main thread blocks)",
            "value": 61,
            "unit": "ms",
            "extra": "count: 2\nmax: 61\np95: 61\nmedian: 54"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility",
            "value": 7881,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate initial visibility (P95 of main thread blocks)",
            "value": 4286,
            "unit": "ms",
            "extra": "count: 14\nmax: 4286\np95: 4286\nmedian: 40.5"
          },
          {
            "name": "classifications tree 50k classifications > change visibility",
            "value": 160,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > change visibility (P95 of main thread blocks)",
            "value": 0,
            "unit": "ms",
            "extra": "count: 0\nmax: N/A\np95: N/A\nmedian: N/A"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility",
            "value": 4116,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications > validate changed visibility (P95 of main thread blocks)",
            "value": 137,
            "unit": "ms",
            "extra": "count: 6\nmax: 137\np95: 137\nmedian: 56.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes",
            "value": 18922,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > collect nodes (P95 of main thread blocks)",
            "value": 46,
            "unit": "ms",
            "extra": "count: 2\nmax: 46\np95: 46\nmedian: 44.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility",
            "value": 8089,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate initial visibility (P95 of main thread blocks)",
            "value": 4362,
            "unit": "ms",
            "extra": "count: 18\nmax: 4362\np95: 4362\nmedian: 36.5"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility",
            "value": 154,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > change visibility (P95 of main thread blocks)",
            "value": 25,
            "unit": "ms",
            "extra": "count: 1\nmax: 25\np95: 25\nmedian: 25"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility",
            "value": 4045,
            "unit": "ms"
          },
          {
            "name": "classifications tree 50k classifications and excluded classes > validate changed visibility (P95 of main thread blocks)",
            "value": 64,
            "unit": "ms",
            "extra": "count: 7\nmax: 64\np95: 64\nmedian: 33"
          }
        ]
      }
    ]
  }
}