---
title: "Cheia API"
description: "Cum obții o cheie API TomTom gratuită, unde este păstrată și ce ajunge să vadă TomTom."
---

Tot ce este aici vine de la TomTom, care are nevoie de o cheie API. Este gratuită și nu trebuie introdusă nicio metodă de plată:

1. Înregistrează-te pe [developer.tomtom.com](https://developer.tomtom.com/).
2. Imediat după aceea, **API & SDK Keys** din panoul de acolo listează deja o cheie, *My First API key*, cu toate API-urile activate. Copiaz-o.
3. Lipește-o în configurarea primei intrări. Este păstrată în stocarea privată proprie a Home Assistant, niciodată într-o intrare, și servește fiecare intrare a acestei instalări. **Configurare** de pe intrarea **TomTom Setări** o înlocuiește pentru toate.

## Ce ajunge să vadă TomTom

Ceea ce privește intrarea și nimic altceva: dreptunghiul în care caută o zonă sau un tracker, startul, destinația și punctele intermediare ale unei rute și o adresă așa cum ai scris-o. Poziția de acasă din Home Assistant nu este trimisă niciodată - verificarea cheii întreabă despre un punct fix din Amsterdam, iar o adresă este căutată fără preferință pentru locul unde stai, așa că la o stradă care există în două localități trebuie scrisă și localitatea.
