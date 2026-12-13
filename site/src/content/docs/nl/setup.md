---
title: "Instellen"
description: "De integratie toevoegen, het eerste item, de drie zoekmodi en het item TomTom Instellingen."
---

Ga naar **Instellingen → Apparaten en diensten**. Gebruik **Integratie toevoegen** rechtsonder en zoek naar "TomTom". De eerste keer is dat het instellen zelf: de [API-sleutel](../api-key/), daarna de [standaardwaarden voor nieuwe routes](#tomtom-instellingen) - de dagen en uren, de terugweg, de soorten melding en de optionele instellingen waarmee elke route begint, allemaal later te wijzigen onder **TomTom Instellingen → Configureer** - en dan de keuze: **Instellen voltooien**, of **Nu het eerste gebied, de eerste tracker of route toevoegen**.

De integratie wordt maar één keer toegevoegd. Wil je plaatsen volgen - bijvoorbeeld zowel "Thuis" als "Woon-werk" - open dan de tegel "TomTom" en gebruik daar **Item toevoegen**. Eén item per gebied of route, elk met eigen entiteiten.

## De zoekmodi

Kies na het benoemen van het item een zoekmodus:

- **Gebied (straal)** - de klassieke modus: één middelpunt plus een cirkel met een straal - zie [Gebied en apparaattracker](../area/).
- **Apparaattracker (straal)** - dezelfde cirkel, om een tracker in plaats van een vast punt - zie [Apparaattracker](../area/#apparaattracker-straal).
- **Route (start/bestemming, live met het verkeer)** - de route die TomTom berekent uit een start, een bestemming en optionele tussenpunten, bij elke opvraging opnieuw - zie [Route](../route/).

De sleutel is bij het instellen opgegeven, dus geen enkel item vraagt erom; **Configureer** op het item **TomTom Instellingen** vervangt hem.

## Een item wijzigen

Elk veld kan later worden gewijzigd. Open **Instellingen → Apparaten en diensten**, zoek het item en klik op **Configureer**. De sleutel wijzig je op één plek voor elk item: **Configureer** op het item **TomTom Instellingen**, dat de integratie voor zichzelf aanmaakt.

## TomTom Instellingen

**⚙ TomTom Instellingen** is een item dat bij het instellen vanzelf wordt aangemaakt, vóór elk gebied of elke route. Onder **Configureer** staan vijf dingen:

- **De API-sleutel**, voor elk item - zie [De API-sleutel](../api-key/).
- **Standaardwaarden voor nieuwe routes** - de dagen en uren waarin een route wordt bijgehouden, of de terugweg meteen wordt aangemaakt, de soorten melding en de optionele instellingen waarmee elke nieuwe route begint, en de entiteit waar een op de kaart geplande route start.
- **Quotumwaarschuwing** - zie [Quotum](../quota/).
- **Gegevensbronnen** - zie [Gegevensbronnen](../data-sources/).
- **Afstandseenheid** - kilometers of mijlen voor alle items tegelijk, waarin de rest van Home Assistant ook meet: de afstanden van de meldingen, hun `summary`, de gebeurtenissen en alles op de kaart. **Eenheid van Home Assistant** is de standaard. De sensor **Routelengte** heeft een eigen eenheid, die je in de instellingen van de entiteit wijzigt.

![Configureer op het item TomTom Instellingen: de API-sleutel wijzigen, de standaardwaarden voor nieuwe routes, de quotumwaarschuwing en de gegevensbronnen](../../../assets/docs/tomtom-config.png)
