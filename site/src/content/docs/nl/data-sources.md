---
title: "Gegevensbronnen"
description: "blitzer.de en Lufop als extra bronnen naast TomTom: wat ze toevoegen, hoe vaak ze worden gevraagd, en hun limieten."
---

TomTom is de ene bron die elk item heeft. Extra bronnen schakel je voor alle items tegelijk in onder **⚙ TomTom Instellingen → Configureer → Gegevensbronnen**, en elk item kiest nog steeds zijn eigen soorten. Een bron voegt alleen toe wat TomTom niet heeft, onder eigen soorten: er wordt niets van overgenomen wat TomTom ook meldt, zodat geen melding twee keer in de lijst staat.

## blitzer.de

Flitsers en verkeerscontroles, vast en mobiel, in Duitsland en de buurlanden. Geen sleutel, geen account. Ze vallen onder zeven soorten, naar wat er gemeten wordt - een vaste flitser, een mobiele, een flitsaanhanger, een roodlichtcamera, een trajectcontrole, een afstandscontrole, een politiecontrole - elk met een eigen symbool, allemaal in rood getekend.

Een achtste soort brengt de verkeersberichten van de politie, die blitzer.de doorgeeft: een uitgeschreven bericht in het Duits op één punt - "A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn" - in `description`, met de weg en de stad als plaats, onder een megafoon in hetzelfde rood.

Een melding is genoemd naar wat het precies is (een roodlicht- en snelheidscamera, een flitser in een tunnel, een alcoholcontrole) met de limiet erachter - `speed_limit` als attribuut - dan straat en plaats, dan blitzer.de's eigen opmerking erover in `description`, waar die er is. Een mobiele flitser of controle draagt de bevestiging van de community: wanneer de laatste was, `confirmed_at`, en hoeveel het er zijn, `confirmations` - de kaart toont beide, het aantal als maximaal drie sterren. Gewichts- en hoogtecontroles worden niet opgevraagd.

Elke melding zegt in `provider` wie haar meldde - `tomtom`, `blitzer` of `lufop` - en de kaart kan het logo van de bron onder het symbool tonen: **Logo van de aanbieder** onder **Instellingen → Lijst**.

### Hoe vaak de bron wordt gevraagd

In een gebied wordt de bron één keer per opvraging gevraagd - en waar het antwoord gegroepeerd terugkomt, wat in een stad boven een paar honderd markeringen gebeurt, wordt elke groep opnieuw opgevraagd in een kleiner vak: een cirkel van 10 km over München kwam uit op ongeveer 30 aanvragen per opvraging. Langs een live route wordt de bron vak voor vak gevraagd, 6 km uit elkaar, hoogstens 40 vakken per opvraging, en alleen wat binnen 60 m van de routelijn staat, blijft over - de weg en zijn bermen, dezelfde tolerantie die de integratie Blitzer aanhoudt voor een route die TomTom heeft berekend.

Van blitzer.de is bekend dat het een adres buitensluit dat te vaak vraagt, dus een uur tussen opvragingen is het verstandige tempo voor een item met deze bron aan. Elke aanvraag wordt geteld onder de sensor **blitzer.de deze maand** van het item en in het totaal van de installatie; er is geen quotum om ze tegen af te zetten. Een mislukte opvraging van blitzer.de kost die van TomTom niets: de meldingen die ze het laatst bracht, blijven staan tot de bron weer antwoordt, en het logboek meldt het één keer.

Een woord over de herkomst: blitzer.de heeft geen API gepubliceerd. De integratie leest wat de eigen kaart van de site leest, zoals de integratie Blitzer al jaren doet - wat naar goeddunken van blitzer.de kan veranderen of sluiten, en daarom staat de bron uit tot je haar inschakelt.

## Lufop

Flitsers, vast, mobiel (waaronder die bij wegwerkzaamheden) en roodlicht, en trajectcontroles, uit de radardatabase van [lufop.net](https://lufop.net): een gedocumenteerde API met een gratis persoonlijke sleutel van [api.lufop.net](https://api.lufop.net/), in te voeren onder **Gegevensbronnen** met het ene land waarnaar elk item vraagt - een aanvraag geldt voor één land, en het gratis abonnement beantwoordt Frankrijk, België en Zwitserland, 200 aanvragen per dag, 10 per minuut en 200 radars per aanvraag. Met een opgeslagen sleutel biedt de lijst de landen die het abonnement ervan toestaat.

De integratie houdt elke aanvraag van de installatie minstens 6,5 s na de vorige en bevraagt een route in cirkels van 5 km om de 8 km, hoogstens 12 per opvraging, dus een lange route en een kort interval zijn waar je op moet letten bij de 200 van de dag.

De radars vallen onder de vier soorten die Lufop kan onderscheiden; `provider` zegt `lufop`. Een flitser die zowel blitzer.de als Lufop vermeldt - dezelfde soort binnen 40 m - is één melding, die van blitzer.de met haar opmerking en haar bevestigingen, en `providers` noemt beide.

### De dag van Lufop

Het abonnement van Lufop telt per dag, van middernacht tot middernacht UTC, dus worden de aanvragen ook per die dag geteld: **Lufop vandaag** per item en voor de installatie, met de 200 van het abonnement en wat er over is als attributen. De quotumwaarschuwing meldt het - als reparatie en op de sensor **Quotum in gevaar** - zodra het aantal van vandaag het deel bereikt dat is ingesteld in de sectie **Lufop** van de quotumwaarschuwing - 80 % tenzij gewijzigd, met een eigen schakelaar.

Daar tellen de eigen cijfers van Lufop: elk kwartier vraagt de integratie het sleuteldocument van Lufop (een aanroep die geen quotum kost) hoeveel aanvragen de sleutel vandaag heeft gebruikt en hoeveel het abonnement toestaat - Lufop telt ook alles wat de sleutel verder gebruikt, en de limiet van een betaald abonnement vervangt de gratis 200. De sensor draagt wat er over is als `lufop_remaining_today` en het abonnement als `lufop_plan`.

Is de dag verbruikt, dan zegt de reparatie dat in eigen woorden: Lufop weigert elke aanvraag tot middernacht UTC, en de reparatie geeft dat tijdstip in lokale tijd.

![De kaart in het Duits op een route naar Berlijn: de route met haar verkeersstroom, de balk met soorten naast de landkaart, een afgesloten rijstrook van TomTom met omschrijving, en een mobiele flitser van blitzer.de die de community met drie sterren heeft bevestigd](../../../assets/docs/tomtom-card-berlin.png)
