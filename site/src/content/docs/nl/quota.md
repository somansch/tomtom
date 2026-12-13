---
title: "Quotum"
description: "Wat elke opvraging kost, hoe de integratie telt, wanneer ze waarschuwt, en wat er gebeurt als een quotum op is."
---

Het gratis quotum van TomTom is een aantal aanvragen per API per maand. De integratie telt elke aanvraag die ze verstuurt, waarschuwt voordat de aanvragen van een maand op zijn, kan begrenzen wat een dag verbruikt, en houdt elk item draaiend als een API er geen meer over heeft.

## Wat een opvraging kost

| API | Gebruikt voor | Gratis per maand |
|---|---|---|
| Traffic Incident Details | de meldingen van een gebied of een tracker: één aanvraag per opvraging, één extra per 10.000 km² zoekgebied. Op een route één per vijf nieuwe meldingen, één keer gevraagd | **2.500** |
| Routing | een live route en de meldingen daarop: één aanvraag per opvraging binnen haar uren; in de planner van de kaart één voor het voorbeeld en één bij het opslaan (twee met de terugweg) | 20.000 |
| Search (Geocoding) | de adressen waarmee een route wordt ingesteld; de ene opzoeking die de sleutel controleert | 20.000 |
| Search API | de suggesties terwijl in de planner van de kaart een adres wordt getypt: één aanvraag per pauze (vanaf drie letters) | **2.500** |
| Traffic Flow raster tiles | de stroom op de landkaart van de kaart: enkele per beeld, opnieuw opgehaald bij elke opvraging van het item terwijl iemand kijkt | 200.000 |

