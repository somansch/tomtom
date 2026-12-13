---
title: "Inštalácia"
description: "Inštalácia integrácie TomTom cez Marketplace (HACS) alebo ručne."
---

Vyžaduje Home Assistant **2024.12** alebo novší a bezplatný [API kľúč TomTom](../api-key/).

## Čo dostanete

Tri veci v jednom stiahnutí:

- Samotnú **integráciu**.
- **[Kartu TomTom](../card/)**. Poskytuje ju integrácia a odovzdáva ju každému panelu, takže netreba kopírovať žiadny súbor do `www` ani registrovať prostriedok.
  Po prvej inštalácii raz načítajte stránku panela - stránka, ktorá je už otvorená, kartu ešte nepozná. Odvtedy sa aktualizácia dostane na každú otvorenú stránku sama: po reštarte Home Assistant karta skontroluje, ktorá verzia sa poskytuje, a novú prevezme priamo na mieste, bez opätovného načítania a bez mazania vyrovnávacej pamäte.
- **[Blueprint Report Alerts](../blueprint/)**, ktorý sa pri štarte uloží do `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Odporúčaný spôsob. TomTom je v predvolenom zozname Marketplace - obchodu, ktorý je súčasťou Home Assistant 2026.11, v starších verziách HACS - takže netreba pridávať žiadny repozitár:

[![Otvoriť repozitár v Marketplace cez My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Kliknite na tlačidlo vyššie alebo otvorte Marketplace (HACS) v Home Assistant a vyhľadajte „TomTom“
2. Kliknite na **Stiahnuť**

## Ručne

Stiahnite `tomtom.zip` z [najnovšieho vydania](https://github.com/somansch/tomtom/releases/latest) a rozbaľte ho do `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
