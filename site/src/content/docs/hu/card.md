---
title: "A TomTom kártya"
description: "Az integrációval érkező kártya: hozzáadása, három formátuma, és amire képes."
---

Az integráció saját kártyája. Egyetlen lista, amely arra válaszol, hogy „mi van most az utamon”, bejegyzésenként: minden jelentés, amelyet a TomTom hozzá tud, a legközelebbivel kezdve, fölöttük egy térképpel, amely tükrözheti vagy vezérelheti a listát - és élő útvonalnál azzal, hogy mennyi ideig tart most az út.

Az integrációval együtt érkezik. Nincs mit letölteni, nincs mit a `www` mappába másolni, és nincs mit irányítópult-erőforrásként regisztrálni: a kártya ott van **TomTom** néven a kártyaválasztóban. A **Beállítások → Irányítópultok → Erőforrások** alatt megjelenő erőforrás az integráció sajátja.

Minden, amit kirajzol, már benne van a felület saját állapotában: a jelentések `geo_location` entitások, a bejegyzések neve és keresési módja az eszköznyilvántartásból jön, az utolsó frissítés ideje és a menetidő a bejegyzés **Jelentések** érzékelőjéből, az pedig, hogy mi számít még újnak, a bejegyzés saját időablakából. A távolságok km-ben vagy mérföldben jelennek meg, ahogy a [TomTom Beállítások](../setup/#tomtom-beállítások) bejegyzésben be van állítva, vagy a Home Assistantod mértékegységrendszere szerint, a számok, az időpontok és a dátumok pedig úgy, ahogy a profilod előírja - a szám-, idő- és dátumformátuma és az időzónája szerint.

A kártyát a szerkesztőjével együtt kipróbálhatod ennek az oldalnak a [kezdőlapján](../../#playground).

## Hozzáadás

- **Kártya hozzáadása → TomTom.** Ha nincs bejegyzés kiválasztva, a kártya minden beállított bejegyzést felkínál a saját legördülő listájában.
- **A kártyaválasztó „Entitás szerint” lapja.** Válassz ki bármilyen jelentést, számlálót vagy időablakot, és a kártya megjelenik hozzá, már rögzítve ahhoz a bejegyzéshez, amelyhez az entitás tartozik.

## Formátumok

`layout`, a szerkesztő első beállítása. A kép mindhármat mutatja egy atlantai útvonalon:

![A TomTom kártya a három formátumában egy Mariettából Atlanta belvárosába vezető útvonalon: álló és fekvő a menetidővel, a forgalmi késéssel, a forgalomáramlással a térképen és az útvonal mentén, az út közbeni balesettel és dugókkal, a fajtasávval és a Google Maps gombbal, valamint az egysoros minimális formátum](../../../assets/docs/tomtom-card-overview.png)

| Érték | Mi ez |
|---|---|
| `portrait` | Felül a térkép, alul a lista. Az alapértelmezés. |
| `landscape` | Térkép és lista egymás mellett. |
| `minimal` | Egyetlen sor legfeljebb négy résszel - minden, amit a bejegyzés jelent, ami ebből még új, amibe a köztük lévő dugók kerülnek, és élő útvonalnál az, hogy mennyi ideig tart most, a késése szerint színezve -, és mindegyik arra nyitja meg a felugró ablakot, amit számolt. |

## Amire képes

- **Válaszd ki a bejegyzést a kártyán**, vagy rögzítsd egyhez.
- **Megmutatja, mennyi ideig tart most egy élő útvonal.** A menetidő nagyban áll a cím alatt, az alatta lévő sor pedig megmondja, mennyi ebből a forgalom, zölddel, sárgával vagy pirossal, az általad választott küszöbök szerint.
- **A listára válaszoló térkép.** Egy bejegyzésre kattintva a térkép arra a jelentésre állhat.
- **Útvonal kirajzolása a térképen**, a jelentések alatt, a nézetbe illesztve, amikor a kártya először kirajzolja; útvonal-bejegyzésnél minden távolság az útvonal mentén, a kezdetétől mért út, így a lista a haladás sorrendjében olvasható.
- **Az egyes jelentések által lefedett útszakasz kirajzolása**, sávként a szimbóluma alatt, a fajtája színében: sötétpiros a lezárt útnál, középen fehér csíkkal; narancs az útmunkáknál és a lezárt sávnál; piros a dugónál; borostyán minden másnál. A térképen lévő szimbólum és a jelentés sorának elején lévő is ezt a színt viseli, így a lista úgy olvasható, mint a térkép.
- **Saját szimbólum és szín jelentésfajtánként**, az **Elrendezés → Általános → Jelentésfajták** alatt - a térkép jelölőjén, az út menti sávban, a listában és a fajtasávban. Üresen az integráció szimbóluma és a fenti színek maradnak.
- **Fajtasáv a térképhez**, a térkép és a lista között, a térképen lévő minden fajtához egy szimbólummal és a darabszámával; egy kattintás elrejti azt a fajtát a térképen és a listában, a második visszahozza - ez a böngésző ehhez a kártyához megjegyzi.
- **Egy jelentésre kattintva megnyílik az oldala.** A térkép beállításai alatti **Kattintás a térképen megnyitja a jelentést** hatására egy szimbólumra kattintva a blitzer.de jelentése a blitzer.de térképén, a TomTom jelentése a TomTom útvonaltervezőjében nyílik meg, a szakaszára nagyítva. A Lufopnak nincs oldala a traffipaxokhoz.
- **A térkép megtartása, ha nincs jelentés**, ahhoz a körhöz igazítva, amelyben a bejegyzés keres, vagy az útvonalához.
- **Saját térképtéma.** Az **Elrendezés → Térkép** alatti **A térkép témája** világosan vagy sötéten rajzolja a térképet, bármi is az irányítópult témája - például világos térkép egy sötét irányítópulton; az **Automatikus** a Home Assistant témáját követi.
- **A bejegyzés megnyitása a Google Mapsben.** A **Beállítások → Általános** alatti **Google Maps gomb megjelenítése** a Google gombostűjét teszi a térkép jobb felső sarkába, és a minimális formátum felugró ablakának térképére. Egy kattintás új lapon megnyit egy útvonalat az indulásával, a megállóival és a céljával a Google útvonaltervezőjében, egy területet vagy nyomkövetőt pedig a középpontjánál. Alapértelmezés szerint ki van kapcsolva.
- **A forgalomáramlás megjelenítése.** A TomTom saját útszínezése, a térképre fektetve, amíg a kártya látható. Lásd: [Forgalomáramlás](../card-traffic/).
- **A lista követi a térképet.** A térkép a bejegyzés minden jelentését mutatja; a lista azokat, amelyek a látható részén belül vannak - mozgasd vagy nagyítsd, és a lista követi. A **Tartalom** alatti **A lista követi a térképet** kikapcsolja ezt, és a lista ekkor mindet mutatja. Minden jelentés szimbóluma a saját pontján áll, és egy csoport buboréka is - nem egy alatta lévő nyúlványon -, így a térképről leolvasható, hol van egy jelentés.
- **Útvonal tervezése a kártyán**, indulással, megállókkal és céllal, és mentése bejegyzésként. Lásd: [Útvonal tervezése](../card-planner/).
- **Rendezés távolság szerint, a legújabbal vagy a legrégebbivel kezdve.** **A távolság mérése a bejegyzés középpontjától, a térképtől, vagy egy személytől vagy zónától.**
- **Az új jelölése**, a bejegyzés saját időablakai szerint, egy jelvénnyel, amely az új jelentésekre szűkíti a kártyát.
- **Megmondja, amibe a dugók kerülnek**: az ÚJ melletti piros jelvény összeadja minden olyan jelentés késését, amelynek van ilyenje, és kattintásra ezekre szűkíti a kártyát.
- **Hosszú lista összecsukása**, **frissítés igény szerint** egy gombbal, amely azt is megmondja, mennyi ideje kérte le utoljára a bejegyzést, és **koppintási művelet a minimális formátumban**.
- **Szól, ha valami hiányzik.** Egy sor a lista fölött, és a felugró ablaké fölött, amíg a bejegyzés legutóbbi frissítése sikertelen volt, és a megjelenített állapot korábbi; amíg egy terület vagy nyomkövető TomTom-jelentések nélkül marad, mert nincs több Incident Details kérés; és amíg egy útvonal új jelentései részletek nélkül érkeznek.

![A Google Maps gomb a térkép jobb felső sarkában egy Elizabethből Newark és Clifton mellett Patersonba, New Jersey-be vezető útvonalon, a súgószövege: Megnyitás a Google Mapsben](../../../assets/docs/tomtom-card-google-maps.png)
