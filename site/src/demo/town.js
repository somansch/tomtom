// A made-up town with a made-up morning on its roads. It lies in the middle
// of the Atlantic, where no real road is. Everything the card shows comes
// from here: the roads, the traffic on them, the reports, and a route that
// is really worked out - the fastest way through this network, right now.
import WORDS from "./words.json";

export const SCENARIOS = ["rush", "quiet", "closure", "quota", "failed"];
export const TOWN_DEFAULTS = { scenario: "rush", traffic: 80, blitzer: true, lufop: false, units: "km" };
export const COMMUTE = "demo-commute";
export const TOWN = "demo-town";

const LAT0 = 47;
const LON0 = -31;
const KM_LAT = 110.574;
const KM_LON = 111.32 * Math.cos((LAT0 * Math.PI) / 180);
export const toLatLon = ([x, y]) => [LAT0 + y / KM_LAT, LON0 + x / KM_LON];
const toKm = (lat, lon) => [(lon - LON0) * KM_LON, (lat - LAT0) * KM_LAT];

// ------------------------------------------------------------ the roads

// Crossings, in kilometres east and north of Central Square.
const AT = {
  W: [-10.5, 2.7], J1: [-6, 2.2], J2: [-2.2, 3.2], J3: [2.4, 3.6], J4: [6.2, 2.6], E: [10.5, 4.3],
  S1: [-10, -5.3], H: [-6.4, -3.6], P: [-3.4, -2.3], C: [0, 0], D: [2.6, 0.8], K: [5.2, 1],
  N1: [-6.7, -0.4], Q: [-3, 1], R: [0.2, 1.8], S2: [-0.4, -3.4], S3: [3, -3], K2: [5.5, -1.4],
  S4: [-0.9, -7], N2: [-2.7, 7], M3: [2.9, 7],
};

// A road runs through crossings, by name, and bends at the points between.
const ROADS = [
  { ref: "A14", kind: "motorway", speed: 110, load: 0.12, way: ["W", [-8.2, 2.1], "J1", [-4.2, 2.5], "J2", [0, 3.9], "J3", [4.4, 3.3], "J4", [8.2, 3.2], "E"] },
  { ref: "B3", kind: "main", speed: 45, load: 0.9, way: ["S1", [-8, -4.1], "H", [-4.9, -3.2], "P", [-1.8, -0.9], "C", [1.2, 0.2], "D", [4, 1.2], "K"] },
  { ref: "B7", kind: "main", speed: 75, load: 0.15, way: ["H", [-7, -2.1], "N1", [-6.1, 0.9], "J1"] },
  { ref: "B7", kind: "main", speed: 60, load: 0.3, way: ["K", [6, 1.7], "J4"] },
  { ref: "R2", kind: "main", speed: 45, load: 0.6, way: ["P", [-2.3, -3.2], "S2", [1.4, -3.6], "S3", [4.6, -2.7], "K2", [5.7, -0.2], "K"] },
  { ref: "B9", kind: "main", speed: 70, load: 0.2, way: ["N2", [-2, 5], "J2", "Q"] },
  { ref: "B9", kind: "main", speed: 70, load: 0.2, way: ["S2", [-0.3, -5.2], "S4"] },
  { ref: "", name: "Mill Road", kind: "street", speed: 45, load: 0.4, way: ["P", [-3.5, -0.8], "Q"] },
  { ref: "", name: "Park Road", kind: "street", speed: 35, load: 0.4, way: ["N1", [-4.9, 0.1], "Q"] },
  { ref: "", name: "North Avenue", kind: "street", speed: 40, load: 0.5, way: ["C", [-0.2, 0.9], "R", [0.9, 2.9], "J3", [3, 5.2], "M3"] },
  { ref: "", name: "Garden Street", kind: "street", speed: 35, load: 0.3, way: ["Q", [-1.4, 1.2], "R"] },
  { ref: "", name: "Museum Street", kind: "street", speed: 40, load: 0.3, way: ["R", [1.7, 1.6], "D"] },
  { ref: "", name: "Station Road", kind: "street", speed: 40, load: 0.5, way: ["S2", [0.2, -1.8], "C"] },
  { ref: "", name: "Quay Street", kind: "street", speed: 40, load: 0.3, way: ["S3", [2.4, -1], "D"] },
];

