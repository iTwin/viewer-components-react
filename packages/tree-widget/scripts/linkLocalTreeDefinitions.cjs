/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
/**
 * Overrides installed `@itwin/presentation-tree-definitions` with a local build from the presentation repo.
 *
 * Usage (from packages/tree-widget):
 *   node ./scripts/linkLocalTreeDefinitions.cjs [--watch] [--restore] [--source <path-to-tree-definitions-package>]
 *
 * Source defaults to `PRESENTATION_TREE_DEFINITIONS_PATH` env or `<repo>/../presentation2/packages/tree-definitions`.
 *
 * Only the package `lib` folder is replaced, so the local build keeps resolving its dependencies
 * (presentation-hierarchies, presentation-shared, core-*) from this repo - no duplicate package instances.
 * Original `lib` is moved to `lib.original` (files in pnpm's node_modules are hardlinked to the global store,
 * so they must never be overwritten in place) and can be brought back with `--restore`.
 */
const fs = require("fs");
const path = require("path");

const PACKAGE_NAME = "@itwin/presentation-tree-definitions";
const repoRoot = path.resolve(__dirname, "../../..");

const args = process.argv.slice(2);
const watch = args.includes("--watch");
const restore = args.includes("--restore");
const sourceArgIndex = args.indexOf("--source");
const sourcePackageDir = path.resolve(
  sourceArgIndex !== -1
    ? args[sourceArgIndex + 1]
    : (process.env.PRESENTATION_TREE_DEFINITIONS_PATH ?? path.join(repoRoot, "../presentation2/packages/tree-definitions")),
);
const sourceLib = path.join(sourcePackageDir, "lib");

const targets = findTargets();
if (targets.length === 0) {
  console.error(`No installed copies of ${PACKAGE_NAME} found. Run \`pnpm install\` first.`);
  process.exit(1);
}

if (restore) {
  targets.forEach(restoreTarget);
  process.exit(0);
}

if (!fs.existsSync(sourceLib)) {
  console.error(`Source lib not found: ${sourceLib}. Build it first (\`pnpm build\` in ${sourcePackageDir}).`);
  process.exit(1);
}

syncAll();

if (watch) {
  console.log(`Watching ${sourceLib} for changes...`);
  let timeout;
  fs.watch(sourceLib, { recursive: true }, () => {
    clearTimeout(timeout);
    timeout = setTimeout(syncAll, 300);
  });
}

function findTargets() {
  const consumers = [
    path.join(repoRoot, "packages/tree-widget"),
    // apps get tree-definitions through their injected tree-widget copy
    ...["test-viewer", "learning-snippets", "performance-tests"].map((app) => {
      const treeWidget = path.join(repoRoot, "apps", app, "node_modules/@itwin/tree-widget-react");
      return fs.existsSync(treeWidget) ? path.resolve(fs.realpathSync(treeWidget), "../../..") : undefined;
    }),
  ];
  const result = new Set();
  for (const consumer of consumers) {
    if (!consumer) {
      continue;
    }
    const installed = path.join(consumer, "node_modules", PACKAGE_NAME);
    if (fs.existsSync(installed)) {
      result.add(fs.realpathSync(installed));
    }
  }
  return [...result];
}

function syncAll() {
  for (const target of targets) {
    const targetLib = path.join(target, "lib");
    const backupLib = path.join(target, "lib.original");
    if (!fs.existsSync(backupLib)) {
      fs.renameSync(targetLib, backupLib);
    } else {
      fs.rmSync(targetLib, { recursive: true, force: true });
    }
    fs.cpSync(sourceLib, targetLib, { recursive: true });
    console.log(`[${new Date().toLocaleTimeString()}] Synced ${sourceLib} -> ${targetLib}`);
  }
}

function restoreTarget(target) {
  const targetLib = path.join(target, "lib");
  const backupLib = path.join(target, "lib.original");
  if (!fs.existsSync(backupLib)) {
    console.log(`Nothing to restore in ${target}`);
    return;
  }
  fs.rmSync(targetLib, { recursive: true, force: true });
  fs.renameSync(backupLib, targetLib);
  console.log(`Restored ${targetLib}`);
}
