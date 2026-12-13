---
title: "Gebied en apparaattracker"
description: "De velden van een gebied en van een apparaattracker: middelpunt, straal, soorten melding, limieten en het update-interval."
---

Een gebied is een middelpunt plus een straal; een tracker is dezelfde cirkel rond de plek waar een apparaat is. Beide stel je op dezelfde manier in.

## Gebied (straal)

| Veld | Omschrijving |
|---|---|
| **Weergavenaam** | Vrij te kiezen naam voor dit item. Hij geeft het apparaat van het item zijn naam, en daarmee elke entiteit-ID (`sensor.home_reports`). Hij is ook het attribuut `area` op elke entiteit. Later hernoemen is veilig: entiteiten worden herkend aan het item, niet aan de naam. |
| **Gebied** | Sleep de landkaart naar het gewenste middelpunt en pas dan de cirkel aan. Alles daarbinnen wordt gemeld, voor zover de schakelaars onder **Meldingen** het toelaten. Tot **50 km** - het grootste vak dat TomTom in één aanvraag beantwoordt is 10.000 km², dus een vierkant van 100 km bij 100 km. |
| **Meldingen** | Een lijst van dertien, één per soort - zie [Soorten melding](../kinds/). Standaard allemaal aangevinkt. |
| **Alleen meldingen waar TomTom zeker van is** | TomTom beoordeelt elke melding als `certain`, `probable`, `risk_of` of `improbable`: een file gemeten uit rijdende auto's is zeker, wegwerkzaamheden van een wegbeheerder zijn waarschijnlijk, de losse melding van één bestuurder is een risico. Aan - de standaard - blijven de eerste twee over. Uit komen ook de onzekere mee. |
| **File vanaf deze vertraging** | Een file wordt gemeld zodra de vertraging die TomTom ervoor meet zoveel minuten bereikt. Standaard **0**: elke file, ook een van enkele seconden; 5 houdt de files die een omweg waard zijn. Een file waarvoor TomTom geen vertraging meestuurt, telt als geen vertraging. |
| **Aantal meldingen** | Bovengrens voor hoeveel meldingen tegelijk als entiteiten worden bijgehouden, dichtstbijzijnde eerst. Standaard 20. Een stadscentrum heeft honderden kleine afsluitingen; de limiet houdt de entiteitenlijst leesbaar. |
| **Update-interval** | Minuten tussen opvragingen. Standaard **60**, en het getal om op te letten: elke opvraging is één aanvraag aan TomToms Incident Details, waarvan er 2.500 per maand gratis zijn - zie [wat een opvraging kost](../quota/#wat-een-opvraging-kost). **0** schakelt automatisch opvragen uit; het item wordt dan alleen nog vernieuwd via de actie `tomtom.refresh`. Wat er ook staat: een nieuw item haalt meteen één keer op, en elk item doet dat na een herstart. |
| **Geldt als nieuw gedurende** | Hoeveel minuten een melding als nieuw telt, voor het attribuut `new` op de telsensor en de NIEUW-badge op de kaart. Standaard 60. **0** schakelt de markering uit. Ook op de apparaatpagina van het item, als getalentiteit. |
| **Alleen deze wegen** | Wegnummers, gescheiden door komma's, `A8, A99, B2`. Alleen meldingen die TomTom onder een daarvan plaatst, blijven over - bijvoorbeeld de snelwegen van een woon-werkrit, zonder elke zijstraat erlangs. Hoofdletters en spaties tellen niet mee bij het vergelijken. Leeg houdt elke weg. |
| **Blacklist** | Incident-ID's om weg te laten, gescheiden door komma's. TomToms eigen apps tonen nooit een ID; het is het attribuut `id` van de entiteit van een melding - of `short_id`, het stuk na het laatste streepje - in de details van de entiteit. |

## Apparaattracker (straal)

Dezelfde cirkel als bij een gebied, rond de plek waar een apparaattracker bij elke opvraging is. Alleen trackers die op dit moment coördinaten doorgeven, worden aangeboden: een tracker die alleen thuis en weg kent, heeft geen positie om een cirkel omheen te leggen.

| Veld | Omschrijving |
|---|---|
| **Apparaattracker** | De tracker die gevolgd wordt. |
| **Straal (meter)** | Hoe groot de cirkel eromheen is waarin gezocht wordt, 50 tot 50.000 m. Standaard 1000. |

Al het andere is het formulier van het gebied, veld voor veld. Een tracker zonder positie laat de opvraging mislukken - de entiteiten zijn dan niet beschikbaar in plaats van een cirkel om nergens te melden - en drie mislukte opvragingen op rij geven een reparatie die de reden noemt.
