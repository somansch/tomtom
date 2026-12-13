---
title: "Brėžinys: Report Alerts"
description: "Kartu pateikiamas brėžinys: tiesioginiai įspėjimai apie naujus pranešimus ir visko, kas pranešta, santrauka, be YAML."
---

Paruoštas naudoti automatizavimo [brėžinys](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) apima abu dalykus, kurių žmonės iš tikrųjų nori, ir nereikia rašyti jokio YAML. Jo laukai yra anglų kalba: Home Assistant brėžinių neverčia.

**Jis pateikiamas kartu su integracija.** Nustačius integraciją, jis jau laukia skiltyje **Nustatymai → Automatizacijos ir scenos → Brėžiniai**, ir belieka spustelėti **Sukurti automatizaciją**. Leidimas, kuris keičia brėžinį, atsineša naują jo versiją, jei jūsų kopija nepakeista. Jūsų redaguota kopija paliekama ramybėje; ištrinkite ją ir paleiskite iš naujo, kad gautumėte naują.

## Ką jis daro

- **Tiesioginiai įspėjimai** (Live alerts) – tik tai, kas nauja. Po vieną įspėjimą apie kiekvieną naujai praneštą įvykį, vos jam atsiradus. Niekada dėl jau žinomo ir niekada iškart po paleidimo iš naujo. Laiko langas užtikrina tylą naktį.
- **Santrauka** (Digest) – viskas, kas šiuo metu pranešta. Viena žinutė, išvardijanti, kas yra dabar, pradedant artimiausiais, ne ilgesnė, nei pasirinkote. Ją galima paleisti tam tikru paros metu, kai kas nors palieka zoną, pasikeitus bet kurio subjekto būsenai arba pagal poreikį per `automation.trigger`.
- **Vienas filtrų rinkinys abiem.** Kurie įrašai, kurios pranešimų rūšys ir mažiausias vėlavimas, kad minutės spūstis liktų nutylėta.
- **Artumas** (Proximity). Matuokite nuo zonos, asmens arba įrenginio seklio, praneškite tik apie tai, kas yra nurodytu spinduliu aplink, ir rikiuokite santrauką pagal tą atstumą.
- **Įspėjimai bet kur**: tiesioginiai pranešimai per Companion App, pranešimų varpelis ir prietaisų skydelio pagalbininkas, teksto vertimas kalba ir visa kita įprastu veiksmų redaktoriumi.
- **Pritaikomas tekstas.** `{{ summary }}` pateikia paruoštą vienos eilutės aprašymą; santrauka pati pereina per `reports`.

![Brėžinys Report Alerts: skiltys, apie ką pranešti, tiesioginiai įspėjimai, santrauka, artumas, įspėjimo tekstas, tiesioginiai pranešimai į telefoną, pranešimai, teksto vertimas kalba ir pasirinktiniai veiksmai](../../../assets/docs/tomtom-blueprint.png)

## Importavimas rankiniu būdu

[![Atidaryti savo Home Assistant ir parodyti brėžinio importavimo dialogą su iš anksto įrašytu brėžiniu.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Mygtukas importuoja brėžinį tiesiai iš GitHub. Įdiegus integraciją jo nereikia: jo kopija patenka į `config/blueprints/automation/somansch/`, sąraše atsiranda antrą kartą, ir integracija jos neatnaujina.
