---
title: "Rundt om i verden"
description: "Hvor TomTom, blitzer.de og Lufop melder, og hva du kan vente deg der de ikke gjør det."
---

Integrasjonen og kortet snakker 30 språk overalt. Hva som fyller listen, avhenger av hvor området eller ruten ligger, for hver kilde melder i sine egne land:

| Kilde | Hvor den melder |
|---|---|
| **TomTom** | Køer, stengte veier, veiarbeid og ulykker i mer enn 70 land – det meste av Europa, USA og Canada, store deler av Asia og Midtøsten, Australia og New Zealand, deler av Afrika og Latin-Amerika; se TomToms [markedsdekning](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Ruter og reisetider virker overalt der TomTom har kart. Ikke dekket av Traffic API, som denne integrasjonen bruker: Japan og Kina. Sør-Korea betjenes bare gjennom et eget koreansk endepunkt som integrasjonen ikke bruker. |
| **blitzer.de** | Fotobokser og kontroller, sterkest i Tyskland og resten av Europa, men med kameraer lenger unna også – Dubai, for eksempel. Ingen i Japan. |
| **Lufop** | De 24 landene i landlisten: det meste av Europa, Storbritannia, Canada, Australia, New Zealand, Marokko og De forente arabiske emirater. Gratisplanen er ment for Frankrike, Belgia og Sveits; en betalt plan åpner resten. |

En rute i Japan viser derfor reisetiden og lengden, og en tom liste. Arabisk og hebraisk leses fra høyre til venstre, også på kortet.

![Kortet på arabisk, lest fra høyre til venstre: en rute i Dubai med reisetiden, en kø fra TomTom og rødlyskameraer og fartskameraer fra blitzer.de og Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Kortet på japansk: en rute fra Yokohama til Tokyo stasjon med reisetiden og lengden, og ingen meldinger, siden TomToms Traffic API ikke dekker Japan](../../../assets/docs/tomtom-card-japan.png)

Kjenner du en kilde med et offentlig API for et land disse tre lar stå tomt? Forslag er velkomne som et [funksjonsønske](https://github.com/somansch/tomtom/issues).
