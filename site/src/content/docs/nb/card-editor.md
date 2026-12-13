---
title: "Den visuelle editoren"
description: "Kortets visuelle editor og CSS-variablene et tema kan forme kortet med."
---

Editoren er den samme som [Annuals-kortet](https://github.com/somansch/annuals#custom-dashboard-card) har, med den samme friheten: hva kortet viser, og hvordan hvert element i det tegnes – farge, skrift, størrelse, symbol, bakgrunn – stilles inn i den visuelle editoren, uten YAML og uten card-mod. To paneler, hvert med tre grupper:

- **Innstillinger** – *Generelt, Innhold, Liste*: hva kortet viser.
- **Layout** – *Generelt, Kart, Liste*: hvordan det tegnes. Én sammenleggbar blokk per element – tittelen, merkene, hver linje i en oppføring, nedtrekksmenyene, skillelinjen mellom oppføringer – med farge, skrifttype, størrelse og, der elementet har et, symbolet.

Hvert felt har en **i** som beskriver det, så oppslagsverket for de omtrent 200 innstillingene er selve editoren. Editoren skriver bare det som avviker fra standarden, så et kort som er satt opp helt i grensesnittet, forblir kort i YAML.

![Korteditoren: panelene Innstillinger og Layout, med fanen Liste i Layout åpen på én blokk per del av en oppføring](../../../assets/docs/tomtom-card-editor.png)

## CSS-variabler

Hver innstilling i panelet **Layout** er også en egendefinert egenskap – unntatt rutelinjen og båndene, som kortet tegner inn i kartet – så et tema kan forme kortet uten at noen åpner editoren. Navnene følger ett og samme mønster:

```
--tomtom-<element>-<css-property>
```

`<element>` er blokken editoren tegner det i, og `<css-property>` skrives slik CSS skriver det. `--tomtom-row-line2-font-size` er skriftstørrelsen på en oppførings andre linje. En innstilling gjort i kortets editor går foran variabelen, og variabelen går foran kortets egen standard.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elementene, og hvilke endelser hvert av dem tar – `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Variabelprefiks | Elementet | Farge | Tekst | Bakgrunn | Symbol | Størrelse |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Korttittel | ✓ | ✓ | | | |
| `--tomtom-sub-` | Infolinje | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Ny-markering | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Forsinkelsesmerket | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Tekst uten meldinger | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Reisetiden til en liverute | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Oppføringsmenyen | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Trafikk-knappen | ✓ | ✓ | | | |
| `--tomtom-planner-` | Planleggerens panel | | | ✓ | | |
| `--tomtom-plan-title-` | Planleggerens overskrift | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Planleggerens etiketter | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Planleggerens knapper | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Den planlagte rutens tid | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Faktaene ved siden av den | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Oppdateringsknapp | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Symbolet til en oppføring | | | | | ✓ |
| `--tomtom-row-line1-` | Avstand og type | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Sted | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Beskrivelse | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Brikker | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimalformat: totalen | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimalformat: det som er nytt | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimalformat: hva køene koster | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Ny-markering på en oppføring i popupens liste | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Grupperte meldinger på kartet | ✓ | ✓ | ✓ | | |

Frittstående: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` og `-opacity` for kortets bakgrunn; `--tomtom-divider-color`, `-width` og `-style` for skillelinjen mellom oppføringer; `--tomtom-highlight-background` for oppføringen hvis melding ble klikket på kartet; og `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` for fyllet bak delene av minimallinjen.
