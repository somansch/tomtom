---
title: "Instalace"
description: "Instalace integrace TomTom přes Marketplace (HACS) nebo ručně."
---

Vyžaduje Home Assistant **2024.12** nebo novější a bezplatný [API klíč TomTom](../api-key/).

## Co dostanete

Tři věci v jednom stažení:

- Samotnou **integraci**.
- **[Kartu TomTom](../card/)**. Dodává ji integrace a dostane ji každý dashboard, takže není žádný soubor ke kopírování do `www` ani zdroj k registraci.
  Po první instalaci jednou načtěte stránku dashboardu – stránka, která už je otevřená, o kartě ještě nic neví. Od té chvíle se aktualizace dostane do každé otevřené stránky sama: po restartu Home Assistantu karta ověří, která verze se dodává, a novou převezme na místě, bez nového načtení a bez mazání mezipaměti.
- **[Šablonu Report Alerts](../blueprint/)**, při spuštění umístěnou do `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Doporučený způsob. TomTom je ve výchozím seznamu Marketplace – obchodu, který dodává Home Assistant 2026.11, ve starších verzích HACS – takže není třeba přidávat žádný repozitář:

[![Otevřít repozitář Marketplace v My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Klikněte na tlačítko výše, nebo v Home Assistantu otevřete Marketplace (HACS) a vyhledejte „TomTom“
2. Klikněte na **Stáhnout**

## Ručně

Stáhněte `tomtom.zip` z [posledního vydání](https://github.com/somansch/tomtom/releases/latest) a rozbalte ho do `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
