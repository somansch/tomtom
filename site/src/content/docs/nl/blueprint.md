---
title: "Blueprint: Report Alerts"
description: "De meegeleverde blueprint: live waarschuwingen voor nieuwe meldingen en een overzicht van alles wat gemeld is, zonder YAML."
---

Een kant-en-klare automatiserings-[blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) dekt de twee dingen die mensen echt willen, zonder YAML te schrijven. De velden zijn in het Engels: Home Assistant vertaalt blueprints niet.

**Hij wordt met de integratie meegeleverd.** Zodra de integratie is ingesteld, staat hij klaar onder **Instellingen → Automatiseringen en scènes → Blueprints**, en **Maak automatisering aan** is alles wat je nog hoeft te doen. Een release die de blueprint wijzigt, brengt de nieuwe versie mee, zolang je exemplaar ongewijzigd is. Een exemplaar dat je hebt bewerkt, blijft met rust; verwijder het en start opnieuw op om het nieuwe te krijgen.

## Wat hij doet

- **Live waarschuwingen (Live alerts)** - alleen wat nieuw is. Eén bericht per nieuw gemeld incident, zodra het verschijnt. Nooit voor een dat al bekend is, en nooit direct na een herstart. Een tijdvenster houdt het 's nachts stil.
- **Overzicht (Digest)** - alles wat op dit moment gemeld is. Eén bericht met wat er nu staat, dichtstbijzijnde eerst, begrensd op een lengte die jij kiest. Start het op een tijdstip, als iemand een zone verlaat, als een willekeurige entiteit van status verandert, of op verzoek via `automation.trigger`.
- **Eén set filters voor beide.** Welke items, welke soorten melding, en een minimale vertraging zodat een file van een minuut stil blijft.
- **Nabijheid (Proximity).** Meet ten opzichte van een zone, een persoon of een apparaattracker, meld alleen wat binnen een straal daarvan ligt, en sorteer het overzicht op die afstand.
- **Overal berichten**: push via de Companion App, de meldingenbel en een dashboardhelper, tekst-naar-spraak, en al het andere met de normale actie-editor.
- **Aanpasbare tekst.** `{{ summary }}` geeft de kant-en-klare omschrijving van één regel; het overzicht loopt zelf door `reports`.

![De blueprint Report Alerts: secties voor wat er gemeld wordt, live waarschuwingen, het overzicht, nabijheid, de tekst van het bericht, mobiele push, meldingen, tekst-naar-spraak en eigen acties](../../../assets/docs/tomtom-blueprint.png)

## Met de hand importeren

[![Je Home Assistant openen en het importvenster voor blueprints tonen met een bepaalde blueprint al ingevuld.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

De knop importeert de blueprint in plaats daarvan rechtstreeks van GitHub. Met de integratie geïnstalleerd heb je dat niet nodig: dat exemplaar komt in `config/blueprints/automation/somansch/`, verschijnt een tweede keer in de lijst en wordt niet door de integratie bijgewerkt.
