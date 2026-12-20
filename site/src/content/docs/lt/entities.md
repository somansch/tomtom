---
title: "Sukuriami subjektai"
description: "Visi integracijos sukuriami jutikliai, įrenginys TomTom Bendra ir visi pranešimo atributai."
---

Kiekvienas įrašas sukuria šiuos subjektus. Jutikliai pavadinami jūsų Home Assistant kalba:

| Subjektas | ID pavyzdys | Aprašymas |
|---|---|---|
| Skaičiaus jutiklis: **Pranešimai** | `sensor.<entry>_reports` | Kiek pranešimų pateikia įrašas – artimiausi, ne daugiau nei **Pranešimų skaičius**; `in_range` nurodo, kiek jų yra iš viso. Jo atributai išskaido skaičių pagal rūšis, pateikia `last_update` ir `new` – suskaičiuotą iš tų pačių pateiktų pranešimų, todėl jis sutampa su kortelės ženkliuku – ir yra vienintelė vieta, kur galima perskaityti įrašo nustatymus ir gyvo maršruto skaičius: `search_mode`, `new_minutes`, `distance_unit`, o gyvame maršrute `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` ir `route_changed`. `incident_details_ok` yra false, kol įrašas lieka be Incident Details – TomTom jų nebeliko arba pasiekta dienos riba – žr. [kai kvota išnaudota](../quota/#kai-kvota-išnaudota). |
| Po vieną `geo_location` subjektą kiekvienam pranešimui | `geo_location.<entry>_road_closed_a8` | Sukuriami ir pašalinami pranešimams atsirandant ir dingstant. Nėra pastovaus subjektų rinkinio. Pavadinami pagal rūšį ir kelią arba vietą, kur prasideda atkarpa. |
| Skaičius: **Laikoma nauja** | `number.<entry>_new_for` | Kiek minučių pranešimas laikomas nauju. Tas pats nustatymas kaip parinkčių formoje, tik ten, kur yra jo valdomas jutiklis. Tai vienintelis pakeitimas, kuris įrašo iš naujo **nesukuria**. |
| Mygtukas: **Atnaujinti** | `button.<entry>_refresh` | Iš karto užklausia įrašą, nepaisant jo intervalo. Tas pats kaip veiksmas `tomtom.refresh`. |
| Diagnostikos jutiklis: **Paskutinį kartą atnaujinta** | `sensor.<entry>_last_updated` | Kada įrašas paskutinį kartą užklausė savo pranešimus. |
| Skaičiaus jutikliai: **Visi greičio matuokliai**, **Nauji greičio matuokliai** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Kiek pateiktų pranešimų yra iš blitzer.de arba Lufop ir apie kiek iš jų pranešta įrašo „naujumo“ lange – tie patys pranešimai, kuriuos skaičiuoja **Pranešimai** ir rodo kortelė, todėl naujų skaičius atitinka kortelės ženkliuką. Naujų skaičius tarp atnaujinimų sensta pats, kartą per minutę. Skaičius pagal šaltinį (`blitzer`, `lufop`) ir pagal rūšį pateikiamas kaip atributai, `in_range` – skaičius be ribos, o `sources_ok` yra false, kol blitzer.de arba Lufop neatsako; po trijų tokių atnaujinimų jų pranešimai iš skaičiaus dingsta, kol šaltinis vėl atsako. Greičio matuoklis, apie kurį praneša abu šaltiniai, skaičiuojamas vieną kartą, prie abiejų. |
| Tik gyvas maršrutas: **Kelionės laikas**, **Eismo vėlavimas**, **Maršruto ilgis** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Kiek maršrutas trunka dabar, kiek iš to yra vėlavimas ir koks jo ilgis – žr. [Maršrutas (pradžia / tikslas)](../route/). |
| Diagnostikos jutiklis: **TomTom užklausos šį mėnesį** | `sensor.<entry>_tomtom_requests_this_month` | Visos šio įrašo užklausos, išsiųstos TomTom šį kalendorinį mėnesį, su skaičiumi pagal API ir praėjusio mėnesio suma kaip atributais. Prasidėjus mėnesiui skaičiuojama nuo nulio. Šalia yra po vieną jutiklį kiekvienai API, tarp jų **blitzer.de šį mėnesį**, kai šis šaltinis įjungtas. |
| Diagnostikos jutikliai: **Incident Details šį mėnesį**, **Routing šį mėnesį**, **Geocoding šį mėnesį**, **Srauto plytelės šį mėnesį** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Tas pats, po vieną kiekvienai šio įrašo naudojamai API, kiekvienas su savo nemokama kvota – srauto plytelės yra tos, kurias kortelė gavo rodydama šį įrašą. |

## TomTom Bendra

Įrašas **⚙ TomTom Nustatymai** ([Sąranka](../setup/#tomtom-nustatymai)) turi įrenginį **TomTom Bendra** su visos įdiegties sumomis: visi įrašai kartu ir tai, kas nepriklauso nė vienam – rakto patikra ir srauto plytelės.

| Subjektas | ID pavyzdys | Aprašymas |
|---|---|---|
| **Visos užklausos šį mėnesį** | `sensor.tomtom_general_all_requests_this_month` | Visos mėnesio užklausos, su skaičiumi pagal API kaip atributais. |
| Dvejetainis jutiklis **Kvota pavojuje** | `binary_sensor.tomtom_general_quota_at_risk` | Įjungtas, kol tikėtina, kad kurios nors API nemokama kvota šį mėnesį baigsis, kol TomTom praneša, kad kuri nors išnaudota, ir kol pasiekta Incident Details dienos riba – žr. [Kvota](../quota/). Kurioms API gresia pavojus ir kiekvienos API numatomas skaičius iki mėnesio pabaigos pateikiami kaip atributai; `used_up` išvardija tas, kurias TomTom atmeta, o `incident_details_day_limit` ir `incident_details_day_limit_reached` nurodo dienos ribą ir ar ji šiandien pasiekta. |
| **Incident Details šį mėnesį**, **Routing šį mėnesį**, **Geocoding šį mėnesį**, **Reverse Geocoding šį mėnesį**, **Paieška šį mėnesį**, **Srauto plytelės šį mėnesį**, o įjungus šaltinį – **blitzer.de šį mėnesį** ir **Lufop šiandien** | `sensor.tomtom_general_incident_details_this_month`, ... | Po vieną kiekvienai API – šešios, kurias išvardija paties TomTom valdymo skydelis – kiekvienas nurodo savo nemokamą kvotą kaip `free_per_month`, o šalia `remaining` ir `used_percent`. |

## Įrašo įrenginys

Kiekvienas įrašas gauna savo **įrenginį**, pavadintą įrašo vardu. Įrenginio laukas **modelis** nurodo, kaip ieškoma: `Radius`, `Tracker` arba `Route`. Visi įrašo subjektai, įskaitant žymeklius, sugrupuojami toje vienoje įrenginio kortelėje.

Kiekvienas `last_update` yra laikas, kada įrašas paskutinį kartą *gavo* duomenis, o ne kada jo duomenys paskutinį kartą pasikeitė.

## Pranešimo atributai

Kiekvieno pranešimo `geo_location` subjektas turi:

| Atributas | Aprašymas |
|---|---|
| `state` | Atstumas kilometrais (arba myliomis). Nuo srities centro taško, nuo seklio arba – maršrute – kelias maršrutu nuo jo pradžios iki ten, kur prasideda pranešimas, todėl žymekliai skaitomi kaip kelionė: šis ties 3 km, anas ties 23 km. |
| `source` | `tomtom_<entry>`, rodomas pavadinimas mažosiomis raidėmis, paverstas identifikatoriumi. Leidžia žemėlapio kortelei pasirinkti vieną įrašą. |
| `area` | Rodomas pavadinimas, kurį suteikėte šiam įrašui. |
| `type` | Rūšis kaip raktas – žr. [Pranešimų rūšys](../kinds/). |
| `type_name` | Tas pats žodžiais, **serverio** kalba, nustatyta skiltyje **Nustatymai → Sistema → Bendra**: „Kelio darbai“, jei serverio kalba lietuvių. |
| `summary` | Visas pranešimas viena skaitoma eilute, kad kortelė spausdintų vieną lauką vietoj šešių: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Rūšis, atkarpos ilgis, kiek minučių ji kainuoja, kur tai yra, o po brūkšnio – paties TomTom formuluotė. Rodomi tik tie skaičiai, kuriuos atsiuntė TomTom. |
| `description` | Paties TomTom formuluotė, kas vyksta, serverio kalba, jei TomTom ją turi: „Uždaryta eismo juosta; Uždaryta kairioji eismo juosta; Važiuojamoji dalis susiaurinta iki vienos eismo juostos; Kelio darbai“. |
| `events` | Tas pats kaip sąrašas, kiekvienas su TomTom įvykio `code`, jo `description` ir `category`. |
| `id`, `short_id` | TomTom įvykio ID ir jo galas po paskutinio brūkšnio – forma, kurią nurodo gyvo maršruto atkarpos ir pagal kurią registruojamas subjektas: dalis prieš jį nurodo šaltinį, iš kurio TomTom gavo įvykį, ir skirtinguose regionuose skiriasi. blitzer.de pranešimas registruojamas pagal blitzer.de ID be pirmojo skaitmens – `94657` arba `98878-T1`, jei toje pačioje vietoje yra antras greičio matuoklis – o Lufop pranešimas pagal Lufop ID. Bet kurį galima įrašyti į juodąjį sąrašą. |
| `road`, `roads` | Kelių numeriai, „A8 / E52“, ir kaip sąrašas. Gatvėje tuščia. |
| `from`, `to`, `place` | Kur atkarpa prasideda ir baigiasi, kaip tai vadina TomTom, ir abu viename tekste kartu su keliu. |
| `length` | Atkarpa metrais. |
| `delay`, `delay_minutes` | Kiek tai kainuoja: sekundės, kaip jas siunčia TomTom, ir suapvalinta aukštyn iki pilnų minučių. Nėra, jei TomTom nieko nenurodo – pavyzdžiui, kai kelias uždarytas. Maršrute – vėlavimas, šiuo metu išmatuotas maršrute. |
| `speed`, `speed_unit` | Maršruto pranešime – kaip greitai eismas juda atkarpa, sistemos greičio vienetais: km/h arba imperinėje sistemoje mph. |
| `magnitude`, `magnitude_name` | Kiek tai rimta: `minor`, `moderate`, `major`, `indefinite` (uždarymas) arba `unknown`, ir tai reiškiantis žodis. |
| `probability` | `certain`, `probable`, `risk_of` arba `improbable`. |
| `created`, `created_at` | Kada TomTom apie tai pranešė pirmą kartą – arba, jei tai maršruto pranešimas, kurio išsami informacija dar negauta, kada jį pirmą kartą pamatė šis įrašas: `2026-10-16 21:25:30` vietos laiku ir tas pats ISO 8601 formatu. |
| `ends_at` | Kada, TomTom manymu, tai baigsis, ISO 8601 formatu, jei nurodyta. |
| `polyline` | Kelio atkarpa kaip Google koduota laužtė. [TomTom kortelė](../card/) ją piešia kaip juostą palei kelią. |
| `end_latitude`, `end_longitude` | Tolimasis atkarpos galas; `latitude` ir `longitude` yra jos pradžia. |
| `reports`, `last_report_at` | Kiek vairuotojų apie tai pranešė ir kada pranešė paskutinis, jei tai bendruomenės pranešimas. |
| `provider`, `providers` | Kas pranešė – `tomtom`, `blitzer` arba `lufop` – ir visi šaltiniai, kurie tai pateikia. |
| `speed_limit`, `confirmed_at`, `confirmations` | blitzer.de greičio matuokliui: leistinas greitis km/h, kada bendruomenė jį paskutinį kartą patvirtino ir kiek kartų. |
| `url` | Nuoroda į pranešimą. Iš blitzer.de: blitzer.de žemėlapis su atvertu pranešimu – `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Iš TomTom: TomTom maršrutų planuoklis, centruotas ties atkarpa ir priartintas, kad ji tilptų – `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; planuoklis neturi atskiro pranešimo puslapio, todėl tai jo vieta, o pranešimas ten matomas, kai planuoklyje įjungta eismo informacija. Kalbos joje nėra: planuoklis parenka skaitytojo kalbą. Lufop pranešimai jos neturi. |
| `blitzer_key` | blitzer.de pranešime: paties blitzer.de jo ID, tas, kurį nurodo jos žemėlapio nuorodos. |

Subjekto `icon` yra jo rūšies piktograma – `mdi:car-multiple` spūsčiai, `mdi:excavator` kelio darbams – ir ją kortelė piešia žymeklyje bei sąrašo įrašo pradžioje.
