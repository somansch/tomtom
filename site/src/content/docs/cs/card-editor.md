---
title: "Vizuální editor"
description: "Vizuální editor karty a proměnné CSS, kterými může kartu obléknout motiv."
---

Editor je tentýž, který má [karta Annuals](https://github.com/somansch/annuals#custom-dashboard-card), se stejnou volností: co karta ukazuje a jak se kreslí každý její prvek – barva, písmo, velikost, symbol, pozadí – se nastavuje ve vizuálním editoru, bez YAML a bez card-mod. Dva panely, každý se třemi skupinami:

- **Nastavení** – *Obecné, Obsah, Seznam*: co karta ukazuje.
- **Rozložení** – *Obecné, Mapa, Seznam*: jak se to kreslí. Jeden rozbalovací blok na prvek – název, odznaky, každý řádek položky, rozbalovací nabídky, linka mezi položkami – s barvou, písmem, velikostí a tam, kde ho prvek má, i se symbolem.

Každé pole má **i** s popisem, takže referencí pro zhruba 200 nastavení je sám editor. Editor zapisuje jen to, co se liší od výchozích hodnot, takže karta nastavená celá v rozhraní zůstává v YAML krátká.

![Editor karty: panely Nastavení a Rozložení, u Rozložení otevřená záložka Seznam s jedním blokem na každou část položky](../../../assets/docs/tomtom-card-editor.png)

## Proměnné CSS

Každé nastavení, které panel **Rozložení** provádí, je zároveň vlastní vlastností CSS – kromě čáry trasy a pásů, které karta kreslí do mapy – takže motiv může kartu obléknout, aniž by někdo otevřel editor. Názvy se řídí jednotným schématem:

```
--tomtom-<element>-<css-property>
```

`<element>` je blok, ve kterém ho editor kreslí, a `<css-property>` se píše tak, jak ho píše CSS. `--tomtom-row-line2-font-size` je velikost písma druhého řádku položky. Nastavení provedené v editoru karty má přednost před proměnnou a proměnná má přednost před výchozí hodnotou karty.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Prvky a přípony, které každý z nich přijímá – `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Předpona proměnné | Prvek | Barva | Text | Pozadí | Symbol | Velikost |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Název karty | ✓ | ✓ | | | |
| `--tomtom-sub-` | Informační řádek | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Značka Nové | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Odznak zdržení | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Text bez hlášení | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Doba jízdy živé trasy | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Rozbalovací nabídka záznamů | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Tlačítko Provoz | ✓ | ✓ | | | |
| `--tomtom-planner-` | Panel plánovače | | | ✓ | | |
| `--tomtom-plan-title-` | Nadpis plánovače | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Popisky plánovače | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Tlačítka plánovače | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Čas naplánované trasy | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Údaje vedle něj | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Tlačítko obnovení | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Symbol položky | | | | | ✓ |
| `--tomtom-row-line1-` | Vzdálenost a druh | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Místo | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Popis | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Štítky | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimální formát: celkový počet | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimální formát: co je nové | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimální formát: kolik stojí zácpy | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Značka Nové u položky v seznamu vyskakovacího okna | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Seskupená hlášení na mapě | ✓ | ✓ | ✓ | | |

Samostatně stojí: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` a `-opacity` pro pozadí karty; `--tomtom-divider-color`, `-width` a `-style` pro linku mezi položkami; `--tomtom-highlight-background` pro položku, na jejíž hlášení se kliklo na mapě; a `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` pro výplně za částmi minimálního řádku.
