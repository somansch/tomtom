---
title: "Létrehozott entitások"
description: "Minden érzékelő, amelyet az integráció létrehoz, a TomTom Általános eszköz, és egy jelentés összes attribútuma."
---

Minden bejegyzés ezeket az entitásokat hozza létre. Az érzékelők neve a Home Assistantod nyelvén jelenik meg:

| Entitás | Példaazonosító | Leírás |
|---|---|---|
| Számláló érzékelő: **Jelentések** | `sensor.<entry>_reports` | Hány jelentést szolgáltat a bejegyzés - a legközelebbieket, legfeljebb a **Jelentések száma** értékéig; az `in_range` megmondja, összesen hány van. Az attribútumai fajtánként bontják a számot, tartalmazzák a `last_update` és a `new` értéket - ugyanazokon a szolgáltatott jelentéseken számolva, így egyezik a kártya jelvényével -, és ez az egyetlen hely, ahol a bejegyzés beállításai és egy élő útvonal adatai kiolvashatók: `search_mode`, `new_minutes`, `distance_unit`, élő útvonalnál pedig `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` és `route_changed`. Az `incident_details_ok` hamis, amíg a bejegyzés Incident Details nélkül működik - mert a TomTomnál nem maradt belőle, vagy elérte a napi korlátot -, lásd: [amikor egy kvóta elfogyott](../quota/#amikor-egy-kvóta-elfogyott). |
| Jelentésenként egy `geo_location` entitás | `geo_location.<entry>_road_closed_a8` | A jelentések megjelenésével és eltűnésével jön létre és törlődik. Nincs rögzített entitáskészlet. A nevét a fajtáról és az útról kapja, vagy arról a helyről, ahol a szakasz kezdődik. |
| Szám: **Újnak számít** | `number.<entry>_new_for` | Hány percig számít újnak egy jelentés. Ugyanaz a beállítás, mint a beállítási űrlapon, oda helyezve, ahol az általa szabályozott érzékelő szerepel. Ez az egyetlen módosítás, amely **nem** építi újra a bejegyzést. |
| Gomb: **Frissítés** | `button.<entry>_refresh` | Azonnal lekérdezi a bejegyzést, az időközétől függetlenül. Ugyanaz, mint a `tomtom.refresh` művelet. |
| Diagnosztikai érzékelő: **Utoljára frissítve** | `sensor.<entry>_last_updated` | Mikor kérdezte le a bejegyzés utoljára a jelentéseit. |
| Számláló érzékelők: **Összes traffipax**, **Új traffipaxok** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | A szolgáltatott jelentések közül hány jön a blitzer.de-től vagy a Lufoptól, és ezek közül hányat jelentettek a bejegyzés „új” időablakán belül - ugyanazok a jelentések, amelyeket a **Jelentések** számol és a kártya mutat, így az újak száma a kártya jelvénye. Az újak száma a lekérdezések között is magától öregszik, percenként egyszer. Attribútumként a szám forrásonként (`blitzer`, `lufop`) és fajtánként, az `in_range` a korláton túli számhoz, és a `sources_ok`: hamis, amíg a blitzer.de vagy a Lufop nem válaszol, és három ilyen lekérdezés után a jelentéseik kikerülnek a számból, amíg újra nem válaszol. Az a traffipax, amelyet mindkét forrás jelent, egyszer számít, mindkettő alatt. |
| Csak élő útvonalnál: **Menetidő**, **Forgalmi késés**, **Útvonal hossza** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Mennyi ideig tart most az útvonal, ebből mennyi a késés, és milyen hosszú - lásd: [Útvonal (indulás/cél)](../route/). |
| Diagnosztikai érzékelő: **TomTom-kérések ebben a hónapban** | `sensor.<entry>_tomtom_requests_this_month` | Minden kérés, amelyet ez a bejegyzés ebben a naptári hónapban a TomTomnak küldött, attribútumként az API-nkénti számmal és az előző hónap összesítésével. A hónappal együtt nulláról indul. Mellette API-nként még egy érzékelő, köztük a **blitzer.de ebben a hónapban**, ha az a forrás be van kapcsolva. |
| Diagnosztikai érzékelők: **Incident Details ebben a hónapban**, **Routing ebben a hónapban**, **Geocoding ebben a hónapban**, **Áramlási csempék ebben a hónapban** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Ugyanez, minden olyan API-hoz egy, amely ennél a bejegyzésnél számít, mindegyik a saját ingyenes keretével szemben - az áramlási csempék azok, amelyeket egy kártya kért le, amíg ezt a bejegyzést mutatta. |

## TomTom Általános

A **⚙ TomTom Beállítások** bejegyzéshez ([Beállítás](../setup/#tomtom-beállítások)) tartozik a **TomTom Általános** eszköz a telepítés összesítéseivel: minden bejegyzés együtt, plusz ami egyikhez sem tartozik, a kulcs ellenőrzése és az áramlási csempék.

| Entitás | Példaazonosító | Leírás |
|---|---|---|
| **Összes kérés ebben a hónapban** | `sensor.tomtom_general_all_requests_this_month` | A hónap minden kérése, attribútumként az API-nkénti számmal. |
| Bináris érzékelő: **Kvóta veszélyben** | `binary_sensor.tomtom_general_quota_at_risk` | Be van kapcsolva, amíg egy API ingyenes kerete várhatóan elfogy ebben a hónapban, amíg a TomTom szerint valamelyik elfogyott, és amíg az Incident Details napi korlátja el van érve - lásd: [Kvóta](../quota/). Attribútumként az, hogy mely API-k vannak veszélyben, és minden API várható száma a hónap végére; a `used_up` azokat sorolja fel, amelyeket a TomTom elutasít, az `incident_details_day_limit` és az `incident_details_day_limit_reached` pedig a napi korlátot, és hogy ma el lett-e érve. |
| **Incident Details ebben a hónapban**, **Routing ebben a hónapban**, **Geocoding ebben a hónapban**, **Reverse Geocoding ebben a hónapban**, **Keresés ebben a hónapban**, **Áramlási csempék ebben a hónapban**, és bekapcsolt forrásnál **blitzer.de ebben a hónapban** és **Lufop ma** | `sensor.tomtom_general_incident_details_this_month`, ... | API-nként egy - az a hat, amelyet a TomTom saját irányítópultja felsorol -, mindegyik az ingyenes keretével a `free_per_month` attribútumban, mellette a `remaining` és a `used_percent`. |

## A bejegyzés eszköze

Minden bejegyzés saját **eszközt** kap, amelyet a bejegyzésről neveznek el. Az eszköz **modell** mezője megmondja, hogyan keres: `Radius`, `Tracker` vagy `Route`. Egy bejegyzés minden entitása, a jelölőket is beleértve, ez alatt az egy eszközkártya alatt csoportosul.

Minden `last_update` az a pillanat, amikor a bejegyzés utoljára *lekért*, nem az, amikor az adatai utoljára megváltoztak.

## Egy jelentés attribútumai

Minden jelentés `geo_location` entitása ezeket hordozza:

| Attribútum | Leírás |
|---|---|
| `state` | Távolság km-ben (vagy mérföldben). A terület középpontjától, a nyomkövetőtől, vagy - útvonalon - az útvonal mentén a kezdetétől addig mért út, ahol a jelentés kezdődik, így a jelölők úgy olvashatók, mint maga az út: ez a 3. km-nél, az a 23. km-nél. |
| `source` | `tomtom_<entry>`, a megjelenített név kisbetűsítve és azonosítóvá alakítva. Ezzel egy térképkártya egyetlen bejegyzést választhat ki. |
| `area` | A megjelenített név, amelyet ennek a bejegyzésnek adtál. |
| `type` | A fajta kulcsként - lásd: [Jelentésfajták](../kinds/). |
| `type_name` | Ugyanez szavakkal, a **kiszolgáló** nyelvén, amely a **Beállítások → Rendszer → Általános** alatt van megadva: magyar kiszolgálón „Útmunkák”. |
| `summary` | Az egész jelentés egyetlen olvasható sorban, így egy kártya hat mező helyett egyet ír ki: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. A fajta, a szakasz hossza, a percek, amelyekbe kerül, a helye, majd a kötőjel után a TomTom saját szövegezése. Csak azok az adatok jelennek meg, amelyeket a TomTom küldött. |
| `description` | A TomTom saját leírása a történtekről, a kiszolgáló nyelvén, ahol van ilyen: „Sávlezárás; bal sáv lezárva; az úttest egy sávra szűkül; útmunkák”. |
| `events` | Ugyanez listaként, mindegyik a TomTom esemény-`code` értékével, a `description` szövegével és a `category` értékével. |
| `id`, `short_id` | A TomTom incidensazonosítója, és az utolsó kötőjel utáni vége - ez az a forma, amelyet egy élő útvonal szakaszai megneveznek, és amely alatt az entitás nyilván van tartva: az előtte lévő rész azt a forrást nevezi meg, ahonnan a TomTom az incidenst vette, és régiónként eltér. A blitzer.de jelentése a blitzer.de azonosítója alatt szerepel a vezető számjegye nélkül - `94657`, vagy `98878-T1` egy második traffipaxnál ugyanazon a helyen -, a Lufopé pedig a Lufop azonosítója alatt. Bármelyik beírható a tiltólistába. |
| `road`, `roads` | Az útszámok, „A8 / E52”, és listaként. Utcánál üres. |
| `from`, `to`, `place` | Hol kezdődik és hol végződik a szakasz, ahogy a TomTom megnevezi, és a kettő egyben az úttal. |
| `length` | A szakasz méterben. |
| `delay`, `delay_minutes` | Amibe kerül: másodpercben, ahogy a TomTom küldi, és egész percre felkerekítve. Hiányzik, ahol a TomTom nem ad ilyet - például útlezárásnál. Útvonalon az ott éppen most mért késés. |
| `speed`, `speed_unit` | Útvonal jelentésénél az, hogy milyen gyorsan halad a forgalom a szakaszon, a rendszer sebességegységében: km/h, vagy angolszász rendszernél mph. |
| `magnitude`, `magnitude_name` | Mennyire súlyos: `minor`, `moderate`, `major`, `indefinite` (lezárás) vagy `unknown`, és a hozzá tartozó szó. |
| `probability` | `certain`, `probable`, `risk_of` vagy `improbable`. |
| `created`, `created_at` | Mikor jelentette először a TomTom - vagy egy útvonal olyan jelentésénél, amelynek a lekérésére még nem került sor, mikor látta először ez a bejegyzés: `2026-10-16 21:25:30` helyi időben, és ugyanez ISO 8601 formában. |
| `ends_at` | Mikorra várja a TomTom a végét, ISO 8601 formában, ahol megadja. |
| `polyline` | Az útszakasz Google-kódolású vonalláncként. A [TomTom kártya](../card/) sávként rajzolja ki az út mentén. |
| `end_latitude`, `end_longitude` | A szakasz túlsó vége; a `latitude` és a `longitude` a kezdete. |
| `reports`, `last_report_at` | Közösségi jelentésnél az, hogy hány sofőr jelentette, és mikor tette az utolsó. |
| `provider`, `providers` | Ki jelentette - `tomtom`, `blitzer` vagy `lufop` -, és minden forrás, amely felsorolja. |
| `speed_limit`, `confirmed_at`, `confirmations` | A blitzer.de traffipaxánál: a sebességhatára km/h-ban, mikor erősítette meg utoljára a közösség, és milyen gyakran. |
| `url` | Hivatkozás a jelentésre. A blitzer.de-től: a blitzer.de térképe a megnyitott jelentéssel - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. A TomTomtól: a TomTom útvonaltervezője a szakaszra állítva és ahhoz nagyítva - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; a tervezőben nincs külön oldala egy-egy jelentésnek, ezért ez a helye, és a jelentés ott látszik, ha a tervező forgalmi információi be vannak kapcsolva. Nyelv nincs benne: a tervező az olvasóét választja. A Lufop jelentésénél nincs. |
| `blitzer_key` | A blitzer.de jelentésénél: a blitzer.de saját azonosítója hozzá, amelyet a térképhivatkozásai megneveznek. |

Az entitás `icon` értéke a fajta sajátja - `mdi:car-multiple` egy dugónál, `mdi:excavator` az útmunkáknál -, és ezt rajzolja a kártya a jelölőbe és egy listabejegyzés elejére.
