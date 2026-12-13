---
title: "Áttekintés"
description: "Mit tesz a TomTom integráció a Home Assistantért, kinek szól, és a gyors kezdés."
---

Hogy megtudd, mi vár az úton, általában egy telefonos alkalmazást kell megnyitnod. Ez az integráció a TomTom forgalmi jelentéseit hozza el a Home Assistantba: dugókat, lezárt utakat és sávokat, útmunkákat, baleseteket, lerobbant járműveket és az úton várható időjárást - ingázásnál pedig azt, hogy mennyi ideig tart most az út. Ott lehetnek az irányítópultodon, táplálhatják a már használt értesítéseidet, és megválaszolhatják, hogy „mi van most odakint”, anélkül hogy utánanéznél.

Egy területet vagy egy útvonalat állítasz be. Egy terület egy középpont és egy sugár. Egy útvonalat a TomTom számít ki egy indulásból és egy célból - minden lekérdezéskor újra, a pillanatnyi forgalommal. Amit a TomTom ott jelent, `geo_location` entitásként érkezik. Ezek közvetlenül működnek a Home Assistant [térképkártyáján](https://www.home-assistant.io/dashboards/map/), és mindegyik hordozza a távolságát, az útját, az általa lefedett szakaszt és azt, hogy valójában mi is.

Minden a TomTom saját API-jaiból jön, egyetlen ingyenes kulccsal: a Traffic Incident Details egy terület jelentéseihez, a Routing API egy élő útvonalhoz és a rajta lévő jelentésekhez, a Search API azokhoz a címekhez, amelyekkel egy útvonalat beállítasz, és a Traffic Flow csempéi, amelyeket a kártya a térképére fektet.

![A TomTom kártya a három formátumában egy Mariettából Atlanta belvárosába vezető útvonalon: álló és fekvő a menetidővel, a forgalmi késéssel, a forgalomáramlással a térképen és az útvonal mentén, az út közbeni balesettel és dugókkal, a fajtasávval és a Google Maps gombbal, valamint az egysoros minimális formátum](../../../assets/docs/tomtom-card-overview.png)

Jellemző okok a használatára:

- **Értesülj abban a pillanatban, amikor valami új jelenik meg.** Push értesítés, felolvasott bejelentés, vagy bármi, amit már használsz. A mellékelt [sablon-automatizmus](blueprint/) ezt YAML nélkül beállítja.
- **Kérdezd meg indulás előtt, mi van odakint.** Egyetlen üzenet, amely felsorol mindent, ami jelenleg jelentve van - megadott időpontban, amikor elindulsz otthonról, vagy igény szerint.
- **Tudd, mennyi ideig tart most az út.** Az indulástól a célig vezető útvonal minden lekérdezéskor a pillanatnyi forgalommal számolódik ki: a most leggyorsabb út, a hozzá szükséges percek, és hogy ebből mennyi a késés, érzékelőként és a kártyán - és a jelentések pontosan ezen az úton. Lásd: [Útvonal](route/).
- **Tedd ki egy irányítópultra.** A [TomTom kártya](card/) az integrációval érkezik: a bejegyzés jelentései listában, a legközelebbivel kezdve, fölöttük egy térkép, minden jelentés útszakasza a szimbóluma alatt kirajzolva, a menetidő pedig nagyban a cím alatt. Nincs mit letölteni, és nincs regisztrálandó erőforrás.
- **Lásd, hogyan áramlik a forgalom.** A kártya térképe a TomTom forgalomáramlását fekteti az utakra, a képernyőn lévő nézethez lekérve, amíg nézed - így egy figyelt ingázáson már azelőtt látod kialakulni a dugót, hogy jelentenék. Lásd: [Forgalomáramlás](card-traffic/).
- **Lásd a térképen**, jelentésfajtánként egy szimbólummal, bejegyzésenként egy térképforrással.
- **Figyelj egy ingázást egy kör helyett.** Bízd a TomTomra az útvonal kiszámítását, és a keresés annak mentén halad.
- **Írj ki egy jelentést egyetlen sorban.** Minden entitás hordoz egy kész `summary` szöveget, így egy kártya vagy értesítés hat mező helyett egyet használ.

A TomTom minden jelentést tizenhárom fajta egyikébe sorol: dugó, sávlezárás, útlezárás, útmunkák, baleset, lerobbant jármű, veszélyes útviszonyok, köd, eső, jegesedés, szél, áradás - és bármi, amit nem tud megnevezni. Mindegyik egy-egy kapcsoló a bejegyzésen, így az egyik bejegyzés jelenthet csak lezárásokat és baleseteket, míg egy másik mindent átvesz; lásd: [Jelentésfajták](kinds/).

Még egy dolog csak a kártyán él, nem entitásban: a [forgalomáramlás](card-traffic/), vagyis az utak aszerint színezve, hogyan halad rajtuk a forgalom, a térkép képernyőn lévő részéhez lekérve, csak amíg valaki nézi.

## Gyors kezdés

1. **Telepítsd** a [Marketplace-en (HACS)](installation/#marketplace-hacs) keresztül vagy [kézzel](installation/#kézi-telepítés).
2. Szerezz egy ingyenes TomTom API-kulcsot - az első bejegyzés beállítása megmondja, hogyan, és egy percig tart: regisztrálj a [developer.tomtom.com](https://developer.tomtom.com/) oldalon, és a kulcs már vár az irányítópulton. Fizetési mód nem kell.
3. Menj a **Beállítások → Eszközök és szolgáltatások → Integráció hozzáadása** menüpontra, és keress rá: „TomTom”. Illeszd be a kulcsot, állítsd be az alapértelmezéseket, amelyekkel minden új útvonal indul - vagy hagyd őket, ahogy vannak -, és vagy fejezd be, vagy folytasd rögtön az első bejegyzéseddel: nevezd el, és válassz keresési módot ([Terület, nyomkövető vagy útvonal hozzáadása](setup/)).
4. Válaszd ki, mit jelentsen: a tizenhárom [jelentésfajtát](kinds/). Alapértelmezés szerint mind be van kapcsolva.
5. Tedd ki egy irányítópultra. A **Kártya hozzáadása → TomTom** az [integrációval érkező kártyát](card/) adja. Vagy add meg a bejegyzés `tomtom_<entry>` forrását a [térképkártyán](map-card/).
6. Inkább szóljon, mint hogy utánanézz? Hozz létre egy automatizmust a [Report Alerts sablon-automatizmusból](blueprint/), amely az integrációval együtt települ. YAML nem kell hozzá.

Magát az integrációt csak egyszer add hozzá. Minden további bejegyzés a „TomTom” csempe saját **Bejegyzés hozzáadása** gombjával adható hozzá - területenként vagy útvonalanként egy, mindegyik a saját entitásaival. A kulcsot egyszer kéri, és az mindegyiket kiszolgálja.

Ennyi a teljes beállítás. A többi oldal részletesebben tárgyalja az egyes lehetőségeket.
