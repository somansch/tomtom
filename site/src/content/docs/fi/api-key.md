---
title: "API-avain"
description: "Miten saat ilmaisen TomTom-API-avaimen, missä sitä säilytetään ja mitä TomTom saa nähdä."
---

Kaikki tässä tulee TomTomilta, joka tarvitsee API-avaimen. Se on ilmainen, eikä maksutapaa tarvitse antaa:

1. Rekisteröidy osoitteessa [developer.tomtom.com](https://developer.tomtom.com/).
2. Heti sen jälkeen hallintapaneelin kohdassa **API & SDK Keys** on jo avain, *My First API key*, jolla kaikki API:t ovat käytössä. Kopioi se.
3. Liitä se ensimmäisen merkinnän määritykseen. Se säilytetään Home Assistantin omassa yksityisessä tallennustilassa, ei koskaan merkinnässä, ja se palvelee tämän asennuksen jokaista merkintää. **TomTom Asetukset** -merkinnän **Määrittele** vaihtaa sen niille kaikille.

## Mitä TomTom saa nähdä

Sen, mitä merkintä koskee, eikä mitään muuta: laatikon, josta alue tai seurain hakee, reitin lähdön, määränpään ja välipisteet sekä osoitteen sellaisena kuin sen kirjoitit. Home Assistantisi kotisijaintia ei koskaan lähetetä - avaimen tarkistus kysyy kiinteästä pisteestä Amsterdamissa, ja osoite haetaan ilman painotusta kotiisi päin, joten kadulle, joka on kahdessa kaupungissa, kannattaa kirjoittaa myös paikkakunta.
