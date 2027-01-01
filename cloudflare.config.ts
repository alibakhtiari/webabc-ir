import { bindings, defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env, .env.example. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
  accountId: "ac07c7450925ccb475ebfc9ab75103e1",
  worker: {
    name: "webabc-ir",
    compatibilityDate: "2026-12-22",
    entrypoint: "worker.ts",
    assets: {
      notFoundHandling: "404-page",
      runWorkerFirst: true,
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
