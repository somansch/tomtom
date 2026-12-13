---
title: "Instalare"
description: "Instalarea integrării TomTom prin Marketplace (HACS) sau manual."
---

Necesită Home Assistant **2024.12** sau mai nou și o [cheie API TomTom](../api-key/) gratuită.

## Ce primești

Trei lucruri, într-o singură descărcare:

- **Integrarea** însăși.
- **[Cardul TomTom](../card/)**. Este servit de integrare și oferit fiecărui dashboard, deci nu există niciun fișier de copiat în `www` și nicio resursă de înregistrat.
  După prima instalare, încarcă o dată pagina dashboardului - o pagină deja deschisă nu are încă nimic din card. De atunci încolo, o actualizare ajunge singură la fiecare pagină deschisă: după repornirea Home Assistant, cardul verifică ce versiune este servită și o preia pe cea nouă pe loc, fără reîncărcare și fără vreun cache de golit.
- **[Șablonul Report Alerts](../blueprint/)**, pus în `config/blueprints/automation/tomtom/` la pornire.

## Marketplace (HACS)

Calea recomandată. TomTom se află în lista implicită din Marketplace - magazinul livrat cu Home Assistant 2026.11, HACS în versiunile anterioare - deci nu este niciun depozit de adăugat:

[![Deschide depozitul din Marketplace în My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Apasă butonul de mai sus sau deschide Marketplace (HACS) în Home Assistant și caută „TomTom”
2. Apasă **Download**

## Manual

Descarcă `tomtom.zip` din [ultima versiune](https://github.com/somansch/tomtom/releases/latest) și extrage-l în `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
