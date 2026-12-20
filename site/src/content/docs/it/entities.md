---
title: "Entità create"
description: "Ogni sensore che l'integrazione crea, il dispositivo TomTom Generale e ogni attributo di una segnalazione."
---

Ogni voce crea queste entità. I sensori hanno il nome nella lingua del tuo Home Assistant:

| Entità | ID di esempio | Descrizione |
|---|---|---|
| Sensore di conteggio: **Segnalazioni** | `sensor.<entry>_reports` | Quante segnalazioni fornisce la voce - le più vicine, limitate a **Numero di segnalazioni**; `in_range` dice quante ce ne sono in tutto. I suoi attributi suddividono il conteggio per tipo, riportano `last_update` e `new` - contati sulle stesse segnalazioni fornite, quindi coincidono con il badge della scheda - e sono l'unico posto in cui si possono leggere le impostazioni della voce e i valori di un percorso live: `search_mode`, `new_minutes`, `distance_unit`, e su un percorso live `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` e `route_changed`. `incident_details_ok` è false finché la voce resta senza Incident Details - nessuna richiesta rimasta presso TomTom, o limite giornaliero raggiunto - vedi [quando una quota è esaurita](../quota/#quando-una-quota-è-esaurita). |
| Un'entità `geo_location` per segnalazione | `geo_location.<entry>_road_closed_a8` | Create e rimosse man mano che le segnalazioni compaiono e spariscono. Non c'è un insieme fisso di entità. Prendono il nome dal tipo e dalla strada, o dal luogo in cui inizia il tratto. |
| Numero: **Nuova per** | `number.<entry>_new_for` | Per quanti minuti una segnalazione conta come nuova. La stessa impostazione del modulo delle opzioni, messa dove è elencato il sensore che governa. Cambiarla è l'unica modifica che **non** ricrea la voce. |
| Pulsante: **Aggiorna** | `button.<entry>_refresh` | Interroga subito la voce, qualunque sia il suo intervallo. Come l'azione `tomtom.refresh`. |
| Sensore diagnostico: **Ultimo aggiornamento** | `sensor.<entry>_last_updated` | Quando la voce ha interrogato le sue segnalazioni l'ultima volta. |
| Sensori di conteggio: **Tutti gli autovelox**, **Nuovi autovelox** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Quante delle segnalazioni fornite vengono da blitzer.de o Lufop, e quante di esse sono state segnalate nella finestra "nuova" della voce - le stesse segnalazioni che conta **Segnalazioni** e che mostra la scheda, quindi il conteggio delle nuove è il badge della scheda. Il conteggio delle nuove scorre da solo, una volta al minuto, tra le interrogazioni. Il conteggio per fonte (`blitzer`, `lufop`) e per tipo come attributi, `in_range` per il numero oltre il limite, e `sources_ok`: false finché blitzer.de o Lufop non risponde, e dopo tre interrogazioni così le sue segnalazioni spariscono dal conteggio finché non risponde di nuovo. Un autovelox segnalato da entrambe le fonti conta una volta, sotto entrambe. |
| Solo percorso live: **Tempo di percorrenza**, **Ritardo da traffico**, **Lunghezza del percorso** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Quanto tempo richiede il percorso adesso, quanto di questo è ritardo, e quanto è lungo - vedi [Percorso (partenza/destinazione)](../route/). |
| Sensore diagnostico: **Richieste TomTom questo mese** | `sensor.<entry>_tomtom_requests_this_month` | Ogni richiesta che questa voce ha inviato a TomTom in questo mese di calendario, con il conteggio per API e il totale del mese scorso come attributi. Riparte da zero con il mese. Accanto un altro sensore per ogni API, tra cui **blitzer.de questo mese** quando quella fonte è attiva. |
| Sensori diagnostici: **Incident Details questo mese**, **Routing questo mese**, **Geocoding questo mese**, **Tasselli del flusso questo mese** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Lo stesso, uno per ogni API addebitata a questa voce, ognuno rispetto al proprio piano gratuito - i tasselli del flusso sono quelli che una scheda ha recuperato mentre mostrava questa voce. |

## TomTom Generale

