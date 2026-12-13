---
title: "Apžvalga"
description: "Ką TomTom integracija duoda Home Assistant, kam ji skirta ir greita pradžia."
---

Norint žinoti, kas laukia kelyje, paprastai tenka atsiversti telefono programėlę. Ši integracija perkelia TomTom eismo pranešimus į Home Assistant: spūstis, uždarytus kelius ir eismo juostas, kelio darbus, avarijas, sugedusias transporto priemones ir oro sąlygas kelyje – o kasdieniam keliui ir tai, kiek jis trunka dabar. Jie gali būti jūsų prietaisų skydelyje, teikti duomenis jau naudojamiems įspėjimams ir atsakyti į klausimą „kas dabar vyksta kelyje“, kad nereikėtų to ieškoti.

Sukonfigūruojate sritį arba maršrutą. Sritis yra centro taškas ir spindulys. Maršrutą TomTom apskaičiuoja iš pradžios ir tikslo – iš naujo per kiekvieną atnaujinimą, su tos akimirkos eismu. Tai, apie ką TomTom ten praneša, ateina kaip `geo_location` subjektai. Jie iš karto veikia Home Assistant [žemėlapio kortelėje](https://www.home-assistant.io/dashboards/map/), kiekvienas su savo atstumu, keliu, atkarpa, kurią apima, ir tuo, kas tai iš tikrųjų yra.

Viskas ateina iš paties TomTom API su vienu nemokamu raktu: Traffic Incident Details srities pranešimams, Routing API gyvam maršrutui ir jo pranešimams, Search API adresams, kuriais nustatomas maršrutas, ir Traffic Flow plytelės, kurias kortelė uždeda ant savo žemėlapio.

![TomTom kortelė trimis formatais su maršrutu iš Marietta į Atlantos centrą: stačias ir gulsčias su kelionės laiku, eismo vėlavimu, eismo srautu žemėlapyje ir palei maršrutą, avarija ir spūstimis pakeliui, rūšių juosta ir mygtuku „Google Maps“, ir vienos eilutės minimalus formatas](../../../assets/docs/tomtom-card-overview.png)

Dažniausios priežastys ja naudotis:

- **Sužinoti tą akimirką, kai atsiranda kas nors nauja.** Tiesioginis pranešimas į telefoną, balsu perskaitytas pranešimas arba tai, ką jau naudojate. Kartu pateikiamas [brėžinys](blueprint/) tai nustato be jokio YAML.
- **Prieš išvykstant paklausti, kas vyksta kelyje.** Viena žinutė, išvardijanti viską, kas šiuo metu pranešta – nustatytu laiku, išvykstant iš namų arba pagal poreikį.
- **Žinoti, kiek kelias trunka dabar.** Maršrutas nuo pradžios iki tikslo apskaičiuojamas per kiekvieną atnaujinimą su tos akimirkos eismu: kelias, kuris dabar greičiausias, kiek minučių jis trunka ir kiek iš jų yra vėlavimas, kaip jutikliai ir kortelėje – ir pranešimai būtent tame kelyje. Žr. [Maršrutas](route/).
- **Įdėti į prietaisų skydelį.** [TomTom kortelė](card/) pateikiama kartu su integracija: įrašo pranešimai kaip sąrašas, pradedant artimiausiais, su žemėlapiu virš jų, kiekvieno pranešimo apimama kelio atkarpa, nupiešta po jo simboliu, ir kelionės laikas stambiai po pavadinimu. Nieko nereikia atsisiųsti ir jokio ištekliaus registruoti.
- **Matyti, kaip juda eismas.** Kortelės žemėlapis uždeda ant kelių TomTom eismo srautą, gaunamą ekrane matomam vaizdui, kol žiūrite – todėl stebimame kasdieniame kelyje spūstis matoma besiformuojanti, dar prieš apie ją pranešant. Žr. [Eismo srautas](card-traffic/).
- **Matyti žemėlapyje**, su simboliu kiekvienai pranešimų rūšiai, po vieną žemėlapio šaltinį kiekvienam įrašui.
- **Stebėti kasdienį kelią, o ne apskritimą.** Leiskite TomTom apskaičiuoti maršrutą, ir paieška vyks palei jį.
- **Pateikti pranešimą viena eilute.** Kiekvienas subjektas turi paruoštą `summary`, todėl kortelė arba įspėjimas naudoja vieną lauką vietoj šešių.

TomTom kiekvieną pranešimą priskiria vienai iš trylikos rūšių: spūstis, uždaryta eismo juosta, uždarytas kelias, kelio darbai, avarija, sugedusi transporto priemonė, pavojingos sąlygos, rūkas, lietus, plikledis, vėjas, potvynis – ir tai, ko negali įvardyti. Kiekviena yra įrašo jungiklis, todėl vienas įrašas gali pranešti tik apie uždarymus ir avarijas, o kitas – apie viską; žr. [Pranešimų rūšys](kinds/).

Dar vienas dalykas yra tik kortelėje, o ne subjekte: [eismo srautas](card-traffic/), keliai, nuspalvinti pagal tai, kaip jais juda eismas, gaunamas ekrane matomai žemėlapio daliai tik tol, kol kas nors į jį žiūri.

## Greita pradžia

1. **Įdiekite** per [Marketplace (HACS)](installation/#marketplace-hacs) arba [rankiniu būdu](installation/#rankiniu-būdu).
2. Gaukite nemokamą TomTom API raktą – pirmojo įrašo sąranka paaiškina, kaip tai padaryti, ir tai trunka minutę: užsiregistruokite [developer.tomtom.com](https://developer.tomtom.com/), ir raktas jau laukia valdymo skydelyje. Mokėjimo būdo nereikia.
3. Eikite į **Nustatymai → Prietaisai ir paslaugos → Pridėti integraciją** ir ieškokite „TomTom“. Įklijuokite raktą, nustatykite numatytąsias reikšmes, su kuriomis pradeda kiekvienas naujas maršrutas – arba palikite jas tokias, kokios yra – ir užbaikite arba iš karto pereikite prie pirmojo įrašo: pavadinkite jį ir pasirinkite paieškos režimą ([Srities, seklio ar maršruto pridėjimas](setup/)).
4. Pasirinkite, apie ką pranešti: trylika [pranešimų rūšių](kinds/). Iš pradžių įjungtos visos.
5. Įdėkite į prietaisų skydelį. **Pridėti kortelę → TomTom** duoda jums [kartu su integracija pateikiamą kortelę](card/). Arba įrašo šaltinį `tomtom_<entry>` įtraukite į [žemėlapio kortelę](map-card/).
6. Norite, kad jums būtų pranešta, o ne ieškoti patiems? Sukurkite automatizavimą iš [brėžinio Report Alerts](blueprint/), kuris įdiegiamas kartu su integracija. YAML nereikia.

Pačią integraciją pridėkite tik vieną kartą. Kiekvienas kitas įrašas pridedamas „TomTom“ plytelės mygtuku **Pridėti įrašą** – po vieną kiekvienai sričiai ar maršrutui, kiekvienas su savo subjektais. Rakto prašoma vieną kartą, ir jis aptarnauja visus.

Tai ir visa sąranka. Kituose puslapiuose atskiros parinktys aprašytos išsamiau.
