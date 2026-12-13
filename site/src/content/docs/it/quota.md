---
title: "Quota"
description: "Quanto costa ogni interrogazione, come conta l'integrazione, quando avvisa e cosa succede quando una quota è esaurita."
---

Il piano gratuito di TomTom è un numero di richieste per API al mese. L'integrazione conta ogni richiesta che invia, avvisa prima che le richieste del mese finiscano, può limitare quanto si spende in un giorno e mantiene attiva ogni voce quando un'API non ne ha più.

## Quanto costa un'interrogazione

| API | Usata per | Gratis al mese |
|---|---|---|
| Traffic Incident Details | le segnalazioni di un'area o di un tracciatore: una richiesta per interrogazione, una in più ogni 10.000 km² di ricerca. Su un percorso, una ogni cinque nuove segnalazioni, chiesta una volta sola | **2.500** |
| Routing | un percorso live e le segnalazioni su di esso: una richiesta per interrogazione nelle sue ore; nel pianificatore della scheda, una per l'anteprima e una quando viene salvato (due con il ritorno) | 20.000 |
| Search (Geocoding) | gli indirizzi con cui si configura un percorso; l'unica richiesta che verifica la chiave | 20.000 |
| Search API | i suggerimenti mentre si scrive un indirizzo nel pianificatore della scheda: una richiesta a ogni pausa (da tre lettere in poi) | **2.500** |
| Traffic Flow raster tiles | il flusso sulla mappa della scheda: alcuni tasselli per vista, recuperati di nuovo a ogni interrogazione della voce mentre qualcuno guarda | 200.000 |

