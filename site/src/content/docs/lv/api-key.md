---
title: "API atslēga"
description: "Kā iegūt bezmaksas TomTom API atslēgu, kur tā glabājas un ko redz TomTom."
---

Viss šeit nāk no TomTom, kam vajadzīga API atslēga. Tā ir bezmaksas, un maksājuma līdzeklis nav jāievada:

1. Reģistrējies vietnē [developer.tomtom.com](https://developer.tomtom.com/).
2. Uzreiz pēc tam infopaneļa sadaļā **API & SDK Keys** jau ir atslēga *My First API key* ar visiem API iespējotiem. Nokopē to.
3. Ielīmē to pirmā ieraksta iestatīšanā. Tā glabājas Home Assistant privātajā krātuvē, nekad ierakstā, un kalpo katram šīs instalācijas ierakstam. **Konfigurēt** pie ieraksta **TomTom Iestatījumi** to nomaina visiem.

## Ko redz TomTom

To, uz ko ieraksts attiecas, un neko citu: lauku, kurā meklē apgabals vai izsekotājs, maršruta sākumu, galamērķi un starppunktus un adresi tā, kā tu to ierakstīji. Tava Home Assistant mājas pozīcija netiek sūtīta nekad – atslēgas pārbaude vaicā par nemainīgu punktu Amsterdamā, un adresi meklē, nedodot priekšroku tavu māju apkārtnei, tāpēc ielai, kas ir divās pilsētās, jāpieraksta arī pilsēta.
