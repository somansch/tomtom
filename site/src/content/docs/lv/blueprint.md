---
title: "Projekts (blueprint): Report Alerts"
description: "Komplektā iekļautais projekts: tūlītēji brīdinājumi par jauniem ziņojumiem un apkopojums par visu ziņoto, bez YAML."
---

Lietošanai gatavs automatizācijas [projekts (blueprint)](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) aptver abas lietas, ko cilvēki patiešām vēlas, bez YAML rakstīšanas. Tā lauki ir angļu valodā: Home Assistant projektus netulko.

**Tas nāk līdzi integrācijai.** Kad integrācija ir iestatīta, tas gaida sadaļā **Konfigurācija → Automatizācijas un ainas → Projekti**, un **Izveidot automatizāciju** ir viss, kas vēl jādara. Laidiens, kas maina projektu, atnes līdzi jauno versiju, kamēr tava kopija nav mainīta. Kopija, ko esi rediģējis, netiek aiztikta; izdzēs to un restartē, lai saņemtu jauno.

## Ko tas dara

- **Tūlītēji brīdinājumi (Live alerts)** – tikai jaunais. Viens paziņojums par katru jaunu negadījumu brīdī, kad tas parādās. Nekad par jau zināmu un nekad uzreiz pēc restartēšanas. Laika logs tos naktī apklusina.
- **Apkopojums (Digest)** – viss pašlaik ziņotais. Viena ziņa, kas uzskaita, kas ir spēkā pašlaik, tuvākie vispirms, ar garumu, ko izvēlies tu. Palaid to noteiktā laikā, kad kāds atstāj zonu, no jebkuras entītijas stāvokļa maiņas vai pēc pieprasījuma ar `automation.trigger`.
- **Viens filtru komplekts abiem.** Kuri ieraksti, kuri ziņojumu veidi un minimālā aizkave, lai minūti garš sastrēgums netraucē.
- **Tuvums (Proximity).** Mēri attālumu līdz zonai, personai vai ierīces izsekotājam, ziņo tikai par to, kas ir rādiusā ap to, un kārto apkopojumu pēc šī attāluma.
- **Paziņo jebkur**: pašpiegādes paziņojumi ar Companion App, paziņojumu zvans un infopaneļa palīgs, teksta pārvēršana runā un viss pārējais ar parasto darbību redaktoru.
- **Pielāgojams teksts.** `{{ summary }}` dod gatavu vienas rindas aprakstu; apkopojums pats iziet cauri `reports`.

![Projekts Report Alerts: sadaļas par to, ko ziņot, tūlītējiem brīdinājumiem, apkopojumu, tuvumu, paziņojuma tekstu, pašpiegādes paziņojumiem tālrunī, paziņojumiem, teksta pārvēršanu runā un pielāgotām darbībām](../../../assets/docs/tomtom-blueprint.png)

## Manuāla importēšana

[![Atver savu Home Assistant instanci un rādi projekta importēšanas dialogu ar jau aizpildītu konkrētu projektu.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Šī poga projektu importē tieši no GitHub. Ja integrācija ir instalēta, tā nav vajadzīga: tās kopija nonāk mapē `config/blueprints/automation/somansch/`, sarakstā parādās otrreiz, un integrācija to neuztur aktuālu.
