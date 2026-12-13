---
title: "Ala ja seadmejälgija"
description: "Ala ja seadmejälgija väljad: keskpunkt, raadius, teateliigid, piirangud ja uuendusintervall."
---

Ala on keskpunkt koos raadiusega; jälgija on sama ring seal, kus seade parajasti on. Mõlemad seadistatakse ühtemoodi.

## Ala (raadius)

| Väli | Kirjeldus |
|---|---|
| **Kuvatav nimi** | Selle kirje vabalt valitud nimi. See annab nime kirje seadmele ja selle kaudu igale olemi ID-le (`sensor.home_reports`). See on ka iga olemi atribuut `area`. Hilisem ümbernimetamine on ohutu: olemeid tuvastatakse kirje, mitte selle nime järgi. |
| **Ala** | Lohista maakaart soovitud keskpunktile ja kohanda siis raadiuse ringi. Teatatakse kõigest, mis jääb selle sisse, vastavalt lülititele jaotises **Teated**. Kuni **50 km** – suurim kast, millele TomTom ühe päringuga vastab, on 10 000 km², see tähendab ruut küljepikkusega 100 km. |
| **Teated** | Kolmeteistkümne liigi loend, üks rida iga liigi kohta – vaata [Teateliigid](../kinds/). Vaikimisi on kõik märgitud. |
| **Ainult teated, milles TomTom on kindel** | TomTom hindab iga teadet: `certain`, `probable`, `risk_of` või `improbable`. Liikuvatest autodest mõõdetud ummik on kindel, teeameti teetööd tõenäolised, ühe juhi üksikteade risk. Kui see on sees – vaikimisi –, jäävad alles kaks esimest. Väljas tulevad kaasa ka ebakindlad. |
| **Ummik alates sellest viivitusest** | Ummikust teatatakse, kui TomTomi mõõdetud viivitus jõuab nii mitme minutini. Vaikimisi **0**: iga ummik, ka mõnesekundiline; 5 jätab alles need, mille pärast tasub ümber sõita. Ummik, millele TomTom viivitust ei saada, loeb nulliks. |
| **Teadete arv** | Ülempiir sellele, kui mitut teadet korraga olemitena jälgitakse, lähimad enne. Vaikimisi 20. Linna keskel on sadu väikseid sulgemisi; piir hoiab olemite loendi loetavana. |
| **Uuendusintervall** | Minutid uuenduste vahel. Vaikimisi **60**, ja just seda arvu tasub jälgida: iga uuendus on üks päring TomTomi Incident Detailsile, millel on 2500 tasuta päringut kuus – vaata [mida uuendus maksab](../quota/#mida-uuendus-maksab). **0** lülitab automaatse uuendamise välja; kirjet värskendatakse siis ainult toiminguga `tomtom.refresh`. Olenemata väärtusest laeb uus kirje andmed kohe üks kord ja sama teeb iga kirje pärast taaskäivitust. |
| **Loeb uuena** | Mitu minutit teade uuena loeb, loendusanduri atribuudi `new` ja kaardi UUS-märgi jaoks. Vaikimisi 60. **0** lülitab märkimise välja. Olemas ka kirje seadme lehel arvuolemina. |
| **Ainult need teed** | Teenumbrid komaga, `A8, A99, B2`. Alles jäävad ainult teated, mille TomTom kannab ühe alla neist – näiteks töötee kiirteed ilma iga kõrvaltänavata nende ääres. Suur- ja väiketähed ning tühikud ei loe. Tühi jätab iga tee. |
| **Must nimekiri** | Välja jäetavate teadete ID-d komaga. TomTomi enda rakendused ID-d kunagi ei näita; see on teate olemi atribuut `id` – või `short_id`, selle lõpp pärast viimast sidekriipsu – olemi üksikasjades. |

## Seadmejälgija (raadius)

Sama ring nagu alal, seal, kus seadmejälgija iga uuenduse hetkel on. Pakutakse ainult jälgijaid, mis praegu koordinaate teatavad: sellel, mis teab vaid kodus ja eemal, pole asukohta, mille ümber ringi panna.

| Väli | Kirjeldus |
|---|---|
| **Seadmejälgija** | Jälgija, mida järgida. |
| **Raadius (meetrit)** | Kui laia ringi selle ümber otsida, 50 kuni 50 000 m. Vaikimisi 1000. |

Kõik muu on väli-väljalt sama mis ala vormil. Asukohata jälgija puhul uuendus ebaõnnestub – olemid pole siis saadaval, selle asemel et teatada ringist eikuskil – ja kolm järjestikust ebaõnnestunud uuendust toovad esile paranduse, mis nimetab põhjuse.
