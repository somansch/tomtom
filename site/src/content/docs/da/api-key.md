---
title: "API-nøglen"
description: "Sådan får du en gratis TomTom API-nøgle, hvor den opbevares, og hvad TomTom får at se."
---

Alt her kommer fra TomTom, som kræver en API-nøgle. Den er gratis, og der skal ikke angives noget betalingsmiddel:

1. Opret dig på [developer.tomtom.com](https://developer.tomtom.com/).
2. Lige derefter står der under **API & SDK Keys** i dashboardet allerede en nøgle, *My First API key*, med hvert API slået til. Kopiér den.
3. Indsæt den i opsætningen af den første post. Den opbevares i Home Assistants eget private lager, aldrig i en post, og bruges af hver post i denne installation. **Konfigurér** på posten **TomTom Indstillinger** udskifter den for dem alle.

## Hvad TomTom får at se

Det er det, en post handler om, og intet andet: den boks, et område eller en tracker søger i, en rutes start, destination og viapunkter og en adresse, som du skrev den. Din Home Assistants hjemmeposition sendes aldrig - kontrollen af nøglen spørger om et fast punkt i Amsterdam, og en adresse slås op uden forkærlighed for dit hjem, så for en gade, der findes i to byer, skal byen skrives med.
