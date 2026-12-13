// A stand-in for the part of Home Assistant the card talks to: the
// elements it draws with, and a `hass` object that holds the made-up
// town's reports and answers the card's requests.
import bundled from "./mdi.json";
import HA_WORDS from "../i18n/ha-words.json";
import WORDS from "./words.json";

// The symbols the card itself names come with the page; the whole set is
// fetched the first time something else is asked for.
const icons = { ...bundled };
const waiting = new Set();
let allIcons = null;
let iconsUrl = "";

export function setIconsUrl(url) {
  iconsUrl = url;
}

export function loadAllIcons() {
  if (!allIcons) {
    allIcons = fetch(iconsUrl)
      .then((response) => response.json())
      .then((set) => {
        Object.assign(icons, set);
        for (const element of waiting) element._draw();
        waiting.clear();
        return icons;
      })
      .catch(() => icons);
  }
  return allIcons;
}

const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Home Assistant's own words for its action picker, read from its frontend.
let pickerLanguage = "en";
const haWords = () => HA_WORDS[pickerLanguage] || HA_WORDS.en;
const ACTION_FIELDS = {
  navigate: ["navigation_path", "navigation_path", "/lovelace/traffic"],
  url: ["url_path", "url_path", "https://example.com"],
  "perform-action": ["perform_action", "action", "light.turn_on"],
};

const SELECTOR_STYLE = `
  :host { display: block; position: relative; font: inherit; }
  .box {
    display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 12px; box-sizing: border-box;
    border-radius: 6px 6px 0 0; border-bottom: 1px solid var(--secondary-text-color, #727272);
    background: var(--input-fill-color, rgb(127 127 127 / 0.12)); color: var(--primary-text-color);
  }
  .box:focus-within { border-bottom: 2px solid var(--primary-color, #03a9f4); }
  .box + .box { margin-top: 8px; }
  input, select {
    flex: 1; min-width: 0; height: 46px; border: 0; outline: 0; background: none; color: inherit; font: inherit;
  }
  select option { color: #212121; background: #fff; }
  button.clear { border: 0; background: none; color: var(--secondary-text-color); cursor: pointer; font-size: 18px; line-height: 1; padding: 4px; }
  ha-icon { flex: none; color: var(--secondary-text-color); }
  .list {
    position: absolute; z-index: 50; left: 0; right: 0; top: 100%; max-height: 264px; overflow-y: auto; margin: 2px 0 0; padding: 4px 0;
    list-style: none; border-radius: 8px; background: var(--card-background-color, #fff); color: var(--primary-text-color);
    box-shadow: 0 4px 18px rgb(0 0 0 / 0.3);
  }
  .list li { display: flex; align-items: center; gap: 12px; padding: 7px 12px; cursor: pointer; font-size: 0.92em; }
  .list li:hover, .list li.is-active { background: rgb(127 127 127 / 0.16); }
  .list .none { cursor: default; color: var(--secondary-text-color); }
`;

// ---------------------------------------------------------------- elements

