import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://unfooled.prayag.me",
  build: { inlineStylesheets: "never" },
  devToolbar: { enabled: false },
});
