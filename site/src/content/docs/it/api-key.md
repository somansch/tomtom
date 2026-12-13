---
title: "La chiave API"
description: "Come ottenere una chiave API TomTom gratuita, dove viene conservata e cosa vede TomTom."
---

Tutto qui viene da TomTom, che richiede una chiave API. È gratuita, e non c'è nessun metodo di pagamento da inserire:

1. Registrati su [developer.tomtom.com](https://developer.tomtom.com/).
2. Subito dopo, **API & SDK Keys** nella dashboard elenca già una chiave, *My First API key*, con ogni API abilitata. Copiala.
3. Incollala nella configurazione della prima voce. Viene conservata nell'archivio privato di Home Assistant, mai in una voce, e serve ogni voce di questa installazione. **Configura** nella voce **TomTom Impostazioni** la sostituisce per tutte.

## Cosa vede TomTom

Ciò di cui si occupa una voce e nient'altro: il riquadro in cui cerca un'area o un tracciatore, la partenza, la destinazione e i punti intermedi di un percorso, e un indirizzo così come l'hai scritto. La posizione di casa del tuo Home Assistant non viene mai inviata - la verifica della chiave chiede di un punto fisso ad Amsterdam, e un indirizzo viene cercato senza preferenza per la zona di casa tua, quindi per una via che esiste in due città va scritta anche la città.
