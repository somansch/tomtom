---
title: "Den visuelle editor"
description: "Kortets visuelle editor og de CSS-variabler, et tema kan klæde kortet på med."
---

Editoren er den samme, som [Annuals-kortet](https://github.com/somansch/annuals#custom-dashboard-card) har, med den samme frihed: hvad kortet viser, og hvordan hvert element af det tegnes - farve, skrift, størrelse, symbol, baggrund - indstilles i den visuelle editor, ingen YAML og ingen card-mod nødvendig. To paneler, hvert med tre grupper:

- **Indstillinger** - *Generelt, Indhold, Liste*: hvad kortet viser.
- **Layout** - *Generelt, Landkort, Liste*: hvordan det tegnes. Én sammenfoldelig blok pr. element - titlen, mærkerne, hver linje i en post, rullemenuerne, skillelinjen mellem poster - med farve, skrifttype, størrelse og, hvor elementet har et, dets symbol.

Hvert felt har et **i**, der beskriver det, så opslagsværket til de omkring 200 indstillinger er selve editoren. Editoren skriver kun det, der afviger fra standarden, så et kort, der er sat op helt i brugerfladen, forbliver kort i YAML.

![Kortets editor: panelerne Indstillinger og Layout, med fanen Liste under Layout åben på én blok pr. del af en post](../../../assets/docs/tomtom-card-editor.png)

## CSS-variabler

Hver indstilling i panelet **Layout** er også en CSS-egenskab, du selv kan sætte - undtagen rutelinjen og båndene, som kortet tegner ind i landkortet - så et tema kan klæde kortet på, uden at nogen åbner editoren. Navnene følger ét skema hele vejen:

```
--tomtom-<element>-<css-property>
```

`<element>` er den blok, editoren tegner det i, og `<css-property>` staves, som CSS staver det. `--tomtom-row-line2-font-size` er skriftstørrelsen på en posts anden linje. En indstilling i kortets editor vinder over variablen, og variablen vinder over kortets egen standard.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elementerne, og hvilke endelser hvert af dem tager - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Variablens præfiks | Elementet | Farve | Tekst | Baggrund | Symbol | Størrelse |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kortets titel | ✓ | ✓ | | | |
| `--tomtom-sub-` | Infolinje | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Ny-markering | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Forsinkelsesmærket | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Tekst uden meldinger | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | En live rutes rejsetid | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Områdevælger | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Knappen Trafik | ✓ | ✓ | | | |
| `--tomtom-planner-` | Planlæggerens panel | | | ✓ | | |
| `--tomtom-plan-title-` | Planlæggerens overskrift | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Planlæggerens etiketter | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Planlæggerens knapper | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Den planlagte rutes tid | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Oplysningerne ved siden af den | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Opdateringsknap | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | En posts symbol | | | | | ✓ |
| `--tomtom-row-line1-` | Afstand og art | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Sted | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Beskrivelse | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chips | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimalformat: det samlede antal | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimalformat: hvad der er nyt | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimalformat: hvad køerne koster | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Ny-markering på en post i pop-uppets liste | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Samlede meldinger på landkortet | ✓ | ✓ | ✓ | | |

For sig selv står: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` og `-opacity` for kortets baggrund; `--tomtom-divider-color`, `-width` og `-style` for skillelinjen mellem poster; `--tomtom-highlight-background` for den post, hvis melding blev klikket på landkortet; og `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` for fladerne bag minimallinjens dele.
