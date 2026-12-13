// Wires the page to the card: the card's own editor writes its settings,
// the traffic tab writes what happens on the made-up town's roads, the card
// redraws, and the YAML shows what the dashboard would store.
import { defineElements, createBackend, setIconsUrl } from "./hass.js";
import { defineMap, setFlow } from "./map.js";
import { buildTown, searchTown, firstEntries, TOWN_DEFAULTS } from "./town.js";
import WORDS from "./words.json";

const TAG = "tomtom-card";
const TYPE = `custom:${TAG}`;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// The page's words for this language, and the language Home Assistant
// speaks - the page's own to begin with.
const TEXT = JSON.parse($("#i18n").textContent);
let haLanguage = document.documentElement.lang || "en";

const settings = { ...TOWN_DEFAULTS };
let entries = firstEntries();
let updatedAt = Date.now();
let town = null;
// As the editor hands it over: changes only.
let config = { type: TYPE };
let card = null;
let editor = null;

const backend = createBackend({
  source: () => town,
  search: searchTown,
  settings,
  onRefresh: () => refresh(),
  onSave(name, places) {
    const id = `demo-${Date.now()}`;
    entries = [...entries, { id, slug: id.replace(/-/g, "_"), name, stops: places.map((p) => [p.latitude, p.longitude]), labels: places.map((p) => p.label) }];
    // The entry's first poll comes a moment after the entry.
    setTimeout(refresh, 400);
    return { entry_id: id };
  },
});
setFlow(() => town.flow());

function refresh() {
  updatedAt = Date.now();
  town = buildTown(settings, entries, haLanguage, updatedAt);
  if (card) card.hass = backend.hass();
  if (editor) editor.hass = backend.hass();
}

// ------------------------------------------------------------ the settings

function applyConfig(next, fromEditor) {
  config = { type: TYPE, ...next };
  if (card) card.setConfig(config);
  // Home Assistant hands every change back to the editor; so does the page.
  if (editor && !fromEditor) editor.setConfig(config);
  $("#yaml").textContent = toYaml(config);
  const layout = config.layout || "portrait";
  for (const input of $$("[data-preset]")) input.checked = input.value === layout;
  $("[data-card]").classList.toggle("is-wide", layout === "landscape");
}

function yamlValue(value, indent) {
  if (Array.isArray(value)) {
    if (!value.length) return " []";
    return value
      .map((item) =>
        item && typeof item === "object"
          ? `\n${indent}-${yamlValue(item, `${indent}  `).replace(/^\n\s*/, " ")}`
          : `\n${indent}- ${yamlScalar(item)}`,
      )
      .join("");
  }
  if (value && typeof value === "object") {
    return Object.entries(value)
      .map(([key, item]) => `\n${indent}${key}:${yamlValue(item, `${indent}  `)}`)
      .join("");
  }
  return ` ${yamlScalar(value)}`;
}

function yamlScalar(value) {
  if (typeof value !== "string") return String(value);
  const plain = /^[A-Za-z_/][\w ./:-]*$/.test(value) && !/^(true|false|null|yes|no|on|off)$/i.test(value) && !/: |\s$/.test(value);
  return plain ? value : JSON.stringify(value);
}

function toYaml(value) {
  return Object.entries(value)
    .filter(([, item]) => item !== undefined)
    .map(([key, item]) => `${key}:${yamlValue(item, "  ")}`)
    .join("\n");
}

// ------------------------------------------------------------ the editor

