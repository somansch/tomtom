---
title: "Kvota"
description: "Kiek kainuoja kiekvienas atnaujinimas, kaip skaičiuoja integracija, kada ji įspėja ir kas vyksta, kai kvota išnaudota."
---

Nemokama TomTom kvota yra tam tikras užklausų skaičius kiekvienai API per mėnesį. Integracija skaičiuoja kiekvieną išsiųstą užklausą, įspėja, kol mėnesio užklausos dar nesibaigė, gali apriboti, kiek sunaudojama per dieną, ir palaiko kiekvieną įrašą veikiantį, kai kuriai nors API jų nebelieka.

## Kiek kainuoja atnaujinimas

| API | Kam naudojama | Nemokamai per mėnesį |
|---|---|---|
| Traffic Incident Details | srities arba seklio pranešimams: viena užklausa per atnaujinimą, po vieną papildomą kas 10 000 km² paieškos ploto. Maršrute – viena penkiems naujiems pranešimams, klausiama vieną kartą | **2 500** |
| Routing | gyvam maršrutui ir jo pranešimams: viena užklausa per atnaujinimą jo valandomis; kortelės planuoklyje – viena peržiūrai ir viena išsaugant (dvi su keliu atgal) | 20 000 |
| Search (Geocoding) | adresams, kuriais nustatomas maršrutas; vienai paieškai, kuria tikrinamas raktas | 20 000 |
| Search API | pasiūlymams, kol kortelės planuoklyje rašomas adresas: viena užklausa per pauzę (nuo trijų raidžių) | **2 500** |
| Traffic Flow rastrinės plytelės | srautui kortelės žemėlapyje: kelios vienam vaizdui, iš naujo gaunamos su kiekvienu įrašo atnaujinimu, kol kas nors žiūri | 200 000 |

