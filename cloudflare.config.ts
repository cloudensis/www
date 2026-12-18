import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./app/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "cloudensis",
    entrypoint,
    compatibilityDate: "2026-12-08",
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    domains: [
      "cloudensis.com",
      // Serves Previews on pr-<number>.preview.cloudensis.com.
      { hostname: "preview.cloudensis.com", production: false, previews: true },
    ],
    workersDev: false,
    // Disables Version URLs, which also turns off workers.dev Preview URLs.
    previewUrls: false,
    env: {
      // Limits requests per client IP. The period can only be 10 or 60 seconds.
      RATE_LIMITER: bindings.rateLimit({
        namespace: "1005",
        simple: { limit: 60, period: 60 },
      }),
    },
    observability: {
      logs: {
        enabled: true,
        invocationLogs: true,
        persist: true,
      },
    },
  },
});
