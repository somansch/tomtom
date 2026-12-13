// What makes this site the site of one integration. The layouts, the
// stylesheet and the pages' routes are the same in every repository; a new
// integration changes this file, the language files and the content folder.
export const SITE = {
  name: "TomTom",
  domain: "tomtom",
  repo: "https://github.com/somansch/tomtom",
  marketplace:
    "https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration",
  coffee: "https://buymeacoffee.com/ou4lgpvlju",
  // The page with all of somansch's integrations.
  hub: "https://somansch.github.io/",
  // The landing page's live demo. false: a site without one.
  demo: true,
};

// The documentation's side bar: fixed groups, in this order. A group
// without pages is not shown. Each entry is a file of that name in
// src/content/docs/<language>/; "overview" is the documentation's first page.
export const SIDEBAR = [
  { group: "start", pages: ["overview", "api-key", "installation", "setup", "moving"] },
  { group: "features", pages: ["area", "route", "kinds", "data-sources", "coverage", "quota"] },
  { group: "entities", pages: ["entities"] },
  { group: "automations", pages: ["blueprint", "automations"] },
  { group: "card", pages: ["card", "card-planner", "card-traffic", "card-editor", "card-yaml", "map-card"] },
  { group: "help", pages: ["help"] },
];
