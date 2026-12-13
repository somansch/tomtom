---
title: "Overzicht"
description: "Wat de integratie TomTom voor Home Assistant doet, voor wie ze bedoeld is, en de snelle start."
---

Weten wat er op de weg voor je gebeurt, betekent meestal een app op je telefoon openen. Deze integratie haalt de verkeersmeldingen van TomTom naar Home Assistant: files, afgesloten wegen en rijstroken, wegwerkzaamheden, ongevallen, pechgevallen en het weer op de weg - en voor een woon-werkrit hoe lang de rit op dit moment duurt. Ze kunnen op je dashboard staan, de meldingen voeden die je al gebruikt, en antwoord geven op "wat is er nu aan de hand" zonder dat je het opzoekt.

Je stelt een gebied of een route in. Een gebied is een middelpunt plus een straal. Een route wordt door TomTom berekend van een start naar een bestemming - bij elke opvraging opnieuw, met het verkeer van dat moment. Wat TomTom daar meldt, komt binnen als `geo_location`-entiteiten. Die werken direct op de [kaart "Kaart"](https://www.home-assistant.io/dashboards/map/) van Home Assistant (de landkaart), elk met zijn afstand, zijn weg, het wegvak dat hij beslaat en wat het precies is.

Alles komt van TomToms eigen API's, met één gratis sleutel: de Traffic Incident Details voor de meldingen van een gebied, de Routing API voor een live route en de meldingen daarop, de Search API voor de adressen waarmee een route wordt ingesteld, en de Traffic Flow-tegels die de kaart over haar landkaart legt.

![De TomTom-kaart in haar drie formaten op een route van Marietta naar Downtown Atlanta: staand en liggend met de reistijd, de verkeersvertraging, de verkeersstroom op de landkaart en langs de route, het ongeval en de files onderweg, de balk met soorten en de Google Maps-knop, en het minimale formaat van één regel](../../../assets/docs/tomtom-card-overview.png)

Typische redenen om haar te gebruiken:

- **Bericht krijgen zodra er iets nieuws opduikt.** Een pushmelding, een gesproken aankondiging, of wat je al gebruikt. De meegeleverde [blueprint](blueprint/) regelt dat zonder YAML.
- **Vragen wat er aan de hand is voordat je vertrekt.** Eén bericht met alles wat er op dit moment gemeld is - op een vaste tijd, als je van huis gaat, of op verzoek.
- **Weten hoe lang de rit op dit moment duurt.** Een route van start naar bestemming wordt bij elke opvraging berekend met het verkeer van dat moment: de weg die nu het snelst is, de minuten die hij kost en hoeveel daarvan vertraging is, als sensoren en op de kaart - en de meldingen op precies die weg. Zie [Route](route/).
- **Het op een dashboard zetten.** De [TomTom-kaart](card/) wordt met de integratie meegeleverd: de meldingen van het item als lijst, dichtstbijzijnde eerst, met een landkaart erboven, het wegvak van elke melding getekend onder haar symbool, en de reistijd groot onder de titel. Niets te downloaden en geen bron te registreren.
- **Zien hoe het verkeer stroomt.** De landkaart van de kaart legt de verkeersstroom van TomTom over de wegen, opgehaald voor het beeld op het scherm terwijl je kijkt - zo toont een gevolgde woon-werkrit de file die ontstaat voordat ze gemeld wordt. Zie [Verkeersstroom](card-traffic/).
- **Het op een landkaart zien**, met een symbool per soort melding, op één kaartbron per item.
- **Een woon-werkrit volgen in plaats van een cirkel.** Laat TomTom de route berekenen, en de zoekopdracht loopt erlangs.
- **Een melding op één regel tonen.** Elke entiteit heeft een kant-en-klare `summary`, zodat een kaart of een melding één veld gebruikt in plaats van zes.

TomTom deelt elke melding in bij een van dertien soorten: een file, een afgesloten rijstrook, een afgesloten weg, wegwerkzaamheden, een ongeval, een pechgeval, gevaarlijke omstandigheden, mist, regen, gladheid, wind, wateroverlast - en wat het niet kan benoemen. Elke soort is een schakelaar op het item, zodat het ene item alleen afsluitingen en ongevallen kan melden terwijl een ander alles neemt; zie [Soorten melding](kinds/).

Eén ding staat alleen op de kaart en niet in een entiteit: de [verkeersstroom](card-traffic/), de wegen gekleurd naar hoe het verkeer erop rijdt, alleen opgehaald voor het deel van de landkaart op het scherm terwijl iemand ernaar kijkt.

## Snelle start

1. **Installeer** via de [Marketplace (HACS)](installation/#marketplace-hacs) of [handmatig](installation/#handmatig).
2. Haal een gratis TomTom API-sleutel - bij het instellen van het eerste item lees je hoe, en het duurt een minuut: registreer je op [developer.tomtom.com](https://developer.tomtom.com/), en de sleutel staat klaar in het dashboard. Geen betaalmethode.
3. Ga naar **Instellingen → Apparaten en diensten → Integratie toevoegen** en zoek naar "TomTom". Plak de sleutel, stel de standaardwaarden in waarmee elke nieuwe route begint - of laat ze zoals ze zijn - en rond af of ga meteen door naar je eerste item: geef het een naam en kies een zoekmodus ([Een gebied, tracker of route toevoegen](setup/)).
4. Kies wat er gemeld wordt: de dertien [soorten melding](kinds/). Standaard staan ze allemaal aan.
5. Zet het op een dashboard. **Kaart toevoegen → TomTom** geeft je de [kaart die met de integratie wordt meegeleverd](card/). Of zet de bron `tomtom_<entry>` van het item in de [kaart "Kaart"](map-card/).
6. Wil je liever bericht krijgen dan zelf kijken? Maak een automatisering aan vanuit de [blueprint Report Alerts](blueprint/), die samen met de integratie wordt geïnstalleerd. Geen YAML nodig.

Voeg de integratie zelf maar één keer toe. Elk volgend item voeg je toe via **Item toevoegen** op de tegel "TomTom" zelf - één per gebied of route, elk met eigen entiteiten. De sleutel wordt één keer gevraagd en geldt voor allemaal.

Dat is de hele installatie. De andere pagina's gaan dieper in op de afzonderlijke opties.
