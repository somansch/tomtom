---
title: "Panoramica"
description: "Cosa fa l'integrazione TomTom per Home Assistant, a chi serve e l'avvio rapido."
---

Per sapere cosa c'è sulla strada, di solito bisogna aprire un'app sul telefono. Questa integrazione porta le segnalazioni sul traffico di TomTom in Home Assistant: code, strade e corsie chiuse, lavori in corso, incidenti, veicoli in panne e il meteo sulla strada - e, per un tragitto abituale, quanto tempo richiede in questo momento. Possono stare sulla tua dashboard, alimentare le notifiche che usi già e rispondere alla domanda "cosa c'è in giro adesso" senza che tu debba andare a cercarlo.

Configuri un'area o un percorso. Un'area è un punto centrale più un raggio. Un percorso viene calcolato da TomTom da una partenza e una destinazione - di nuovo a ogni interrogazione, con il traffico del momento. Ciò che TomTom segnala lì arriva come entità `geo_location`. Queste funzionano in modo nativo sulla [scheda mappa](https://www.home-assistant.io/dashboards/map/) di Home Assistant, ognuna con la sua distanza, la sua strada, il tratto che copre e che cosa è davvero.

Tutto viene dalle API di TomTom, con una sola chiave gratuita: Traffic Incident Details per le segnalazioni di un'area, la Routing API per un percorso live e le segnalazioni su di esso, la Search API per gli indirizzi con cui si configura un percorso, e i tasselli Traffic Flow che la scheda stende sulla sua mappa.

![La scheda TomTom nei suoi tre formati su un percorso da Marietta al centro di Atlanta: verticale e orizzontale con il tempo di percorrenza, il ritardo da traffico, il flusso del traffico sulla mappa e lungo il percorso, l'incidente e le code lungo il tragitto, la barra dei tipi e il pulsante Google Maps, e il formato minimale su una sola riga](../../../assets/docs/tomtom-card-overview.png)

Motivi tipici per usarla:

- **Essere avvisato nel momento in cui spunta qualcosa di nuovo.** Una notifica push, un annuncio vocale o qualunque cosa usi già. Il [blueprint](blueprint/) incluso lo configura senza YAML.
- **Chiedere cosa c'è in giro prima di partire.** Un solo messaggio che elenca tutto ciò che è segnalato in quel momento - a un'ora fissa, quando esci di casa o su richiesta.
- **Sapere quanto tempo richiede il tragitto adesso.** Un percorso dalla partenza alla destinazione viene calcolato a ogni interrogazione con il traffico del momento: la strada più veloce adesso, i minuti che richiede e quanti di questi sono ritardo, come sensori e sulla scheda - e le segnalazioni proprio su quella strada. Vedi [Percorso](route/).
- **Metterla su una dashboard.** La [scheda TomTom](card/) è inclusa nell'integrazione: le segnalazioni della voce come elenco, prima le più vicine, con sopra una mappa, il tratto di strada coperto da ogni segnalazione disegnato sotto il suo simbolo, e il tempo di percorrenza in grande sotto il titolo. Niente da scaricare e nessuna risorsa da registrare.
- **Vedere come scorre il traffico.** La mappa della scheda stende il flusso del traffico di TomTom sulle strade, recuperato per la vista sullo schermo mentre guardi - così un tragitto osservato mostra la coda che si forma prima che venga segnalata. Vedi [Flusso del traffico](card-traffic/).
- **Vederlo su una mappa**, con un simbolo per ogni tipo di segnalazione, su una fonte della mappa per ogni voce.
- **Osservare un tragitto invece di un cerchio.** Lascia che TomTom calcoli il percorso, e la ricerca corre lungo di esso.
- **Scrivere una segnalazione in una riga.** Ogni entità porta un `summary` già pronto, così una scheda o una notifica usa un campo invece di sei.

TomTom classifica ogni segnalazione sotto uno di tredici tipi: una coda, una corsia chiusa, una strada chiusa, lavori in corso, un incidente, un veicolo in panne, condizioni pericolose, nebbia, pioggia, ghiaccio, vento, allagamento - e tutto ciò a cui non sa dare un nome. Ognuno è un interruttore della voce, così una voce può segnalare solo chiusure e incidenti mentre un'altra prende tutto; vedi [Tipi di segnalazione](kinds/).

C'è ancora una cosa, che vive solo sulla scheda e non in un'entità: il [flusso del traffico](card-traffic/), le strade colorate in base a come vi scorre il traffico, recuperato per la parte di mappa sullo schermo solo mentre qualcuno la guarda.

## Avvio rapido

1. **Installa** tramite il [Marketplace (HACS)](installation/#marketplace-hacs) o [a mano](installation/#manuale).
2. Ottieni una chiave API TomTom gratuita - la configurazione della prima voce ti dice come, e basta un minuto: registrati su [developer.tomtom.com](https://developer.tomtom.com/), e la chiave ti aspetta nella dashboard. Nessun metodo di pagamento.
3. Vai su **Impostazioni → Dispositivi e servizi → Aggiungi integrazione** e cerca "TomTom". Incolla la chiave, imposta i valori predefiniti con cui inizia ogni nuovo percorso - o lasciali come sono - e poi termina oppure passa subito alla tua prima voce: dalle un nome e scegli una modalità di ricerca ([Aggiungere un'area, un tracciatore o un percorso](setup/)).
4. Scegli cosa segnalare: i tredici [tipi di segnalazione](kinds/). Tutti attivi per impostazione predefinita.
5. Mettila su una dashboard. **Aggiungi scheda → TomTom** ti dà la [scheda inclusa nell'integrazione](card/). Oppure inserisci la fonte `tomtom_<entry>` della voce nella [scheda mappa](map-card/).
6. Preferisci essere avvisato invece di andare a guardare? Crea un'automazione dal [blueprint Report Alerts](blueprint/), che viene installato insieme all'integrazione. Senza YAML.

Aggiungi l'integrazione stessa una sola volta. Ogni altra voce si aggiunge con **Aggiungi voce** nel riquadro "TomTom" - una per ogni area o percorso, ognuna con le proprie entità. La chiave viene chiesta una volta e vale per tutte.

Questa è tutta la configurazione. Le altre pagine trattano le singole opzioni in modo più approfondito.
