---
title: "API-nyckeln"
description: "Hur du skaffar en gratis TomTom API-nyckel, var den sparas och vad TomTom får se."
---

Allt här kommer från TomTom, som behöver en API-nyckel. Den är gratis, och det finns ingen betalningsmetod att ange:

1. Registrera dig på [developer.tomtom.com](https://developer.tomtom.com/).
2. Direkt efteråt listar **API & SDK Keys** i instrumentpanelen redan en nyckel, *My First API key*, med varje API aktiverat. Kopiera den.
3. Klistra in den när du lägger till den första posten. Den sparas i Home Assistants egen privata lagring, aldrig i en post, och används av varje post i den här installationen. **Konfigurera** på posten **TomTom Inställningar** byter den för alla.

## Vad TomTom får se

Det är det som en post handlar om och inget annat: rutan som ett område eller en spårare söker i, en rutts start, mål och viapunkter, och en adress så som du skrev den. Din hemposition i Home Assistant skickas aldrig - nyckelkontrollen frågar om en fast punkt i Amsterdam, och en adress slås upp utan att ditt hem påverkar sökningen, så en gata som finns i två orter behöver sin ort utskriven.
