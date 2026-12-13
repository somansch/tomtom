---
title: "Seadistamine"
description: "Sidumise ja selle esimese kirje lisamine, kolm otsingurežiimi ja kirje TomTom Seaded."
---

Ava **Seaded → Seadmed ja teenused**. Kasuta all paremal nuppu **Lisa sidumine** ja otsi „TomTom“. Esimesel korral ongi see seadistamine ise: [API võti](../api-key/), seejärel [uute marsruutide vaikeväärtused](#tomtom-seaded) – päevad ja tunnid, tagasitee, teateliigid ja valikulised seaded, millega iga marsruut algab, kõik hiljem muudetavad jaotises **TomTom Seaded → Seadista** – ja siis valik: **Lõpeta seadistamine** või **Lisa esimene ala, jälgija või marsruut kohe**.

Sidumine lisatakse ainult üks kord. Kohtade jälgimiseks – näiteks nii „Kodu“ kui ka „Töötee“ – ava „TomTomi“ paan ja kasuta selle enda nuppu **Lisa kirje**. Üks kirje iga ala või marsruudi kohta, igaühel oma olemid.

## Otsingurežiimid

Pärast kirjele nime andmist vali otsingurežiim:

- **Ala (raadius)** – klassikaline režiim: üks keskpunkt ja raadiusega ring – vaata [Ala ja seadmejälgija](../area/).
- **Seadmejälgija (raadius)** – sama ring, aga kindla punkti asemel jälgija ümber – vaata [Seadmejälgija](../area/#seadmejälgija-raadius).
- **Marsruut (start/sihtkoht, reaalajas liiklusega)** – marsruut, mille TomTom arvutab stardist, sihtkohast ja valikulistest vahepunktidest, igal uuendusel uuesti – vaata [Marsruut](../route/).

Võti anti seadistamise käigus, nii et ükski kirje seda ei küsi; kirje **TomTom Seaded** nupp **Seadista** asendab selle.

## Kirje muutmine

Iga välja saab hiljem muuta. Ava **Seaded → Seadmed ja teenused**, leia kirje ja klõpsa **Seadista**. Võtit muudetakse kõigi kirjete jaoks ühes kohas: nupuga **Seadista** kirjel **TomTom Seaded**, mille sidumine ise loob.

## TomTom Seaded

**⚙ TomTom Seaded** on kirje, mille seadistamine loob ise, enne ühtegi ala või marsruuti. Selle **Seadista** all on viis asja:

- **API võti** kõigi kirjete jaoks – vaata [API võti](../api-key/).
- **Uute marsruutide vaikeväärtused** – päevad ja tunnid, mil marsruuti ajakohasena hoitakse, kas koos sellega luuakse ka tagasitee, teateliigid ja valikulised seaded, millega iga uus marsruut algab, ning olem, millest kaardil planeeritud marsruut algab.
- **Kvoodihoiatus** – vaata [Kvoot](../quota/).
- **Andmeallikad** – vaata [Andmeallikad](../data-sources/).
- **Kauguse ühik** – kilomeetrid või miilid kõigi kirjete jaoks korraga, ükskõik milles ülejäänud Home Assistant mõõdab: teadete kaugused, nende `summary`, sündmused ja kõik kaardil. **Home Assistanti ühik** on vaikimisi. Anduril **Marsruudi pikkus** on oma ühik, mida muudetakse olemi seadetes.

![Kirje TomTom Seaded nupp Seadista: API võtme, uute marsruutide vaikeväärtuste, kvoodihoiatuse ja andmeallikate muutmine](../../../assets/docs/tomtom-config.png)
