---
title: "Blueprint: Report Alerts"
description: "Den medföljande blueprinten: direktaviseringar för nya rapporter och en sammanställning av allt som rapporteras, utan YAML."
---

En färdig [automationsblueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) täcker båda de saker man faktiskt vill ha, utan att skriva någon YAML. Dess fält är på engelska: Home Assistant översätter inte blueprints.

**Den följer med integrationen.** När integrationen är konfigurerad väntar den under **Inställningar → Automatiseringar och scener → Blueprints**, och **Skapa automatisering** är allt som återstår att göra. En version som ändrar blueprinten har den nya utgåvan med sig, så länge din kopia är oförändrad. En kopia som du har redigerat lämnas i fred; ta bort den och starta om för att få den nya.

## Vad den gör

- **Direktaviseringar (Live alerts)** - bara det som är nytt. En avisering per nyrapporterad händelse, i samma ögonblick som den dyker upp. Aldrig för en som redan är känd, och aldrig direkt efter en omstart. Ett tidsfönster håller det tyst på natten.
- **Sammanställning (Digest)** - allt som rapporteras just nu. Ett meddelande som listar vad som gäller just nu, närmast först, begränsat till en längd du väljer. Utlös den vid ett klockslag, när någon lämnar en zon, när valfri entitet ändrar tillstånd, eller på begäran via `automation.trigger`.
- **En uppsättning filter för båda.** Vilka poster, vilka typer av rapport och en minsta fördröjning så att en kö på en minut förblir tyst.
- **Närhet (Proximity).** Mät mot en zon, en person eller en enhetsspårare, rapportera bara det som ligger inom en radie från den och sortera sammanställningen efter det avståndet.
- **Avisera var som helst**: push via Companion App, aviseringsklockan och en hjälpare för dashboarden, text till tal, och allt annat med den vanliga åtgärdsredigeraren.
- **Anpassningsbar text.** `{{ summary }}` ger den färdiga beskrivningen på en rad; sammanställningen går själv igenom `reports`.

![Blueprinten Report Alerts: avsnitt för vad som ska rapporteras, direktaviseringar, sammanställningen, närhet, aviseringens text, push till mobilen, aviseringar, text till tal och egna åtgärder](../../../assets/docs/tomtom-blueprint.png)

## Importera den för hand

[![Öppna din Home Assistant-instans och visa dialogen för import av blueprints med en viss blueprint förifylld.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Knappen importerar i stället blueprinten direkt från GitHub. Med integrationen installerad behöver du den inte: dess kopia hamnar i `config/blueprints/automation/somansch/`, dyker upp en andra gång i listan och hålls inte uppdaterad av integrationen.
