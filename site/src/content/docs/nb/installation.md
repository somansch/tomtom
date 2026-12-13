---
title: "Installasjon"
description: "Installere TomTom-integrasjonen gjennom Marketplace (HACS) eller for hånd."
---

Krever Home Assistant **2024.12** eller nyere, og en gratis [TomTom API-nøkkel](../api-key/).

## Hva du får

Tre ting, i én nedlasting:

- Selve **integrasjonen**.
- **[TomTom-kortet](../card/)**. Det leveres av integrasjonen til hvert dashbord, så det er ingen fil å kopiere til `www` og ingen ressurs å registrere.
  Etter den første installasjonen laster du dashbordsiden på nytt én gang – en side som allerede er åpen, har ennå ikke noe av kortet. Fra da av når en oppdatering hver åpne side av seg selv: når Home Assistant har startet på nytt, kontrollerer kortet hvilken versjon som leveres, og tar i bruk den nye på stedet, uten ny innlasting og uten hurtigbuffer å tømme.
- **[Blåkopien Report Alerts](../blueprint/)**, som legges i `config/blueprints/automation/tomtom/` ved oppstart.

## Marketplace (HACS)

Den anbefalte måten. TomTom står i standardlisten til Marketplace – butikken Home Assistant 2026.11 leveres med, HACS i tidligere versjoner – så det er ikke noe repo å legge til:

[![Åpne Marketplace-repoet i My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Klikk på knappen ovenfor, eller åpne Marketplace (HACS) i Home Assistant og søk etter «TomTom»
2. Klikk på **Last ned**

## Manuelt

Last ned `tomtom.zip` fra [den nyeste utgivelsen](https://github.com/somansch/tomtom/releases/latest) og pakk den ut til `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
