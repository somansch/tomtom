---
title: "Tipi di segnalazione"
description: "I tredici tipi sotto cui TomTom classifica una segnalazione, e gli otto che aggiungono le altre fonti."
---

TomTom classifica ogni segnalazione sotto una categoria. Le tredici che ha, e la chiave con cui ognuna è indicata:

| Chiave | Nome |
|---|---|
| `jam` | Coda |
| `lane_closed` | Corsia chiusa |
| `road_closed` | Strada chiusa |
| `road_works` | Lavori in corso |
| `accident` | Incidente |
| `broken_down_vehicle` | Veicolo in panne |
| `dangerous_conditions` | Condizioni pericolose |
| `fog` | Nebbia |
| `rain` | Pioggia |
| `ice` | Ghiaccio |
| `wind` | Vento |
| `flooding` | Allagamento |
| `unknown` | Sconosciuto |

La chiave è ciò che contiene l'attributo `type`, e ciò su cui filtrano il blueprint e gli eventi. Oltre alla categoria, ogni segnalazione porta la descrizione di TomTom - `description`, "Corsia chiusa; Corsia di sinistra chiusa; Lavori in corso" - che spesso dice più della categoria.

Tutte quelle di TomTom vengono dalle stesse richieste: selezionare meno tipi non fa risparmiare nulla, li lascia solo fuori. Gli otto tipi di autovelox, controllo e comunicato della polizia vengono dalle altre fonti - tutti e otto da blitzer.de, quattro di essi da Lufop - e restano vuoti finché una fonte non viene attivata; vedi [Fonti di dati](../data-sources/).

| Chiave | Nome |
|---|---|
| `camera_fixed` | Autovelox fisso - solo da [blitzer.de e Lufop](../data-sources/), come sezione a sé sotto l'elenco con un interruttore per fonte |
| `camera_mobile` | Autovelox mobile - solo da [blitzer.de e Lufop](../data-sources/), come sezione a sé sotto l'elenco con un interruttore per fonte |
| `camera_trailer` | Autovelox su rimorchio - solo da [blitzer.de](../data-sources/) |
| `camera_redlight` | Telecamera semaforica - solo da [blitzer.de e Lufop](../data-sources/), come sezione a sé sotto l'elenco con un interruttore per fonte |
| `camera_section` | Controllo velocità media - solo da [blitzer.de e Lufop](../data-sources/), come sezione a sé sotto l'elenco con un interruttore per fonte |
| `check_distance` | Controllo distanza - solo da [blitzer.de](../data-sources/) |
| `check_police` | Controllo di polizia - solo da [blitzer.de](../data-sources/) |
| `police_report` | Comunicato della polizia - il bollettino di una centrale del traffico, solo da [blitzer.de](../data-sources/) |
