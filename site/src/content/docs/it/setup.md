---
title: "Configurazione"
description: "Aggiungere l'integrazione, la sua prima voce, le tre modalità di ricerca e la voce TomTom Impostazioni."
---

Vai su **Impostazioni → Dispositivi e servizi**. Usa **Aggiungi integrazione** in basso a destra e cerca "TomTom". La prima volta, questa è la configurazione stessa: la [chiave API](../api-key/), poi i [valori predefiniti per i nuovi percorsi](#tomtom-impostazioni) - i giorni e le ore, il ritorno, i tipi di segnalazione e le impostazioni opzionali con cui inizia ogni percorso, tutti modificabili in seguito in **TomTom Impostazioni → Configura** - e poi la scelta: **Termina la configurazione**, oppure **Aggiungi ora la prima area, tracciatore o percorso**.

L'integrazione si aggiunge una sola volta. Per osservare più luoghi - ad esempio sia "Casa" sia "Tragitto" - apri il riquadro "TomTom" e usa lì **Aggiungi voce**. Una voce per ogni area o percorso, ognuna con le proprie entità.

## Le modalità di ricerca

Dopo aver dato un nome alla voce, scegli una modalità di ricerca:

- **Area (raggio)** - la modalità classica: un punto centrale più un cerchio con un raggio - vedi [Area e tracciatore dispositivo](../area/).
- **Tracciatore dispositivo (raggio)** - lo stesso cerchio, attorno a un tracciatore invece che a un punto fisso - vedi [Tracciatore dispositivo](../area/#tracciatore-dispositivo-raggio).
- **Percorso (partenza/destinazione, live con il traffico)** - il percorso che TomTom calcola da una partenza, una destinazione e punti intermedi facoltativi, di nuovo a ogni interrogazione - vedi [Percorso](../route/).

La chiave è stata data durante la configurazione, quindi nessuna voce la chiede; **Configura** nella voce **TomTom Impostazioni** la sostituisce.

## Modificare una voce

Ogni campo può essere cambiato in seguito. Apri **Impostazioni → Dispositivi e servizi**, trova la voce e fai clic su **Configura**. La chiave si cambia in un solo punto per tutte le voci: **Configura** nella voce **TomTom Impostazioni** che l'integrazione crea da sé.

## TomTom Impostazioni

**⚙ TomTom Impostazioni** è una voce che la configurazione crea da sola, prima di ogni area o percorso. Il suo **Configura** ha cinque cose:

- **La chiave API**, per ogni voce - vedi [La chiave API](../api-key/).
- **Valori predefiniti per i nuovi percorsi** - i giorni e le ore in cui un percorso viene tenuto aggiornato, se il ritorno viene creato insieme a esso, i tipi di segnalazione e le impostazioni opzionali con cui inizia ogni nuovo percorso, e l'entità da cui parte un percorso pianificato sulla scheda.
- **Avviso di quota** - vedi [Quota](../quota/).
- **Fonti di dati** - vedi [Fonti di dati](../data-sources/).
- **Unità di distanza** - chilometri o miglia per tutte le voci insieme, qualunque unità usi il resto di Home Assistant: le distanze delle segnalazioni, il loro `summary`, gli eventi e tutto ciò che è sulla scheda. **Unità di Home Assistant** è l'impostazione predefinita. Il sensore **Lunghezza del percorso** ha un'unità propria, che si cambia nelle impostazioni dell'entità.

![Configura nella voce TomTom Impostazioni: cambiare la chiave API, i valori predefiniti per i nuovi percorsi, l'avviso di quota e le fonti di dati](../../../assets/docs/tomtom-config.png)
