---
title: "Installatie"
description: "De integratie TomTom installeren via de Marketplace (HACS) of met de hand."
---

Vereist Home Assistant **2024.12** of nieuwer, en een gratis [TomTom API-sleutel](../api-key/).

## Wat je krijgt

Drie dingen, in één download:

- De **integratie** zelf.
- De **[TomTom-kaart](../card/)**. Aangeleverd door de integratie en aan elk dashboard doorgegeven, dus er is geen bestand om naar `www` te kopiëren en geen bron om te registreren.
  Laad na de eerste installatie de dashboardpagina één keer opnieuw - een pagina die al openstaat, heeft nog niets van de kaart. Vanaf dan bereikt een update elke geopende pagina vanzelf: nadat Home Assistant opnieuw is opgestart, controleert de kaart welke versie wordt aangeleverd en neemt ze de nieuwe ter plekke over, zonder herladen en zonder cache om te wissen.
- De **[blueprint Report Alerts](../blueprint/)**, bij het starten in `config/blueprints/automation/tomtom/` gezet.

## Marketplace (HACS)

De aanbevolen manier. TomTom staat in de standaardlijst van de Marketplace - de winkel die Home Assistant 2026.11 meelevert, HACS in eerdere versies - dus je hoeft geen repository toe te voegen:

[![Marketplace-repository openen in My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Klik op de knop hierboven, of open de Marketplace (HACS) in Home Assistant en zoek naar "TomTom"
2. Klik op **Download**

## Handmatig

Download `tomtom.zip` van de [nieuwste release](https://github.com/somansch/tomtom/releases/latest) en pak het uit in `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
