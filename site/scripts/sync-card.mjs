// Copies the card the integration ships into the site, so the demo always
// runs the real one, and collects the MDI symbols it draws and the words
// the integration gives its reports.
import { copyFileSync, cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const repo = join(site, "..");
const integration = join(repo, "custom_components", "tomtom");
const out = join(site, "public", "card");
mkdirSync(out, { recursive: true });

const source = readFileSync(join(integration, "frontend", "tomtom-card.js"), "utf8");
writeFileSync(join(out, "tomtom-card.js"), source);
// The card's other languages and its logos, beside it as in Home Assistant.
for (const folder of ["lang", "brand"]) cpSync(join(integration, "frontend", folder), join(out, folder), { recursive: true });
copyFileSync(join(integration, "brand", "icon.png"), join(out, "logo.png"));

// What the integration calls each kind of report, per language: as a
// report's name, and as the editor lists the kinds. The names of the card's
// formats beside them, so the demo's buttons say what the editor says.
const words = {};
const inline = (key) => JSON.parse(`"${new RegExp(`^      ${key}: "((?:[^"\\\\]|\\\\.)*)"`, "m").exec(source)[1]}"`);
for (const file of readdirSync(join(integration, "translations"))) {
  const code = file.replace(/\.json$/, "");
  const selector = JSON.parse(readFileSync(join(integration, "translations", file), "utf8")).selector;
  const labels = join(repo, "tools", "i18n", code === "en" ? "src" : "out", `${code}.labels.json`);
  const card = code === "en" ? null : JSON.parse(readFileSync(join(integration, "frontend", "lang", file), "utf8"));
  const format = (key) => (card ? card[key] : inline(key));
  words[code] = {
    kinds: existsSync(labels) ? JSON.parse(readFileSync(labels, "utf8")).categories : selector.category.options,
    options: selector.category.options,
    formats: { portrait: format("layoutPortrait"), landscape: format("layoutLandscape"), minimal: format("layoutMinimal") },
  };
}
writeFileSync(join(site, "src", "demo", "words.json"), JSON.stringify(words));

// Every symbol the card and the integration name.
const constants = readFileSync(join(integration, "const.py"), "utf8");
const names = new Set(((source + constants).match(/mdi:[a-z0-9-]+/g) || []).map((n) => n.slice(4)));
const icons = {};
for (const name of [...names].sort()) {
  const file = join(site, "node_modules", "@mdi", "svg", "svg", `${name}.svg`);
  if (!existsSync(file)) continue;
  const path = readFileSync(file, "utf8").match(/ d="([^"]+)"/);
  if (path) icons[name] = path[1];
}
writeFileSync(join(site, "src", "demo", "mdi.json"), JSON.stringify(icons));

// The pictures the documentation shows: the repository's own. Animated
// ones are served as they are, the others go through Astro.
const pictures = join(site, "src", "assets", "docs");
const animated = join(site, "public", "docs");
mkdirSync(pictures, { recursive: true });
mkdirSync(animated, { recursive: true });
for (const file of readdirSync(join(repo, "docs"))) {
  if (/\.(jpe?g|png|webp|svg)$/i.test(file)) copyFileSync(join(repo, "docs", file), join(pictures, file));
  if (/\.gif$/i.test(file)) copyFileSync(join(repo, "docs", file), join(animated, file));
}

// The whole set, for the editor's symbol picker. The page fetches it only
// when a picker is opened or a symbol outside the small set is asked for.
const all = {};
const folder = join(site, "node_modules", "@mdi", "svg", "svg");
for (const file of readdirSync(folder).sort()) {
  if (!file.endsWith(".svg")) continue;
  const path = readFileSync(join(folder, file), "utf8").match(/ d="([^"]+)"/);
  if (path) all[file.slice(0, -4)] = path[1];
}
writeFileSync(join(out, "mdi-all.json"), JSON.stringify(all));
console.log(`card copied, ${Object.keys(words).length} languages, ${Object.keys(icons).length} symbols bundled, ${Object.keys(all).length} for the picker`);
