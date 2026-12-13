---
title: "De TomTom-kaart"
description: "De kaart die met de integratie wordt meegeleverd: haar toevoegen, haar drie formaten, en wat ze kan."
---

De eigen kaart van de integratie. Eén lijst die antwoord geeft op "wat is er op dit moment op mijn weg", per item: elke melding die TomTom ervoor heeft, dichtstbijzijnde eerst, met een landkaart erboven die de lijst kan volgen of sturen - en bij een live route hoe lang de rit op dit moment duurt.

Ze wordt met de integratie meegeleverd. Er is niets te downloaden, niets naar `www` te kopiëren en niets als dashboardbron te registreren: de kaart staat er, onder **TomTom** in de kaartkiezer. De bron die onder **Instellingen → Dashboards → Bronnen** verschijnt, is die van de integratie zelf.

Alles wat ze tekent, staat al in de eigen toestand van de frontend: de meldingen zijn `geo_location`-entiteiten, de namen van de items en hun zoekmodus komen uit het apparaatregister, het moment "laatst bijgewerkt" en de reistijd uit de sensor **Meldingen** van het item, en wat nog als nieuw telt uit de eigen periode van het item. Afstanden staan in km of mijl, zoals ingesteld onder [TomTom Instellingen](../setup/#tomtom-instellingen) of volgens het eenhedenstelsel van je Home Assistant, en getallen, tijden en datums worden geschreven zoals je profiel zegt - zijn getal-, tijd- en datumnotatie, en zijn tijdzone.

Je kunt de kaart, met haar editor, uitproberen op de [startpagina](../../#playground) van deze site.

## Toevoegen

- **Kaart toevoegen → TomTom.** Zonder gekozen item biedt de kaart elk ingesteld item aan in een eigen keuzelijst.
- **Het tabblad "Per entiteit" van de kaartkiezer.** Kies een melding, teller of periode en de kaart wordt ervoor aangeboden, al vastgepind op het item waar die entiteit bij hoort.

## Formaten

`layout`, de eerste instelling in de editor. De afbeelding toont ze alle drie, op een route in Atlanta:

![De TomTom-kaart in haar drie formaten op een route van Marietta naar Downtown Atlanta: staand en liggend met de reistijd, de verkeersvertraging, de verkeersstroom op de landkaart en langs de route, het ongeval en de files onderweg, de balk met soorten en de Google Maps-knop, en het minimale formaat van één regel](../../../assets/docs/tomtom-card-overview.png)

| Waarde | Wat het is |
|---|---|
| `portrait` | De landkaart boven, de lijst onder. De standaard. |
| `landscape` | Landkaart en lijst naast elkaar. |
| `minimal` | Eén regel met maximaal vier delen - alles wat het item meldt, wat daarvan nog nieuw is, wat de files daaronder kosten, en bij een live route hoe lang ze op dit moment duurt, gekleurd naar de vertraging - die elk de pop-up openen met wat ze telden. |

## Wat ze kan

- **Het item op de kaart kiezen**, of haar vastpinnen op één item.
- **Tonen hoe lang een live route op dit moment duurt.** De reistijd staat groot onder de titel, en de regel eronder zegt hoeveel daarvan verkeer is, in groen, geel of rood volgens drempels die jij kiest.
- **Een landkaart die op de lijst reageert.** Een klik op een item kan de landkaart op die melding centreren.
- **Een route op de landkaart tekenen**, onder de meldingen, in beeld gepast als de kaart haar voor het eerst tekent; bij een route-item is elke afstand de weg langs de route vanaf de start, zodat de lijst in rijvolgorde leest.
- **Het wegvak tekenen dat elke melding beslaat**, als band onder haar symbool in de kleur van haar soort: donkerrood voor een afgesloten weg, met een witte streeplijn in het midden; oranje voor wegwerkzaamheden en een afgesloten rijstrook; rood voor een file; amber voor al het andere. Het symbool op de landkaart en dat aan het begin van de regel van de melding dragen die kleur ook, zodat de lijst leest als de landkaart.
- **Je eigen symbool en kleur per soort melding**, onder **Lay-out → Algemeen → Soorten melding** - op de markering op de landkaart, de band langs de weg, de lijst en de balk. Leeg houdt het symbool van de integratie en de kleuren hierboven.
- **Een balk met de soorten op de landkaart**, tussen landkaart en lijst, één symbool per soort op de landkaart met hoeveel het er zijn; een klik verbergt die soort op de landkaart en in de lijst, een tweede haalt haar terug - onthouden in deze browser voor deze kaart.
- **Een klik op een melding opent haar pagina.** **Klik op de kaart opent de melding**, onder de instellingen van de landkaart, laat een klik op een symbool een melding van blitzer.de openen op de kaart van blitzer.de en een melding van TomTom in de routeplanner van TomTom, ingezoomd op haar wegvak. Lufop heeft geen pagina voor een radar.
- **De landkaart houden als er niets gemeld is**, gepast op de cirkel die het item doorzoekt of op zijn route.
- **Een eigen thema voor de landkaart.** **Thema van de kaart** onder **Lay-out → Landkaart** tekent de landkaart licht of donker, wat het thema van het dashboard ook is - bijvoorbeeld een lichte landkaart op een donker dashboard; **Automatisch** volgt het thema van Home Assistant.
- **Het item in Google Maps openen.** **De Google Maps-knop tonen** onder **Instellingen → Algemeen** zet de pin van Google rechtsboven op de landkaart, en op de landkaart in de pop-up van het minimale formaat. Een klik opent een route met haar start, tussenpunten en bestemming in de routeplanner van Google, en een gebied of een tracker op zijn middelpunt, in een nieuw tabblad. Standaard uit.
- **De verkeersstroom tonen.** TomToms eigen kleuring van de wegen, over de landkaart gelegd zolang de kaart zichtbaar is. Zie [Verkeersstroom](../card-traffic/).
- **De lijst volgt de landkaart.** De landkaart toont elke melding van het item; de lijst die in het zichtbare deel ervan - verschuif of zoom, en de lijst volgt. **Lijst volgt de landkaart** onder **Inhoud** schakelt dat uit, en de lijst toont ze allemaal. Het symbool van elke melding staat op haar punt, en de ballon van een groep ook - niet op een staartje eronder - zodat je op de landkaart kunt aflezen waar een melding is.
- **Een route plannen op de kaart**, met start, tussenstops en bestemming, en die als item opslaan. Zie [Een route plannen](../card-planner/).
- **Sorteren op afstand, nieuwste of oudste.** **De afstand meten vanaf het middelpunt van het item, vanaf de landkaart, of vanaf een persoon of zone.**
- **Markeren wat nieuw is**, volgens de eigen periodes van het item, met een badge die de kaart beperkt tot de nieuwe meldingen.
- **Zeggen wat de files kosten**: een rode badge naast de NIEUW-badge telt de vertraging op van elke melding die er een heeft, en beperkt de kaart bij een klik tot die meldingen.
- **Een lange lijst invouwen**, **op verzoek vernieuwen** met een knop die ook zegt hoe lang geleden het item voor het laatst is opgehaald, en **een tikactie in het minimale formaat**.
- **Zeggen als er iets ontbreekt.** Een regel boven de lijst, en boven die van de pop-up, zolang de laatste update van het item is mislukt en je de stand van daarvoor ziet, zolang een gebied of een tracker het zonder TomTom-meldingen moet doen omdat er geen Incident Details-aanvragen meer over zijn, en zolang de nieuwe meldingen van een route zonder hun details komen.

![De Google Maps-knop rechtsboven op de landkaart van een route van Elizabeth langs Newark en Clifton naar Paterson, New Jersey, met de tooltip Openen in Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