La voce **⚙ TomTom Impostazioni** ([Configurazione](../setup/#tomtom-impostazioni)) porta il dispositivo **TomTom Generale** con i totali dell'installazione: tutte le voci insieme, più ciò che non appartiene a nessuna, la verifica della chiave e i tasselli del flusso.

| Entità | ID di esempio | Descrizione |
|---|---|---|
| **Tutte le richieste questo mese** | `sensor.tomtom_general_all_requests_this_month` | Ogni richiesta del mese, con il conteggio per API come attributi. |
| Sensore binario **Quota a rischio** | `binary_sensor.tomtom_general_quota_at_risk` | Acceso finché si prevede che il piano gratuito di un'API si esaurisca questo mese, finché TomTom ne dichiara uno esaurito, e finché il limite giornaliero di Incident Details è raggiunto - vedi [Quota](../quota/). Quali API sono a rischio, e il conteggio previsto di ogni API a fine mese, come attributi; `used_up` elenca quelle che TomTom rifiuta, e `incident_details_day_limit` e `incident_details_day_limit_reached` riportano il limite giornaliero e se oggi è stato raggiunto. |
| **Incident Details questo mese**, **Routing questo mese**, **Geocoding questo mese**, **Reverse Geocoding questo mese**, **Ricerca questo mese**, **Tasselli del flusso questo mese**, e con una fonte attiva **blitzer.de questo mese** e **Lufop oggi** | `sensor.tomtom_general_incident_details_this_month`, ... | Uno per API - le sei che elenca la dashboard di TomTom - ognuno con il suo piano gratuito come `free_per_month`, e accanto `remaining` e `used_percent`. |

## Il dispositivo della voce

Ogni voce riceve un **dispositivo** proprio, con il nome della voce. Il campo **modello** del dispositivo dice come cerca: `Radius`, `Tracker` o `Route`. Tutte le entità di una voce, marcatori compresi, si raggruppano sotto quell'unica scheda del dispositivo.

Ogni `last_update` è il momento in cui la voce ha *recuperato* i dati l'ultima volta, non il momento in cui i suoi dati sono cambiati l'ultima volta.

## Attributi di una segnalazione

L'entità `geo_location` di ogni segnalazione riporta:

| Attributo | Descrizione |
|---|---|
| `state` | Distanza in km (o miglia). Dal punto centrale dell'area, dal tracciatore oppure - su un percorso - il tragitto lungo il percorso dalla sua partenza fino a dove inizia la segnalazione, così i marcatori si leggono come il viaggio: questo al km 3, quello al km 23. |
| `source` | `tomtom_<entry>`, il nome visualizzato in minuscolo e convertito in slug. Permette a una scheda mappa di selezionare una sola voce. |
| `area` | Il nome visualizzato che hai dato a questa voce. |
| `type` | Il tipo, come chiave - vedi [Tipi di segnalazione](../kinds/). |
| `type_name` | Lo stesso a parole, nella lingua del **server** in **Impostazioni → Sistema → Generale**: "Lavori in corso" su uno italiano. |
| `summary` | L'intera segnalazione in una riga leggibile, così una scheda scrive un campo invece di sei: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Il tipo, la lunghezza del tratto, i minuti che costa, dove si trova, poi la descrizione di TomTom dopo il trattino. Compaiono solo i valori inviati da TomTom. |
| `description` | La descrizione di TomTom di ciò che succede, nella lingua del server dove ne ha una: "Corsia chiusa; Corsia di sinistra chiusa; Carreggiata ridotta a una corsia; Lavori in corso". |
| `events` | Lo stesso come elenco, ognuno con il `code` dell'evento di TomTom, la sua `description` e la sua `category`. |
| `id`, `short_id` | L'id dell'incidente di TomTom, e la sua parte finale dopo l'ultimo trattino - la forma che indicano le sezioni di un percorso live, e sotto cui è registrata l'entità: la parte prima indica la fonte da cui TomTom ha preso l'incidente e varia tra le regioni. Una segnalazione di blitzer.de è registrata sotto l'id di blitzer.de dopo la sua cifra iniziale - `94657`, o `98878-T1` per un secondo autovelox nello stesso punto - e una di Lufop sotto l'id di Lufop. Entrambi si possono inserire nella lista nera. |
| `road`, `roads` | I numeri di strada, "A8 / E52", e come elenco. Vuoto per una via. |
| `from`, `to`, `place` | Dove inizia e finisce il tratto, come lo chiama TomTom, ed entrambi in un unico testo con la strada. |
| `length` | Il tratto in metri. |
| `delay`, `delay_minutes` | Quanto costa: i secondi come li invia TomTom, e arrotondati per eccesso a minuti interi. Assente dove TomTom non ne indica - per una strada chiusa, ad esempio. Su un percorso, il ritardo misurato adesso sul percorso. |
| `speed`, `speed_unit` | Nella segnalazione di un percorso, a che velocità scorre il traffico nel tratto, nell'unità di velocità del sistema: km/h, o mph su un sistema imperiale. |
| `magnitude`, `magnitude_name` | Quanto è grave: `minor`, `moderate`, `major`, `indefinite` (una chiusura) o `unknown`, e la parola corrispondente. |
| `probability` | `certain`, `probable`, `risk_of` o `improbable`. |
| `created`, `created_at` | Quando TomTom l'ha segnalata per la prima volta - oppure, per la segnalazione di un percorso i cui dettagli non sono ancora stati recuperati, quando questa voce l'ha vista per la prima volta: `2026-10-16 21:25:30` in ora locale, e lo stesso in ISO 8601. |
| `ends_at` | Quando TomTom prevede che finisca, in ISO 8601, dove lo dice. |
| `polyline` | Il tratto di strada, come polilinea codificata di Google. La [scheda TomTom](../card/) lo disegna come una fascia lungo la strada. |
| `end_latitude`, `end_longitude` | L'estremo finale di quel tratto; `latitude` e `longitude` sono il suo inizio. |
| `reports`, `last_report_at` | Quanti automobilisti l'hanno segnalata e quando l'ultimo, per una segnalazione della comunità. |
| `provider`, `providers` | Chi l'ha segnalata - `tomtom`, `blitzer` o `lufop` - e ogni fonte che la elenca. |
| `speed_limit`, `confirmed_at`, `confirmations` | Per un autovelox di blitzer.de: il suo limite in km/h, quando la comunità l'ha confermato l'ultima volta e quante volte. |
| `url` | Un link alla segnalazione. Da blitzer.de: la mappa di blitzer.de con la segnalazione aperta - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Da TomTom: il pianificatore di percorsi di TomTom centrato sul tratto e ingrandito per inquadrarlo - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; il pianificatore non ha una pagina per una singola segnalazione, quindi questo è il suo punto, e la segnalazione compare lì quando le informazioni sul traffico del pianificatore sono attive. Non contiene una lingua: il pianificatore sceglie quella di chi legge. Nessuno per una segnalazione di Lufop. |
| `blitzer_key` | Per una segnalazione di blitzer.de: l'id proprio di blitzer.de, quello che indicano i link della sua mappa. |

L'`icon` dell'entità è quella propria del tipo - `mdi:car-multiple` per una coda, `mdi:excavator` per i lavori in corso - ed è ciò che la scheda disegna nel marcatore e all'inizio di una voce dell'elenco.
