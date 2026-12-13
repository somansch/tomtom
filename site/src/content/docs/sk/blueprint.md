---
title: "Blueprint: Report Alerts"
description: "Dodávaný blueprint: živé upozornenia na nové hlásenia a súhrn všetkého nahláseného, bez YAML."
---

Hotový automatizačný [blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) pokrýva obe veci, ktoré ľudia naozaj chcú, bez písania YAML. Jeho polia sú v angličtine: Home Assistant blueprinty neprekladá.

**Je súčasťou integrácie.** Po nastavení integrácie čaká v **Nastavenia → Automatizácie a scény → Plány** a **Vytvoriť automatizáciu** je všetko, čo ešte treba urobiť. Vydanie, ktoré blueprint mení, prinesie novú verziu so sebou, pokiaľ je vaša kópia nezmenená. Kópia, ktorú ste upravili, zostane nedotknutá; ak chcete novú, odstráňte ju a reštartujte.

## Čo robí

- **Živé upozornenia (Live alerts)** - len to, čo je nové. Jedno oznámenie na každú novo nahlásenú udalosť, vo chvíli, keď sa objaví. Nikdy pre už známu a nikdy hneď po reštarte. Časové okno zaistí v noci pokoj.
- **Súhrn (Digest)** - všetko, čo je práve nahlásené. Jedna správa so zoznamom toho, čo práve trvá, najbližšie najprv, obmedzená na dĺžku podľa vášho výberu. Spustite ho v určitý čas, keď niekto opustí zónu, pri zmene stavu ľubovoľnej entity alebo na požiadanie cez `automation.trigger`.
- **Jedna sada filtrov pre oboje.** Ktoré záznamy, ktoré druhy hlásení a minimálne zdržanie, aby minútová zápcha zostala ticho.
- **Blízkosť (Proximity).** Merajte voči zóne, osobe alebo sledovaču zariadenia, hláste len to, čo je v polomere okolo nich, a zoraďte súhrn podľa tejto vzdialenosti.
- **Oznámenie kdekoľvek**: push cez Companion App, zvonček oznámení a pomocník pre panel, prevod textu na reč a čokoľvek iné cez bežný editor akcií.
- **Prispôsobiteľný text.** `{{ summary }}` dá hotový jednoriadkový popis; súhrn sám prechádza cez `reports`.

![Blueprint Report Alerts: sekcie pre to, čo sa má hlásiť, živé upozornenia, súhrn, blízkosť, text oznámenia, mobilný push, oznámenia, prevod textu na reč a vlastné akcie](../../../assets/docs/tomtom-blueprint.png)

## Ručný import

[![Otvorte svoju inštanciu Home Assistant a zobrazte dialóg importu blueprintu s predvyplneným blueprintom.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Tlačidlo namiesto toho importuje blueprint priamo z GitHubu. S nainštalovanou integráciou ho nepotrebujete: jeho kópia skončí v `config/blueprints/automation/somansch/`, zobrazí sa v zozname druhýkrát a integrácia ju neudržiava aktuálnu.