export function defineElements() {
  defineSelector();
  if (!customElements.get("ha-card")) {
    customElements.define(
      "ha-card",
      class extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: "open" }).innerHTML = `<style>
            :host {
              display: block;
              box-sizing: border-box;
              position: relative;
              background: var(--ha-card-background, var(--card-background-color, #fff));
              border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
              border-radius: var(--ha-card-border-radius, 12px);
              color: var(--primary-text-color);
              transition: background-color .25s, border-color .25s;
            }
          </style><slot></slot>`;
        }
      },
    );
  }
  if (!customElements.get("ha-icon")) {
    customElements.define(
      "ha-icon",
      class extends HTMLElement {
        static get observedAttributes() {
          return ["icon"];
        }
        constructor() {
          super();
          this.attachShadow({ mode: "open" });
        }
        set icon(value) {
          this._icon = value;
          this._draw();
        }
        get icon() {
          return this._icon;
        }
        attributeChangedCallback(_name, _old, value) {
          this._icon = value;
          this._draw();
        }
        connectedCallback() {
          this._draw();
        }
        disconnectedCallback() {
          waiting.delete(this);
        }
        _draw() {
          const name = String(this._icon || "").replace(/^mdi:/, "");
          const path = icons[name] || "";
          if (name && !path && this.isConnected) {
            // Not in the small set: wait for the whole one.
            waiting.add(this);
            loadAllIcons();
          }
          this.shadowRoot.innerHTML = `<style>
            :host { display: inline-flex; align-items: center; justify-content: center;
              width: var(--mdc-icon-size, 24px); height: var(--mdc-icon-size, 24px); vertical-align: middle; }
            svg { width: 100%; height: 100%; fill: currentColor; display: block; }
          </style><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
        }
      },
    );
  }
}

// Home Assistant's own picker, as far as the cards' editors use it: a symbol,
// a tap action, the integration's entries and an entity. It takes `selector` and `value` and answers with a
// "value-changed" event, as the real one does.
function defineSelector() {
  if (customElements.get("ha-selector")) return;
  customElements.define(
    "ha-selector",
    class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._value = undefined;
        this._selector = {};
      }
      set selector(selector) {
        this._selector = selector || {};
        this._build();
      }
      get selector() {
        return this._selector;
      }
      set value(value) {
        this._value = value;
        this._sync();
      }
      get value() {
        return this._value;
      }
      set hass(hass) {
        const had = this._hass;
        this._hass = hass;
        // The lists hold what Home Assistant has; a new entry is a new line.
        const key = (from) => from && Object.keys(from.devices).join();
        if (("device" in this._selector || "entity" in this._selector) && key(had) !== key(hass)) this._build();
      }
      connectedCallback() {
        this._build();
      }
      _emit(value) {
        this._value = value;
        this.dispatchEvent(new CustomEvent("value-changed", { detail: { value }, bubbles: true, composed: true }));
      }
      _build() {
        if (!this.isConnected) return;
        if ("icon" in this._selector) this._buildIcon();
        else if ("ui_action" in this._selector) this._buildAction();
        else if ("device" in this._selector) this._buildDevices();
        else if ("entity" in this._selector) this._buildEntity();
        else this.shadowRoot.innerHTML = "";
        this._sync();
      }
      _sync() {
        const root = this.shadowRoot;
        if ("device" in this._selector) {
          for (const input of root.querySelectorAll("input")) input.checked = (this._value || []).includes(input.value);
        } else if ("entity" in this._selector) {
          const select = root.querySelector("select");
          if (select) select.value = this._value || "";
        } else if ("icon" in this._selector) {
          const input = root.querySelector("input");
          if (!input) return;
          if (!input.matches(":focus")) input.value = this._value || "";
          root.querySelector("ha-icon").icon = this._value || "";
          root.querySelector(".clear").hidden = !this._value;
        } else if ("ui_action" in this._selector) {
          const select = root.querySelector("select.action");
          if (!select) return;
          const action = (this._value && this._value.action) || "";
          select.value = action;
          const field = ACTION_FIELDS[action];
          const row = root.querySelector(".extra");
          row.hidden = !field;
          if (field) {
            const input = row.querySelector("input");
            input.placeholder = field[2];
            input.setAttribute("aria-label", haWords()[field[1]]);
            if (!input.matches(":focus")) input.value = (this._value && this._value[field[0]]) || "";
          }
        }
      }
      // The integration's entries, each to be ticked.
      _buildDevices() {
        const devices = Object.values((this._hass && this._hass.devices) || {});
        this.shadowRoot.innerHTML = `<style>${SELECTOR_STYLE} label.box { cursor: pointer; } .box input[type] { flex: none; width: 18px; height: 18px; }</style>
          ${devices.map((device) => `<label class="box"><input type="checkbox" value="${escapeHtml(device.id)}">${escapeHtml(device.name)}</label>`).join("")}`;
        this.shadowRoot.addEventListener("change", (this._onDevices ||= () => {
          this._emit([...this.shadowRoot.querySelectorAll("input:checked")].map((input) => input.value));
        }));
      }
      _buildEntity() {
        const domains = [].concat((this._selector.entity && this._selector.entity.filter) || []).flatMap((filter) => filter.domain || []);
        const states = Object.values((this._hass && this._hass.states) || {}).filter((state) => domains.includes(state.entity_id.split(".")[0]));
        this.shadowRoot.innerHTML = `<style>${SELECTOR_STYLE}</style>
          <div class="box"><select><option value=""></option>${states
            .map((state) => `<option value="${state.entity_id}">${escapeHtml(state.attributes.friendly_name)}</option>`)
            .join("")}</select></div>`;
        const select = this.shadowRoot.querySelector("select");
        select.addEventListener("change", () => this._emit(select.value || undefined));
      }
      _buildIcon() {
        const root = this.shadowRoot;
        root.innerHTML = `<style>${SELECTOR_STYLE}</style>
          <div class="box">
            <ha-icon></ha-icon>
            <input type="text" autocomplete="off" spellcheck="false" placeholder="mdi:" aria-label="Icon">
            <button class="clear" type="button" aria-label="Clear" hidden>&times;</button>
          </div>
          <ul class="list" hidden></ul>`;
        const input = root.querySelector("input");
        const list = root.querySelector(".list");
        let open = false;
        const show = async () => {
          open = true;
          const set = await loadAllIcons();
          if (!open) return;
          const words = input.value.replace(/^mdi:/, "").toLowerCase().split(/[\s-]+/).filter(Boolean);
          const hits = [];
          for (const name of Object.keys(set)) {
            if (words.every((word) => name.includes(word))) hits.push(name);
            if (hits.length >= 80) break;
          }
          list.innerHTML = hits.length
            ? hits.map((name) => `<li data-name="${name}"><ha-icon icon="mdi:${name}"></ha-icon>mdi:${escapeHtml(name)}</li>`).join("")
            : '<li class="none">No matching icon</li>';
          list.hidden = false;
        };
        const close = () => {
          open = false;
          list.hidden = true;
        };
        input.addEventListener("focus", show);
        input.addEventListener("input", show);
        input.addEventListener("keydown", (event) => {
          if (event.key === "Escape") {
            close();
            input.blur();
          } else if (event.key === "Enter") {
            const first = list.querySelector("li[data-name]");
            if (first && !list.hidden) pick(first.dataset.name);
          }
        });
        input.addEventListener("blur", () => setTimeout(close, 150));
        const pick = (name) => {
          input.value = `mdi:${name}`;
          close();
          input.blur();
          this._emit(`mdi:${name}`);
          this._sync();
        };
        // mousedown, so the pick lands before the field loses the focus.
        list.addEventListener("mousedown", (event) => {
          const item = event.target.closest("li[data-name]");
          if (!item) return;
          event.preventDefault();
          pick(item.dataset.name);
        });
        root.querySelector(".clear").addEventListener("click", () => {
          input.value = "";
          this._emit(undefined);
          this._sync();
        });
      }
      _buildAction() {
        const root = this.shadowRoot;
        const words = haWords();
        const actions = (this._selector.ui_action && this._selector.ui_action.actions) || Object.keys(words.actions);
        root.innerHTML = `<style>${SELECTOR_STYLE}</style>
          <div class="box">
            <select class="action" aria-label="${escapeHtml(words.action)}">
              <option value="">${escapeHtml(words.actions.default)}</option>
              ${actions.map((action) => `<option value="${action}">${escapeHtml(words.actions[action] || action)}</option>`).join("")}
            </select>
          </div>
          <div class="box extra" hidden><input type="text" autocomplete="off" spellcheck="false"></div>`;
        const select = root.querySelector("select");
        const input = root.querySelector(".extra input");
        select.addEventListener("change", () => {
          this._emit(select.value ? { action: select.value } : undefined);
          this._sync();
        });
        input.addEventListener("change", () => {
          const field = ACTION_FIELDS[select.value];
          if (!field) return;
          const value = { action: select.value };
          if (input.value) value[field[0]] = input.value;
          this._emit(value);
        });
      }
    },
  );
}

// ---------------------------------------------------------------- hass

// `source()` returns the town as it stands right now; `onRefresh` fetches
// it anew, and `onSave` makes an entry of a planned route.
export function createBackend({ source, search, settings, onRefresh, onSave }) {
  let language = "en";
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const noAnswer = { code: "tomtom", message: "503" };
  const stopOf = (place) => [place.latitude, place.longitude];

  async function ask(message) {
    const town = source();
    switch (message.type) {
      case "tomtom/flow":
        return {
          template: "/demo/{entry}/flow/{style}/{z}/{x}/{y}.png",
          default_style: "relative0",
          default_start: "zone.home",
          sources: ["blitzer", "lufop"].filter((key) => settings[key]),
          kinds: town.kinds,
        };
      case "tomtom/route":
        return town.route(message.config_entry_id);
      case "tomtom/search":
        return { results: search(message.text) };
      case "tomtom/plan": {
        await wait(500);
        const route = settings.scenario === "failed" ? null : town.plan(message.points.map(stopOf));
        if (!route) throw noAnswer;
        return route;
      }
      case "tomtom/save_route":
        return onSave(message.name, [message.start, ...message.vias, message.destination]);
      case "frontend/get_translations": {
        const options = (WORDS[message.language] || WORDS.en).options;
        return { resources: Object.fromEntries(Object.entries(options).map(([key, text]) => [`component.tomtom.selector.category.options.${key}`, text])) };
      }
      default:
        throw { code: "unknown_command", message: "demo" };
    }
  }

  function hass() {
    const town = source();
    return {
      states: town.states,
      entities: town.entities,
      devices: town.devices,
      areas: {},
      language,
      selectedLanguage: language,
      locale: { language, number_format: "language", time_format: "language", date_format: "language", time_zone: "local" },
      config: {
        language,
        version: "2026.12.0",
        time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        unit_system: { length: town.unit },
      },
      themes: { darkMode: document.documentElement.dataset.theme === "dark" },
      user: { id: "demo", name: "Demo", is_admin: true },
      localize: () => "",
      callService: async (domain, service) => {
        if (domain !== "tomtom" || service !== "refresh") return;
        await wait(600);
        onRefresh();
      },
      callWS: ask,
      connection: { connected: true, subscribeMessage: async () => () => {}, subscribeEvents: async () => () => {}, sendMessagePromise: ask, addEventListener() {}, removeEventListener() {} },
    };
  }

  return {
    hass,
    setLanguage(code) {
      language = code;
      pickerLanguage = code;
    },
  };
}
