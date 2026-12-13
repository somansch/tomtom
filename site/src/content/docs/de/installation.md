---
title: "Installation"
description: "Die Integration TomTom über den Marketplace (HACS) oder von Hand installieren."
---

Braucht Home Assistant **2024.12** oder neuer und einen kostenlosen [TomTom-API-Schlüssel](../api-key/).

## Was du bekommst

Drei Dinge in einem Download:

- Die **Integration** selbst.
- Die **[TomTom-Karte](../card/)**. Die Integration liefert sie aus und gibt sie an jedes Dashboard weiter, es gibt also keine Datei nach `www` zu kopieren und keine Ressource einzutragen.
  Lade die Dashboard-Seite nach der ersten Installation einmal neu – eine Seite, die schon offen ist, hat von der Karte noch nichts. Von da an erreicht ein Update jede offene Seite von selbst: Nach einem Neustart von Home Assistant prüft die Karte, welche Version ausgeliefert wird, und übernimmt die neue an Ort und Stelle, ohne Neuladen und ohne den Cache zu leeren.
- Den **[Blueprint Report Alerts](../blueprint/)**, der beim Start nach `config/blueprints/automation/tomtom/` gelegt wird.

## Marketplace (HACS)

Der empfohlene Weg. TomTom steht in der Standardliste des Marketplace – des Stores, den Home Assistant 2026.11 mitbringt, HACS in früheren Versionen –, es ist also kein Repository hinzuzufügen:

[![Marketplace-Repository in My Home Assistant öffnen](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Klicke auf den Knopf oben, oder öffne den Marketplace (HACS) in Home Assistant und suche nach „TomTom“
2. Klicke auf **Herunterladen**

## Manuell

Lade `tomtom.zip` aus dem [neuesten Release](https://github.com/somansch/tomtom/releases/latest) herunter und entpacke es nach `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
