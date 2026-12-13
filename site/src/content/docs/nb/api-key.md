---
title: "API-nøkkelen"
description: "Hvordan du får en gratis TomTom API-nøkkel, hvor den oppbevares, og hva TomTom får se."
---

Alt her kommer fra TomTom, som krever en API-nøkkel. Den er gratis, og det er ingen betalingsmåte å legge inn:

1. Registrer deg på [developer.tomtom.com](https://developer.tomtom.com/).
2. Rett etterpå viser **API & SDK Keys** i dashbordet der allerede en nøkkel, *My First API key*, med alle API-er aktivert. Kopier den.
3. Lim den inn i oppsettet av den første oppføringen. Den oppbevares i Home Assistants eget private lager, aldri i en oppføring, og betjener alle oppføringene i denne installasjonen. **Konfigurer** på oppføringen **TomTom Innstillinger** bytter den ut for alle sammen.

## Hva TomTom får se

Det en oppføring handler om, og ingenting annet: boksen et område eller en sporer søker i, starten, destinasjonen og viapunktene til en rute, og en adresse slik du skrev den. Hjemmeposisjonen i Home Assistant sendes aldri – nøkkelkontrollen spør om et fast punkt i Amsterdam, og en adresse slås opp uten at steder nær hjemmet ditt foretrekkes, så for en gate som finnes i to byer, må du skrive byen også.
