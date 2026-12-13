---
title: "Eri puolilla maailmaa"
description: "Missä TomTom, blitzer.de ja Lufop ilmoittavat, ja mitä odottaa siellä, missä ne eivät ilmoita."
---

Integraatio ja sen kortti puhuvat 30 kieltä missä tahansa. Se, mikä listan täyttää, riippuu siitä, missä alue tai reitti on, sillä jokainen lähde ilmoittaa omissa maissaan:

| Lähde | Missä se ilmoittaa |
|---|---|
| **TomTom** | Ruuhkat, sulut, tietyöt ja onnettomuudet yli 70 maassa - suurin osa Eurooppaa, Yhdysvallat ja Kanada, suuri osa Aasiaa ja Lähi-itää, Australia ja Uusi-Seelanti, osia Afrikasta ja Latinalaisesta Amerikasta; katso TomTomin [markkinakattavuus](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Reitit ja matka-ajat toimivat kaikkialla, missä TomTomilla on karttoja. Tämän integraation käyttämä Traffic API ei kata Japania eikä Kiinaa. Etelä-Koreaa palvellaan vain erillisen korealaisen rajapinnan kautta, jota integraatio ei käytä. |
| **blitzer.de** | Nopeusvalvontakamerat ja valvonnat, vahvimmin Saksassa ja muualla Euroopassa, kameroita myös kauempana - esimerkiksi Dubaissa. Japanissa ei yhtään. |
| **Lufop** | Sen maaluettelon 24 maata: suurin osa Eurooppaa, Yhdistynyt kuningaskunta, Kanada, Australia, Uusi-Seelanti, Marokko ja Arabiemiirikunnat. Sen ilmaispaketti on tarkoitettu Ranskalle, Belgialle ja Sveitsille; maksullinen paketti avaa loput. |

Reitti Japanissa näyttää siis matka-aikansa ja pituutensa sekä tyhjän listan. Arabia ja heprea luetaan oikealta vasemmalle, kortti mukaan lukien.

![Kortti arabiaksi, luettuna oikealta vasemmalle: reitti Dubaissa matka-aikoineen, ruuhka TomTomilta sekä punaisen valon valvontakameroita ja nopeusvalvontakameroita blitzer.de:ltä ja Lufopilta](../../../assets/docs/tomtom-card-dubai.png)

![Kortti japaniksi: reitti Yokohamasta Tokion asemalle matka-aikoineen ja pituuksineen ilman ilmoituksia, koska TomTomin Traffic API ei kata Japania](../../../assets/docs/tomtom-card-japan.png)

Tiedätkö lähteen, jolla on julkinen API maalle, jonka nämä kolme jättävät tyhjäksi? Ehdotukset ovat tervetulleita [ominaisuuspyyntönä](https://github.com/somansch/tomtom/issues).