Le 2.500 di Incident Details sono quelle su cui fare i conti: sono circa tre interrogazioni all'ora per tutte le voci dell'installazione. Con l'ora predefinita un'area ne spende circa 720 al mese; un percorso live solo quanto costano le sue nuove segnalazioni, perché le segnalazioni stesse arrivano con la richiesta Routing. Ogni modulo dice quanto costa la sua voce. Quanto chiede TomTom oltre il piano gratuito è nella sua [pagina dei prezzi](https://developer.tomtom.com/pricing).

Cosa tiene basso il conteggio:

- **Un intervallo di aggiornamento più lungo** per un'area o un tracciatore: ogni interrogazione è una richiesta Incident Details. Con **0** la voce viene recuperata solo quando lo chiede l'azione `tomtom.refresh`.
- **Giorni e ore per un percorso**: fuori da essi non viene recuperato nulla.
- **Recupera i dettagli delle segnalazioni** spento per un percorso, oppure **Minuti tra le richieste dei dettagli** sotto di esso - vedi [Percorso (partenza/destinazione)](../route/).
- **Il flusso del traffico su meno schede**: i suoi tasselli hanno una quota propria.

## Tenere il conto

Ogni voce ha un sensore **Richieste TomTom questo mese**, con il conteggio per API come attributi, e accanto un sensore per ogni API. Il dispositivo **TomTom Generale** ha lo stesso per tutte le voci insieme, così la spesa del mese è nella pagina del dispositivo e nella cronologia - vedi [Entità create](../entities/). Contano ciò che chiede questa integrazione: una chiave usata anche altrove risulta più alta presso TomTom.

![I sensori diagnostici di TomTom Generale: tutte le richieste di questo mese, un contatore per API con blitzer.de e i tasselli del flusso, Lufop oggi, e Quota a rischio su OK](../../../assets/docs/tomtom-quota-check.png)

## L'avviso prima che le richieste del mese finiscano

Dall'ottavo giorno del mese, il conteggio di ogni API viene proiettato a fine mese al ritmo tenuto finora, con la durata effettiva del mese. L'avviso arriva in due fasi, ognuna come riparazione in **Impostazioni → Sistema → Riparazioni** che indica l'API e i numeri - "14200 di 20000 richieste Routing gratuite dopo 18 giorni; a questo ritmo circa 24500 entro fine mese":

| Fase | Quando | Riparazione |
|---|---|---|
| Prima | La proiezione raggiunge una percentuale del piano gratuito - 80 %, se non impostato diversamente. | **Le richieste Routing del mese scarseggiano** |
| Seconda | La proiezione raggiunge l'intero piano. | **Il contingente Routing non basterà per il mese** |

Entrambe spariscono da sole quando il ritmo cala, e con il nuovo mese. Il sensore **Quota a rischio** su TomTom Generale resta acceso durante entrambe, per un'automazione che lo inoltri, e la proiezione si trova su ogni sensore per API come `projected_month`.

## Il limite giornaliero di Incident Details

Un avviso non ferma nulla; il limite giornaliero sì. **Richieste Incident Details al giorno, al massimo** conta tutte le voci insieme da mezzanotte a mezzanotte UTC. Una volta raggiunto, non viene inviata nessuna richiesta Incident Details fino al giorno dopo - con l'effetto che ha [una quota esaurita](#quando-una-quota-è-esaurita) - e la riparazione **Le richieste Incident Details del giorno sono esaurite** indica il conteggio, il limite e l'ora in cui finisce nel tuo fuso orario. Nel frattempo **Quota a rischio** è acceso.

**80** se non impostato diversamente, il che fa durare le 2.500 per tutto il mese; **0** è nessun limite. Una sola area interrogata ogni 15 minuti fa 96 al giorno: allunga il suo intervallo, o alza il numero.

## Quando una quota è esaurita

TomTom conta per API, e risponde a quella che non ha più richieste con *insufficient funds* mentre le altre continuano a rispondere. Non è una chiave rifiutata: l'integrazione genera la riparazione **TomTom non ha più richieste Incident Details disponibili**, con l'API e il conteggio del mese, e ogni voce continua a funzionare con ciò che ancora riceve.

| Voce | Senza Incident Details |
|---|---|
| Area, tracciatore | Nessuna segnalazione TomTom. Gli autovelox delle altre fonti e il flusso del traffico restano. |
| Percorso | Il percorso, il suo tempo di percorrenza e le sue segnalazioni restano. Le nuove segnalazioni arrivano come le indica il percorso stesso - tipo, luogo e ritardo - senza l'intero tratto, i numeri di strada, la descrizione di TomTom e i suoi orari. |

- Per tutto questo tempo il sensore **Segnalazioni** della voce riporta `incident_details_ok: false`, e la [scheda](../card/) lo dice sopra il suo elenco.
- L'API viene interrogata di nuovo con la prossima richiesta che la riguarda, non prima di un'ora dopo il rifiuto. La riparazione sparisce con la prima risposta, e le segnalazioni che tornano con essa non vengono annunciate come nuove.
- Senza Routing un percorso non può essere calcolato: la sua interrogazione fallisce - vedi [quando una richiesta non riesce](#quando-una-richiesta-non-riesce).

![La scheda su un percorso da Marietta al centro di Atlanta con il suo tempo di percorrenza, la sua mappa e una segnalazione di lavori in corso, e sopra l'elenco la riga: Le nuove segnalazioni arrivano senza dettagli: le richieste Incident Details sono esaurite per ora](../../../assets/docs/tomtom-card-quota-reached.png)

## Impostazioni della quota

**TomTom Impostazioni → Configura → Avviso di quota** ha due sezioni, entrambe ripiegate finché non le apri:

| Sezione | Campo | Predefinito | Cosa fa |
|---|---|---|---|
| **TomTom** | **Avvisa quando le richieste del mese scarseggiano o non basteranno** | acceso | Entrambe le fasi dell'[avviso del mese](#lavviso-prima-che-le-richieste-del-mese-finiscano). |
| **TomTom** | **Avvisa da questa quota delle richieste del mese** | 80 % | Dove inizia la prima fase; al 100 % le due fasi sono una sola. Un'installazione precedente alla 1.1.0 mantiene il 100 % che aveva. |
| **TomTom** | **Richieste Incident Details al giorno, al massimo** | 80 | [Il limite giornaliero](#il-limite-giornaliero-di-incident-details); 0 è nessun limite. |
| **Lufop** | **Avvisa quando le richieste del giorno scarseggiano o sono esaurite** | acceso | Lo stesso per il giorno di Lufop - vedi [Fonti di dati](../data-sources/). |
| **Lufop** | **Avvisa a partire da questa percentuale delle richieste del giorno** | 80 % | Dove inizia la prima fase di Lufop; la seconda arriva quando le richieste del giorno sono tutte usate. |

Gli interruttori valgono per gli avvisi. Una quota che TomTom dichiara esaurita e un limite giornaliero raggiunto vengono segnalati in ogni caso.

## Quando una richiesta non riesce

Una richiesta che TomTom rifiuta fa fallire l'interrogazione dove la voce non può farne a meno - una chiave che ha smesso di funzionare, o un percorso senza più richieste Routing. Tre interrogazioni fallite di seguito generano una riparazione in **Impostazioni → Sistema → Riparazioni** che ne indica il motivo.

TomTom limita inoltre una chiave gratuita a cinque richieste al secondo, su tutte le API. L'integrazione fa passare ogni richiesta dell'installazione da un solo varco, al massimo quattro al secondo e quattro in corso, così un riavvio che fa partire tutte le voci insieme resta entro il limite.
