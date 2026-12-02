import { defineConfig } from "astro/config";

import { buildMachinePages } from "./scripts/machine-pages.mjs";

export default defineConfig({
  integrations: [{ name: "machine-pages", hooks: { "astro:build:done": buildMachinePages } }],
  i18n: {
    defaultLocale: "en",
    locales: [
      "en",
      "de",
      "es",
      "fr",
      "it",
      "ja",
      "ko",
      "pt",
      "th",
      "tr",
      "vi",
      "id",
      "zh-Hans",
    ],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
