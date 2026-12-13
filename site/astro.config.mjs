import { defineConfig } from "astro/config";

// GitHub Pages serves a project site below /<repository>/.
export default defineConfig({
  site: "https://somansch.github.io",
  base: "/tomtom",
  trailingSlash: "always",
  // Astro's own toolbar of the development server; never part of the built site.
  devToolbar: { enabled: false },
  // English at the root, every other language below its code.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "de", "fr", "es", "it", "nl", "pl", "pt", "cs", "da", "et", "fi", "el", "hu", "id", "ja", "ko", "lt", "lv", "nb", "ro", "ru", "sk", "sv", "th", "tr", "ca", "zh-Hant", "ar", "he"],
    routing: { prefixDefaultLocale: false },
  },
});
