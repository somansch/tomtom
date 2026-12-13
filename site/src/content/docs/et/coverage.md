---
title: "Kogu maailmas"
description: "Kus TomTom, blitzer.de ja Lufop teateid annavad ja mida oodata seal, kus mitte."
---

Sidumine ja selle kaart räägivad 30 keelt kõikjal. Mis loendit täidab, sõltub sellest, kus ala või marsruut asub, sest iga allikas annab teateid oma riikides:

| Allikas | Kus see teateid annab |
|---|---|
| **TomTom** | Ummikud, sulgemised, teetööd ja liiklusõnnetused enam kui 70 riigis – suurem osa Euroopast, Ameerika Ühendriigid ja Kanada, suur osa Aasiast ja Lähis-Idast, Austraalia ja Uus-Meremaa, osa Aafrikast ja Ladina-Ameerikast; vaata TomTomi [turgude katvust](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Marsruudid ja sõiduajad toimivad kõikjal, kus TomTomil on maakaardid. Traffic API, mida see sidumine kasutab, ei kata Jaapanit ega Hiinat. Lõuna-Koread teenindab ainult eraldi Korea otspunkt, mida sidumine ei kasuta. |
| **blitzer.de** | Kiiruskaamerad ja kontrollid, kõige tihedamalt Saksamaal ja mujal Euroopas, kaameraid ka kaugemal – näiteks Dubais. Jaapanis mitte ühtegi. |
| **Lufop** | Selle riikide loendi 24 riiki: suurem osa Euroopast, Ühendkuningriik, Kanada, Austraalia, Uus-Meremaa, Maroko ja Araabia Ühendemiraadid. Tasuta pakett on mõeldud Prantsusmaa, Belgia ja Šveitsi jaoks; tasuline pakett avab ülejäänud. |

Seepärast näitab marsruut Jaapanis oma sõiduaega ja pikkust ning tühja loendit. Araabia ja heebrea keelt loetakse paremalt vasakule, kaarti kaasa arvatud.

![Kaart araabia keeles, loetuna paremalt vasakule: marsruut Dubais koos sõiduajaga, TomTomi ummik ning blitzer.de ja Lufopi punase tule ja kiiruskaamerad](../../../assets/docs/tomtom-card-dubai.png)

![Kaart jaapani keeles: marsruut Yokohamast Tokyo jaama koos sõiduaja ja pikkusega, ilma teadeteta, sest TomTomi Traffic API ei kata Jaapanit](../../../assets/docs/tomtom-card-japan.png)

Kas tead avaliku API-ga allikat mõne riigi jaoks, mille need kolm tühjaks jätavad? Ettepanekud on teretulnud [funktsioonisoovina](https://github.com/somansch/tomtom/issues).
