// A stand-in for Home Assistant's map card, with the parts of it the TomTom
// card reaches for. The map itself is drawn here, from the made-up town: no
// tiles are fetched, from nobody.
import * as Leaflet from "leaflet";
import LEAFLET_CSS from "leaflet/dist/leaflet.css?inline";
import { ROAD_LINES, WATER, PARKS, QUARTERS, PLACES, smooth, toLatLon } from "./town.js";

const COLORS = {
  light: {
    land: "#f3f1ec", water: "#b9d9e8", park: "#d5e8c8", small: "#ffffff", edge: "#d5d0c6", street: "#ffffff", main: "#fff3c9", motorway: "#f6c877",
    ink: "#4b5563", halo: "#ffffff", shield: "#2f6fb3",
  },
  dark: {
    land: "#22262b", water: "#17303d", park: "#243329", small: "#30363d", edge: "#15181b", street: "#3a4149", main: "#4a515a", motorway: "#6b6250",
    ink: "#c3cad2", halo: "#15181b", shield: "#2f6fb3",
  },
};
const WIDTH = { street: 4, main: 6, motorway: 8 };

// How traffic moves, in the colours of TomTom's styles.
const heat = (ratio) => (ratio < 0.25 ? "#7f1d1d" : ratio < 0.45 ? "#dc2626" : ratio < 0.65 ? "#f97316" : ratio < 0.8 ? "#facc15" : "#22c55e");
function flowColor(piece, style) {
  if (piece.closed) return "#616161";
  if (style === "absolute") return piece.speed < 15 ? "#7f1d1d" : piece.speed < 30 ? "#dc2626" : piece.speed < 45 ? "#f97316" : piece.speed < 70 ? "#facc15" : "#22c55e";
  const color = heat(piece.ratio);
  // TomTom's default and its delay style leave the free roads out.
  if (/^relative(0|-delay)/.test(style) && color === "#22c55e") return null;
  return color;
}

let flowNow = () => [];
export function setFlow(source) {
  flowNow = source;
}

// The card lays TomTom's tiles over the map with Leaflet's tile layer. Here
// that layer is drawn from the town's own traffic instead.
const FlowLayer = Leaflet.Layer.extend({
  initialize(url, options) {
    this._url = url;
    this._opacity = options.opacity;
  },
  onAdd(map) {
    if (!map.getPane("flow")) {
      map.createPane("flow").style.zIndex = 250;
      map.getPane("flow").style.pointerEvents = "none";
    }
    this._group = Leaflet.layerGroup().addTo(map);
    this._renderer = Leaflet.canvas({ pane: "flow", padding: 0.5 });
    this._draw();
  },
  onRemove() {
    this._group.remove();
    this._renderer.remove();
  },
  _draw() {
    if (!this._group) return;
    this._group.clearLayers();
    const style = (/\/flow\/([^/?]+)/.exec(this._url) || [])[1];
    for (const piece of flowNow()) {
      const color = flowColor(piece, style);
      if (!color) continue;
      Leaflet.polyline(piece.points, { renderer: this._renderer, pane: "flow", color, weight: WIDTH[piece.kind] - 2, opacity: this._opacity, interactive: false }).addTo(this._group);
    }
  },
  setOpacity(opacity) {
    this._opacity = opacity;
    this._draw();
  },
  setUrl(url) {
    this._url = url;
    this._draw();
  },
});
// Leaflet as the card sees it: its own, with that one layer exchanged.
const L = { ...Leaflet, tileLayer: (url, options) => new FlowLayer(url, options) };

const MAP_CSS = `
  :host { display: block; height: 100%; }
  #map { height: 100%; font: inherit; }
  .leaflet-container { font: 12px/1.4 Roboto, sans-serif; }
  .place { white-space: nowrap; transform: translate(-50%, -50%); width: max-content; font: 500 12px/1 Roboto, sans-serif; }
  .shield { transform: translate(-50%, -50%); width: max-content; padding: 2px 4px; border-radius: 3px; color: #fff; font: 700 10px/1 Roboto, sans-serif; }
  .zoom-far .place, .zoom-far .shield.main { display: none; }
  .leaflet-div-icon { border: 0; background: none; }
  .cluster-marker { display: flex; flex-direction: column; align-items: center; width: max-content; cursor: pointer; }
  .cluster-bubble { display: flex; align-items: center; padding: 4px 6px; border-radius: 18px; box-shadow: 0 1px 6px rgb(0 0 0 / 0.35); }
  .cluster-bubble ha-entity-marker { zoom: 0.6; }
  .cluster-bubble .more { padding: 0 4px; }
  .cluster-bubble-tail { width: 10px; height: 7px; }
`;