Planuoti reikia pagal Incident Details 2 500: tai yra maždaug trys atnaujinimai per valandą visiems įdiegties įrašams kartu. Su numatytąja valanda sritis sunaudoja apie 720 per mėnesį; gyvas maršrutas – tik tiek, kiek kainuoja nauji jo pranešimai, nes patys pranešimai ateina su Routing užklausa. Kiekviena forma nurodo, kiek kainuoja jos įrašas. Kiek TomTom ima viršijus nemokamą kvotą, nurodyta jo [kainų puslapyje](https://developer.tomtom.com/pricing).

Kas mažina skaičių:

- **Ilgesnis atnaujinimo intervalas** srityje arba seklyje: kiekvienas atnaujinimas yra viena Incident Details užklausa. Su **0** įrašo duomenys gaunami tik tada, kai to paprašo veiksmas `tomtom.refresh`.
- **Maršruto dienos ir valandos**: kitu metu nieko negaunama.
- Maršrute išjungta **Gauti išsamią pranešimų informaciją** arba po ja esantis laukas **Minutės tarp išsamios informacijos užklausų** – žr. [Maršrutas (pradžia / tikslas)](../route/).
- **Eismo srautas mažiau kortelių**: jo plytelės turi savo kvotą.

## Skaičiavimas

Kiekvienas įrašas turi jutiklį **TomTom užklausos šį mėnesį** su skaičiumi pagal API kaip atributais ir šalia po vieną jutiklį kiekvienai API. Įrenginys **TomTom Bendra** turi tą patį visiems įrašams kartu, todėl mėnesio sunaudojimas matomas įrenginio puslapyje ir istorijoje – žr. [Sukuriami subjektai](../entities/). Jie skaičiuoja tai, ko prašo ši integracija; kitur irgi naudojamo rakto skaičius TomTom yra didesnis.

![Įrenginio TomTom Bendra diagnostikos jutikliai: visos užklausos šį mėnesį, po vieną skaitiklį kiekvienai API su blitzer.de ir srauto plytelėmis, Lufop šiandien ir Kvota pavojuje, rodantis gerą būseną](../../../assets/docs/tomtom-quota-check.png)

## Įspėjimas prieš baigiantis mėnesio užklausoms

Nuo aštuntos mėnesio dienos kiekvienos API skaičius dabartiniu tempu projektuojamas iki mėnesio pabaigos, atsižvelgiant į to mėnesio ilgį. Įspėjama dviem pakopomis, kiekviena kaip taisymas skiltyje **Nustatymai → Sistema → Remontai**, nurodantis API ir skaičius – „14200 iš 20000 nemokamų Routing užklausų po 18 dienų; tokiu tempu apie 24500 iki mėnesio pabaigos“:

| Pakopa | Kada | Taisymas |
|---|---|---|
| Pirma | Prognozė pasiekia nemokamos kvotos dalį – 80 %, jei nenustatyta kitaip. | **Mėnesio Routing užklausos senka** |
| Antra | Prognozė pasiekia visą kvotą. | **Routing kvotos mėnesiui nepakaks** |

Abu dingsta savaime, kai tempas sumažėja, ir su nauju mėnesiu. Įrenginio TomTom Bendra jutiklis **Kvota pavojuje** įjungtas abiejų pakopų metu, kad automatizavimas galėtų tai perduoti toliau, o prognozę kiekvienas API jutiklis turi kaip `projected_month`.

## Incident Details dienos riba

Įspėjimas nieko nesustabdo, o dienos riba sustabdo. **Daugiausia Incident Details užklausų per dieną** skaičiuoja visus įrašus kartu nuo vidurnakčio iki vidurnakčio UTC. Ją pasiekus, iki kitos dienos nesiunčiama nė viena Incident Details užklausa – su tokiu pat poveikiu kaip [išnaudota kvota](#kai-kvota-išnaudota) – o taisymas **Dienos Incident Details užklausos išnaudotos** nurodo skaičių, ribą ir laiką jūsų laiko juostoje, kada tai baigsis. **Kvota pavojuje** tuo metu įjungtas.

**80**, jei nenustatyta kitaip – tiek, kad 2 500 pakaktų visam mėnesiui; **0** reiškia be ribos. Viena sritis, atnaujinama kas 15 minučių, yra 96 per dieną: pailginkite jos intervalą arba padidinkite skaičių.

## Kai kvota išnaudota

TomTom skaičiuoja pagal API ir apie tą, kuriai užklausų nebeliko, atsako *insufficient funds*, o kitos toliau atsako. Tai nėra atmestas raktas: integracija sukuria taisymą **TomTom nebeturi laisvų Incident Details užklausų** su API ir mėnesio skaičiumi, ir kiekvienas įrašas toliau veikia su tuo, ką dar gauna.

| Įrašas | Be Incident Details |
|---|---|
| Sritis, seklys | Nėra TomTom pranešimų. Papildomų šaltinių greičio matuokliai ir eismo srautas lieka. |
| Maršrutas | Maršrutas, jo kelionės laikas ir pranešimai lieka. Nauji pranešimai ateina tokie, kokius juos nurodo pats maršrutas – rūšis, vieta ir vėlavimas – be visos atkarpos, kelių numerių, TomTom formuluotės ir laikų. |

- Įrašo jutiklis **Pranešimai** tuo metu rodo `incident_details_ok: false`, o [kortelė](../card/) tai nurodo virš sąrašo.
- API vėl klausiama su kita jai skirta užklausa, ne anksčiau kaip po valandos nuo atmetimo. Taisymas dingsta su pirmu atsakymu, o su juo grįžę pranešimai neskelbiami kaip nauji.
- Be Routing maršruto apskaičiuoti neįmanoma: jo atnaujinimas nepavyksta – žr. [kai užklausa nepavyksta](#kai-užklausa-nepavyksta).

![Kortelė su maršrutu iš Marietta į Atlantos centrą, su kelionės laiku, žemėlapiu ir pranešimu apie kelio darbus, o virš sąrašo eilutė: Nauji pranešimai ateina be išsamios informacijos: Incident Details užklausos kol kas išnaudotos](../../../assets/docs/tomtom-card-quota-reached.png)

## Kvotos nustatymai

**TomTom Nustatymai → Konfigūruoti → Kvotos įspėjimas** turi dvi skiltis, abi suskleistos, kol neatveriamos:

| Skiltis | Laukas | Numatytoji | Ką daro |
|---|---|---|---|
| **TomTom** | **Įspėti, kai mėnesio užklausos senka arba jų nepakaks** | įjungta | Abi [mėnesio įspėjimo](#įspėjimas-prieš-baigiantis-mėnesio-užklausoms) pakopos. |
| **TomTom** | **Įspėti nuo šios mėnesio užklausų dalies** | 80 % | Kur prasideda pirma pakopa; ties 100 % abi pakopos sutampa. Įdiegtis iš laikų prieš 1.1.0 išlaiko turėtus 100 %. |
| **TomTom** | **Daugiausia Incident Details užklausų per dieną** | 80 | [Dienos riba](#incident-details-dienos-riba); 0 reiškia be ribos. |
| **Lufop** | **Įspėti, kai dienos užklausų lieka mažai arba nebelieka** | įjungta | Tas pats Lufop dienai – žr. [Duomenų šaltiniai](../data-sources/). |
| **Lufop** | **Įspėti nuo šios dienos užklausų dalies** | 80 % | Kur prasideda pirma Lufop pakopa; antra ateina, kai išnaudotos visos dienos užklausos. |

Jungikliai skirti įspėjimams. Apie kvotą, kurią TomTom vadina išnaudota, ir apie pasiektą dienos ribą pranešama nepriklausomai nuo jų.

## Kai užklausa nepavyksta

Dėl užklausos, kurią TomTom atmeta, atnaujinimas nepavyksta tada, kai įrašas be jos negali apsieiti – nustojęs veikti raktas arba maršrutas, kuriam nebeliko Routing užklausų. Po trijų nesėkmingų atnaujinimų iš eilės skiltyje **Nustatymai → Sistema → Remontai** atsiranda taisymas, nurodantis priežastį.

TomTom taip pat riboja nemokamą raktą iki penkių užklausų per sekundę visoms API kartu. Integracija visas įdiegties užklausas leidžia per vienus vartus, keturias per sekundę ir daugiausia keturias vienu metu, todėl paleidimas iš naujo, kai visi įrašai startuoja iš karto, šios ribos neviršija.
