---
title: "Editorul vizual"
description: "Editorul vizual al cardului și variabilele CSS cu care o temă poate stiliza cardul."
---

Editorul este cel al [cardului Annuals](https://github.com/somansch/annuals#custom-dashboard-card), cu aceeași libertate: ce arată cardul și cum este desenat fiecare element al lui - culoare, font, dimensiune, simbol, fundal - se setează în editorul vizual, fără YAML și fără card-mod. Două panouri, fiecare cu trei grupuri:

- **Setări** - *General, Conținut, Listă*: ce arată cardul.
- **Aspect** - *General, Hartă, Listă*: cum este desenat. Câte un bloc pliabil pentru fiecare element - titlul, insignele, fiecare linie a unei intrări, listele derulante, linia dintre intrări - cu culoare, font, dimensiune și, acolo unde elementul are unul, simbolul lui.

Fiecare câmp are un **i** care îl descrie, deci referința pentru cele aproximativ 200 de setări este editorul însuși. Editorul scrie doar ce diferă de valoarea implicită, astfel că un card configurat în întregime în interfață rămâne scurt în YAML.

![Editorul cardului: panourile Setări și Aspect, cu fila Listă din Aspect deschisă, cu câte un bloc pentru fiecare parte a unei intrări](../../../assets/docs/tomtom-card-editor.png)

## Variabile CSS

Fiecare setare făcută în panoul **Aspect** este și o proprietate personalizată - cu excepția liniei rutei și a benzilor, pe care cardul le desenează în hartă - astfel încât o temă poate stiliza cardul fără ca cineva să deschidă editorul. Numele urmează peste tot aceeași schemă:

```
--tomtom-<element>-<css-property>
```

`<element>` este blocul în care îl desenează editorul, iar `<css-property>` este scris așa cum îl scrie CSS. `--tomtom-row-line2-font-size` este dimensiunea fontului celei de-a doua linii a unei intrări. O setare făcută în editorul cardului are prioritate față de variabilă, iar variabila față de valoarea implicită proprie a cardului.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elementele și sufixele pe care le acceptă fiecare - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Prefixul variabilei | Elementul | Culoare | Text | Fundal | Simbol | Dimensiune |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Titlul cardului | ✓ | ✓ | | | |
| `--tomtom-sub-` | Linia de informații | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Marcajul Nou | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Insigna de întârziere | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Text fără rapoarte | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Timpul de călătorie al unei rute live | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Lista derulantă a intrărilor | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Butonul Trafic | ✓ | ✓ | | | |
| `--tomtom-planner-` | Panoul planificatorului | | | ✓ | | |
| `--tomtom-plan-title-` | Titlul planificatorului | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Etichetele planificatorului | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Butoanele planificatorului | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Timpul rutei planificate | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Datele de lângă el | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Butonul de reîmprospătare | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Simbolul unei intrări | | | | | ✓ |
| `--tomtom-row-line1-` | Distanță și tip | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Loc | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Descriere | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chip-uri | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Formatul minimal: totalul | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Formatul minimal: ce este nou | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Formatul minimal: cât costă blocajele | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Marcajul Nou pe o intrare din lista pop-up-ului | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Rapoarte grupate pe hartă | ✓ | ✓ | ✓ | | |

De sine stătătoare: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` și `-opacity` pentru fundalul cardului; `--tomtom-divider-color`, `-width` și `-style` pentru linia dintre intrări; `--tomtom-highlight-background` pentru intrarea al cărei raport a fost apăsat pe hartă; și `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` pentru umplerile din spatele părților liniei minimale.
