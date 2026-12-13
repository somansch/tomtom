---
title: "Klucz API"
description: "Jak zdobyć darmowy klucz API TomTom, gdzie jest przechowywany i co widzi TomTom."
---

Wszystko tutaj pochodzi z TomTom, a to wymaga klucza API. Jest darmowy i nie trzeba podawać metody płatności:

1. Zarejestruj się na [developer.tomtom.com](https://developer.tomtom.com/).
2. Zaraz potem w **API & SDK Keys** w panelu jest już klucz, *My First API key*, z włączonym każdym API. Skopiuj go.
3. Wklej go podczas konfiguracji pierwszego wpisu. Jest przechowywany we własnej, prywatnej pamięci Home Assistant, nigdy we wpisie, i służy każdemu wpisowi tej instalacji. **Konfiguruj** na wpisie **TomTom Ustawienia** zastępuje go dla wszystkich.

## Co widzi TomTom

To, czego dotyczy wpis, i nic więcej: pole, które przeszukuje obszar lub lokalizator, start, cel i punkty pośrednie trasy oraz adres tak, jak go wpiszesz. Pozycja domu z twojego Home Assistant nigdy nie jest wysyłana – sprawdzenie klucza pyta o stały punkt w Amsterdamie, a adres jest wyszukiwany bez preferowania okolic twojego domu, więc przy ulicy, która istnieje w dwóch miejscowościach, trzeba wpisać miejscowość.
