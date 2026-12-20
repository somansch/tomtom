---
title: "Entitățile create"
description: "Fiecare senzor creat de integrare, dispozitivul TomTom General și fiecare atribut al unui raport."
---

Fiecare intrare produce aceste entități. Senzorii sunt numiți în limba Home Assistant a ta:

| Entitate | Exemplu de ID | Descriere |
|---|---|---|
| Senzor de numărare: **Rapoarte** | `sensor.<entry>_reports` | Câte rapoarte livrează intrarea - cele mai apropiate, limitate la **Numărul de rapoarte**; `in_range` spune câte sunt în total. Atributele lui defalcă numărul pe tipuri, conțin `last_update` și `new` - numărate pe aceleași rapoarte livrate, deci corespund cu insigna cardului - și sunt singurul loc în care pot fi citite setările intrării și cifrele unei rute live: `search_mode`, `new_minutes`, `distance_unit`, iar la o rută live `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` și `route_changed`. `incident_details_ok` este false cât timp intrarea se descurcă fără Incident Details - niciuna rămasă la TomTom sau limita zilnică atinsă - vezi [când o cotă este epuizată](../quota/#când-o-cotă-este-epuizată). |
| Câte o entitate `geo_location` pentru fiecare raport | `geo_location.<entry>_road_closed_a8` | Creată și eliminată pe măsură ce rapoartele apar și dispar. Nu există un număr fix de entități. Numită după tip și drum sau după locul în care începe porțiunea. |
| Număr: **Nou timp de** | `number.<entry>_new_for` | Câte minute un raport contează ca nou. Aceeași setare ca în formularul de opțiuni, pusă acolo unde este listat senzorul pe care îl guvernează. Modificarea ei este singura schimbare care **nu** reconstruiește intrarea. |
| Buton: **Reîmprospătare** | `button.<entry>_refresh` | Interoghează intrarea imediat, indiferent de intervalul ei. La fel ca acțiunea `tomtom.refresh`. |
| Senzor de diagnostic: **Ultima actualizare** | `sensor.<entry>_last_updated` | Când și-a interogat intrarea rapoartele ultima dată. |
| Senzori de numărare: **Toate radarele**, **Radare noi** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Câte dintre rapoartele livrate vin de la blitzer.de sau Lufop și câte dintre acestea au fost raportate în fereastra „nou” a intrării - aceleași rapoarte pe care le numără **Rapoarte** și pe care le arată cardul, deci numărul celor noi este insigna cardului. Numărul celor noi îmbătrânește singur, o dată pe minut, între interogări. Numărul pe sursă (`blitzer`, `lufop`) și pe tip ca atribute, `in_range` pentru numărul de peste limită și `sources_ok`: false cât timp blitzer.de sau Lufop nu răspunde, iar după trei astfel de interogări rapoartele lor dispar din număr până răspunde. Un radar raportat de ambele surse contează o dată, la ambele. |
| Doar la ruta live: **Timp de călătorie**, **Întârziere din trafic**, **Lungimea rutei** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Cât durează ruta chiar acum, cât din asta este întârziere și cât de lungă este - vezi [Rută (start/destinație)](../route/). |
| Senzor de diagnostic: **Cereri TomTom luna aceasta** | `sensor.<entry>_tomtom_requests_this_month` | Fiecare cerere trimisă de această intrare către TomTom în luna calendaristică în curs, cu numărul pe API și totalul lunii trecute ca atribute. Pornește de la zero odată cu luna. Alături, câte încă un senzor pentru fiecare API, printre ei **blitzer.de luna aceasta** după ce sursa este pornită. |
| Senzori de diagnostic: **Incident Details luna aceasta**, **Routing luna aceasta**, **Geocoding luna aceasta**, **Dale de flux luna aceasta** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | La fel, câte unul pentru fiecare API pus în seama acestei intrări, fiecare față de propriul nivel gratuit - dalele de flux fiind cele preluate de un card cât timp afișa această intrare. |

## TomTom General

Intrarea **⚙ TomTom Setări** ([Configurarea](../setup/#tomtom-setări)) are dispozitivul **TomTom General** cu totalurile instalării: toate intrările la un loc, plus ce nu ține de niciuna, verificarea cheii și dalele de flux.

| Entitate | Exemplu de ID | Descriere |
|---|---|---|
| **Toate cererile luna aceasta** | `sensor.tomtom_general_all_requests_this_month` | Fiecare cerere a lunii, cu numărul pe API ca atribute. |
| Senzor binar **Cotă în pericol** | `binary_sensor.tomtom_general_quota_at_risk` | Activ cât timp nivelul gratuit al unui API este așteptat să se epuizeze luna aceasta, cât timp TomTom spune că unul este epuizat și cât timp limita zilnică pentru Incident Details este atinsă - vezi [Cotă](../quota/). Care API-uri sunt în pericol și numărul așteptat al fiecăruia până la sfârșitul lunii, ca atribute; `used_up` le listează pe cele refuzate de TomTom, iar `incident_details_day_limit` și `incident_details_day_limit_reached` conțin limita zilnică și dacă ziua de azi a atins-o. |
| **Incident Details luna aceasta**, **Routing luna aceasta**, **Geocoding luna aceasta**, **Reverse Geocoding luna aceasta**, **Căutare luna aceasta**, **Dale de flux luna aceasta**, iar cu o sursă pornită **blitzer.de luna aceasta** și **Lufop azi** | `sensor.tomtom_general_incident_details_this_month`, ... | Câte unul pentru fiecare API - cele șase listate în panoul propriu al TomTom - fiecare cu nivelul lui gratuit ca `free_per_month`, alături de `remaining` și `used_percent`. |

## Dispozitivul intrării

Fiecare intrare primește un **dispozitiv** propriu, numit după ea. Câmpul **model** al dispozitivului spune cum caută: `Radius`, `Tracker` sau `Route`. Toate entitățile unei intrări, inclusiv marcajele, sunt grupate sub acel singur card de dispozitiv.

Fiecare `last_update` este momentul în care intrarea a *preluat* datele ultima dată, nu momentul în care datele s-au schimbat ultima dată.

## Atributele unui raport

Entitatea `geo_location` a fiecărui raport conține:

| Atribut | Descriere |
|---|---|
| `state` | Distanța în km (sau mile). De la punctul central al zonei, de la tracker sau - pe o rută - drumul de-a lungul rutei de la startul ei până unde începe raportul, astfel încât marcajele se citesc ca drumul: acesta la km 3, acela la km 23. |
| `source` | `tomtom_<entry>`, numele afișat cu litere mici și transformat în slug. Îi permite unui card hartă să aleagă o singură intrare. |
| `area` | Numele afișat pe care l-ai dat acestei intrări. |
| `type` | Tipul, ca cheie - vezi [Tipuri de raport](../kinds/). |
| `type_name` | Același lucru în cuvinte, în limba **serverului** din **Configurare → Sistem → General**: „Roadworks” pe unul în engleză. |
| `summary` | Întregul raport într-o singură linie lizibilă, astfel încât un card să scrie un câmp în loc de șase: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Tipul, lungimea porțiunii, minutele pe care le costă, unde este, apoi formularea proprie a TomTom după liniuță. Apar doar cifrele trimise de TomTom. |
| `description` | Formularea proprie a TomTom despre ce se întâmplă, în limba serverului acolo unde are una: „Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks”. |
| `events` | Același lucru ca listă, fiecare cu `code`, codul de eveniment TomTom, `description` și `category`. |
| `id`, `short_id` | Id-ul TomTom al incidentului și finalul lui după ultima cratimă - forma pe care o numesc secțiunile unei rute live și sub care este înregistrată entitatea: partea dinaintea ei numește sursa din care TomTom a luat incidentul și diferă între regiuni. Un raport de la blitzer.de este înregistrat sub id-ul blitzer.de de după prima lui cifră - `94657`, sau `98878-T1` pentru un al doilea radar în același loc - iar unul de la Lufop sub id-ul Lufop. Oricare poate fi pus în lista neagră. |
| `road`, `roads` | Numerele de drum, „A8 / E52”, și ca listă. Gol pe o stradă. |
| `from`, `to`, `place` | Unde începe și unde se termină porțiunea, așa cum le numește TomTom, și ambele la un loc cu drumul. |
| `length` | Porțiunea în metri. |
| `delay`, `delay_minutes` | Cât costă: secunde, așa cum le trimite TomTom, și rotunjit în sus la minute întregi. Lipsește acolo unde TomTom nu dă niciuna - de exemplu la un drum închis. Pe o rută, întârzierea măsurată pe rută chiar acum. |
| `speed`, `speed_unit` | La raportul unei rute, cât de repede se mișcă traficul prin porțiune, în unitatea de viteză a sistemului: km/h, sau mph pe un sistem imperial. |
| `magnitude`, `magnitude_name` | Cât de grav: `minor`, `moderate`, `major`, `indefinite` (o închidere) sau `unknown`, și cuvântul pentru el. |
| `probability` | `certain`, `probable`, `risk_of` sau `improbable`. |
| `created`, `created_at` | Când l-a raportat prima dată TomTom - sau, la raportul unei rute căruia nu i-a venit rândul la detalii, când l-a văzut prima dată această intrare: `2026-10-16 21:25:30` în ora locală, și același lucru ca ISO 8601. |
| `ends_at` | Când se așteaptă TomTom să se termine, ISO 8601, acolo unde o spune. |
| `polyline` | Porțiunea de drum, ca polilinie codificată Google. [Cardul TomTom](../card/) o desenează ca o bandă de-a lungul drumului. |
| `end_latitude`, `end_longitude` | Capătul îndepărtat al acelei porțiuni; `latitude` și `longitude` sunt începutul ei. |
| `reports`, `last_report_at` | Câți șoferi l-au raportat și când a făcut-o ultimul, la un raport al comunității. |
| `provider`, `providers` | Cine l-a raportat - `tomtom`, `blitzer` sau `lufop` - și fiecare sursă care îl listează. |
| `speed_limit`, `confirmed_at`, `confirmations` | La un radar de la blitzer.de: limita lui în km/h, când l-a confirmat ultima dată comunitatea și de câte ori. |
| `url` | Un link către raport. De la blitzer.de: harta blitzer.de cu raportul deschis - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. De la TomTom: planificatorul de rute TomTom centrat pe porțiune și mărit cât s-o cuprindă - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; planificatorul nu are pagină pentru un singur raport, deci acesta este locul lui, iar raportul apare acolo când informațiile de trafic ale planificatorului sunt pornite. Fără limbă în el: planificatorul o alege pe cea a cititorului. Niciunul la un raport de la Lufop. |
| `blitzer_key` | La un raport de la blitzer.de: id-ul propriu al blitzer.de pentru el, cel pe care îl numesc linkurile hărții lui. |

`icon` al entității este cel propriu tipului - `mdi:car-multiple` pentru un ambuteiaj, `mdi:excavator` pentru lucrări - și este ceea ce desenează cardul în marcaj și la începutul unei intrări din listă.
