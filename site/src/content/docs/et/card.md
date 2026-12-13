---
title: "TomTomi kaart"
description: "Sidumisega kaasasolev kaart: selle lisamine, kolm vormingut ja mida see oskab."
---

Sidumise enda kaart. Üks loend, mis vastab iga kirje kohta küsimusele „mis praegu minu teel on“: iga teade, mis TomTomil selle kohta on, lähimad enne, nende kohal maakaart, mis võib loendit kas peegeldada või juhtida – ja reaalajas marsruudil see, kui kaua sõit praegu aega võtab.

See on sidumisega kaasas. Pole midagi alla laadida, midagi kausta `www` kopeerida ega midagi vaate ressursina registreerida: kaart on kaardivalijas olemas nime **TomTom** all. Ressurss, mis ilmub jaotises **Seaded → Vaated → Ressursid**, on sidumise enda oma.

Kõik, mida see joonistab, on kasutajaliidese enda olekus juba olemas: teated on `geo_location` olemid, kirjete nimed ja nende otsingurežiim tulevad seadmeregistrist, „viimati uuendatud“ hetk ja sõiduaeg kirje andurilt **Teated** ning see, mis veel uuena loeb, kirje enda ajavahemikust. Kaugused on kilomeetrites või miilides, nagu on valitud kirjes [TomTom Seaded](../setup/#tomtom-seaded) või sinu Home Assistanti mõõtühikute süsteemi järgi, ning arvud, kellaajad ja kuupäevad kirjutatakse nii, nagu ütleb sinu profiil – selle arvu-, aja- ja kuupäevavorming ning ajavöönd.

Kaarti koos selle redaktoriga saad proovida selle saidi [avalehel](../../#playground).

## Lisamine

- **Lisa kaart → TomTom.** Kui kirjet pole valitud, pakub kaart kõiki seadistatud kirjeid omaenda rippmenüüs.
- **Kaardivalija vahekaart „Olemite järgi“.** Vali mis tahes teade, loendusandur või uudsuse ajavahemik ja kaarti pakutakse selle jaoks, juba kinnitatuna kirjele, millele see olem kuulub.

## Vormingud

`layout`, esimene seade redaktoris. Pilt näitab kõiki kolme, marsruudil Atlantas:

![TomTomi kaart kolmes vormingus marsruudil Mariettast Atlanta kesklinna: püstine ja rõhtne koos sõiduaja, liiklusviivituse, liiklusvooga maakaardil ja mööda marsruuti, liiklusõnnetuse ja ummikutega teel, liikide riba ja Google Mapsi nupuga, ning üherealine minimaalne vorming](../../../assets/docs/tomtom-card-overview.png)

| Väärtus | Mis see on |
|---|---|
| `portrait` | Maakaart ülal, loend all. Vaikimisi. |
| `landscape` | Maakaart ja loend kõrvuti. |
| `minimal` | Üks rida kuni nelja osaga – kõik, millest kirje teatab, mis sellest on veel uus, mida selle seas olevad ummikud maksavad ja reaalajas marsruudil kui kaua see praegu võtab, värvitud viivituse järgi –, igaüks avab hüpikakna sellega, mida see luges. |

## Mida see oskab

- **Vali kirje kaardil** või kinnita kaart ühele.
- **Näita, kui kaua reaalajas marsruut praegu võtab.** Sõiduaeg on suurelt pealkirja all ja rida selle all ütleb, kui palju sellest on liiklus, rohelise, kollase või punasega sinu valitud lävede järgi.
- **Maakaart, mis vastab loendile.** Klõps kirjel võib maakaardi sellele teatele tsentreerida.
- **Joonista marsruut maakaardile**, teadete alla, vaatesse mahutatuna, kui kaart selle esimest korda joonistab; marsruudikirjel on iga kaugus tee mööda marsruuti selle algusest, nii et loend on sõidu järjekorras.
- **Joonista teelõik, mida iga teade hõlmab**, ribana selle sümboli all, selle liigi värvis: suletud tee tumepunane, keskel valgetriibuline; teetööd ja suletud sõidurada oranž; ummik punane; kõik muu merevaigukollane. Seda värvi kannavad ka sümbol maakaardil ja see, mis on teate rea alguses, nii et loend loeb nagu maakaart.
- **Oma sümbol ja värv iga teateliigi jaoks**, jaotises **Paigutus → Üldine → Teateliigid** – maakaardi märgil, tee äärsel ribal, loendis ja ribal. Tühi jätab sidumise sümboli ja ülaltoodud värvid.
- **Maakaardil olevate liikide riba**, maakaardi ja loendi vahel, üks sümbol iga maakaardil oleva liigi kohta koos sellega, mitu neid on; klõps peidab selle liigi maakaardil ja loendis, teine toob selle tagasi – see jäetakse selles brauseris selle kaardi jaoks meelde.
- **Klõps teatel avab selle lehe.** **Klõps kaardil avab teate** maakaardi seadetes paneb klõpsu sümbolil avama blitzer.de teate blitzer.de maakaardil ja TomTomi teate TomTomi marsruudiplaneerijas, suumituna selle lõigule. Lufopil pole radari jaoks lehte.
- **Jäta maakaart alles, kui midagi pole teatatud**, mahutatuna ringile, millest kirje otsib, või selle marsruudile.
- **Maakaardi oma teema.** **Kaardi teema** jaotises **Paigutus → Maakaart** joonistab maakaardi heleda või tumedana, olenemata vaate teemast – näiteks hele maakaart tumedas vaates; **Automaatne** järgib Home Assistanti teemat.
- **Ava kirje Google Mapsis.** **Näita Google Mapsi nuppu** jaotises **Seaded → Üldine** paneb Google'i nööpnõela maakaardi paremasse ülanurka ja minimaalses vormingus hüpikakna maakaardile. Klõps avab uuel vahelehel marsruudi koos stardi, peatuste ja sihtkohaga Google'i marsruudiplaneerijas ning ala või jälgija selle keskpunktis. Vaikimisi väljas.
- **Näita liiklusvoogu.** TomTomi enda teede värvimine, pandud maakaardi peale, kuni kaart on nähtav. Vaata [Liiklusvoog](../card-traffic/).
- **Loend järgib maakaarti.** Maakaart näitab kirje kõiki teateid; loend neid, mis on selle nähtavas osas – nihuta või suumi ja loend järgib. **Loend järgib maakaarti** jaotises **Sisu** lülitab selle välja ja loend näitab kõiki. Iga teate sümbol seisab oma punktil ja sama teeb rühma mull – mitte selle all oleval sabal –, nii et maakaardilt saab lugeda, kus teade on.
- **Planeeri marsruut kaardil**, stardi, peatuste ja sihtkohaga, ja salvesta see kirjena. Vaata [Marsruudi planeerimine](../card-planner/).
- **Järjesta kauguse järgi, uusimad või vanimad enne.** **Mõõda kaugust kirje keskpunktist, maakaardist või isikust või tsoonist.**
- **Märgi, mis on uus**, kirje enda ajavahemike järgi, märgiga, mis kitsendab kaardi uutele teadetele.
- **Ütle, mida ummikud maksavad**: punane märk UUS-märgi kõrval liidab kokku iga teate viivituse, millel see on, ja klõps sellel kitsendab kaardi nendele teadetele.
- **Voldi pikk loend kokku**, **värskenda nõudmisel** nupuga, mis ütleb ka, kui kaua tagasi kirjet viimati uuendati, ja **puudutuse toiming minimaalses vormingus**.
- **Ütle, kui midagi on puudu.** Rida loendi ja hüpikakna loendi kohal, kui kirje viimane uuendus ebaõnnestus ja näidatakse varasemat seisu, kui ala või jälgija on TomTomi teadeteta, sest Incident Detailsi päringuid pole enam alles, ja kui marsruudi uued teated tulevad ilma üksikasjadeta.

![Google Mapsi nupp paremal ülal marsruudi maakaardil Elizabethist Newarki ja Cliftoni kaudu Patersoni, New Jersey, kohtspikriga Ava Google Mapsis](../../../assets/docs/tomtom-card-google-maps.png)
