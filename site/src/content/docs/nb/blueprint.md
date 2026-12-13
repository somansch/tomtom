---
title: "Blåkopi: Report Alerts"
description: "Blåkopien som følger med: live-varsler for nye meldinger og en oversikt over alt som er meldt, uten YAML."
---

En [blåkopi](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) for en ferdig automasjon dekker begge tingene folk faktisk vil ha, uten at du skriver noe YAML. Feltene er på engelsk: Home Assistant oversetter ikke blåkopier.

**Den følger med integrasjonen.** Når integrasjonen er satt opp, ligger den klar under **Innstillinger → Automasjoner og scener → Blåkopier**, og **Opprett automasjon** er alt som gjenstår. En utgivelse som endrer blåkopien, tar med den nye versjonen så lenge kopien din er uendret. En kopi du har redigert, får stå i fred; slett den og start på nytt for å få den nye.

## Hva den gjør

- **Live-varsler (Live alerts)** – bare det som er nytt. Ett varsel per nylig meldt hendelse, i det øyeblikket den dukker opp. Aldri for en som allerede er kjent, og aldri rett etter en omstart. Et tidsvindu holder den stille om natten.
- **Oversikt (Digest)** – alt som er meldt nå. Én melding som lister opp det som gjelder akkurat nå, nærmeste først, begrenset til en lengde du velger. Utløs den på et klokkeslett, når noen forlater en sone, når en hvilken som helst entitet endrer tilstand, eller på forespørsel via `automation.trigger`.
- **Ett sett filtre for begge.** Hvilke oppføringer, hvilke typer melding, og en minste forsinkelse slik at en kø på ett minutt forblir stille.
- **Nærhet (Proximity).** Mål mot en sone, en person eller en enhetssporer, meld bare det som er innenfor en radius rundt den, og sorter oversikten etter den avstanden.
- **Varsle hvor som helst**: push via Companion App, varselklokken og en dashbordhjelper, tekst til tale, og alt annet med den vanlige handlingseditoren.
- **Tekst du kan tilpasse.** `{{ summary }}` gir den ferdige beskrivelsen på én linje; oversikten går selv gjennom `reports`.

![Blåkopien Report Alerts: seksjoner for hva som skal meldes, live-varsler, oversikten, nærhet, varselteksten, push til mobil, varsler, tekst til tale og egendefinerte handlinger](../../../assets/docs/tomtom-blueprint.png)

## Importere den for hånd

[![Åpne Home Assistant-instansen din og vis dialogen for import av blåkopier med en bestemt blåkopi ferdig utfylt.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Knappen importerer i stedet blåkopien rett fra GitHub. Med integrasjonen installert trenger du den ikke: kopien havner i `config/blueprints/automation/somansch/`, vises en gang til i listen og holdes ikke oppdatert av integrasjonen.