De 2.500 van Incident Details zijn het getal om mee te plannen: dat zijn ongeveer drie opvragingen per uur over alle items van de installatie. Op het standaarduur verbruikt een gebied er ongeveer 720 per maand; een live route alleen wat haar nieuwe meldingen kosten, omdat de meldingen zelf met de Routing-aanvraag meekomen. Elk formulier zegt wat zijn item kost. Wat TomTom boven het gratis quotum rekent, staat op zijn [prijspagina](https://developer.tomtom.com/pricing).

Wat het aantal laag houdt:

- **Een langer update-interval** op een gebied of een tracker: elke opvraging is één Incident Details-aanvraag. Met **0** wordt het item alleen opgehaald als de actie `tomtom.refresh` erom vraagt.
- **Dagen en uren op een route**: daarbuiten wordt niets opgehaald.
- **De details van de meldingen ophalen** uit op een route, of **Minuten tussen het ophalen van details** eronder - zie [Route (start/bestemming)](../route/).
- **De verkeersstroom op minder kaarten**: de tegels hebben een eigen quotum.

## Bijhouden

Elk item heeft een sensor **TomTom-aanvragen deze maand**, met het aantal per API als attributen, en daarnaast één sensor per API. Het apparaat **TomTom Algemeen** heeft hetzelfde voor alle items samen, zodat het verbruik van de maand op de apparaatpagina en in de geschiedenis staat - zie [Aangemaakte entiteiten](../entities/). Ze tellen wat deze integratie aanvraagt: een sleutel die ook elders wordt gebruikt, staat bij TomTom hoger.

![De diagnostische sensoren van TomTom Algemeen: alle aanvragen deze maand, één teller per API met blitzer.de en de stroomtegels, Lufop vandaag, en Quotum in gevaar met de status OK](../../../assets/docs/tomtom-quota-check.png)

## De waarschuwing voordat een maand opraakt

Vanaf de achtste dag van de maand wordt het aantal van elke API in het tempo tot nu toe doorgerekend tot het einde van de maand, met de eigen lengte van die maand. De waarschuwing komt in twee fasen, elk als reparatie onder **Instellingen → Systeem → Reparaties**, met de API en de getallen - "14200 van 20000 gratis Routing-aanvragen na 18 dagen; in dit tempo ongeveer 24500 tegen het eind van de maand":

| Fase | Wanneer | Reparatie |
|---|---|---|
| Eerste | De prognose bereikt een deel van het gratis quotum - 80 %, tenzij anders ingesteld. | **De Routing-aanvragen van de maand raken op** |
| Tweede | De prognose bereikt het hele quotum. | **Het Routing-quotum is niet toereikend voor de maand** |

Beide verdwijnen vanzelf zodra het tempo zakt, en met de nieuwe maand. De sensor **Quotum in gevaar** op TomTom Algemeen staat in beide fasen aan, voor een automatisering die het doorstuurt, en de prognose staat op elke sensor per API als `projected_month`.

## De daglimiet voor Incident Details

Een waarschuwing houdt niets tegen; de daglimiet wel. **Incident Details-aanvragen per dag, hoogstens** telt alle items samen van middernacht tot middernacht UTC. Is de limiet bereikt, dan wordt er tot de volgende dag geen Incident Details-aanvraag meer verstuurd - met hetzelfde effect als [een quotum dat op is](#als-een-quotum-op-is) - en de reparatie **De Incident Details-aanvragen van de dag zijn op** noemt het aantal, de limiet en het tijdstip waarop ze eindigt in jouw tijdzone. **Quotum in gevaar** staat zolang aan.

**80**, tenzij anders ingesteld, waarmee de 2.500 de hele maand meegaan; **0** is geen limiet. Eén gebied dat elke 15 minuten wordt opgevraagd, komt op 96 per dag: verleng het interval of verhoog het getal.

## Als een quotum op is

TomTom telt per API, en beantwoordt de API die geen aanvragen meer over heeft met *insufficient funds*, terwijl de andere blijven antwoorden. Dat is geen geweigerde sleutel: de integratie geeft de reparatie **TomTom heeft geen Incident Details-aanvragen meer over**, met de API en het aantal van de maand, en elk item blijft draaien op wat het nog krijgt.

| Item | Zonder Incident Details |
|---|---|
| Gebied, tracker | Geen TomTom-meldingen. De flitsers van de extra bronnen en de verkeersstroom blijven. |
| Route | De route, haar reistijd en haar meldingen blijven. Nieuwe meldingen komen zoals de route zelf ze noemt - soort, plaats en vertraging - zonder het hele wegvak, de wegnummers, TomToms bewoording en de tijden. |

- De sensor **Meldingen** van het item geeft zolang `incident_details_ok: false`, en de [kaart](../card/) zegt het boven haar lijst.
- De API wordt opnieuw gevraagd bij de volgende aanvraag die er voor haar is, op zijn vroegst een uur na de weigering. De reparatie verdwijnt bij het eerste antwoord, en meldingen die daarmee terugkomen, worden niet als nieuw aangekondigd.
- Zonder Routing kan een route niet worden berekend: haar opvraging mislukt - zie [als een aanvraag mislukt](#als-een-aanvraag-mislukt).

![De kaart op een route van Marietta naar Downtown Atlanta met haar reistijd, haar landkaart en een melding van wegwerkzaamheden, en boven de lijst de regel: Nieuwe meldingen komen zonder details: de Incident Details-aanvragen zijn voorlopig op](../../../assets/docs/tomtom-card-quota-reached.png)

## Quotuminstellingen

**TomTom Instellingen → Configureer → Quotumwaarschuwing** heeft twee secties, beide ingeklapt tot je ze opent:

| Sectie | Veld | Standaard | Wat het doet |
|---|---|---|---|
| **TomTom** | **Waarschuwen als de aanvragen van de maand opraken of niet toereikend zijn** | aan | Beide fasen van [de waarschuwing voor de maand](#de-waarschuwing-voordat-een-maand-opraakt). |
| **TomTom** | **Waarschuwen vanaf dit aandeel van de aanvragen van de maand** | 80 % | Waar de eerste fase begint; bij 100 % vallen de twee fasen samen. Een installatie van vóór 1.1.0 houdt de 100 % die ze had. |
| **TomTom** | **Incident Details-aanvragen per dag, hoogstens** | 80 | [De daglimiet](#de-daglimiet-voor-incident-details); 0 is geen limiet. |
| **Lufop** | **Waarschuwen als de aanvragen van de dag opraken of op zijn** | aan | Hetzelfde voor de dag van Lufop - zie [Gegevensbronnen](../data-sources/). |
| **Lufop** | **Waarschuwen vanaf dit deel van de aanvragen van de dag** | 80 % | Waar de eerste fase van Lufop begint; de tweede komt als alle aanvragen van de dag gebruikt zijn. |

De schakelaars gelden voor de waarschuwingen. Een quotum dat volgens TomTom op is en een bereikte daglimiet worden gemeld, wat de schakelaars ook zeggen.

## Als een aanvraag mislukt

Een aanvraag die TomTom weigert, laat de opvraging mislukken waar het item er niet zonder kan - een sleutel die niet meer werkt, of een route zonder resterende Routing-aanvragen. Drie mislukte opvragingen op rij geven een reparatie onder **Instellingen → Systeem → Reparaties** die de reden noemt.

TomTom begrenst een gratis sleutel bovendien tot vijf aanvragen per seconde, over elke API samen. De integratie houdt elke aanvraag van de installatie achter één poort, vier per seconde en hoogstens vier tegelijk onderweg, zodat een herstart die elk item tegelijk start daarbinnen blijft.
