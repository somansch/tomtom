---
title: "De API-sleutel"
description: "Hoe je aan een gratis TomTom API-sleutel komt, waar hij wordt bewaard en wat TomTom te zien krijgt."
---

Alles hier komt van TomTom, en daarvoor is een API-sleutel nodig. Hij is gratis, en je hoeft geen betaalmethode op te geven:

1. Registreer je op [developer.tomtom.com](https://developer.tomtom.com/).
2. Direct daarna staat onder **API & SDK Keys** in het dashboard al een sleutel, *My First API key*, met elke API ingeschakeld. Kopieer hem.
3. Plak hem bij het instellen van het eerste item. Hij wordt bewaard in de eigen privéopslag van Home Assistant, nooit in een item, en geldt voor elk item van deze installatie. **Configureer** op het item **TomTom Instellingen** vervangt hem voor allemaal.

## Wat TomTom te zien krijgt

Dat is waar een item over gaat en verder niets: het vak dat een gebied of een tracker doorzoekt, de start, de bestemming en de tussenpunten van een route, en een adres zoals je het hebt getypt. De thuispositie van je Home Assistant wordt nooit verstuurd - de controle van de sleutel vraagt naar een vast punt in Amsterdam, en een adres wordt opgezocht zonder voorkeur voor je huis, dus bij een straat die in twee plaatsen bestaat moet je de plaats erbij typen.
