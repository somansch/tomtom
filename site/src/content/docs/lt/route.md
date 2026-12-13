---
title: "Maršrutas"
description: "Maršrutas, kurį TomTom per kiekvieną atnaujinimą apskaičiuoja iš naujo su tos akimirkos eismu: jo laukai, jutikliai ir kiek jis kainuoja."
---

Maršrutas, kurį TomTom apskaičiuoja iš pradžios, tikslo ir neprivalomų tarpinių taškų – ir per kiekvieną atnaujinimą apskaičiuoja iš naujo, su tos akimirkos eismu: kelias, kuris dabar greičiausias, kiek jis trunka, kiek iš to yra vėlavimas ir pranešimai būtent tame kelyje. Kiekvienas galas yra zona, taškas žemėlapyje arba adresas; adreso ieškoma per TomTom geokoderį, ir prieš jį priimant rastas adresas parodomas.

## Laukai

| Laukas | Aprašymas |
|---|---|
| **Taip pat sukurti kelią atgal** | Antras įrašas, nuo tikslo iki pradžios, apskaičiuotas ta kryptimi – automagistralėje kelias atgal yra kita važiuojamoji dalis, o spūstis vienoje nėra spūstis kitoje. **Kelio atgal pavadinimas** jį pavadina; pavyzdžiui, „Namo“ ir „Į darbą“. Siūloma tik nustatant maršrutą. |
| **Dienos, kuriomis maršrutas atnaujinamas**, **Nuo**, **Iki** | Kada maršrutas apskritai atnaujinamas. Kitomis valandomis nieko negaunama – nei maršruto, nei pranešimų – kol to nepaprašo veiksmas `tomtom.refresh`. Visos dienos ir tas pats laikas abiejuose galuose reiškia visada; laikotarpis per vidurnaktį persikelia į kitą dieną. Kelias atgal toje pačioje formoje turi savo valandas, nes juo važiuojama kitu paros metu. |
| **Gauti išsamią pranešimų informaciją** | Ar Incident Details klausiama viso kito apie naują pranešimą: visos atkarpos, kur ji prasideda ir baigiasi, kelių numerių, TomTom formuluotės ir laikų – viena užklausa penkiems naujiems pranešimams. Iš pradžių įjungta. Išjungus maršrutas nekainuoja nė vienos Incident Details užklausos, o jo pranešimai rodo tai, ką nurodo pats maršrutas: rūšį, vietą ir vėlavimą. |
| **Minutės tarp išsamios informacijos užklausų** | Kaip dažnai klausiama išsamios informacijos, nepriklausomai nuo to, kaip dažnai atnaujinamas maršrutas. Tuščia – numatytoji reikšmė – reiškia per kiekvieną atnaujinimą. Nustačius 30, naujas pranešimas iš karto rodomas toks, kokį jį nurodo maršrutas, o jo išsami informacija atkeliauja per pusvalandį: keli pranešimai vienoje užklausoje ir nė vienos dėl spūsties, kuri per tą laiką jau išnyko. |

Pats maršrutas supaprastinamas iki kelių šimtų taškų ir išsaugomas kartu su įrašu, o per kiekvieną atnaujinimą pakeičiamas tos akimirkos maršrutu. Kai greičiausiu tampa kitas kelias, įrašas sukelia įvykį `tomtom_route_changed`.

## Ką prideda maršrutas

Gyvas maršrutas duoda daugiau nei savo pranešimus:

- Dar tris jutiklius: **Kelionės laikas**, **Eismo vėlavimas** ir **Maršruto ilgis**, minutėmis ir kilometrais, su laiku be eismo, tai valandai įprastu laiku ir jų apskaičiavimo momentu kaip atributais.
- **Vėlavimas** yra kelionės laikas, atėmus laiką laisvu keliu – kad ir kas trukdytų kelyje. Paties TomTom `trafficDelayInSeconds` skaičiuoja tik spūstis, o kelio darbai, pro kuriuos slenkama, kainuoja minutes, kurių jis neskaičiuoja.
- [Kortelėje](../card/): kelionės laikas stambiai po pavadinimu, eilutė po juo, žaliai, geltonai arba raudonai nurodanti, kiek iš jo tenka eismui, ir eismo lėtinamos maršruto atkarpos, nuspalvintos palei liniją.
- Patys pranešimai ateina su kiekvienu maršrutu be papildomos užklausos: Routing API nurodo, per ką eina maršrutas – spūstį, kelio darbus, uždarymą, avariją – kaip jo atkarpas, kiekvieną su TomTom ID. Dėl naujųjų Incident Details klausiama viso kito – TomTom formuluotės, kelio, kur atkarpa prasideda ir baigiasi, nuo kada ir iki kada – penki pranešimai vienai užklausai, o atsakymas išsaugomas, todėl apie valandą trunkančią spūstį klausiama vieną kartą, o ne per kiekvieną atnaujinimą. Kol išsami informacija negauta, pranešimas rodo tai, ką nurodo atkarpa. Klausiama tik apie tuos pranešimus, kuriuos įrašas rodo – išjungta rūšis, spūstis žemiau **Spūstis nuo šio vėlavimo** arba į juodąjį sąrašą įtrauktas pranešimas nieko nekainuoja – o **Gauti išsamią pranešimų informaciją** šias užklausas išjungia arba išretina.

## Rekomendacija kasdieniam keliui

Vienas maršrutas ten ir kelias atgal, kiekvienas su savo valandomis – darbo dienomis nuo 06:00 iki 09:00 kelyje į darbą, nuo 15:00 iki 19:00 kelyje namo – atnaujinami kas 15 minučių. Tomis valandomis kiekvienas atnaujinimas yra viena Routing užklausa ir dar viena Incident Details užklausa penkiems naujiems pranešimams; kitu metu – nė vienos.
