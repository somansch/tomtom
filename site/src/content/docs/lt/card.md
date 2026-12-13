---
title: "TomTom kortelė"
description: "Kartu su integracija pateikiama kortelė: kaip ją pridėti, trys jos formatai ir ką ji moka."
---

Pačios integracijos kortelė. Vienas sąrašas, atsakantis į klausimą „kas dabar yra mano kelyje“, kiekvienam įrašui: visi TomTom pranešimai apie jį, pradedant artimiausiais, su žemėlapiu virš jų, kuris gali arba atspindėti sąrašą, arba jį valdyti – o gyvame maršrute ir tai, kiek kelias trunka dabar.

Ji pateikiama kartu su integracija. Nieko nereikia atsisiųsti, nieko kopijuoti į `www` ir nieko registruoti kaip prietaisų skydelio ištekliaus: kortelė jau yra kortelių parinkiklyje pavadinimu **TomTom**. Skiltyje **Nustatymai → Prietaisų skydeliai → Ištekliai** matomas išteklius priklauso pačiai integracijai.

Viskas, ką ji piešia, jau yra sąsajos būsenoje: pranešimai yra `geo_location` subjektai, įrašų pavadinimai ir paieškos režimas imami iš įrenginių registro, paskutinio atnaujinimo laikas ir kelionės laikas – iš įrašo jutiklio **Pranešimai**, o tai, kas dar laikoma nauja, – iš paties įrašo lango. Atstumai pateikiami kilometrais arba myliomis, kaip nustatyta įraše [TomTom Nustatymai](../setup/#tomtom-nustatymai) arba pagal jūsų Home Assistant vienetų sistemą, o skaičiai, laikai ir datos rašomi taip, kaip nurodyta jūsų profilyje – pagal jo skaičių, laiko ir datos formatą bei laiko juostą.

Kortelę kartu su jos redaktoriumi galite išbandyti šios svetainės [pradžios puslapyje](../../#playground).

## Pridėjimas

- **Pridėti kortelę → TomTom.** Nepasirinkus įrašo, kortelė savo išskleidžiamajame sąraše siūlo kiekvieną sukonfigūruotą įrašą.
- **Kortelių parinkiklio skirtukas „Pagal subjektą“.** Pasirinkite bet kurį pranešimą, skaičių ar langą, ir jam bus pasiūlyta kortelė, jau pririšta prie įrašo, kuriam tas subjektas priklauso.

## Formatai

`layout`, pirmasis nustatymas redaktoriuje. Paveikslėlyje matomi visi trys, su maršrutu Atlantoje:

![TomTom kortelė trimis formatais su maršrutu iš Marietta į Atlantos centrą: stačias ir gulsčias su kelionės laiku, eismo vėlavimu, eismo srautu žemėlapyje ir palei maršrutą, avarija ir spūstimis pakeliui, rūšių juosta ir mygtuku „Google Maps“, ir vienos eilutės minimalus formatas](../../../assets/docs/tomtom-card-overview.png)

| Reikšmė | Kas tai |
|---|---|
| `portrait` | Žemėlapis viršuje, sąrašas apačioje. Numatytasis. |
| `landscape` | Žemėlapis ir sąrašas greta. |
| `minimal` | Viena eilutė, kurioje yra iki keturių dalių – viskas, ką praneša įrašas, kas iš to dar nauja, kiek kainuoja tarp pranešimų esančios spūstys, o gyvame maršrute ir kiek jis trunka dabar, nuspalvinta pagal vėlavimą – kiekviena atveria iškylantįjį langą su tuo, ką suskaičiavo. |

## Ką ji moka

- **Pasirinkti įrašą kortelėje** arba pririšti ją prie vieno.
- **Rodyti, kiek gyvas maršrutas trunka dabar.** Kelionės laikas rodomas stambiai po pavadinimu, o eilutė po juo nurodo, kiek iš jo tenka eismui – žaliai, geltonai arba raudonai pagal jūsų pasirinktas ribas.
- **Žemėlapis, atsakantis sąrašui.** Spustelėjus įrašą, žemėlapis gali būti centruojamas ties tuo pranešimu.
- **Piešti maršrutą žemėlapyje** po pranešimais, pirmą kartą piešiant kortelę įtalpintą į rodinį; maršruto įraše kiekvienas atstumas yra kelias maršrutu nuo jo pradžios, todėl sąrašas skaitomas važiavimo tvarka.
- **Piešti kelio atkarpą, kurią apima kiekvienas pranešimas**, kaip juostą po jo simboliu jo rūšies spalva: tamsiai raudona – uždarytas kelias, su baltais brūkšniais per vidurį; oranžinė – kelio darbai ir uždaryta eismo juosta; raudona – spūstis; gintarinė – visa kita. Simbolis žemėlapyje ir simbolis pranešimo eilutės pradžioje yra tos pačios spalvos, todėl sąrašas skaitomas kaip žemėlapis.
- **Savas simbolis ir spalva kiekvienai pranešimų rūšiai** skiltyje **Išdėstymas → Bendra → Pranešimų rūšys** – žemėlapio žymeklyje, juostoje palei kelią, sąraše ir rūšių juostoje. Tuščia palieka integracijos simbolį ir aukščiau nurodytas spalvas.
- **Žemėlapyje esančių rūšių juosta** tarp žemėlapio ir sąrašo, po vieną simbolį kiekvienai žemėlapyje esančiai rūšiai su jų skaičiumi; spustelėjimas paslepia tą rūšį žemėlapyje ir sąraše, antras ją grąžina – tai šioje naršyklėje įsimenama šiai kortelei.
- **Spustelėjus pranešimą atveriamas jo puslapis.** Įjungus **Spustelėjimas žemėlapyje atveria pranešimą** žemėlapio nustatymuose, spustelėtas simbolis atveria blitzer.de pranešimą blitzer.de žemėlapyje, o TomTom pranešimą – TomTom maršrutų planuoklyje, priartintą prie jo atkarpos. Lufop atskiro radaro puslapio neturi.
- **Palikti žemėlapį, kai nieko nepranešta**, pritaikytą prie apskritimo, kuriame ieško įrašas, arba prie jo maršruto.
- **Sava žemėlapio tema.** **Žemėlapio tema** skiltyje **Išdėstymas → Žemėlapis** piešia žemėlapį šviesų arba tamsų, kad ir kokia būtų prietaisų skydelio tema – pavyzdžiui, šviesų žemėlapį tamsiame skydelyje; **Automatinė** seka Home Assistant temą.
- **Atverti įrašą Google Maps.** **Rodyti mygtuką „Google Maps“** skiltyje **Nustatymai → Bendra** įdeda Google smeigtuką žemėlapio viršuje dešinėje, taip pat minimalaus formato iškylančiojo lango žemėlapyje. Spustelėjus naujame skirtuke atveriamas maršrutas su jo pradžia, sustojimais ir tikslu Google maršrutų planuoklyje, o sritis arba seklys – ties jo centru. Iš pradžių išjungta.
- **Rodyti eismo srautą.** Paties TomTom kelių spalvinimas, uždėtas ant žemėlapio, kol kortelė matoma. Žr. [Eismo srautas](../card-traffic/).
- **Sąrašas seka žemėlapį.** Žemėlapis rodo visus įrašo pranešimus, o sąrašas – tuos, kurie yra matomoje jo dalyje: slinkite arba keiskite mastelį, ir sąrašas seks. **Sąrašas seka žemėlapį** skiltyje **Turinys** tai išjungia, ir tada sąrašas rodo visus. Kiekvieno pranešimo simbolis yra tiksliai savo taške, kaip ir grupės burbulas – ne ant uodegėlės po juo – todėl iš žemėlapio galima nuskaityti, kur yra pranešimas.
- **Planuoti maršrutą kortelėje** su pradžia, sustojimais ir tikslu ir išsaugoti jį kaip įrašą. Žr. [Maršruto planavimas](../card-planner/).
- **Rikiuoti pagal atstumą, naujausius arba seniausius.** **Atstumą matuoti nuo įrašo centro, nuo žemėlapio arba nuo asmens ar zonos.**
- **Žymėti, kas nauja**, pagal paties įrašo langus, su ženkliuku, kuris susiaurina kortelę iki naujų pranešimų.
- **Nurodyti, kiek kainuoja spūstys**: raudonas ženkliukas šalia NAUJA sudeda visų vėlavimą turinčių pranešimų vėlavimą ir spustelėtas susiaurina kortelę iki tų pranešimų.
- **Suskleisti ilgą sąrašą**, **atnaujinti pagal poreikį** mygtuku, kuris taip pat nurodo, prieš kiek laiko įrašo duomenys gauti paskutinį kartą, ir **veiksmas palietus minimaliame formate**.
- **Nurodyti, kai ko nors trūksta.** Eilutė virš sąrašo, taip pat virš iškylančiojo lango sąrašo, kol paskutinis įrašo atnaujinimas nepavykęs ir rodoma ankstesnė būsena, kol sritis ar seklys lieka be TomTom pranešimų, nes nebeliko Incident Details užklausų, ir kol nauji maršruto pranešimai ateina be išsamios informacijos.

![Mygtukas „Google Maps“ viršuje dešinėje žemėlapyje su maršrutu iš Elizabeth pro Newark ir Clifton į Paterson Naujajame Džersyje, jo paaiškinime parašyta Atverti „Google Maps“](../../../assets/docs/tomtom-card-google-maps.png)