class EntityMarker extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `<style>
      .marker { display: flex; align-items: center; justify-content: center; box-sizing: border-box; width: 48px; height: 48px; border-radius: 50%;
        border: 1px solid var(--primary-color); background: var(--card-background-color); font-size: 14px; }
    </style><div class="marker"></div>`;
  }
  set label(text) {
    this.shadowRoot.querySelector(".marker").textContent = text;
  }
}

class DemoMap extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `<style>${LEAFLET_CSS}</style><style>${MAP_CSS}</style><div id="map"></div>`;
    this._markers = [];
    this.Leaflet = L;
  }
  connectedCallback() {
    if (this.leafletMap) return;
    const box = this.shadowRoot.getElementById("map");
    const map = Leaflet.map(box, { zoomControl: true, minZoom: 9, maxZoom: 16, zoomSnap: 0.25, maxBounds: [toLatLon([-16, -12]), toLatLon([16, 12])], fadeAnimation: false });
    map.attributionControl.setPrefix(false).addAttribution('Invented town · <a href="https://leafletjs.com">Leaflet</a>');
    map.setView(toLatLon([0, 0]), 12);
    map.on("zoomend", () => {
      box.classList.toggle("zoom-far", map.getZoom() < 12);
      this._drawMarkers();
    });
    this.leafletMap = map;
    this._size = new ResizeObserver(() => {
      if (!this.isConnected || !box.clientWidth) return;
      const before = this._sized;
      this._sized = true;
      map.invalidateSize({ animate: false });
      if (!before && this._fitWanted) this._fitMarkers();
    });
    this._size.observe(box);
    this._paint();
    this._drawMarkers();
  }
  set dark(dark) {
    if (this._dark === dark) return;
    this._dark = dark;
    if (this.leafletMap) this._paint();
  }
  // The town: water, parks, streets and names.
  _paint() {
    const map = this.leafletMap;
    const c = COLORS[this._dark ? "dark" : "light"];
    this.shadowRoot.getElementById("map").style.background = c.land;
    if (this._base) this._base.remove();
    if (!map.getPane("ground")) {
      map.createPane("ground").style.zIndex = 200;
      map.createPane("names").style.zIndex = 450;
      map.getPane("names").style.pointerEvents = "none";
    }
    const renderer = (this._ground ||= Leaflet.canvas({ pane: "ground", padding: 0.5 }));
    const base = (this._base = Leaflet.layerGroup().addTo(map));
    const look = { renderer, pane: "ground", interactive: false };
    const line = (points, color, weight) => Leaflet.polyline(points.map(toLatLon), { ...look, color, weight }).addTo(base);
    const area = (points, color) => Leaflet.polygon(smooth([...points, points[0]]).map(toLatLon), { ...look, stroke: false, fillColor: color, fillOpacity: 1 }).addTo(base);
    for (const park of PARKS) area(park, c.park);
    for (const [[x, y], radius, turn] of QUARTERS) {
      for (let d = -radius + 0.15; d < radius; d += 0.3) {
        const half = Math.sqrt(radius ** 2 - d ** 2);
        for (const angle of [turn, turn + Math.PI / 2]) {
          const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
          line([[x - uy * d - ux * half, y + ux * d - uy * half], [x - uy * d + ux * half, y + ux * d + uy * half]], c.small, 1.5);
        }
      }
    }
    line(smooth(WATER.river), c.water, 9);
    area(WATER.bay, c.water);
    for (const kind of ["street", "main", "motorway"]) {
      for (const road of ROAD_LINES.filter((r) => r.kind === kind)) line(road.line, c.edge, WIDTH[kind] + 2);
      for (const road of ROAD_LINES.filter((r) => r.kind === kind)) line(road.line, c[kind], WIDTH[kind]);
    }
    const write = (at, html) => Leaflet.marker(toLatLon(at), { pane: "names", interactive: false, icon: Leaflet.divIcon({ className: "", iconSize: [0, 0], html }) }).addTo(base);
    const halo = ["1px 0", "-1px 0", "0 1px", "0 -1px"].map((o) => `${o} 1px ${c.halo}`).join(", ");
    for (const [name, at] of PLACES) write(at, `<div class="place" style="color:${c.ink};text-shadow:${halo}">${name}</div>`);
    for (const road of ROAD_LINES) {
      if (road.ref) write(road.line[Math.round(road.line.length * 0.43)], `<div class="shield ${road.kind}" style="background:${c.shield}">${road.ref}</div>`);
    }
  }
  setMarkers(markers, cluster, fit) {
    this._markers = markers;
    this._cluster = cluster;
    this._fitWanted = fit;
    if (!this.leafletMap) return;
    if (fit && this._sized) this._fitMarkers();
    this._drawMarkers();
  }
  _fitMarkers() {
    this._fitWanted = false;
    if (!this._markers.length) return;
    this.leafletMap.fitBounds(Leaflet.latLngBounds(this._markers.map((m) => m.at)).pad(0.2), { animate: false, maxZoom: 14 });
  }
  _drawMarkers() {
    const map = this.leafletMap;
    if (!map) return;
    const element = (marker) => {
      const el = document.createElement("ha-entity-marker");
      el.entityId = marker.id;
      el.setAttribute("entity-id", marker.id);
      el.label = marker.initials;
      return el;
    };
    // Reports closer than a symbol stand together, as Home Assistant's map
    // gathers them; a click zooms in until they part.
    const groups = [];
    for (const marker of this._markers) {
      const at = map.project(marker.at);
      const near = this._cluster && map.getZoom() < map.getMaxZoom() && groups.find((g) => g.at.distanceTo(at) < 28);
      if (near) near.items.push(marker);
      else groups.push({ at, items: [marker] });
    }
    if (this._drawn) this._drawn.remove();
    this._drawn = Leaflet.layerGroup().addTo(map);
    for (const { items } of groups) {
      let icon;
      if (items.length === 1) {
        icon = Leaflet.divIcon({ className: "", iconSize: [48, 48], iconAnchor: [24, 65], html: element(items[0]) });
      } else {
        const el = document.createElement("div");
        el.className = "cluster-marker";
        el.setAttribute("role", "button");
        el.innerHTML = '<div class="cluster-bubble"></div><div class="cluster-bubble-tail"></div>';
        for (const item of items.slice(0, 3)) el.firstChild.append(element(item));
        if (items.length > 3) el.firstChild.insertAdjacentHTML("beforeend", `<span class="more">+${items.length - 3}</span>`);
        // The box above its point by the tail and nine pixels more.
        const width = Math.min(items.length, 3) * 29 + 12 + (items.length > 3 ? 26 : 0);
        icon = Leaflet.divIcon({ className: "", iconSize: [width, 44], iconAnchor: [width / 2, 53], html: el });
      }
      const centre = Leaflet.latLngBounds(items.map((m) => m.at)).getCenter();
      const marker = Leaflet.marker(items.length === 1 ? items[0].at : centre, { icon }).addTo(this._drawn);
      if (items.length > 1) marker.on("click", () => map.fitBounds(Leaflet.latLngBounds(items.map((m) => m.at)).pad(0.5), { maxZoom: Math.min(16, map.getZoom() + 2) }));
    }
  }
}

