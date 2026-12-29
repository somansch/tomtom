---
title: "Fonti di dati"
description: "blitzer.de e Lufop come altre fonti oltre a TomTom: cosa aggiungono, ogni quanto vengono interrogate e i loro limiti."
---

TomTom è l'unica fonte che ogni voce ha. Le altre si attivano per tutte le voci insieme in **⚙ TomTom Impostazioni → Configura → Fonti di dati**, e ogni voce sceglie comunque i suoi tipi. Una fonte aggiunge solo ciò che TomTom non ha, con tipi propri: non ne viene preso nulla che anche TomTom segnala, quindi nessuna segnalazione sta due volte nell'elenco.

## blitzer.de

Autovelox e controlli del traffico, fissi e mobili, in Germania e nei paesi vicini. Nessuna chiave, nessun account. Arrivano sotto sette tipi in base a ciò che si misura - un autovelox fisso, uno mobile, uno su rimorchio, una telecamera semaforica, un controllo della velocità media, un controllo della distanza, un controllo di polizia - ognuno con un simbolo proprio, tutti disegnati in rosso.

Un ottavo tipo porta i comunicati sul traffico della polizia, che blitzer.de trasmette: un bollettino scritto per esteso in tedesco, riferito a un punto - "A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn" - in `description`, con la strada e la città come luogo, sotto un megafono nello stesso rosso.

Una segnalazione prende il nome da ciò che è esattamente (un autovelox con telecamera semaforica, un autovelox in galleria, un controllo dell'alcol) seguito dal suo limite - `speed_limit` come attributo - poi via e città, poi la nota di blitzer.de in `description`, dove ce n'è una. Un autovelox o un controllo mobile porta la conferma della comunità: quando è stata l'ultima, `confirmed_at`, e quante sono, `confirmations` - la scheda mostra entrambe, il numero con un massimo di tre stelle. I controlli di peso e altezza non vengono richiesti.

Ogni segnalazione dice chi l'ha segnalata in `provider` - `tomtom`, `blitzer` o `lufop` - e la scheda può mostrare il logo della fonte sotto il suo simbolo: **Logo del fornitore** in **Impostazioni → Elenco**.

### Ogni quanto viene interrogata

In un'area la fonte viene interrogata una volta per interrogazione - e dove la risposta torna raggruppata, cosa che in una città accade oltre qualche centinaio di marcatori, ogni gruppo viene chiesto di nuovo in un riquadro più piccolo: un cerchio di 10 km su Monaco di Baviera è arrivato a circa 30 richieste per interrogazione. Lungo un percorso live viene interrogata riquadro per riquadro, a 6 km l'uno dall'altro, al massimo 40 riquadri per interrogazione, e resta solo ciò che sta entro 60 m dalla linea del percorso - la strada e i suoi bordi, la stessa tolleranza che l'integrazione Blitzer usa per un percorso calcolato da TomTom.

È noto che blitzer.de blocca un indirizzo che lo interroga troppo spesso, quindi un'ora tra le interrogazioni è il ritmo ragionevole per una voce con questa fonte attiva. Ogni richiesta viene contata nel sensore **blitzer.de questo mese** della voce e nel totale dell'installazione; non c'è nessun piano con cui confrontarle. Un'interrogazione di blitzer.de che fallisce non costa nulla a quella di TomTom: le ultime segnalazioni che ha portato restano finché non risponde di nuovo, e il log lo dice una volta.

Due parole sulla provenienza: blitzer.de non ha pubblicato un'API. L'integrazione legge ciò che legge la mappa del sito stesso, come fa da anni l'integrazione Blitzer - il che può cambiare o chiudersi a discrezione di blitzer.de, ed è il motivo per cui la fonte è spenta finché non la attivi.

## Lufop

Autovelox, fissi, mobili (compresi quelli nei cantieri) e semaforici, e controlli della velocità media, dalla banca dati radar di [lufop.net](https://lufop.net): un'API documentata con una chiave personale gratuita da [api.lufop.net](https://api.lufop.net/), inserita in **Fonti di dati** con l'unico paese che ogni voce richiede - una richiesta è limitata a un paese, e il piano gratuito risponde per Francia, Belgio e Svizzera, 200 richieste al giorno, 10 al minuto e 200 radar per richiesta. Con una chiave salvata, l'elenco propone i paesi consentiti dal suo piano.

L'integrazione distanzia ogni richiesta dell'installazione di almeno 6,5 s dalla precedente e interroga un percorso in cerchi di 5 km ogni 8 km, al massimo 12 per interrogazione, quindi un percorso lungo e un intervallo breve sono ciò a cui fare attenzione rispetto alle 200 del giorno.

I radar arrivano sotto i quattro tipi che Lufop sa distinguere; `provider` dice `lufop`. Un autovelox presente sia in blitzer.de sia in Lufop - lo stesso tipo entro 40 m - è una sola segnalazione, quella di blitzer.de con la sua nota e le sue conferme, e `providers` le indica entrambe.

### Il giorno di Lufop

Il piano di Lufop conta un giorno alla volta, da mezzanotte a mezzanotte UTC, quindi anche le sue richieste vengono contate sullo stesso giorno: **Lufop oggi** per voce e per l'installazione, con le 200 del piano e quante ne restano come attributi, e l'avviso di quota lo dice - come riparazione e sul sensore **Quota a rischio** - quando il conteggio di oggi raggiunge la percentuale impostata nella sezione **Lufop** dell'avviso di quota - 80 % se non modificata, con un interruttore proprio.

Lì contano i numeri di Lufop: ogni quarto d'ora l'integrazione chiede al documento della chiave di Lufop (una chiamata che non costa quota) quante richieste ha usato oggi la chiave e quante ne consente il suo piano - Lufop conta anche tutto il resto che usa la chiave, e il limite di un piano a pagamento sostituisce le 200 gratuite. Il sensore riporta ciò che resta come `lufop_remaining_today` e il piano come `lufop_plan`.

Quando il giorno è esaurito, la riparazione lo dice con parole proprie: Lufop rifiuta ogni richiesta fino a mezzanotte UTC, e la riparazione indica quell'ora in ora locale.

![La scheda in tedesco su un percorso verso Berlino: il percorso con il suo flusso del traffico, la barra dei tipi accanto alla mappa, una corsia chiusa da TomTom con la sua descrizione, e un autovelox mobile da blitzer.de confermato dalla comunità con tre stelle](../../../assets/docs/tomtom-card-berlin.png)
