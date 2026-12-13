---
title: "Telepítés"
description: "A TomTom integráció telepítése a Marketplace-en (HACS) keresztül vagy kézzel."
---

Home Assistant **2024.12** vagy újabb kell hozzá, és egy ingyenes [TomTom API-kulcs](../api-key/).

## Mit kapsz

Három dolgot, egyetlen letöltésben:

- Magát az **integrációt**.
- A **[TomTom kártyát](../card/)**. Az integráció szolgálja ki, és minden irányítópult megkapja, így nincs `www` mappába másolandó fájl, és nincs regisztrálandó erőforrás.
  Az első telepítés után töltsd be egyszer az irányítópult oldalát - egy már nyitott oldalon még nincs semmi a kártyából. Ettől kezdve egy frissítés magától eljut minden nyitott oldalra: a Home Assistant újraindulása után a kártya ellenőrzi, melyik verziót szolgálja ki a rendszer, és helyben átveszi az újat, újratöltés és gyorsítótár-ürítés nélkül.
- A **[Report Alerts sablon-automatizmust](../blueprint/)**, amely induláskor a `config/blueprints/automation/tomtom/` mappába kerül.

## Marketplace (HACS)

Az ajánlott mód. A TomTom a Marketplace alapértelmezett listájában van - ez a Home Assistant 2026.11-gyel érkező áruház, korábbi verziókban a HACS -, így nem kell tárolót hozzáadni:

[![Marketplace-tároló megnyitása a My Home Assistanton](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Kattints a fenti gombra, vagy nyisd meg a Marketplace-t (HACS) a Home Assistantban, és keress rá: „TomTom”
2. Kattints a **Letöltés** gombra

## Kézi telepítés

Töltsd le a `tomtom.zip` fájlt a [legújabb kiadásból](https://github.com/somansch/tomtom/releases/latest), és csomagold ki a `config/custom_components/tomtom` mappába:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
