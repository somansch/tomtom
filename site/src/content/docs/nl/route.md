---
title: "Route"
description: "Een route die TomTom bij elke opvraging opnieuw berekent, met het verkeer van dat moment: haar velden, haar sensoren en wat ze kost."
---

Een route die TomTom berekent uit een start, een bestemming en optionele tussenpunten - en bij elke opvraging opnieuw berekent, met het verkeer van dat moment: de weg die nu het snelst is, hoe lang hij duurt, hoeveel daarvan vertraging is, en de meldingen op precies die weg. Elk uiteinde is een zone, een punt op de kaart of een adres; een adres wordt opgezocht via de geocoder van TomTom en eerst getoond voordat het wordt overgenomen.

## De velden

| Veld | Omschrijving |
|---|---|
| **Ook de terugweg aanmaken** | Een tweede item, van bestemming naar start, berekend in die richting - op een snelweg is de terugweg de andere rijbaan, en een file op de ene is er geen op de andere. **Naam van de terugweg** geeft het een naam; bijvoorbeeld "Thuis" en "Werk". Wordt alleen aangeboden terwijl een route wordt ingesteld. |
| **Dagen waarop de route wordt bijgehouden**, **Van**, **Tot** | Wanneer de route überhaupt opvraagt. Buiten die uren wordt niets opgehaald - de route niet en de meldingen niet - tot de actie `tomtom.refresh` erom vraagt. Elke dag en dezelfde tijd aan beide kanten betekent altijd; een periode over middernacht loopt door. De terugweg heeft eigen uren op hetzelfde formulier, omdat die op een ander tijdstip wordt gereden. |
| **De details van de meldingen ophalen** | Of Incident Details bij een nieuwe melding naar de rest wordt gevraagd: het hele wegvak, waar het begint en eindigt, de wegnummers, TomToms bewoording en de tijden - één aanvraag per vijf nieuwe meldingen. Standaard aan. Uit kost de route geen enkele Incident Details-aanvraag, en tonen haar meldingen wat de route zelf noemt: soort, plaats en vertraging. |
| **Minuten tussen het ophalen van details** | Hoe vaak de details worden opgehaald, los van hoe vaak de route wordt opgevraagd. Leeg - de standaard - is bij elke opvraging. Met 30 verschijnt een nieuwe melding meteen zoals de route haar noemt, en volgen de details binnen een half uur: meerdere meldingen per aanvraag, en geen voor een file die intussen alweer weg is. |

De route zelf wordt uitgedund tot een paar honderd punten en bij het item opgeslagen, en bij elke opvraging vervangen door de route van dat moment. Wordt de snelste weg een andere, dan stuurt het item een gebeurtenis `tomtom_route_changed`.

## Wat een route toevoegt

Een live route brengt meer mee dan haar meldingen:

- Drie extra sensoren: **Reistijd**, **Verkeersvertraging** en **Routelengte**, in minuten en kilometers, met de tijd zonder verkeer, de gebruikelijke tijd voor dat uur en het moment van berekening als attributen.
- De **vertraging** is de reistijd min de tijd op een vrije weg - wat er ook in de weg staat. TomToms eigen `trafficDelayInSeconds` telt alleen files, en stapvoets langs wegwerkzaamheden rijden kost minuten die het niet meetelt.
- Op de [kaart](../card/): de reistijd groot onder de titel, de regel eronder die in groen, geel of rood zegt hoeveel daarvan verkeer is, en de wegvakken van de route die het verkeer vertraagt, gekleurd langs de lijn.
- De meldingen zelf komen met elke route mee, zonder extra aanvraag: de Routing API noemt waar de route doorheen loopt - een file, wegwerkzaamheden, een afsluiting, een ongeval - als secties ervan, elk met TomToms ID. Voor de nieuwe wordt Incident Details naar de rest gevraagd - TomToms bewoording, de weg, waar het wegvak begint en eindigt, sinds wanneer en tot wanneer - vijf meldingen per aanvraag, en het antwoord wordt bewaard, zodat een file die een uur staat één keer wordt opgezocht en niet bij elke opvraging. Tot de details zijn opgehaald, toont een melding wat de sectie zegt. Alleen meldingen die het item toont, worden opgezocht - een uitgeschakelde soort, een file onder **File vanaf deze vertraging** of een melding op de blacklist kost niets - en met **De details van de meldingen ophalen** schakel je het ophalen uit of spreid je het.

## Aanbevolen voor een woon-werkrit

Eén route heen en de terugweg, elk met eigen uren - 06:00 tot 09:00 op werkdagen voor de weg naar het werk, 15:00 tot 19:00 voor de weg naar huis - elke 15 minuten opgevraagd. Binnen die uren is elke opvraging één Routing-aanvraag, plus één Incident Details-aanvraag per vijf nieuwe meldingen; daarbuiten helemaal geen.
