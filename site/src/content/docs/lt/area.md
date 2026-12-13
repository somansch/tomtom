---
title: "Sritis ir įrenginio seklys"
description: "Srities ir įrenginio seklio laukai: centras, spindulys, pranešimų rūšys, ribos ir atnaujinimo intervalas."
---

Sritis yra centro taškas ir spindulys; seklys yra toks pat apskritimas aplink vietą, kurioje yra įrenginys. Abu nustatomi vienodai.

## Sritis (spindulys)

| Laukas | Aprašymas |
|---|---|
| **Rodomas pavadinimas** | Laisvai pasirenkamas šio įrašo pavadinimas. Juo pavadinamas įrašo įrenginys, o per jį – kiekvieno subjekto ID (`sensor.home_reports`). Jis taip pat yra kiekvieno subjekto atributas `area`. Vėliau pervadinti saugu: subjektai atpažįstami pagal įrašą, o ne pagal jo pavadinimą. |
| **Sritis** | Nuvilkite žemėlapį į norimą centro tašką, tada pakoreguokite spindulio apskritimą. Pranešama apie viską, kas yra viduje, atsižvelgiant į jungiklius skiltyje **Pranešimai**. Iki **50 km** – didžiausias stačiakampis, į kurį TomTom atsako viena užklausa, yra 10 000 km², tai yra kvadratas, kurio kraštinė 100 km. |
| **Pranešimai** | Trylikos punktų sąrašas, po vieną kiekvienai rūšiai – žr. [Pranešimų rūšys](../kinds/). Iš pradžių pažymėti visi. |
| **Tik pranešimai, kuriais TomTom tikras** | TomTom įvertina kiekvieną pranešimą `certain`, `probable`, `risk_of` arba `improbable`: spūstis, išmatuota iš judančių automobilių, yra tikra, kelių valdybos kelio darbai – tikėtini, pavienis vairuotojo pranešimas – rizika. Įjungus – taip yra iš pradžių – paliekami pirmi du. Išjungus ateina ir neužtikrinti. |
| **Spūstis nuo šio vėlavimo** | Apie spūstį pranešama, kai TomTom jai išmatuotas vėlavimas pasiekia tiek minučių. Numatytoji reikšmė **0**: kiekviena spūstis, net kelių sekundžių; 5 palieka tas, dėl kurių verta važiuoti aplinkui. Spūstis, kuriai TomTom nesiunčia vėlavimo, skaičiuojama kaip nulis. |
| **Pranešimų skaičius** | Viršutinė riba, kiek pranešimų vienu metu sekama kaip subjektai, pradedant artimiausiais. Numatytoji reikšmė 20. Miesto centre būna šimtai smulkių uždarymų; riba išlaiko subjektų sąrašą įskaitomą. |
| **Atnaujinimo intervalas** | Minutės tarp atnaujinimų. Numatytoji reikšmė **60**, ir tai skaičius, kurį verta stebėti: kiekvienas atnaujinimas yra viena užklausa TomTom Incident Details, kuri turi 2 500 nemokamų per mėnesį – žr. [kiek kainuoja atnaujinimas](../quota/#kiek-kainuoja-atnaujinimas). **0** išjungia automatinį atnaujinimą; tada įrašas atnaujinamas tik veiksmu `tomtom.refresh`. Kad ir kas čia nustatyta, naujas įrašas vieną kartą gauna duomenis iš karto, o po paleidimo iš naujo taip daro ir kiekvienas įrašas. |
| **Laikoma nauja** | Kiek minučių pranešimas laikomas nauju – skaičiaus jutiklio atributui `new` ir ženkliukui NAUJA kortelėje. Numatytoji reikšmė 60. **0** išjungia žymėjimą. Taip pat yra įrašo įrenginio puslapyje kaip skaičiaus subjektas. |
| **Tik šie keliai** | Kableliais atskirti kelių numeriai, `A8, A99, B2`. Paliekami tik pranešimai, kuriuos TomTom priskiria vienam iš jų – pavyzdžiui, kasdienio kelio automagistralės be kiekvienos šalutinės gatvės prie jų. Raidžių dydis ir tarpai nesvarbūs. Tuščia palieka visus kelius. |
| **Juodasis sąrašas** | Kableliais atskirti praleidžiamų įvykių ID. Pačios TomTom programėlės ID niekada nerodo; tai pranešimo subjekto atributas `id` – arba `short_id`, jo galas po paskutinio brūkšnio – subjekto išsamioje informacijoje. |

## Įrenginio seklys (spindulys)

Toks pat apskritimas kaip srities, aplink vietą, kurioje įrenginio seklys yra kiekvieno atnaujinimo akimirką. Siūlomi tik sekliai, šiuo metu pranešantys koordinates: tas, kuris žino tik „namie“ ir „išvykęs“, neturi padėties, aplink kurią būtų galima apibrėžti apskritimą.

| Laukas | Aprašymas |
|---|---|
| **Įrenginio seklys** | Seklys, kurį sekti. |
| **Spindulys (metrais)** | Kokio pločio apskritime aplink jį ieškoti, nuo 50 iki 50 000 m. Numatytoji reikšmė 1000. |

Visa kita yra srities forma, laukas po lauko. Jei seklys neturi padėties, atnaujinimas nepavyksta – subjektai tampa nepasiekiami, užuot pranešę apie apskritimą aplink niekur – o po trijų nesėkmingų atnaujinimų iš eilės atsiranda taisymas, nurodantis priežastį.
