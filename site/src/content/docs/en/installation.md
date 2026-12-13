---
title: "Installation"
description: "Installing the TomTom integration through the Marketplace (HACS) or by hand."
---

Needs Home Assistant **2024.12** or newer, and a free [TomTom API key](../api-key/).

## What you get

Three things, in one download:

- The **integration** itself.
- The **[TomTom card](../card/)**. Served by the integration and handed to every dashboard, so there is no file to copy into `www` and no resource to register.
  After the first installation, load the dashboard page once - a page that is already open holds nothing of the card yet. From then on an update reaches every open page by itself: after Home Assistant restarts, the card checks which version is served and takes the new one over in place, with no reload and no cache to clear.
- The **[Report Alerts blueprint](../blueprint/)**, put into `config/blueprints/automation/tomtom/` on start.

## Marketplace (HACS)

The recommended way. TomTom is in the default list of the Marketplace - the store Home Assistant 2026.11 ships, HACS on earlier versions - so there is no repository to add:

[![Open Marketplace repository on My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Click the button above, or open Marketplace (HACS) in Home Assistant and search for "TomTom"
2. Click **Download**

## Manual

Download `tomtom.zip` from the [latest release](https://github.com/somansch/tomtom/releases/latest) and extract it to `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