// The map card around it: entities as markers, a ratio, a theme.
class DemoMapCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `<style>
      :host { display: block; height: 100%; }
      ha-card { height: 100%; overflow: hidden; }
      #root { position: relative; height: 100%; box-sizing: border-box; }
      ha-map { position: absolute; inset: 0; z-index: 0; }
    </style><ha-card><div id="root"><ha-map></ha-map></div></ha-card>`;
    this.updateComplete = Promise.resolve(true);
  }
  setConfig(config) {
    this._config = config;
    const ratio = /^([\d.]+)\s*[:x/]\s*([\d.]+)$/.exec(config.aspect_ratio || "");
    const percent = /^([\d.]+)%$/.exec(config.aspect_ratio || "");
    const root = this.shadowRoot.getElementById("root");
    root.style.paddingBottom = ratio ? `${(100 * ratio[2]) / ratio[1]}%` : percent ? `${percent[1]}%` : "100%";
    root.style.height = config.aspect_ratio ? "0" : "100%";
    this._key = undefined;
    this._update();
  }
  set hass(hass) {
    this._hass = hass;
    this._update();
  }
  _update() {
    if (!this._hass || !this._config) return;
    const map = this.shadowRoot.querySelector("ha-map");
    const mode = this._config.theme_mode;
    map.dark = mode ? mode === "dark" : this._hass.themes.darkMode;
    const markers = (this._config.entities || [])
      .map((id) => this._hass.states[id])
      .filter(Boolean)
      .map((state) => ({
        id: state.entity_id,
        at: [state.attributes.latitude, state.attributes.longitude],
        initials: String(state.attributes.friendly_name || "").split(" ").map((part) => part[0]).join("").slice(0, 3),
      }));
    const key = JSON.stringify([markers, this._config.cluster]);
    if (key === this._key) return;
    this._key = key;
    map.setMarkers(markers, this._config.cluster !== false, !!this._config.auto_fit);
  }
}

export function defineMap() {
  if (customElements.get("ha-map")) return;
  customElements.define("ha-entity-marker", EntityMarker);
  customElements.define("ha-map", DemoMap);
  customElements.define("demo-map-card", DemoMapCard);
  window.loadCardHelpers = async () => ({
    createCardElement(config) {
      const card = document.createElement("demo-map-card");
      card.setConfig(config);
      return card;
    },
  });
}
