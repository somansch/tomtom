---
title: "Installation"
description: "Installera TomTom-integrationen via Marketplace (HACS) eller för hand."
---

Kräver Home Assistant **2024.12** eller senare, och en gratis [TomTom API-nyckel](../api-key/).

## Vad du får

Tre saker, i en enda nedladdning:

- Själva **integrationen**.
- **[TomTom-kortet](../card/)**. Det levereras av integrationen och lämnas till varje dashboard, så det finns ingen fil att kopiera till `www` och ingen resurs att registrera.
  Efter den första installationen laddar du dashboardsidan en gång - en sida som redan är öppen har ännu inget av kortet. Därefter når en uppdatering varje öppen sida av sig själv: när Home Assistant har startat om kontrollerar kortet vilken version som levereras och byter till den nya på plats, utan omladdning och utan att någon cache behöver tömmas.
- **[Blueprinten Report Alerts](../blueprint/)**, som läggs i `config/blueprints/automation/tomtom/` vid start.

## Marketplace (HACS)

Det rekommenderade sättet. TomTom finns i standardlistan i Marketplace - butiken som följer med Home Assistant 2026.11, HACS i tidigare versioner - så det finns inget arkiv att lägga till:

[![Öppna Marketplace-arkivet i My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Klicka på knappen ovan, eller öppna Marketplace (HACS) i Home Assistant och sök efter ”TomTom”
2. Klicka på **Ladda ner**

## Manuellt

Ladda ner `tomtom.zip` från den [senaste versionen](https://github.com/somansch/tomtom/releases/latest) och packa upp den i `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
