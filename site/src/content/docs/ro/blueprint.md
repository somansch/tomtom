---
title: "Șablon: Report Alerts"
description: "Șablonul inclus: alerte live pentru rapoarte noi și un rezumat a tot ce este raportat, fără YAML."
---

Un [șablon](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) (blueprint) de automatizare gata de folosit acoperă ambele lucruri pe care oamenii le vor de fapt, fără să scrii vreun YAML. Câmpurile lui sunt în engleză: Home Assistant nu traduce șabloanele.

**Vine cu integrarea.** După ce integrarea este configurată, te așteaptă în **Configurare → Automatizări și scene → Șabloane**, iar **Creează o automatizare** este tot ce mai rămâne de făcut. O versiune care schimbă șablonul aduce cu ea noua variantă, cât timp copia ta este nemodificată. O copie pe care ai editat-o este lăsată în pace; șterge-o și repornește pentru a o primi pe cea nouă.

## Ce face

- **Alerte live (Live alerts)** - doar ce este nou. Câte o notificare pentru fiecare incident nou raportat, în clipa în care apare. Niciodată pentru unul deja cunoscut și niciodată imediat după o repornire. O fereastră de timp îl ține liniștit noaptea.
- **Rezumat (Digest)** - tot ce este raportat în prezent. Un singur mesaj care listează ce este valabil chiar acum, cele mai apropiate primele, limitat la o lungime aleasă de tine. Declanșează-l la o oră din zi, când cineva părăsește o zonă, la schimbarea stării oricărei entități sau la cerere prin `automation.trigger`.
- **Un singur set de filtre pentru ambele.** Care intrări, care tipuri de raport și o întârziere minimă, astfel încât un ambuteiaj de un minut să treacă în liniște.
- **Proximitate (Proximity).** Măsoară față de o zonă, o persoană sau un tracker de dispozitiv, raportează doar ce se află într-o rază în jurul ei și sortează rezumatul după acea distanță.
- **Notifică oriunde**: push prin Companion App, clopoțelul de notificări și un element ajutător de dashboard, text-to-speech și orice altceva cu editorul obișnuit de acțiuni.
- **Text personalizabil.** `{{ summary }}` dă descrierea finită pe o singură linie; rezumatul parcurge el însuși `reports`.

![Șablonul Report Alerts: secțiuni pentru ce să fie raportat, alerte live, rezumat, proximitate, textul notificării, push pe mobil, notificări, text-to-speech și acțiuni personalizate](../../../assets/docs/tomtom-blueprint.png)

## Importul manual

[![Deschide instanța ta Home Assistant și afișează dialogul de import al șabloanelor cu un anumit șablon precompletat.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Butonul importă în schimb șablonul direct de pe GitHub. Cu integrarea instalată nu ai nevoie de el: copia lui ajunge în `config/blueprints/automation/somansch/`, apare a doua oară în listă și nu este ținută la zi de integrare.
