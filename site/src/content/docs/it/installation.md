---
title: "Installazione"
description: "Installare l'integrazione TomTom tramite il Marketplace (HACS) o a mano."
---

Richiede Home Assistant **2024.12** o più recente e una [chiave API TomTom](../api-key/) gratuita.

## Cosa ottieni

Tre cose, in un solo download:

- L'**integrazione** stessa.
- La **[scheda TomTom](../card/)**. Viene servita dall'integrazione e passata a ogni dashboard, quindi non c'è nessun file da copiare in `www` e nessuna risorsa da registrare.
  Dopo la prima installazione, carica una volta la pagina della dashboard - una pagina già aperta non ha ancora nulla della scheda. Da lì in poi un aggiornamento raggiunge da solo ogni pagina aperta: dopo il riavvio di Home Assistant, la scheda controlla quale versione viene servita e passa sul posto a quella nuova, senza ricaricare e senza svuotare la cache.
- Il **[blueprint Report Alerts](../blueprint/)**, messo all'avvio in `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Il modo consigliato. TomTom è nell'elenco predefinito del Marketplace - il negozio incluso in Home Assistant 2026.11, HACS nelle versioni precedenti - quindi non c'è nessun repository da aggiungere:

[![Apri il repository del Marketplace in My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Fai clic sul pulsante qui sopra, oppure apri il Marketplace (HACS) in Home Assistant e cerca "TomTom"
2. Fai clic su **Scarica**

## Manuale

Scarica `tomtom.zip` dall'[ultima versione](https://github.com/somansch/tomtom/releases/latest) ed estrailo in `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
