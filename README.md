<!-- ha-marketplace:exclude-start -->
# <img src="https://raw.githubusercontent.com/somansch/tomtom/main/custom_components/tomtom/brand/icon.png" width="40" height="40" align="top"> TomTom Integration for Home Assistant - traffic reports and your commute's travel time on your map

[![Marketplace (HACS)](https://img.shields.io/badge/Marketplace%20%28HACS%29-Default-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2024.12%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![License](https://img.shields.io/github/license/somansch/tomtom?style=for-the-badge)](https://github.com/somansch/tomtom/blob/main/LICENSE)
[![Downloads](https://img.shields.io/github/downloads/somansch/tomtom/total?style=for-the-badge&label=Downloads)](https://github.com/somansch/tomtom/releases)
[![Downloads latest](https://img.shields.io/github/downloads/somansch/tomtom/latest/total?style=for-the-badge&label=Downloads%20latest)](https://github.com/somansch/tomtom/releases/latest)
[![Version](https://img.shields.io/github/v/release/somansch/tomtom?style=for-the-badge&label=Version&color=e83ef7)](https://github.com/somansch/tomtom/releases/latest) <!-- ha-marketplace:exclude-end -->
[![Website](https://img.shields.io/badge/Website-Docs%20%26%20Live%20Demo-E17000?style=for-the-badge)](https://somansch.github.io/tomtom/)
[![Buy me a coffee](https://img.shields.io/badge/-Buy%20me%20a%20%E2%98%95%2F%F0%9F%8D%BA-ff6b6b?style=for-the-badge&logo=buymeacoffee&logoColor=white)](https://buymeacoffee.com/ou4lgpvlju)

> **Unofficial.** Not affiliated with, endorsed by or supported by TomTom. "TomTom" and its logo are trademarks of TomTom International B.V.

**Available languages:** English, Deutsch, Français, Español, Italiano, Nederlands, Polski, Português, Čeština, Dansk, Eesti, Suomi, Ελληνικά, Magyar, Bahasa Indonesia, 日本語, 한국어, Lietuvių, Latviešu, Norsk bokmål, Română, Русский, Slovenčina, Svenska, ไทย, Türkçe, Català, 繁體中文, العربية, עברית - AI-translated apart from English and German; corrections are welcome as pull requests.

<img src="https://raw.githubusercontent.com/somansch/tomtom/main/docs/tomtom-card-overview.png" alt="The TomTom card in its three formats on a route from Marietta into Downtown Atlanta: portrait and landscape with the travel time, the traffic delay, the traffic flow on the map and along the route, the accident and the jams on the way, the bar of kinds and the Google Maps button, and the one-line minimal format" width="100%">

**[Website and documentation](https://somansch.github.io/tomtom/)** - try the card live in your browser, and read how every part works, in 30 languages.

## Overview

Knowing what is on the road ahead usually means opening a phone app. This integration brings TomTom's traffic reports into Home Assistant: jams, closed roads and lanes, roadworks, accidents, broken-down vehicles and the weather on the road - and, for a commute, how long the way takes right now. They can sit on your dashboard, feed the notifications you already use, and answer "what is out there right now" without you looking it up.

You configure an area or a route. An area is a centre point plus a radius. A route is worked out by TomTom from a start and a destination - again on every poll, with the traffic of the moment. What TomTom reports there arrives as `geo_location` entities. Those work natively on Home Assistant's [map card](https://www.home-assistant.io/dashboards/map/), each carrying its distance, its road, the stretch it covers and what it actually is.

Everything comes from TomTom's own APIs, with one free key: the Traffic Incident Details for an area's reports, the Routing API for a live route and the reports on it, the Search API for the addresses a route is set up with, and the Traffic Flow tiles the card lays over its map.

Typical reasons to use it:

- **Be told the moment something new turns up.** A push notification, a spoken announcement, or whatever you already use. The bundled [blueprint](https://somansch.github.io/tomtom/docs/blueprint/) sets that up without any YAML.
- **Ask what is out there before you set off.** One message listing everything currently reported - at a set time, when you leave home, or on demand.
- **Know how long the way takes right now.** A route from start to destination is worked out on every poll with the traffic of the moment: the way that is fastest right now, the minutes it takes and how many of them are delay, as sensors and on the card - and the reports on exactly that way. See [Route (start/destination)](https://somansch.github.io/tomtom/docs/route/).
- **Put it on a dashboard.** The [TomTom card](https://somansch.github.io/tomtom/docs/card/) comes with the integration: the entry's reports as a list, nearest first, with a map above them, the stretch of road each report covers drawn under its symbol, and the travel time large under the title. Nothing to download and no resource to register.
- **See how the traffic is flowing.** The card's map lays TomTom's traffic flow over the roads, fetched for the view on screen while you look - so a watched commute shows the jam building before it is reported. See [Traffic flow](https://somansch.github.io/tomtom/docs/card-traffic/).
- **See it on a map**, with a symbol per kind of report, on one map source per entry.
- **Watch a commute rather than a circle.** Let TomTom work the route out, and the search runs along it.
- **Print a report in one line.** Every entity carries a ready-made `summary`, so a card or a notification uses one field instead of six.

TomTom files every report under one of thirteen kinds: a jam, a lane closed, a road closed, roadworks, an accident, a broken-down vehicle, dangerous conditions, fog, rain, ice, wind, flooding - and whatever it cannot name. Each is a switch on the entry, so one entry can report nothing but closures and accidents while another takes everything; see [Kinds of report](https://somansch.github.io/tomtom/docs/kinds/).

One more thing lives on the card alone, not in an entity: the [traffic flow](https://somansch.github.io/tomtom/docs/card-traffic/), the roads coloured by how traffic is moving on them, fetched for the part of the map on screen only while someone is looking at it.

## Quick start

1. **Install** via [Marketplace (HACS)](#marketplace-hacs) or [manually](#manual).
2. Get a free TomTom API key - the first entry's setup tells you how, and it takes a minute: sign up at [developer.tomtom.com](https://developer.tomtom.com/), and the key is waiting in the dashboard. No payment method.
3. Go to **Settings → Devices & Services → Add Integration** and search for "TomTom". Paste the key, set the defaults every new route starts with - or leave them as they are - and either finish or go straight on to your first entry: name it and pick a search mode ([Adding an area, tracker or route](https://somansch.github.io/tomtom/docs/setup/)).
4. Choose what to report: the thirteen [kinds of report](https://somansch.github.io/tomtom/docs/kinds/). All on by default.
5. Put it on a dashboard. **Add card → TomTom** gives you the [card that comes with the integration](https://somansch.github.io/tomtom/docs/card/). Or drop the entry's `tomtom_<entry>` source into the [map card](https://somansch.github.io/tomtom/docs/map-card/).
6. Want to be told rather than to look it up? Create an automation from the [Report Alerts blueprint](https://somansch.github.io/tomtom/docs/blueprint/), which is installed along with the integration. No YAML required.

Add the integration itself only once. Every further entry is added from the "TomTom" tile's own **Add entry** - one per area or route, each with its own entities. The key is asked for once and serves them all.

That is the whole setup. The [documentation](https://somansch.github.io/tomtom/docs/) covers the individual options in more depth.

## Documentation

The documentation lives on the [website](https://somansch.github.io/tomtom/docs/):

- [The API key](https://somansch.github.io/tomtom/docs/api-key/) and [Setting up](https://somansch.github.io/tomtom/docs/setup/) - the key, the search modes and the TomTom Settings entry
- [Area and device tracker](https://somansch.github.io/tomtom/docs/area/) and [Route](https://somansch.github.io/tomtom/docs/route/) - every field, and what a live route adds
- [Kinds of report](https://somansch.github.io/tomtom/docs/kinds/), [Data sources](https://somansch.github.io/tomtom/docs/data-sources/) and [Around the world](https://somansch.github.io/tomtom/docs/coverage/) - what is reported, by whom, and where
- [Quota](https://somansch.github.io/tomtom/docs/quota/) - what a poll costs, the warnings, and what happens when a quota is used up
- [Created entities](https://somansch.github.io/tomtom/docs/entities/) - every sensor and every attribute, for your own templates
- [The Report Alerts blueprint](https://somansch.github.io/tomtom/docs/blueprint/) and [your own automations](https://somansch.github.io/tomtom/docs/automations/) - with the events and the `tomtom.refresh` action
- [The TomTom card](https://somansch.github.io/tomtom/docs/card/), [planning a route](https://somansch.github.io/tomtom/docs/card-planner/), the [traffic flow](https://somansch.github.io/tomtom/docs/card-traffic/), the [visual editor](https://somansch.github.io/tomtom/docs/card-editor/) and its [YAML](https://somansch.github.io/tomtom/docs/card-yaml/)
- [Home Assistant's map card](https://somansch.github.io/tomtom/docs/map-card/)

## Installation

Needs Home Assistant **2024.12** or newer, and a free [TomTom API key](https://somansch.github.io/tomtom/docs/api-key/).

### What you get

Three things, in one download:

- The **integration** itself.
- The **[TomTom card](https://somansch.github.io/tomtom/docs/card/)**. Served by the integration and handed to every dashboard, so there is no file to copy into `www` and no resource to register.
  After the first installation, load the dashboard page once - a page that is already open holds nothing of the card yet. From then on an update reaches every open page by itself: after Home Assistant restarts, the card checks which version is served and takes the new one over in place, with no reload and no cache to clear.
- The **[Report Alerts blueprint](https://somansch.github.io/tomtom/docs/blueprint/)**, put into `config/blueprints/automation/tomtom/` on start.

### Marketplace (HACS)

The recommended way. TomTom is in the default list of the Marketplace - the store Home Assistant 2026.11 ships, HACS on earlier versions - so there is no repository to add:

[![Open Marketplace repository on My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Click the button above, or open Marketplace (HACS) in Home Assistant and search for "TomTom"
2. Click **Download**

### Manual

Download `tomtom.zip` from the [latest release](https://github.com/somansch/tomtom/releases/latest) and extract it to `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```

## Help and Contribution

If you find a problem, feel free to open an issue and I will do my best to help. If you have something to contribute, your help is greatly appreciated! If you want to add a new feature, please open an issue first before working on the pull request so we can discuss the details.

## Disclaimer

This custom integration is not officially endorsed or supported by TomTom. It uses TomTom's public developer APIs with a key of your own, under [TomTom's developer terms](https://developer.tomtom.com/terms-and-conditions), which are yours to comply with - above all the free tier's monthly quotas, and what TomTom charges beyond them. Use it at your own risk.

---

[![Buy Me A Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/ou4lgpvlju)