export const PLACES = [
  ["Westfield", [-6.6, 3.2]], ["North Gate", [-1.4, 4.7]], ["Millbrook", [3.7, 4.6]], ["Harbour Cross", [7.2, 1.9]],
  ["Linden Park", [-6.3, -4.5]], ["Southbridge", [-3.9, -3.2]], ["Old Town", [-0.9, 0.5]], ["Harbour", [5, 0.3]],
  ["Station", [0.5, -2.6]], ["Ferry Hill", [2.4, -4]], ["Parkside", [-4.8, 1.3]],
];
const NODE_PLACE = {
  W: "Westfield", J1: "Westfield", J2: "North Gate", J3: "Millbrook", J4: "Harbour Cross", E: "Harbour Cross", S1: "Linden Park",
  H: "Linden Park", P: "Southbridge", C: "Old Town", D: "Old Town", K: "Harbour", N1: "Linden Park", Q: "Parkside", R: "Old Town",
  S2: "Station", S3: "Ferry Hill", K2: "Harbour", S4: "Station", N2: "North Gate", M3: "Millbrook",
};

export const WATER = {
  river: [[-11.5, -1.5], [-9, -2.3], [-6.9, -1.5], [-4.6, -1], [-2.6, -1.6], [-0.6, -1.5], [1.4, -2.1], [3.6, -1.4], [5.6, -0.7], [7.4, -0.9]],
  bay: [[7, 0.6], [7.7, 1.1], [9.3, 1.4], [13, 1.7], [13, -9], [5.4, -9], [5.9, -6.6], [7.1, -4.9], [6.7, -3], [7.2, -1.4]],
};
export const PARKS = [
  [[-5.8, 1.5], [-4.5, 1.8], [-3.6, 0.9], [-4.4, 0.4], [-5.7, 0.5]],
  [[-9.5, 6], [-5.5, 6.4], [-4.4, 4.6], [-6.2, 3.9], [-9.2, 4.2]],
  [[-4.6, -4.2], [-2.9, -4], [-2.5, -5.6], [-4.4, -6.2], [-5.4, -5.2]],
  [[0.9, 1.3], [1.6, 1.4], [1.9, 0.8], [1, 0.6]],
  [[4.8, 6.6], [8.6, 6.4], [8.2, 4.7], [5.6, 4.6]],
];
// Where houses stand, for the map's small streets: centre and radius.
export const QUARTERS = [
  [[0, 0.2], 1.7, 0.2], [[-6.2, -3.8], 1.2, 0.5], [[-3.2, -2.4], 0.9, 0.1], [[4.8, 0.4], 1.1, 0.35], [[2.6, -3.1], 1, 0.15],
  [[-6.3, 2.9], 0.9, 0.3], [[-1.8, 4], 0.9, 0.45], [[3, 4.4], 1, 0.1], [[-0.3, -3], 0.9, 0.4],
];

