---
title: "Adatforrások"
description: "A blitzer.de és a Lufop mint további források a TomTom mellett: mit adnak hozzá, milyen gyakran kérdezi le őket, és mik a korlátaik."
---

A TomTom az egyetlen forrás, amely minden bejegyzésnek megvan. A továbbiak egyszerre minden bejegyzéshez a **⚙ TomTom Beállítások → Konfigurálás → Adatforrások** alatt kapcsolhatók be, és minden bejegyzés továbbra is maga választja ki a fajtáit. Egy forrás csak azt adja hozzá, ami a TomTomnál nincs meg, saját fajták alatt: semmit nem vesz át tőle, amit a TomTom is jelent, így egy jelentés sem szerepel kétszer a listában.

## blitzer.de

Traffipaxok és forgalmi ellenőrzések, fixek és mobilok, Németországban és a szomszédaiban. Nincs kulcs, nincs fiók. Hét fajta alatt érkeznek aszerint, hogy mit mérnek - fix traffipax, mobil traffipax, utánfutós traffipax, piroslámpa-kamera, szakaszos sebességmérés, követési távolság ellenőrzése, rendőri ellenőrzés -, mindegyik saját szimbólummal, mind pirossal kirajzolva.

Egy nyolcadik fajta a rendőrség közlekedési közleményeit hozza, amelyeket a blitzer.de továbbad: egy német nyelvű, szövegesen megírt közlemény egyetlen pontra - „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn” - a `description` attribútumban, helyként az úttal és a településsel, ugyanolyan piros megafon alatt.

Egy jelentés neve az, ami pontosan (piroslámpa- és sebességmérő kamera, traffipax egy alagútban, alkoholellenőrzés), utána a sebességhatárral - attribútumként `speed_limit` -, majd az utcával és a településsel, végül a blitzer.de saját megjegyzésével a `description` attribútumban, ahol van ilyen. Egy mobil traffipax vagy ellenőrzés a közösség megerősítését is hordozza: mikor volt az utolsó, `confirmed_at`, és hány volt, `confirmations` - a kártya mindkettőt mutatja, a számot legfeljebb három csillagként. A súly- és magasság-ellenőrzéseket nem kéri le.

Minden jelentés megmondja a `provider` attribútumban, ki jelentette - `tomtom`, `blitzer` vagy `lufop` -, és a kártya a szimbóluma alatt megjelenítheti a forrás logóját: **Szolgáltató logója** a **Beállítások → Lista** alatt.

### Milyen gyakran kérdezi le

Egy területen a forrást lekérdezésenként egyszer kérdezi meg - és ahol a válasz csoportosítva érkezik vissza, ahogy egy városnál néhány száz jelölő fölött történik, ott minden csoportra újra rákérdez egy kisebb dobozban: egy München fölötti 10 km-es kör lekérdezésenként nagyjából 30 kérést tett ki. Élő útvonal mentén dobozonként kérdez, egymástól 6 km-re, lekérdezésenként legfeljebb 40 dobozzal, és csak az marad meg, ami az útvonal vonalától 60 m-en belül áll - az út és a szegélye, ugyanaz a tűrés, amelyet a Blitzer integráció a TomTom által kiszámított útvonalnál használ.

A blitzer.de-ről ismert, hogy kizárja azt a címet, amely túl gyakran kérdezi, ezért egy olyan bejegyzésnél, amelynél ez a forrás be van kapcsolva, a lekérdezések közötti egy óra az ésszerű ütem. Minden kérés a bejegyzés **blitzer.de ebben a hónapban** érzékelőjén és a telepítés összesítésében számít; nincs keret, amelyhez mérni lehetne. A blitzer.de sikertelen lekérdezése a TomTomét nem érinti: az utoljára hozott jelentései megmaradnak, amíg újra nem válaszol, és a napló ezt egyszer jelzi.

Egy szó arról, honnan jön: a blitzer.de nem tett közzé API-t. Az integráció azt olvassa, amit az oldal saját térképe olvas, ahogy a Blitzer integráció évek óta teszi - ez a blitzer.de belátása szerint megváltozhat vagy megszűnhet, és ezért van a forrás kikapcsolva, amíg be nem kapcsolod.

## Lufop

Traffipaxok, fixek, mobilok (köztük az útmunkáknál lévő egységek) és piroslámpa-kamerák, valamint szakaszos sebességmérések a [lufop.net](https://lufop.net) radaradatbázisából: dokumentált API, ingyenes személyes kulccsal az [api.lufop.net](https://api.lufop.net/) oldalról, amelyet az **Adatforrások** alatt kell megadni azzal az egy országgal együtt, amelyre minden bejegyzés kérdez - egy kérés egy országra szól, az ingyenes csomag pedig Franciaországra, Belgiumra és Svájcra válaszol, napi 200 kéréssel, percenként 10-zel és kérésenként 200 radarral. Mentett kulcs esetén a lista azokat az országokat kínálja, amelyeket a csomagja enged.

Az integráció a telepítés minden kérése között legalább 6,5 s-ot tart, egy útvonalat pedig 8 km-enként 5 km-es körökben kérdez le, lekérdezésenként legfeljebb 12-vel, ezért a napi 200-hoz képest a hosszú útvonalra és a rövid időközre kell figyelni.

A radarok a négy olyan fajta alatt érkeznek, amelyeket a Lufop meg tud különböztetni; a `provider` értéke `lufop`. Az a traffipax, amelyet a blitzer.de és a Lufop is felsorol - ugyanaz a fajta 40 m-en belül -, egyetlen jelentés: a blitzer.de-é, a megjegyzésével és a megerősítéseivel, és a `providers` mindkettőt megnevezi.

### A Lufop napja

A Lufop csomagja naponta számol, UTC szerint éjféltől éjfélig, ezért a kérései is ugyanezen nap szerint számítanak: **Lufop ma** bejegyzésenként és a telepítésre, attribútumként a csomag 200-ával és azzal, ami maradt, a kvótafigyelmeztetés pedig jelzi - javításként és a **Kvóta veszélyben** érzékelőn -, amint a mai szám eléri a kvótafigyelmeztetés **Lufop** szakaszában beállított részt - 80 %, ha nem módosítottad, saját kapcsolóval.

Itt a Lufop saját adatai számítanak: az integráció negyedóránként megkérdezi a Lufop kulcsdokumentumát (ez a hívás nem fogyaszt kvótát), hány kérést használt ma a kulcs, és mennyit enged a csomagja - a Lufop azt is számolja, ha bármi más használja a kulcsot, és egy fizetős csomag korlátja felváltja az ingyenes 200-at. Az érzékelő a maradékot `lufop_remaining_today`, a csomagot `lufop_plan` néven hordozza.

Ha a napi keret elfogyott, a javítás ezt külön megmondja: a Lufop UTC szerint éjfélig minden kérést elutasít, és a javítás ezt az időpontot helyi időben adja meg.

![A kártya németül egy Berlinbe vezető útvonalon: az útvonal a forgalomáramlásával, a fajtasáv a térkép mellett, egy sávlezárás a TomTomtól a leírásával, és egy mobil traffipax a blitzer.de-től, amelyet a közösség három csillaggal megerősített](../../../assets/docs/tomtom-card-berlin.png)
