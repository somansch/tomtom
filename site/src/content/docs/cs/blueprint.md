---
title: "Šablona: Report Alerts"
description: "Dodávaná šablona (blueprint): živá upozornění na nová hlášení a přehled všeho, co je hlášeno, bez YAML."
---

[Šablona (blueprint)](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) automatizace připravená k použití pokrývá obě věci, které lidé skutečně chtějí, aniž byste psali YAML. Její pole jsou v angličtině: Home Assistant šablony nepřekládá.

**Dodává se s integrací.** Jakmile je integrace nastavená, čeká pod **Nastavení → Automatizace a scény → Šablony** a zbývá už jen **Vytvořit automatizaci**. Vydání, které šablonu mění, přinese novou verzi s sebou, pokud je vaše kopie beze změn. Kopie, kterou jste upravili, zůstane nedotčená; chcete-li novou, smažte ji a restartujte.

## Co umí

- **Živá upozornění** – jen to, co je nové. Jedno oznámení na každou nově nahlášenou událost, v okamžiku, kdy se objeví. Nikdy pro už známou a nikdy hned po restartu. Časové okno zajistí klid v noci.
- **Přehled** – vše, co je právě hlášeno. Jedna zpráva s výčtem toho, co právě platí, od nejbližšího, omezená na délku podle vaší volby. Spusťte ji v určitou denní dobu, když někdo opustí zónu, při změně stavu libovolné entity nebo na vyžádání přes `automation.trigger`.
- **Jedna sada filtrů pro obojí.** Které záznamy, které druhy hlášení a minimální zdržení, aby minutová zácpa zůstala potichu.
- **Blízkost.** Měřte vůči zóně, osobě nebo sledovači zařízení, hlaste jen to, co leží v okruhu kolem nich, a řaďte přehled podle této vzdálenosti.
- **Oznámení kamkoli**: push přes Companion App, zvonek s oznámeními a pomocník pro dashboard, převod textu na řeč a cokoli dalšího v běžném editoru akcí.
- **Upravitelný text.** `{{ summary }}` dává hotový jednořádkový popis; přehled prochází `reports` sám.

![Šablona Report Alerts: oddíly pro to, co hlásit, živá upozornění, přehled, blízkost, text oznámení, push na mobil, oznámení, převod textu na řeč a vlastní akce](../../../assets/docs/tomtom-blueprint.png)

## Ruční import

[![Otevřete svou instanci Home Assistantu a zobrazte dialog importu šablony s předvyplněnou šablonou.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Tlačítko místo toho importuje šablonu přímo z GitHubu. S nainstalovanou integrací ho nepotřebujete: jeho kopie skončí v `config/blueprints/automation/somansch/`, v seznamu se objeví podruhé a integrace ji neudržuje aktuální.
