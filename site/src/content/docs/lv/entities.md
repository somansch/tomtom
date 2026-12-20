---
title: "Izveidotās entītijas"
description: "Visi sensori, ko izveido integrācija, ierīce TomTom Vispārīgi un visi ziņojuma atribūti."
---

Katrs ieraksts izveido šīs entītijas. Sensoru nosaukumi ir tavas Home Assistant valodā:

| Entītija | ID piemērs | Apraksts |
|---|---|---|
| Skaita sensors: **Ziņojumi** | `sensor.<entry>_reports` | Cik ziņojumu ieraksts piegādā – tuvākos, ne vairāk kā **Ziņojumu skaits**; `in_range` pasaka, cik to ir pavisam. Tā atribūti sadala skaitu pa veidiem, satur `last_update` un `new` – skaitītus pēc tiem pašiem piegādātajiem ziņojumiem, tāpēc tie sakrīt ar kartītes nozīmīti – un ir vienīgā vieta, kur var nolasīt ieraksta iestatījumus un dzīvā maršruta skaitļus: `search_mode`, `new_minutes`, `distance_unit` un dzīvajam maršrutam `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` un `route_changed`. `incident_details_ok` ir false, kamēr ieraksts iztiek bez Incident Details – TomTom to vairs nav vai ir sasniegts dienas limits – skat. [kad kvota ir izlietota](../quota/#kad-kvota-ir-izlietota). |
| Viena `geo_location` entītija katram ziņojumam | `geo_location.<entry>_road_closed_a8` | Tiek izveidota un noņemta, ziņojumiem parādoties un pazūdot. Nemainīga entītiju krājuma nav. Nosaukta pēc veida un ceļa vai vietas, kur posms sākas. |
| Skaitlis: **Skaitās jauns** | `number.<entry>_new_for` | Cik minūšu ziņojums skaitās jauns. Tas pats iestatījums, kas opciju veidlapā, novietots tur, kur ir uzskaitīts sensors, ko tas ietekmē. Tā ir vienīgā izmaiņa, pēc kuras ieraksts **netiek** veidots no jauna. |
| Poga: **Atsvaidzināt** | `button.<entry>_refresh` | Uzreiz pieprasa ieraksta datus neatkarīgi no tā intervāla. Tas pats, kas darbība `tomtom.refresh`. |
| Diagnostikas sensors: **Pēdējo reizi atjaunināts** | `sensor.<entry>_last_updated` | Kad ieraksts pēdējo reizi pieprasīja savus ziņojumus. |
| Skaita sensori: **Visi ātruma radari**, **Jauni ātruma radari** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Cik no piegādātajiem ziņojumiem nāk no blitzer.de vai Lufop, un par cik no tiem ziņots ieraksta „jauns” laika logā – tie paši ziņojumi, ko skaita **Ziņojumi** un rāda kartīte, tāpēc jauno skaits ir kartītes nozīmīte. Jauno skaits noveco pats, reizi minūtē, starp vaicājumiem. Skaits katram avotam (`blitzer`, `lufop`) un katram veidam kā atribūti, `in_range` – skaits arī virs ierobežojuma, un `sources_ok`: false, kamēr blitzer.de vai Lufop neatbild, un pēc trim šādiem vaicājumiem to ziņojumi pazūd no skaita, līdz tas atkal atbild. Radars, par ko ziņo abi avoti, skaitās vienreiz, zem abiem. |
| Tikai dzīvajam maršrutam: **Brauciena laiks**, **Satiksmes aizkave**, **Maršruta garums** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Cik ilgs maršruts ir pašlaik, cik no tā ir aizkave un cik tas ir garš – skat. [Maršruts (sākums/galamērķis)](../route/). |
| Diagnostikas sensors: **TomTom pieprasījumi šomēnes** | `sensor.<entry>_tomtom_requests_this_month` | Visi pieprasījumi, ko šis ieraksts šajā kalendārajā mēnesī nosūtījis TomTom, ar skaitu katram API un pagājušā mēneša kopskaitu kā atribūtiem. Ar jaunu mēnesi sāk no nulles. Blakus vēl viens sensors katram API, to vidū **blitzer.de šomēnes**, kad šis avots ir ieslēgts. |
| Diagnostikas sensori: **Incident Details šomēnes**, **Routing šomēnes**, **Geocoding šomēnes**, **Plūsmas flīzes šomēnes** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Tas pats, viens katram API, ko šis ieraksts patērē, katrs pret savu bezmaksas līmeni – plūsmas flīzes ir tās, ko ielādēja kartīte, kamēr tā rādīja šo ierakstu. |

## TomTom Vispārīgi

Ierakstam **⚙ TomTom Iestatījumi** ([Iestatīšana](../setup/#tomtom-iestatījumi)) ir ierīce **TomTom Vispārīgi** ar instalācijas kopskaitiem: visi ieraksti kopā un tas, kas nepieder nevienam – atslēgas pārbaude un plūsmas flīzes.

| Entītija | ID piemērs | Apraksts |
|---|---|---|
| **Visi pieprasījumi šomēnes** | `sensor.tomtom_general_all_requests_this_month` | Visi mēneša pieprasījumi, ar skaitu katram API kā atribūtiem. |
| Binārais sensors **Kvota apdraudēta** | `binary_sensor.tomtom_general_quota_at_risk` | Ieslēgts, kamēr paredzams, ka kāda API bezmaksas līmenis šomēnes beigsies, kamēr TomTom saka, ka kāds ir izlietots, un kamēr ir sasniegts Incident Details dienas limits – skat. [Kvota](../quota/). Kuri API ir apdraudēti un katra API paredzamais skaits līdz mēneša beigām ir atribūtos; `used_up` uzskaita tos, kurus TomTom noraida, un `incident_details_day_limit` un `incident_details_day_limit_reached` satur dienas limitu un to, vai šodien tas ir sasniegts. |
| **Incident Details šomēnes**, **Routing šomēnes**, **Geocoding šomēnes**, **Reverse Geocoding šomēnes**, **Meklēšana šomēnes**, **Plūsmas flīzes šomēnes**, un ar ieslēgtu avotu **blitzer.de šomēnes** un **Lufop šodien** | `sensor.tomtom_general_incident_details_this_month`, ... | Viens katram API – tie seši, ko uzskaita TomTom paša infopanelis –, katrs ar savu bezmaksas līmeni kā `free_per_month` un blakus `remaining` un `used_percent`. |

## Ieraksta ierīce

Katrs ieraksts saņem savu **ierīci**, kas nosaukta ieraksta vārdā. Ierīces lauks **modelis** pasaka, kā tā meklē: `Radius`, `Tracker` vai `Route`. Visas ieraksta entītijas, ieskaitot marķierus, ir sagrupētas zem šīs vienas ierīces kartītes.

Katrs `last_update` ir brīdis, kad ieraksts pēdējoreiz *ielādēja* datus, nevis kad tā dati pēdējoreiz mainījās.

## Ziņojuma atribūti

Katra ziņojuma `geo_location` entītija satur:

| Atribūts | Apraksts |
|---|---|
| `state` | Attālums kilometros (vai jūdzēs). No apgabala centra punkta, no izsekotāja vai – maršrutā – ceļš gar maršrutu no tā sākuma līdz vietai, kur ziņojums sākas, tāpēc marķieri lasāmi kā brauciens: šis 3. kilometrā, tas 23. kilometrā. |
| `source` | `tomtom_<entry>`, attēlojamais nosaukums ar mazajiem burtiem identifikatora formā. Ļauj kartes kartītei izvēlēties vienu ierakstu. |
| `area` | Attēlojamais nosaukums, ko devi šim ierakstam. |
| `type` | Veids kā atslēga – skat. [Ziņojumu veidi](../kinds/). |
| `type_name` | Tas pats vārdos, **servera** valodā no sadaļas **Konfigurācija → Sistēma → Vispārīgi**: „Ceļa darbi” serverī latviešu valodā. |
| `summary` | Viss ziņojums vienā lasāmā rindā, lai kartīte izvada vienu lauku sešu vietā: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Veids, posma garums, minūtes, ko tas prasa, kur tas ir, tad aiz domuzīmes TomTom paša formulējums. Parādās tikai skaitļi, ko TomTom ir nosūtījis. |
| `description` | TomTom paša formulējums par notiekošo, servera valodā, ja tam tāda ir: „Slēgta josla; Slēgta kreisā josla; Brauktuve sašaurināta līdz vienai joslai; Ceļa darbi”. |
| `events` | Tas pats kā saraksts, katrs ar TomTom notikuma `code`, tā `description` un tā `category`. |
| `id`, `short_id` | TomTom negadījuma ID un tā beigu daļa aiz pēdējās domuzīmes – forma, ko nosauc dzīvā maršruta posmi un pēc kuras entītija ir reģistrēta: daļa pirms tās nosauc avotu, no kura TomTom negadījumu ņēmis, un atšķiras pa reģioniem. Ziņojums no blitzer.de ir reģistrēts ar blitzer.de ID bez tā pirmā cipara – `94657` vai `98878-T1` otram radaram tajā pašā vietā –, un ziņojums no Lufop ar Lufop ID. Jebkuru no tiem var ierakstīt melnajā sarakstā. |
| `road`, `roads` | Ceļu numuri, „A8 / E52”, un kā saraksts. Uz ielas tukši. |
| `from`, `to`, `place` | Kur posms sākas un beidzas, kā tos nosauc TomTom, un abi vienā tekstā kopā ar ceļu. |
| `length` | Posms metros. |
| `delay`, `delay_minutes` | Cik tas prasa: sekundes, kā tās sūta TomTom, un noapaļots uz augšu līdz veselām minūtēm. Nav, ja TomTom to nenorāda – piemēram, slēgtam ceļam. Maršrutā tā ir šobrīd maršrutā izmērītā aizkave. |
| `speed`, `speed_unit` | Maršruta ziņojumam – cik ātri satiksme virzās cauri posmam, sistēmas ātruma mērvienībā: km/h vai mph imperiālajā sistēmā. |
| `magnitude`, `magnitude_name` | Cik smagi: `minor`, `moderate`, `major`, `indefinite` (slēgums) vai `unknown`, un vārds tam. |
| `probability` | `certain`, `probable`, `risk_of` vai `improbable`. |
| `created`, `created_at` | Kad TomTom par to pirmoreiz ziņoja – vai, maršruta ziņojumam, kura detaļas vēl nav ielādētas, kad šis ieraksts to pirmoreiz redzēja: `2026-10-16 21:25:30` vietējā laikā un tas pats kā ISO 8601. |
| `ends_at` | Kad TomTom sagaida tā beigas, ISO 8601, ja tas to pasaka. |
| `polyline` | Ceļa posms kā Google kodēta polilīnija. [TomTom kartīte](../card/) to zīmē kā joslu gar ceļu. |
| `end_latitude`, `end_longitude` | Šī posma tālākais gals; `latitude` un `longitude` ir tā sākums. |
| `reports`, `last_report_at` | Cik vadītāju par to ziņoja un kad to darīja pēdējais – kopienas ziņojumam. |
| `provider`, `providers` | Kas par to ziņoja – `tomtom`, `blitzer` vai `lufop` – un visi avoti, kuru sarakstā tas ir. |
| `speed_limit`, `confirmed_at`, `confirmations` | Radaram no blitzer.de: tā ierobežojums km/h, kad kopiena to pēdējoreiz apstiprināja un cik bieži. |
| `url` | Saite uz ziņojumu. No blitzer.de: blitzer.de karte ar atvērtu ziņojumu – `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. No TomTom: TomTom maršruta plānotājs, centrēts uz posmu un pietuvināts tā izmēram – `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; plānotājam nav lapas atsevišķam ziņojumam, tāpēc šī ir tā vieta, un ziņojums tur redzams, kad plānotājā ir ieslēgta satiksmes informācija. Valoda tajā nav norādīta: plānotājs izvēlas lasītāja valodu. Ziņojumam no Lufop tās nav. |
| `blitzer_key` | Ziņojumam no blitzer.de: blitzer.de paša ID tam, kuru izmanto tā kartes saites. |

Entītijas `icon` ir veida paša ikona – `mdi:car-multiple` sastrēgumam, `mdi:excavator` ceļa darbiem –, un to kartīte zīmē marķierī un saraksta ieraksta sākumā.
