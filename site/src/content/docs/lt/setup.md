---
title: "Sąranka"
description: "Integracijos pridėjimas, pirmasis jos įrašas, trys paieškos režimai ir įrašas TomTom Nustatymai."
---

Eikite į **Nustatymai → Prietaisai ir paslaugos**. Apačioje dešinėje spustelėkite **Pridėti integraciją** ir ieškokite „TomTom“. Pirmą kartą tai yra pati sąranka: [API raktas](../api-key/), tada [numatytosios reikšmės naujiems maršrutams](#tomtom-nustatymai) – dienos ir valandos, kelias atgal, pranešimų rūšys ir papildomi nustatymai, su kuriais pradeda kiekvienas maršrutas, visa tai vėliau keičiama skiltyje **TomTom Nustatymai → Konfigūruoti** – o tada pasirinkimas: **Užbaigti sąranką** arba **Pridėti pirmą sritį, seklį ar maršrutą dabar**.

Integracija pridedama tik vieną kartą. Norėdami stebėti kelias vietas – pavyzdžiui, „Namai“ ir „Kelias į darbą“ – atverkite „TomTom“ plytelę ir naudokite jos mygtuką **Pridėti įrašą**. Po vieną įrašą kiekvienai sričiai ar maršrutui, kiekvienas su savo subjektais.

## Paieškos režimai

Pavadinę įrašą, pasirinkite paieškos režimą:

- **Sritis (spindulys)** – klasikinis režimas: vienas centro taškas ir spindulio apskritimas – žr. [Sritis ir įrenginio seklys](../area/).
- **Įrenginio seklys (spindulys)** – toks pat apskritimas, tik aplink seklį, o ne fiksuotą tašką – žr. [Įrenginio seklys](../area/#įrenginio-seklys-spindulys).
- **Maršrutas (pradžia / tikslas, gyvai su eismu)** – maršrutas, kurį TomTom apskaičiuoja iš pradžios, tikslo ir neprivalomų tarpinių taškų, iš naujo per kiekvieną atnaujinimą – žr. [Maršrutas](../route/).

Raktas buvo įvestas per sąranką, todėl joks įrašas jo neprašo; jį pakeičia įrašo **TomTom Nustatymai** mygtukas **Konfigūruoti**.

## Įrašo keitimas

Kiekvieną lauką galima pakeisti vėliau. Atverkite **Nustatymai → Prietaisai ir paslaugos**, raskite įrašą ir spustelėkite **Konfigūruoti**. Raktas visiems įrašams keičiamas vienoje vietoje: **Konfigūruoti** prie įrašo **TomTom Nustatymai**, kurį integracija sukuria sau pati.

## TomTom Nustatymai

**⚙ TomTom Nustatymai** yra įrašas, kurį sąranka sukuria pati, prieš bet kurią sritį ar maršrutą. Jo mygtukas **Konfigūruoti** siūlo penkis dalykus:

- **API raktas** visiems įrašams – žr. [API raktas](../api-key/).
- **Numatytosios reikšmės naujiems maršrutams** – dienos ir valandos, kuriomis maršrutas atnaujinamas, ar kartu sukuriamas kelias atgal, pranešimų rūšys ir papildomi nustatymai, su kuriais pradeda kiekvienas naujas maršrutas, ir subjektas, nuo kurio prasideda kortelėje planuojamas maršrutas.
- **Kvotos įspėjimas** – žr. [Kvota](../quota/).
- **Duomenų šaltiniai** – žr. [Duomenų šaltiniai](../data-sources/).
- **Atstumo vienetas** – kilometrai arba mylios visiems įrašams iš karto, kad ir kokiais vienetais matuotų likusi Home Assistant dalis: pranešimų atstumai, jų `summary`, įvykiai ir viskas kortelėje. **Home Assistant vienetas** yra numatytoji parinktis. Jutiklis **Maršruto ilgis** turi savo vienetą, kuris keičiamas subjekto nustatymuose.

![Įrašo TomTom Nustatymai mygtukas Konfigūruoti: keisti API raktą, numatytąsias reikšmes naujiems maršrutams, kvotos įspėjimą ir duomenų šaltinius](../../../assets/docs/tomtom-config.png)
