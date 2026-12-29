---
title: "Duomenų šaltiniai"
description: "blitzer.de ir Lufop kaip papildomi šaltiniai šalia TomTom: ką jie prideda, kaip dažnai jų klausiama ir kokios jų ribos."
---

TomTom yra vienintelis šaltinis, kurį turi kiekvienas įrašas. Papildomi įjungiami visiems įrašams iš karto skiltyje **⚙ TomTom Nustatymai → Konfigūruoti → Duomenų šaltiniai**, o kiekvienas įrašas vis tiek pasirenka savo rūšis. Šaltinis prideda tik tai, ko TomTom neturi, savomis rūšimis: iš jo neimama nieko, apie ką praneša ir TomTom, todėl joks pranešimas sąraše nesikartoja.

## blitzer.de

Greičio matuokliai ir eismo patikros, stacionarūs ir mobilieji, Vokietijoje ir kaimyninėse šalyse. Be rakto ir be paskyros. Jie skirstomi į septynias rūšis pagal tai, kas matuojama – stacionarus greičio matuoklis, mobilusis, priekaba, raudonos šviesos kamera, vidutinio greičio matavimas, atstumo patikra, policijos patikra – kiekviena su savo simboliu, visos piešiamos raudonai.

Aštuntoji rūšis pateikia policijos eismo pranešimus, kuriuos perduoda blitzer.de: išsamų biuletenį vokiečių kalba viename taške – vokiškai „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn“ – lauke `description`, su keliu ir miestu kaip vieta, pažymėtą tokio pat raudonumo megafonu.

Pranešimas pavadinamas pagal tai, kas tai tiksliai yra (raudonos šviesos ir greičio kamera, greičio matuoklis tunelyje, blaivumo patikra), po to nurodomas leistinas greitis – `speed_limit` kaip atributas – tada gatvė ir miestas, o po to blitzer.de pastaba lauke `description`, jei ji yra. Mobilusis greičio matuoklis arba patikra turi bendruomenės patvirtinimą: kada buvo paskutinis, `confirmed_at`, ir kiek jų buvo, `confirmations` – kortelė rodo abu, skaičių kaip iki trijų žvaigždučių. Svorio ir aukščio patikrų neklausiama.

Kiekvienas pranešimas lauke `provider` nurodo, kas apie tai pranešė – `tomtom`, `blitzer` arba `lufop` – o kortelė po jo simboliu gali rodyti šaltinio logotipą: **Teikėjo logotipas** skiltyje **Nustatymai → Sąrašas**.

### Kaip dažnai jo klausiama

Srityje šaltinio klausiama kartą per atnaujinimą – o kai atsakymas grįžta sugrupuotas, kaip mieste būna viršijus kelis šimtus žymeklių, kiekvienos grupės klausiama dar kartą mažesniame stačiakampyje: 10 km apskritimui Miunchene prireikė maždaug 30 užklausų per atnaujinimą. Palei gyvą maršrutą klausiama stačiakampis po stačiakampio, kas 6 km, daugiausia 40 stačiakampių per atnaujinimą, ir paliekama tik tai, kas yra ne toliau kaip 60 m nuo maršruto linijos – kelias ir jo pakraščiai, tas pats nuokrypis, kurio laikosi Blitzer integracija TomTom apskaičiuotam maršrutui.

Žinoma, kad blitzer.de yra užblokavusi adresą, kuris klausia per dažnai, todėl įrašui su šiuo įjungtu šaltiniu protingas tempas yra valanda tarp atnaujinimų. Kiekviena užklausa skaičiuojama prie įrašo jutiklio **blitzer.de šį mėnesį** ir įdiegties bendro skaičiaus; nėra kvotos, su kuria ją būtų galima lyginti. Nepavykęs blitzer.de atnaujinimas TomTom daliai nekenkia: paskutiniai jos atnešti pranešimai lieka, kol ji vėl atsako, o žurnale tai pažymima vieną kartą.

Keli žodžiai apie tai, iš kur tai gaunama: blitzer.de nėra paskelbusi API. Integracija skaito tai, ką skaito pačios svetainės žemėlapis, kaip jau daug metų daro Blitzer integracija – blitzer.de savo nuožiūra gali tai pakeisti arba uždaryti, todėl šaltinis išjungtas, kol jo neįjungiate.

## Lufop

Greičio matuokliai – stacionarūs, mobilieji (tarp jų ir įrenginiai prie kelio darbų) ir raudonos šviesos – bei vidutinio greičio matavimas iš radarų duomenų bazės [lufop.net](https://lufop.net): dokumentuota API su nemokamu asmeniniu raktu iš [api.lufop.net](https://api.lufop.net/), kuris įvedamas skiltyje **Duomenų šaltiniai** kartu su viena šalimi, kurios klausia kiekvienas įrašas – užklausa apima vieną šalį, o nemokamas planas atsako apie Prancūziją, Belgiją ir Šveicariją, 200 užklausų per dieną, 10 per minutę ir 200 radarų per užklausą. Kai raktas išsaugotas, sąraše siūlomos šalys, kurias leidžia jo planas.

Integracija tarp visų įdiegties užklausų išlaiko bent 6,5 s tarpą ir maršruto klausia 5 km apskritimais kas 8 km, daugiausia 12 per atnaujinimą, todėl dėl dienos 200 užklausų stebėti verta ilgą maršrutą ir trumpą intervalą.

Radarai skirstomi į keturias rūšis, kurias Lufop gali atskirti; `provider` nurodo `lufop`. Greičio matuoklis, kurį pateikia ir blitzer.de, ir Lufop – ta pati rūšis 40 m atstumu – yra vienas pranešimas, blitzer.de, su jos pastaba ir patvirtinimais, o `providers` nurodo abu.

### Lufop diena

Lufop planas skaičiuoja dienomis, nuo vidurnakčio iki vidurnakčio UTC, todėl jo užklausos skaičiuojamos pagal tą pačią dieną: **Lufop šiandien** kiekvienam įrašui ir visai įdiegčiai, su plano 200 ir likučiu kaip atributais, o kvotos įspėjimas apie tai praneša – taisymu ir jutikliu **Kvota pavojuje** – kai šios dienos skaičius pasiekia dalį, nustatytą kvotos įspėjimo skiltyje **Lufop** – 80 %, jei nepakeista, su atskiru jungikliu.

Ten galioja paties Lufop skaičiai: kas ketvirtį valandos integracija klausia Lufop rakto dokumento (šis kreipinys kvotos nekainuoja), kiek užklausų raktas šiandien sunaudojo ir kiek leidžia jo planas – Lufop skaičiuoja ir visa kita, kas naudoja raktą, o mokamo plano riba pakeičia nemokamas 200. Jutiklis likutį nurodo kaip `lufop_remaining_today`, o planą – kaip `lufop_plan`.

Kai dienos užklausos išnaudotos, taisymas tai pasako atskira formuluote: Lufop atmeta kiekvieną užklausą iki vidurnakčio UTC, o taisymas nurodo šį laiką vietos laiku.

![Kortelė vokiečių kalba su maršrutu į Berlyną: maršrutas su eismo srautu, rūšių juosta šalia žemėlapio, uždaryta eismo juosta iš TomTom su aprašymu ir mobilusis greičio matuoklis iš blitzer.de, bendruomenės patvirtintas trimis žvaigždutėmis](../../../assets/docs/tomtom-card-berlin.png)
