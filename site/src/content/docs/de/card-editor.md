---
title: "Der visuelle Editor"
description: "Der visuelle Editor der Karte und die CSS-Variablen, mit denen ein Theme die Karte gestalten kann."
---

Der Editor ist derselbe, den die [Annuals-Karte](https://github.com/somansch/annuals#custom-dashboard-card) hat, mit derselben Freiheit: Was die Karte zeigt und wie jedes Element davon gezeichnet wird – Farbe, Schrift, Größe, Symbol, Hintergrund –, wird im visuellen Editor eingestellt, ohne YAML und ohne card-mod. Zwei Bereiche mit je drei Gruppen:

- **Einstellungen** – *Allgemein, Inhalt, Liste*: was die Karte zeigt.
- **Layout** – *Allgemein, Karte, Liste*: wie es gezeichnet wird. Ein einklappbarer Block je Element – der Titel, die Abzeichen, jede Zeile eines Eintrags, die Auswahlfelder, die Trennlinie zwischen den Einträgen – mit Farbe, Schriftart, Größe und, wo das Element eines hat, seinem Symbol.

Jedes Feld trägt ein **i**, das es beschreibt; das Nachschlagewerk für die rund 200 Einstellungen ist also der Editor selbst. Der Editor schreibt nur, was vom Standard abweicht, sodass eine ganz in der Oberfläche eingerichtete Karte in YAML kurz bleibt.

![Der Karteneditor: die Bereiche Einstellungen und Layout, in Layout ist der Reiter Liste offen, mit einem Block je Teil eines Eintrags](../../../assets/docs/tomtom-card-editor.png)

## CSS-Variablen

Jede Einstellung im Bereich **Layout** ist auch eine CSS-Variable – bis auf die Routenlinie und die Bänder, die die Karte in die Landkarte zeichnet –, sodass ein Theme die Karte gestalten kann, ohne dass jemand den Editor öffnet. Die Namen folgen durchgehend einem Schema:

```
--tomtom-<element>-<css-property>
```

`<element>` ist der Block, unter dem der Editor das Element führt, und `<css-property>` wird so geschrieben wie in CSS. `--tomtom-row-line2-font-size` ist die Schriftgröße der zweiten Zeile eines Eintrags. Eine Einstellung im Editor der Karte schlägt die Variable, und die Variable schlägt den Standard der Karte.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Die Elemente und welche Endungen jedes annimmt – `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Anfang der Variable | Das Element | Farbe | Text | Hintergrund | Symbol | Größe |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kartentitel | ✓ | ✓ | | | |
| `--tomtom-sub-` | Infozeile | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Neu-Markierung | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Das Verzögerungs-Abzeichen | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Text ohne Meldungen | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Die Fahrzeit einer Live-Route | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Bereichsauswahl | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Der Knopf Verkehr | ✓ | ✓ | | | |
| `--tomtom-planner-` | Die Fläche des Planers | | | ✓ | | |
| `--tomtom-plan-title-` | Der Titel des Planers | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Die Beschriftungen des Planers | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Die Knöpfe des Planers | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Die Fahrzeit der geplanten Route | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Die Angaben daneben | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Aktualisieren-Knopf | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Das Symbol eines Eintrags | | | | | ✓ |
| `--tomtom-row-line1-` | Entfernung und Art | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Ort | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Beschreibung | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chips | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimalformat: die Gesamtanzahl | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimalformat: was neu ist | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimalformat: was die Staus kosten | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Neu-Markierung an einem Eintrag in der Liste des Pop-ups | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Zusammengefasste Meldungen auf der Landkarte | ✓ | ✓ | ✓ | | |

Für sich stehen: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` und `-opacity` für den Hintergrund der Karte; `--tomtom-divider-color`, `-width` und `-style` für die Trennlinie zwischen den Einträgen; `--tomtom-highlight-background` für den Eintrag, dessen Meldung auf der Landkarte angeklickt wurde; und `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` für die Flächen hinter den Teilen der Minimalzeile.
