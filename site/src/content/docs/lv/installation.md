---
title: "Instalēšana"
description: "Integrācijas TomTom instalēšana no Marketplace (HACS) vai manuāli."
---

Vajadzīga Home Assistant versija **2024.12** vai jaunāka un bezmaksas [TomTom API atslēga](../api-key/).

## Ko tu saņem

Trīs lietas vienā lejupielādē:

- Pašu **integrāciju**.
- **[TomTom kartīti](../card/)**. To piegādā integrācija un nodod katram infopanelim, tāpēc nav faila, ko kopēt uz `www`, un nav resursa, ko reģistrēt.
  Pēc pirmās instalēšanas vienreiz ielādē infopaneļa lapu – lapā, kas jau ir atvērta, kartītes vēl nav. No tā brīža atjauninājums pats nonāk katrā atvērtajā lapā: pēc Home Assistant restartēšanas kartīte pārbauda, kura versija tiek piegādāta, un pārņem jauno uz vietas, bez pārlādēšanas un bez kešatmiņas tīrīšanas.
- **[Projektu Report Alerts](../blueprint/)**, ko startēšanas laikā ievieto mapē `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Ieteicamais veids. TomTom ir Marketplace noklusējuma sarakstā – tas ir veikals, ko piegādā Home Assistant 2026.11, agrākās versijās HACS – tāpēc nav jāpievieno neviena krātuve:

[![Atvērt Marketplace krātuvi ar My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Noklikšķini uz pogas augstāk vai platformā Home Assistant atver Marketplace (HACS) un meklē „TomTom”
2. Noklikšķini uz **Lejupielādēt**

## Manuāli

Lejupielādē `tomtom.zip` no [jaunākā laidiena](https://github.com/somansch/tomtom/releases/latest) un izpako to mapē `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
