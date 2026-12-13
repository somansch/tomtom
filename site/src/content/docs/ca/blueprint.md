---
title: "Blueprint: Report Alerts"
description: "El blueprint inclòs: avisos al moment per a incidències noves i un resum de tot el que hi ha informat, sense YAML."
---

Un [blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) d'automatització a punt per fer servir cobreix les dues coses que la gent vol de debò, sense escriure gens de YAML. Els seus camps són en anglès: Home Assistant no tradueix els blueprints.

**Ve amb la integració.** Quan la integració està configurada, t'espera a **Configuració → Automatitzacions i escenes → Blueprints**, i **Crea automatització** és tot el que queda per fer. Una versió que canvia el blueprint porta la nova, sempre que la teva còpia no s'hagi modificat. Una còpia que has editat es deixa com està; suprimeix-la i reinicia per obtenir la nova.

## Què fa

- **Avisos al moment** (Live alerts) - només el que és nou. Una notificació per cada incidència nova, en el moment que apareix. Mai per a una de ja coneguda, ni just després d'un reinici. Una franja horària el manté en silenci a la nit.
- **Resum** (Digest) - tot el que hi ha informat ara mateix. Un missatge que enumera el que hi ha en aquest moment, primer les més properes, amb un límit de llargada que tries tu. Dispara'l a una hora del dia, quan algú surt d'una zona, amb qualsevol entitat que canviï d'estat, o a petició amb `automation.trigger`.
- **Un sol conjunt de filtres per a tots dos.** Quines entrades, quins tipus d'incidència i un retard mínim perquè un embús d'un minut no avisi.
- **Proximitat** (Proximity). Mesura respecte a una zona, una persona o un rastrejador de dispositiu, informa només del que hi ha dins d'un radi al seu voltant i ordena el resum per aquesta distància.
- **Avisos a qualsevol lloc**: push amb la Companion App, la campana de notificacions i un ajudant de panell, text a veu, i qualsevol altra cosa amb l'editor d'accions normal.
- **Text personalitzable.** `{{ summary }}` dona la descripció acabada d'una línia; el resum recorre `reports` ell mateix.

![El blueprint Report Alerts: seccions per a què s'ha d'informar, avisos al moment, el resum, la proximitat, el text de la notificació, push al mòbil, notificacions, text a veu i accions pròpies](../../../assets/docs/tomtom-blueprint.png)

## Importar-lo a mà

[![Obre la teva instància de Home Assistant i mostra el diàleg d'importació de blueprints amb un blueprint concret ja emplenat.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

El botó importa el blueprint directament de GitHub. Amb la integració instal·lada no et cal: la seva còpia va a parar a `config/blueprints/automation/somansch/`, surt una segona vegada a la llista i la integració no la manté actualitzada.
