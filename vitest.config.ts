// Automated checks (4 Dec 2026): `npm test`. Docs: https://vitest.dev/config/
// "#ui-dicts" resolves to the server dictionaries, as it does for Server Components and Server Actions in the app.
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "#ui-dicts": path.resolve(__dirname, "src/i18n/ui-dicts.server.ts"),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    setupFiles: ["tests/setup.ts"],
    // Each test file runs in its own process with its own temporary data folder (tests/setup.ts).
    pool: "forks",
    testTimeout: 30_000,
  },
});
