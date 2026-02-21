import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node",
  },
  resolve: {
    alias: {
      "cloudflare:workers": path.resolve(
        __dirname,
        "src/__tests__/mocks/cloudflare-workers.ts"
      ),
    },
  },
});
