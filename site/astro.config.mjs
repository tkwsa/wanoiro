// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  // A single page with a few KB of CSS: inline it, as the old generated page did, to save a request
  build: { inlineStylesheets: "always" },
});
