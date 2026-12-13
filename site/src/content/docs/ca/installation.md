---
title: "Instal·lació"
description: "Instal·lar la integració TomTom des del Marketplace (HACS) o a mà."
---

Necessita Home Assistant **2024.12** o posterior i una [clau d'API de TomTom](../api-key/) gratuïta.

## Què obtens

Tres coses en una sola baixada:

- La **integració** mateixa.
- La **[targeta de TomTom](../card/)**. La serveix la integració i la lliura a tots els panells, de manera que no hi ha cap fitxer per copiar a `www` ni cap recurs per registrar.
  Després de la primera instal·lació, carrega la pàgina del panell una vegada - una pàgina que ja era oberta encara no té res de la targeta. A partir d'aleshores una actualització arriba sola a totes les pàgines obertes: quan Home Assistant es reinicia, la targeta comprova quina versió se serveix i adopta la nova al moment, sense recarregar ni buidar cap memòria cau.
- El **[blueprint Report Alerts](../blueprint/)**, que es col·loca a `config/blueprints/automation/tomtom/` en arrencar.

## Marketplace (HACS)

La manera recomanada. TomTom és a la llista per defecte del Marketplace - la botiga que porta Home Assistant 2026.11, HACS en versions anteriors - de manera que no cal afegir cap repositori:

[![Obre el repositori del Marketplace a My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Fes clic al botó de dalt, o obre el Marketplace (HACS) a Home Assistant i cerca «TomTom»
2. Fes clic a **Baixa**

## Manual

Baixa `tomtom.zip` de l'[última versió](https://github.com/somansch/tomtom/releases/latest) i extreu-lo a `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
