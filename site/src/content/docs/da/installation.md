---
title: "Installation"
description: "Installation af TomTom-integrationen via Marketplace (HACS) eller manuelt."
---

Kræver Home Assistant **2024.12** eller nyere og en gratis [TomTom API-nøgle](../api-key/).

## Hvad du får

Tre ting i én download:

- Selve **integrationen**.
- **[TomTom-kortet](../card/)**. Leveres af integrationen og gives til hvert betjeningspanel, så der er ingen fil at kopiere til `www` og ingen ressource at registrere.
  Efter den første installation skal du indlæse siden med betjeningspanelet én gang - en side, der allerede er åben, kender endnu ikke kortet. Derefter når en opdatering hver åben side af sig selv: når Home Assistant er genstartet, kontrollerer kortet, hvilken version der leveres, og overtager den nye på stedet, uden genindlæsning og uden cache, der skal ryddes.
- **[Blueprinten Report Alerts](../blueprint/)**, der lægges i `config/blueprints/automation/tomtom/` ved start.

## Marketplace (HACS)

Den anbefalede måde. TomTom står på standardlisten i Marketplace - den butik, Home Assistant 2026.11 leveres med, HACS på tidligere versioner - så der er intet repository at tilføje:

[![Åbn Marketplace-repositoryet i My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Klik på knappen ovenfor, eller åbn Marketplace (HACS) i Home Assistant, og søg efter "TomTom"
2. Klik på **Download**

## Manuelt

Download `tomtom.zip` fra den [seneste udgivelse](https://github.com/somansch/tomtom/releases/latest), og pak den ud til `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