// A smooth line through the points (Catmull-Rom), and which of its vertices
// are the crossings.
const STEPS = 8;
export function smooth(points) {
  const out = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [p0, p1, p2, p3] = [points[i - 1] || points[i], points[i], points[i + 1], points[i + 2] || points[i + 1]];
    for (let s = 0; s < STEPS; s += 1) {
      const t = s / STEPS;
      out.push(
        [0, 1].map(
          (k) =>
            0.5 *
            (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3),
        ),
      );
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

// Every vertex of every road is a point of the network; crossings are shared.
const V = [];
const crossing = {};
const links = [];
export const ROAD_LINES = [];
for (const [id, point] of Object.entries(AT)) crossing[id] = V.push({ at: point, next: [] }) - 1;
for (const road of ROADS) {
  const line = smooth(road.way.map((p) => (typeof p === "string" ? AT[p] : p)));
  const ids = line.map((point, i) => {
    const name = i % STEPS === 0 ? road.way[i / STEPS] : null;
    return typeof name === "string" ? crossing[name] : V.push({ at: point, next: [] }) - 1;
  });
  const drawn = { ...road, line, links: [] };
  for (let i = 0; i < ids.length - 1; i += 1) {
    const km = Math.hypot(line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1]);
    const link = { from: ids[i], to: ids[i + 1], km, road, free: (km / road.speed) * 3600 };
    links.push(link);
    drawn.links.push(link);
    V[ids[i]].next.push({ link, to: ids[i + 1], forward: true });
    V[ids[i + 1]].next.push({ link, to: ids[i], forward: false });
  }
  ROAD_LINES.push(drawn);
}

// The vertices between two crossings of a road, from..to a share of the way.
function stretch(a, b, from, to) {
  for (const road of ROAD_LINES) {
    const i = road.way.indexOf(a);
    const j = road.way.indexOf(b);
    if (i < 0 || j < 0) continue;
    const [lo, hi] = [Math.min(i, j) * STEPS, Math.max(i, j) * STEPS];
    const forward = i < j;
    const span = hi - lo;
    const first = forward ? lo + Math.round(span * from) : hi - Math.round(span * to);
    const last = forward ? lo + Math.round(span * to) : hi - Math.round(span * from);
    const points = road.line.slice(first, last + 1);
    return { road, forward, links: road.links.slice(first, last), points: forward ? points : points.slice().reverse() };
  }
  throw new Error(`no road ${a}-${b}`);
}

// ------------------------------------------------------------ the reports

const ICONS = {
  jam: "mdi:car-multiple", lane_closed: "mdi:road-variant", road_closed: "mdi:boom-gate", road_works: "mdi:excavator",
  accident: "mdi:car-emergency", broken_down_vehicle: "mdi:car-wrench", dangerous_conditions: "mdi:alert-octagon",
  fog: "mdi:weather-fog", rain: "mdi:weather-pouring", ice: "mdi:snowflake-alert", wind: "mdi:weather-windy",
  flooding: "mdi:home-flood", unknown: "mdi:alert", camera_fixed: "mdi:cctv", camera_mobile: "mdi:speedometer",
  camera_trailer: "mdi:truck-trailer", camera_redlight: "mdi:traffic-light", camera_section: "mdi:ray-start-end",
  check_distance: "mdi:map-marker-distance", check_police: "mdi:police-badge", police_report: "mdi:bullhorn",
};
const LUFOP_KINDS = ["camera_fixed", "camera_mobile", "camera_redlight", "camera_section"];
const isCamera = (kind) => /^(camera|check|police)/.test(kind);

// What can stand in the road: the kind, where, the seconds it costs at full
// traffic and how long ago it was reported. `also`: what else TomTom's
// wording would name beside the kind.
const INCIDENTS = [
  { id: "J1", kind: "jam", on: ["J1", "J2", 0.3, 0.95], cost: 360, age: 18, in: ["rush", "quota", "failed"] },
  { id: "A1", kind: "accident", on: ["J3", "J4", 0.2, 0.6], cost: 260, age: 26, also: ["lane_closed"], in: ["rush", "quota", "failed"] },
  { id: "J2", kind: "jam", on: ["J4", "K", 0.2, 0.95], cost: 170, age: 34, in: ["rush", "quota", "failed", "closure"] },
  { id: "C1", kind: "road_closed", on: ["J2", "J4", 0.05, 0.95], cost: 0, age: 12, also: ["accident"], until: 150, in: ["closure"] },
  { id: "J3", kind: "jam", on: ["P", "C", 0.1, 0.8], cost: 150, age: 9, in: ["closure"] },
  { id: "W1", kind: "road_works", on: ["H", "P", 0.3, 0.9], cost: 120, age: 2900, also: ["lane_closed"], until: 9000, in: SCENARIOS },
  { id: "C2", kind: "road_closed", on: ["R", "D", 0.25, 0.75], cost: 0, age: 4300, also: ["road_works"], until: 20000, in: SCENARIOS },
  { id: "L1", kind: "lane_closed", on: ["C", "R", 0.2, 0.8], cost: 70, age: 180, also: ["road_works"], until: 700, in: ["rush", "quota", "failed", "closure"] },
  { id: "B1", kind: "broken_down_vehicle", on: ["S2", "S3", 0.4, 0.6], cost: 80, age: 41, in: ["rush", "quota", "failed"] },
  { id: "D1", kind: "dangerous_conditions", on: ["H", "N1", 0.35, 0.6], cost: 30, age: 52, in: ["rush", "quota", "failed"] },
];
const CAMERAS = [
  { id: "94657", kind: "camera_fixed", on: ["D", "K", 0.5, 0.5], age: 90000, limit: 50, by: ["blitzer", "lufop"] },
  { id: "98878", kind: "camera_redlight", on: ["P", "S2", 1, 1], age: 120000, limit: 50, by: ["blitzer", "lufop"] },
  { id: "30211", kind: "camera_mobile", on: ["N1", "J1", 0.5, 0.5], age: 37, limit: 70, by: ["blitzer"], stars: 3, confirmed: 6 },
  { id: "30214", kind: "check_police", on: ["J4", "K", 0.1, 0.1], age: 64, by: ["blitzer"], stars: 1, confirmed: 22 },
  { id: "51090", kind: "camera_section", on: ["J3", "J4", 0.75, 0.75], age: 200000, limit: 100, by: ["lufop"] },
];
const opened = Date.now();

function encode(points) {
  let out = "";
  let last = [0, 0];
  for (const point of points) {
    const now = point.map((v) => Math.round(v * 1e5));
    for (const k of [0, 1]) {
      let v = now[k] - last[k];
      v = v < 0 ? ~(v << 1) : v << 1;
      while (v >= 32) {
        out += String.fromCharCode((32 | (v & 31)) + 63);
        v >>= 5;
      }
      out += String.fromCharCode(v + 63);
    }
    last = now;
  }
  return out;
}

const pad = (n) => String(n).padStart(2, "0");
const stamp = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
const kmBetween = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lengthOf = (points) => points.slice(1).reduce((sum, p, i) => sum + kmBetween(points[i], p), 0);

// ------------------------------------------------------------ the town now

// The town under these settings. `entries` are what Home Assistant has set
// up: routes and areas. `updatedAt` is when they were last fetched.
export function buildTown(settings, entries, language, updatedAt) {
  const { scenario } = settings;
  const words = (WORDS[language] || WORDS.en).kinds;
  const imperial = settings.units === "mi";
  const unit = imperial ? "mi" : "km";
  const length = (km) => (imperial ? km * 0.621371 : km);
  const share = (scenario === "quiet" ? 0.15 : 1) * (settings.traffic / 100);
  const failed = scenario === "failed";

  // What stands in the road, and what it costs each piece of it.
  const extra = new Map();
  const standing = INCIDENTS.filter((item) => item.in.includes(scenario))
    .map((item) => {
      const [a, b, from, to] = item.on;
      const part = stretch(a, b, from, to);
      const delay = item.kind === "road_closed" ? 0 : Math.round(item.cost * share);
      const km = lengthOf(part.points);
      for (const link of part.links) {
        const key = part.forward ? "f" : "b";
        const entry = extra.get(link) || { f: 0, b: 0 };
        // A closed road is closed both ways.
        if (item.kind === "road_closed") entry.f = entry.b = Infinity;
        else entry[key] += (delay * link.km) / km;
        extra.set(link, entry);
      }
      return { ...item, part, delay, km };
    })
    // No traffic, no jam.
    .filter((item) => item.kind !== "jam" || item.delay >= 45);

  const seconds = (link, forward) => link.free * (1 + link.road.load * share) + ((extra.get(link) || {})[forward ? "f" : "b"] || 0);

  const nearest = ([lat, lon]) => {
    const at = toKm(lat, lon);
    let best = 0;
    let least = Infinity;
    V.forEach((v, i) => {
      const d = kmBetween(v.at, at);
      if (d < least) [least, best] = [d, i];
    });
    return best;
  };

  // The fastest way from one vertex to another, right now.
  function fastest(from, to) {
    const cost = V.map(() => Infinity);
    const back = [];
    const open = new Set([from]);
    cost[from] = 0;
    while (open.size) {
      let here = -1;
      for (const i of open) if (here < 0 || cost[i] < cost[here]) here = i;
      open.delete(here);
      if (here === to) break;
      for (const step of V[here].next) {
        const total = cost[here] + seconds(step.link, step.forward);
        if (total < cost[step.to]) {
          cost[step.to] = total;
          back[step.to] = { from: here, ...step };
          open.add(step.to);
        }
      }
    }
    const steps = [];
    for (let i = to; i !== from && back[i]; i = back[i].from) steps.unshift(back[i]);
    return steps;
  }

  function routeThrough(stops) {
    const steps = [];
    const ids = stops.map(nearest);
    for (let i = 0; i < ids.length - 1; i += 1) steps.push(...fastest(ids[i], ids[i + 1]));
    if (!steps.length) return null;
    const points = [V[ids[0]].at, ...steps.map((s) => V[s.to].at)];
    const free = steps.reduce((sum, s) => sum + s.link.free, 0);
    const duration = steps.reduce((sum, s) => sum + seconds(s.link, s.forward), 0);
    let along = 0;
    const starts = steps.map((s) => {
      const at = along;
      along += s.link.km;
      return at;
    });
    const on = [];
    for (const item of standing) {
      const hit = steps.map((s, i) => [s, i]).filter(([s]) => item.part.links.includes(s.link) && s.forward === item.part.forward);
      if (!hit.length) continue;
      const first = hit[0][1];
      const last = hit[hit.length - 1][1];
      const minutes = item.delay / 60;
      on.push({
        item,
        km: starts[first],
        magnitude: item.kind === "road_closed" ? 4 : minutes >= 4 ? 3 : minutes >= 1.5 ? 2 : minutes > 0.2 ? 1 : 0,
        points: points.slice(first, last + 2),
      });
    }
    // A camera counts where it stands on the way.
    const passing = CAMERAS.map((item) => {
      const at = cameraAt(item);
      const i = points.findIndex((p) => kmBetween(p, at) < 0.02);
      return i < 0 ? null : { item, km: i === 0 ? 0 : starts[i - 1] + steps[i - 1].link.km };
    }).filter(Boolean);
    return { points, free, duration, distance: along * 1000, on, passing };
  }

  // ---------------------------------------------------------- a report

  const detailed = scenario !== "quota";

  function report(item, area, along) {
    const start = item.part.points[0];
    const end = item.part.points[item.part.points.length - 1];
    const roads = item.part.road.ref ? [item.part.road.ref] : [];
    const from = roads.length ? NODE_PLACE[item.on[0]] : item.part.road.name;
    const to = roads.length && NODE_PLACE[item.on[1]] !== from ? NODE_PLACE[item.on[1]] : "";
    const at = new Date(opened - item.age * 60000);
    const full = detailed || along === undefined;
    const span = to ? `${from} → ${to}` : from;
    const place = full ? [roads.join(" / "), span].filter(Boolean).join(" · ") : from;
    const description = full && item.also ? [item.kind, ...item.also].map((kind) => words[kind]).join("; ") : "";
    const minutes = Math.ceil(item.delay / 60);
    const summary = [words[item.kind], `${length(item.km).toFixed(1)} ${unit}`, minutes ? `+${minutes} min` : "", place].filter(Boolean).join(" · ");
    const [endLat, endLon] = toLatLon(end);
    return {
      id: item.id,
      name: `${words[item.kind]} ${roads[0] || from}`,
      icon: ICONS[item.kind],
      at: start,
      attributes: {
        area, type: item.kind, type_name: words[item.kind], summary: description ? `${summary} — ${description}` : summary,
        description, id: `TTI-demo-${item.id}`, short_id: item.id, from, to: full ? to : "", roads: full ? roads : [],
        road: full ? roads.join(" / ") : "", place, probability: "certain", created: stamp(at), created_at: at.toISOString(),
        ends_at: full && item.until ? new Date(opened + item.until * 60000).toISOString() : null,
        polyline: encode(item.part.points.map(toLatLon)), end_latitude: endLat, end_longitude: endLon,
        provider: "tomtom", providers: ["tomtom"], length: Math.round(item.km * 1000),
        ...(item.delay ? { delay: item.delay, delay_minutes: minutes } : {}),
      },
    };
  }

  function cameraAt(item) {
    const [a, b, from] = item.on;
    const part = stretch(a, b, 0, 1);
    return part.points[Math.round((part.points.length - 1) * from)];
  }

  function camera(item, area) {
    const part = stretch(item.on[0], item.on[1], 0, 1);
    const providers = item.by.filter((source) => settings[source]);
    const place = [part.road.ref || part.road.name, NODE_PLACE[item.on[1]]].filter(Boolean).join(" · ");
    const at = new Date(opened - item.age * 60000);
    const name = words[item.kind];
    return {
      id: item.id,
      name: `${name} ${part.road.ref || part.road.name}`,
      icon: ICONS[item.kind],
      at: cameraAt(item),
      attributes: {
        area, type: item.kind, type_name: name, summary: [name, item.limit ? `${item.limit} km/h` : "", place].filter(Boolean).join(" · "),
        description: "", id: item.id, short_id: item.id, from: NODE_PLACE[item.on[1]], to: "", roads: [part.road.ref], road: part.road.ref, place,
        created: stamp(at), created_at: at.toISOString(), ends_at: null, polyline: "", provider: providers[0], providers,
        ...(item.limit ? { speed_limit: item.limit } : {}),
        ...(item.stars && providers.includes("blitzer")
          ? { confirmations: item.stars, confirmed_at: new Date(opened - item.confirmed * 60000).toISOString() }
          : {}),
      },
    };
  }
  const asked = (item) => item.by.some((source) => settings[source]);

  // ---------------------------------------------------------- Home Assistant

  const states = {};
  const entities = {};
  const devices = {};
  const routes = {};
  const lastUpdate = new Date(failed ? opened - 47 * 60000 : updatedAt).toISOString();
  const zone = (id, name, at, icon) => {
    const [latitude, longitude] = toLatLon(at);
    states[id] = { entity_id: id, state: "0", attributes: { friendly_name: name, latitude, longitude, radius: 100, icon }, last_changed: lastUpdate, last_updated: lastUpdate };
  };
  zone("zone.home", "Home", AT.H, "mdi:home");
  zone("zone.work", "Work", AT.K, "mdi:briefcase");
  zone("zone.school", "School", [-2.9, 0.4], "mdi:school");
  zone("person.sam", "Sam", V[crossing.S2].at, "mdi:account");

  for (const entry of entries) {
    devices[entry.id] = {
      id: entry.id, name: entry.name, model: entry.stops ? "Route" : "Radius", identifiers: [["tomtom", entry.id]], config_entries: [entry.id],
    };
    let rows;
    let live = null;
    if (entry.stops) {
      live = routeThrough(entry.stops);
      routes[entry.id] = live;
      rows = [
        ...live.on.map((hit) => [report(hit.item, entry.name, hit.km), hit.km]),
        ...live.passing.filter((hit) => asked(hit.item)).map((hit) => [camera(hit.item, entry.name), hit.km]),
      ];
    } else {
      const centre = toKm(...entry.centre);
      const near = (made) => [made, kmBetween(made.at, centre)];
      rows = [...(detailed ? standing.map((item) => near(report(item, entry.name))) : []), ...CAMERAS.filter(asked).map((item) => near(camera(item, entry.name)))];
      rows = rows.filter(([, km]) => km <= entry.radius / 1000);
    }
    rows.sort((a, b) => a[1] - b[1]);
    const counts = {};
    for (const [made, km] of rows) {
      const id = `geo_location.${entry.slug}_${made.id.toLowerCase()}`;
      const [latitude, longitude] = toLatLon(made.at);
      states[id] = {
        entity_id: id,
        state: length(km).toFixed(1),
        attributes: { ...made.attributes, source: `tomtom_${entry.slug}`, latitude, longitude, unit_of_measurement: unit, icon: made.icon, friendly_name: `${entry.name} ${made.name}` },
        last_changed: lastUpdate,
        // Any change of the demo's settings is a change of the report.
        last_updated: `${lastUpdate}|${language}|${JSON.stringify(settings)}`,
      };
      entities[id] = { entity_id: id, device_id: entry.id, platform: "tomtom" };
      counts[made.attributes.type] = (counts[made.attributes.type] || 0) + 1;
    }
    const sensor = `sensor.${entry.slug}_reports`;
    entities[sensor] = { entity_id: sensor, device_id: entry.id, platform: "tomtom", translation_key: "report_count" };
    const route = live && {
      live: true,
      travel_time_minutes: Math.round(live.duration / 60),
      traffic_delay_minutes: Math.round((live.duration - live.free) / 60),
      route_distance_km: Math.round(live.distance / 100) / 10,
      route_changed: null,
    };
    states[sensor] = {
      entity_id: sensor,
      state: failed ? "unavailable" : String(rows.length),
      attributes: failed
        ? { friendly_name: `${entry.name} Reports` }
        : {
            friendly_name: `${entry.name} Reports`, last_update: lastUpdate, search_mode: entry.stops ? "route_live" : "area",
            new_minutes: 60, in_range: rows.length, incident_details_ok: detailed, ...counts, ...route,
          },
      last_changed: `${lastUpdate}|${JSON.stringify(settings)}`,
      last_updated: `${lastUpdate}|${JSON.stringify(settings)}`,
    };
  }

  const line = (points) => points.map(toLatLon);
  const sections = (live) => live.on.map((hit) => ({ points: line(hit.points), magnitude: hit.magnitude, delay: hit.item.delay, event_id: hit.item.id }));

  return {
    states,
    entities,
    devices,
    unit,
    imperial,
    kinds: Object.entries(ICONS)
      .filter(([key]) => !isCamera(key) || settings.blitzer || (settings.lufop && LUFOP_KINDS.includes(key)))
      .map(([key, icon]) => ({ key, icon })),
    // What "tomtom/route" answers for an entry.
    route(id) {
      const entry = entries.find((item) => item.id === id);
      if (!entry) return null;
      if (!entry.stops) return { points: null, mode: "area", center: entry.centre, radius: entry.radius };
      const live = routes[id];
      const end = (i) => ({ latitude: entry.stops[i][0], longitude: entry.stops[i][1], label: entry.labels[i] });
      return {
        mode: "route_live", points: line(live.points), start: end(0), destination: end(entry.stops.length - 1), vias: entry.stops.slice(1, -1),
        distance: live.distance, duration: live.duration,
        live: { delay: live.duration - live.free, duration_no_traffic: live.free, at: lastUpdate, sections: sections(live) },
      };
    },
    // What "tomtom/plan" answers for a few places.
    plan(stops) {
      const live = routeThrough(stops);
      if (!live) return null;
      const out = (made, km) => {
        const [latitude, longitude] = toLatLon(made.at);
        return { id: made.id, name: made.name, icon: made.icon, latitude, longitude, distance: length(km), unit, attributes: made.attributes };
      };
      return {
        points: line(live.points), distance: live.distance, duration: live.duration, duration_no_traffic: live.free, delay: live.duration - live.free,
        traffic: sections(live),
        reports: [
          ...live.on.map((hit) => out(report(hit.item, "", hit.km), hit.km)),
          ...live.passing.filter((hit) => asked(hit.item)).map((hit) => out(camera(hit.item, ""), hit.km)),
        ].sort((a, b) => a.distance - b.distance),
      };
    },
    // How traffic moves, piece by piece: the flow the map is coloured with.
    flow() {
      return links.map((link) => {
        const now = Math.min(seconds(link, true), Infinity);
        const both = Math.max(now, seconds(link, false));
        const closed = !Number.isFinite(both);
        return { points: [V[link.from].at, V[link.to].at].map(toLatLon), kind: link.road.kind, closed, ratio: closed ? 0 : link.free / both, speed: closed ? 0 : (link.km / both) * 3600 };
      });
    },
  };
}

// The addresses the planner's search knows: the town's own.
export function searchTown(text) {
  const wanted = text.trim().toLowerCase();
  const streets = ROADS.filter((road) => road.name).map((road) => [road.name, smooth(road.way.map((p) => (typeof p === "string" ? AT[p] : p)))[STEPS]]);
  return [...PLACES, ...streets]
    .filter(([name]) => name.toLowerCase().includes(wanted))
    .slice(0, 5)
    .map(([label, at]) => {
      const [latitude, longitude] = toLatLon(at);
      return { label, latitude, longitude };
    });
}

export const firstEntries = () => [
  { id: COMMUTE, slug: "commute", name: "Commute", stops: [toLatLon(AT.H), toLatLon(AT.K)], labels: ["Home", "Work"] },
  { id: TOWN, slug: "town", name: "Town", centre: toLatLon([0, 0.3]), radius: 5000 },
];
