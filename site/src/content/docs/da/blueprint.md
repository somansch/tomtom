---
title: "Blueprint: Report Alerts"
description: "Den medfølgende blueprint: live-beskeder om nye meldinger og en oversigt over alt, der er meldt, uden YAML."
---

En færdig [blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) til automatiseringer dækker begge de ting, folk faktisk vil have, uden at der skal skrives YAML. Dens felter er på engelsk: Home Assistant oversætter ikke blueprints.

**Den følger med integrationen.** Når integrationen er sat op, ligger den klar under **Indstillinger → Automatiseringer & scener → Blueprints**, og **Opret automatisering** er alt, hvad der er tilbage at gøre. En udgivelse, der ændrer blueprinten, har den nye version med, så længe din kopi er uændret. En kopi, du har redigeret, lades i fred; slet den, og genstart for at få den nye.

## Hvad den gør

- **Live-beskeder** (Live alerts) - kun det, der er nyt. Én notifikation pr. nymeldt hændelse, i det øjeblik den dukker op. Aldrig for en, der allerede er kendt, og aldrig lige efter en genstart. Et tidsrum holder den stille om natten.
- **Oversigt** (Digest) - alt, der er meldt i øjeblikket. Én besked med det, der står lige nu, nærmeste først, begrænset til en længde, du vælger. Udløs den på et klokkeslæt, når nogen forlader en zone, når en hvilken som helst entitet skifter tilstand, eller efter behov via `automation.trigger`.
- **Ét sæt filtre til begge.** Hvilke poster, hvilke typer af melding og en mindste forsinkelse, så en kø på et minut forbliver stille.
- **Nærhed** (Proximity). Mål i forhold til en zone, en person eller en enhedssporing, meld kun det, der er inden for en radius af den, og sortér oversigten efter den afstand.
- **Besked hvor som helst**: push via Companion App, notifikationsklokken og en hjælper til betjeningspanelet, tekst-til-tale og alt andet med den normale handlingseditor.
- **Tekst, der kan tilpasses.** `{{ summary }}` giver den færdige beskrivelse på én linje; oversigten gennemløber selv `reports`.

![Blueprinten Report Alerts: afsnit for, hvad der skal meldes, live-beskeder, oversigten, nærhed, notifikationens tekst, push til mobilen, notifikationer, tekst-til-tale og egne handlinger](../../../assets/docs/tomtom-blueprint.png)

## Importér den manuelt

[![Åbn din Home Assistant, og vis dialogen til import af blueprints med en bestemt blueprint udfyldt på forhånd.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Knappen importerer i stedet blueprinten direkte fra GitHub. Med integrationen installeret har du ikke brug for den: dens kopi lander i `config/blueprints/automation/somansch/`, står en ekstra gang på listen og holdes ikke opdateret af integrationen.
