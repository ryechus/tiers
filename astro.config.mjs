// @ts-check
import { defineConfig } from "astro/config";

var assetsPrefix;
if (import.meta.env.MODE === "production") {
  assetsPrefix = "https://ryechus.github.io/tiers";
}

// https://astro.build/config
export default defineConfig({
  build: {
    assetsPrefix: assetsPrefix,
  },
});
