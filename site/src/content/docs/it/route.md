---
title: "Percorso"
description: "Un percorso che TomTom ricalcola a ogni interrogazione, con il traffico del momento: i suoi campi, i suoi sensori e quanto costa."
---

Un percorso che TomTom calcola da una partenza, una destinazione e punti intermedi facoltativi - e ricalcola a ogni interrogazione, con il traffico del momento: la strada più veloce adesso, quanto tempo richiede, quanto di questo è ritardo, e le segnalazioni proprio su quella strada. Ogni estremo è una zona, un punto sulla mappa o un indirizzo; un indirizzo viene cercato tramite il geocoder di TomTom e mostrato prima di essere accettato.

## I campi

| Campo | Descrizione |
|---|---|
| **Crea anche il ritorno** | Una seconda voce, da destinazione a partenza, calcolata in quella direzione - in autostrada il ritorno è l'altra carreggiata, e una coda su una non lo è sull'altra. **Nome del ritorno** le dà il nome; ad esempio "Casa" e "Lavoro". Proposto solo durante la configurazione di un percorso. |
| **Giorni in cui il percorso viene tenuto aggiornato**, **Da**, **A** | Quando il percorso interroga TomTom. Fuori da quelle ore non viene recuperato nulla - né il percorso né le segnalazioni - finché non lo chiede l'azione `tomtom.refresh`. Tutti i giorni e la stessa ora a entrambi gli estremi significa sempre; un intervallo oltre la mezzanotte prosegue nel giorno dopo. Il ritorno ha ore proprie nello stesso modulo, perché si percorre in un altro momento della giornata. |
| **Recupera i dettagli delle segnalazioni** | Se a Incident Details viene chiesto il resto di una nuova segnalazione: l'intero tratto, dove inizia e finisce, i numeri di strada, la descrizione di TomTom e i suoi orari - una richiesta ogni cinque nuove segnalazioni. Acceso per impostazione predefinita. Spento, il percorso non costa nessuna richiesta Incident Details, e le sue segnalazioni mostrano ciò che indica il percorso stesso: tipo, luogo e ritardo. |
| **Minuti tra le richieste dei dettagli** | Ogni quanto vengono chiesti i dettagli, indipendentemente da quanto spesso viene interrogato il percorso. Vuoto - l'impostazione predefinita - è a ogni interrogazione. Con 30, una nuova segnalazione compare subito come la indica il percorso e i suoi dettagli seguono entro mezz'ora: più segnalazioni per richiesta, e nessuna richiesta per una coda che nel frattempo è già sparita. |

Il percorso stesso viene ridotto a qualche centinaio di punti e salvato con la voce, e sostituito dal percorso del momento a ogni interrogazione. Quando la strada più veloce diventa un'altra, la voce genera un evento `tomtom_route_changed`.

## Cosa aggiunge un percorso

Un percorso live porta più delle sue segnalazioni:

- Tre sensori in più: **Tempo di percorrenza**, **Ritardo da traffico** e **Lunghezza del percorso**, in minuti e chilometri, con il tempo senza traffico, il tempo tipico per quell'ora e il momento in cui sono stati calcolati come attributi.
- Il **ritardo** è il tempo di percorrenza meno il tempo su strada libera - qualunque cosa ci sia sulla strada. Il `trafficDelayInSeconds` di TomTom conta solo le code, e dei lavori in corso a passo d'uomo costano minuti che non conta.
- Sulla [scheda](../card/): il tempo di percorrenza in grande sotto il titolo, la riga sotto che dice quanto è traffico in verde, giallo o rosso, e i tratti del percorso rallentati dal traffico, colorati lungo la linea.
- Le segnalazioni stesse arrivano con ogni percorso, senza richieste in più: la Routing API indica ciò che il percorso attraversa - una coda, lavori in corso, una chiusura, un incidente - come sue sezioni, ognuna con l'id di TomTom. Per quelle nuove, a Incident Details viene chiesto il resto - la descrizione di TomTom, la strada, dove inizia e finisce il tratto, da quando e fino a quando - cinque segnalazioni per richiesta, e la risposta viene conservata, così una coda che dura un'ora viene cercata una volta e non a ogni interrogazione. Finché non arriva il suo turno, una segnalazione mostra ciò che dice la sezione. Vengono cercate solo le segnalazioni che la voce mostra - un tipo disattivato, una coda sotto **Coda da questo ritardo** o una segnalazione nella lista nera non costano nulla - e **Recupera i dettagli delle segnalazioni** disattiva queste richieste, mentre il campo dei minuti le distanzia.

## Consigliato per un tragitto pendolare

Un percorso di andata e il ritorno, ognuno con le proprie ore - dalle 06:00 alle 09:00 nei giorni feriali per andare al lavoro, dalle 15:00 alle 19:00 per tornare a casa - interrogati ogni 15 minuti. In quelle ore ogni interrogazione è una richiesta Routing, più una richiesta Incident Details ogni cinque segnalazioni nuove; fuori da esse, nessuna.