async function mountEditor() {
  const mount = $("[data-editor]");
  const Card = customElements.get(TAG);
  if (!mount || !Card.getConfigElement) return;
  // An editor writes its words once, when it is built - in Home Assistant
  // it is built anew every time the dialog opens. A new language builds a
  // new one here, open where the old one was.
  const before = editor;
  const next = await Card.getConfigElement();
  if (before) {
    next._openSuper = before._openSuper;
    next._activeTabs = before._activeTabs;
  }
  // In Home Assistant an upload goes to its image store. Here the picture
  // stays in the browser.
  next._uploadBackground = (setImage) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (file) setImage(URL.createObjectURL(file));
    });
    input.click();
  };
  next.hass = backend.hass();
  next.setConfig(config);
  next.addEventListener("config-changed", (event) => {
    event.stopPropagation();
    applyConfig(event.detail.config, true);
    next.setConfig(config);
  });
  editor = next;
  mount.replaceChildren(editor);
}

// The formats by the names the card gives them in Home Assistant's language.
function nameFormats() {
  const words = (WORDS[haLanguage] || WORDS.en).formats;
  for (const label of $$("[data-preset-name]")) label.textContent = words[label.dataset.presetName];
}

// Home Assistant turns the whole page for a language read from the right;
// here only the card and its editor are Home Assistant's.
function turn() {
  const dir = /^(ar|he)$/.test(haLanguage) ? "rtl" : "ltr";
  for (const mount of $$("[data-card], [data-editor]")) mount.dir = dir;
}

// ------------------------------------------------------------ the traffic

function syncTraffic() {
  for (const input of $$("[data-town]")) {
    const key = input.dataset.town;
    if (input.type === "radio") input.checked = input.value === String(settings[key]);
    else if (input.type === "checkbox") input.checked = settings[key];
    else input.value = settings[key];
  }
  $('[data-town-output="traffic"]').textContent = `${settings.traffic} %`;
  $("#scenario-hint").textContent = TEXT.hints[settings.scenario] || "";
}

// ------------------------------------------------------------ the page

async function start() {
  backend.setLanguage(haLanguage);
  turn();
  const base = document.documentElement.dataset.base;
  setIconsUrl(`${base}card/mdi-all.json`);
  defineElements();
  defineMap();
  town = buildTown(settings, entries, haLanguage, updatedAt);
  await import(/* @vite-ignore */ `${base}card/tomtom-card.js`);
  await customElements.whenDefined(TAG);

  card = document.createElement(TAG);
  card.setConfig(config);
  card.hass = backend.hass();
  $("[data-card]").replaceChildren(card);
  await mountEditor();
  nameFormats();

  document.addEventListener("input", (event) => {
    const input = event.target;
    if (!input.dataset) return;
    if ("preset" in input.dataset) {
      const { layout, type, ...rest } = config;
      if (input.checked) applyConfig(input.value === "portrait" ? rest : { layout: input.value, ...rest });
      return;
    }
    if (!input.dataset.town) return;
    if (input.type === "radio" && !input.checked) return;
    const key = input.dataset.town;
    settings[key] = input.type === "range" ? Number(input.value) : input.type === "checkbox" ? input.checked : input.value;
    syncTraffic();
    refresh();
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.tab) {
      $$("[data-tab]").forEach((item) => item.setAttribute("aria-selected", String(item === button)));
      $$("[data-panel]").forEach((panel) => (panel.hidden = panel.dataset.panel !== button.dataset.tab));
    } else if (button.id === "reset") {
      applyConfig({});
    } else if (button.id === "copy") {
      const done = () => {
        button.textContent = TEXT.copied;
        setTimeout(() => (button.textContent = TEXT.copy), 1600);
      };
      navigator.clipboard.writeText($("#yaml").textContent).then(done, () => {
        const range = document.createRange();
        range.selectNodeContents($("#yaml"));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
      });
    }
  });

  // The card reads light and dark from the page.
  document.addEventListener("themechange", () => {
    refresh();
  });

  $("#language").addEventListener("change", async (event) => {
    haLanguage = event.target.value;
    backend.setLanguage(haLanguage);
    turn();
    refresh();
    nameFormats();
    await mountEditor();
  });

  syncTraffic();
  applyConfig({});
  document.documentElement.classList.add("is-ready");
}

start();
