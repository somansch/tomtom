---
title: "Andmeallikad"
description: "blitzer.de ja Lufop lisaallikatena TomTomi kõrval: mida need lisavad, kui tihti neilt küsitakse ja millised on piirangud."
---

TomTom on ainus allikas, mis on igal kirjel. Teised lülitatakse kõigi kirjete jaoks korraga sisse jaotises **⚙ TomTom Seaded → Seadista → Andmeallikad** ja iga kirje valib ikkagi ise oma liigid. Allikas lisab ainult selle, mida TomTomil pole, oma liikide all: sellest ei võeta midagi, millest teatab ka TomTom, nii et ükski teade ei ole loendis kaks korda.

## blitzer.de

Kiiruskaamerad ja liikluskontrollid, statsionaarsed ja mobiilsed, Saksamaal ja selle naaberriikides. Ilma võtme ja kontota. Need tulevad seitsme liigi all selle järgi, mida mõõdetakse – statsionaarne kiiruskaamera, mobiilne kiiruskaamera, kaamera haagisel, punase tule kaamera, keskmise kiiruse mõõtmine, pikivahe kontroll, politseikontroll –, igaühel oma sümbol, kõik joonistatud punasega.

Kaheksas liik toob politsei liiklusteated, mida blitzer.de edastab: välja kirjutatud saksakeelne teadaanne ühes punktis – „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn“ – atribuudis `description`, kohana tee ja asula, sama punase valjuhääldi all.

Teade saab nime selle järgi, mis see täpselt on (punase tule ja kiiruskaamera, kaamera tunnelis, alkoholikontroll), järel kiiruspiirang – atribuudina `speed_limit` –, siis tänav ja asula ning blitzer.de enda märkus selle kohta atribuudis `description`, kui see on olemas. Mobiilsel kaameral või kontrollil on kaasas kogukonna kinnitus: millal viimane oli, `confirmed_at`, ja kui palju neid on, `confirmations` – kaart näitab mõlemat, arvu kuni kolme tärnina. Kaalu- ja kõrguskontrolle ei küsita.

Iga teade ütleb atribuudis `provider`, kes sellest teatas – `tomtom`, `blitzer` või `lufop` –, ja kaart saab näidata allika logo selle sümboli all: **Teenusepakkuja logo** jaotises **Seaded → Loend**.

### Kui tihti küsitakse

Alal küsitakse allikalt üks kord iga uuenduse kohta – ja kus vastus tuleb rühmitatult, mida linn teeb mõnesajast märgist alates, küsitakse iga rühma kohta uuesti väiksemas kastis: 10 km ring Müncheni kohal tegi umbes 30 päringut uuenduse kohta. Mööda reaalajas marsruuti küsitakse kast kasti järel, 6 km vahedega, kõige rohkem 40 kasti uuenduse kohta, ja alles jäetakse ainult see, mis asub marsruudi joonest kuni 60 m kaugusel – tee ja selle ääred, sama tolerants, mida Blitzeri sidumine kasutab TomTomi arvutatud marsruudi puhul.

On teada, et blitzer.de on sulgenud aadresse, mis küsivad liiga tihti, seega on tund aega uuenduste vahel mõistlik tempo kirjele, millel see allikas on sees. Iga päring loetakse kirje anduri **blitzer.de sel kuul** ja paigalduse kogusumma alla; kvooti, millega neid võrrelda, pole. Ebaõnnestunud blitzer.de uuendus ei maksa TomTomi omale midagi: viimati toodud teated jäävad, kuni see jälle vastab, ja logi ütleb seda üks kord.

Paar sõna selle kohta, kust see tuleb: blitzer.de pole API-t avaldanud. Sidumine loeb seda, mida loeb saidi enda maakaart, nagu Blitzeri sidumine on seda aastaid teinud – see võib blitzer.de äranägemisel muutuda või sulguda ja seepärast on allikas väljas, kuni sa selle sisse lülitad.

## Lufop

Kiiruskaamerad, statsionaarsed, mobiilsed (nende seas seadmed teetööde juures) ja punase tule kaamerad, ning keskmise kiiruse mõõtmised radariandmebaasist [lufop.net](https://lufop.net): dokumenteeritud API tasuta isikliku võtmega aadressilt [api.lufop.net](https://api.lufop.net/), mis sisestatakse jaotises **Andmeallikad** koos ühe riigiga, mille kohta iga kirje küsib – päring kehtib ühe riigi kohta ja tasuta pakett vastab Prantsusmaa, Belgia ja Šveitsi kohta, 200 päringut päevas, 10 minutis ja 200 radarit päringu kohta. Salvestatud võtme korral pakub loend riike, mida selle pakett lubab.

Sidumine hoiab paigalduse iga päringu eelmisest vähemalt 6,5 s kaugusel ja küsib marsruudi kohta 5 km ringidena iga 8 km järel, kõige rohkem 12 uuenduse kohta, seega tasub päeva 200 päringu juures silmas pidada pikka marsruuti ja lühikest intervalli.

Radarid tulevad nelja liigi all, mida Lufop eristada oskab; `provider` ütleb `lufop`. Kaamera, mis on nii blitzer.de kui ka Lufopi loendis – sama liik kuni 40 m kaugusel –, on üks teade, blitzer.de oma koos märkuse ja kinnitustega, ning `providers` nimetab mõlemat.

### Lufopi päev

Lufopi pakett loeb päeva kaupa, keskööst keskööni UTC, nii et ka selle päringuid loetakse sama päeva järgi: **Lufop täna** kirje ja paigalduse kohta, atribuutidena paketi 200 ja see, mis on alles, ning kvoodihoiatus teatab sellest – parandusena ja anduril **Kvoot ohus** –, kui tänane arv jõuab kvoodihoiatuse osas **Lufop** määratud osani – 80 %, kui pole muudetud, oma lülitiga.

Seal loevad Lufopi enda arvud: iga veerandtunni järel küsib sidumine Lufopi võtme dokumendist (päring, mis kvooti ei kuluta), mitu päringut on võti täna kasutanud ja mitut selle pakett lubab – Lufop loeb ka kõike muud, mis võtit kasutab, ja tasulise paketi piir asendab tasuta 200. Andur kannab allesjäänut atribuudina `lufop_remaining_today` ja paketti atribuudina `lufop_plan`.

Kui päev on kulutatud, ütleb parandus seda oma sõnadega: Lufop lükkab iga päringu tagasi kuni keskööni UTC ja parandus annab selle aja kohalikus ajas.

![Kaart saksa keeles marsruudil Berliini: marsruut koos liiklusvooga, liikide riba maakaardi kõrval, suletud sõidurada TomTomilt koos kirjeldusega ja mobiilne kiiruskaamera blitzer.de-lt, mille kogukond on kolme tärniga kinnitanud](../../../assets/docs/tomtom-card-berlin.png)
