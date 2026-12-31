import path from "node:path";
import fs from "node:fs";
import {
  cleanBuildOutputDir,
  getWorkerBundleDir,
  readBuildOutput,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from "@cloudflare/build-output-utils";
import { SettingsSchema, WorkerConfigSchema } from "@cloudflare/config";
import rawConfig from "../cloudflare.config.ts";

const root = process.cwd();
const distDir = path.join(root, "dist");

if (!fs.existsSync(distDir)) {
  throw new Error(
    `Static build output not found at ${distDir}. Run astro build first.`,
  );
}

const config =
  typeof rawConfig === "function"
    ? await rawConfig({
        isPreview: process.env.CLOUDFLARE_PREVIEW_BUILD === "true",
      })
    : rawConfig;

const workerInput = config?.worker;
if (!workerInput) {
  throw new Error("cloudflare.config.ts must export a `worker` configuration.");
}

const entrypoint = workerInput.entrypoint;
if (!entrypoint) {
  throw new Error("cloudflare.config.ts must configure `worker.entrypoint`.");
}

const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"),
);
const isPreview = process.env.CLOUDFLARE_PREVIEW_BUILD === "true";

await cleanBuildOutputDir(root);

const bundleDir = getWorkerBundleDir(root);
fs.mkdirSync(bundleDir, { recursive: true });

const buildResult = await Bun.build({
  entrypoints: [path.resolve(root, entrypoint)],
  outdir: bundleDir,
  naming: "index.js",
  target: "browser",
  format: "esm",
  minify: true,
  conditions: ["workerd", "worker", "browser"],
});

if (!buildResult.success) {
  for (const log of buildResult.logs) {
    console.error(log);
  }
  throw new Error(`Failed to bundle Worker entrypoint ${entrypoint}`);
}

const settings = SettingsSchema.parse(config);
const workerConfig = WorkerConfigSchema.parse(workerInput);

await writeRootConfig({
  root,
  settings,
  buildContext: { isPreview },
  producer: {
    name: pkg.name ?? "webabc-ir",
    version: pkg.version ?? "0.0.0",
  },
});

await writeWorkerConfig({
  root,
  config: workerConfig,
  manifest: {
    type: "complete",
    mainModule: "index.js",
    modules: {
      "index.js": { type: "esm" },
    },
  },
});

await writeAssets({
  root,
  sourceDirectory: distDir,
});

// Verify the generated Build Output Specification tree can be read back cleanly.
const verified = await readBuildOutput(root);
const workerCount =
  verified.workers instanceof Map
    ? verified.workers.size
    : Array.isArray(verified.workers)
      ? verified.workers.length
      : Object.keys(verified.workers ?? {}).length;
const bundleBytes = fs.statSync(path.join(bundleDir, "index.js")).size;
console.log(
  `Generated .cloudflare/output/v1 (${workerCount} worker, ${bundleBytes} bytes bundle, assets from dist/).`,
);
