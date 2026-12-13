---
title: "Den visuella redigeraren"
description: "Kortets visuella redigerare och CSS-variablerna som ett tema kan klä kortet med."
---

Redigeraren är den som [Annuals-kortet](https://github.com/somansch/annuals#custom-dashboard-card) har, med samma frihet: vad kortet visar och hur varje element i det ritas - färg, teckensnitt, storlek, symbol, bakgrund - ställs in i den visuella redigeraren, utan YAML och utan card-mod. Två paneler, var och en med tre grupper:

- **Inställningar** - *Allmänt, Innehåll, Lista*: vad kortet visar.
- **Layout** - *Allmänt, Karta, Lista*: hur det ritas. Ett hopfällbart block per element - titeln, märkena, varje rad i en post, menyerna, skiljelinjen mellan posterna - med färg, typsnitt, storlek och, där elementet har en, dess symbol.

Varje fält har ett **i** som beskriver det, så referensen för dess ungefär 200 inställningar är redigeraren själv. Redigeraren skriver bara det som skiljer sig från standard, så ett kort som är konfigurerat helt i gränssnittet förblir kort i YAML.

![Kortredigeraren: panelerna Inställningar och Layout, med fliken Lista i Layout öppen på ett block per del av en post](../../../assets/docs/tomtom-card-editor.png)

## CSS-variabler

Varje inställning i panelen **Layout** är också en CSS-variabel (custom property) - utom ruttlinjen och banden, som kortet ritar in i kartan - så ett tema kan klä kortet utan att någon öppnar redigeraren. Namnen följer ett och samma schema:

```
--tomtom-<element>-<css-property>
```

`<element>` är blocket som redigeraren visar det i, och `<css-property>` stavas så som CSS stavar det. `--tomtom-row-line2-font-size` är teckenstorleken på en posts andra rad. En inställning gjord i kortets redigerare går före variabeln, och variabeln går före kortets egen standard.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elementen, och vilka ändelser var och en tar - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Variabelprefix | Elementet | Färg | Text | Bakgrund | Symbol | Storlek |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kortets titel | ✓ | ✓ | | | |
| `--tomtom-sub-` | Inforad | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Ny-markering | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Fördröjningsmärket | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Text utan rapporter | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | En live-rutts restid | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Områdesmeny | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Knappen Trafik | ✓ | ✓ | | | |
| `--tomtom-planner-` | Planerarens panel | | | ✓ | | |
| `--tomtom-plan-title-` | Planerarens rubrik | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Planerarens etiketter | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Planerarens knappar | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Den planerade ruttens tid | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Uppgifterna bredvid den | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Uppdateringsknapp | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | En posts symbol | | | | | ✓ |
| `--tomtom-row-line1-` | Avstånd och typ | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Plats | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Beskrivning | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chips | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimalformat: totalen | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimalformat: det som är nytt | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimalformat: vad köerna kostar | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Ny-markering på en post i popupens lista | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Grupperade rapporter på kartan | ✓ | ✓ | ✓ | | |

För sig själva: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` och `-opacity` för kortets bakgrund; `--tomtom-divider-color`, `-width` och `-style` för skiljelinjen mellan posterna; `--tomtom-highlight-background` för posten vars rapport klickades på kartan; och `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` för fyllningarna bakom minimalradens delar.
