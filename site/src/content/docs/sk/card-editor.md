---
title: "Vizuálny editor"
description: "Vizuálny editor karty a premenné CSS, ktorými môže kartu obliecť motív."
---

Editor je ten istý, aký má [karta Annuals](https://github.com/somansch/annuals#custom-dashboard-card), s rovnakou voľnosťou: čo karta ukazuje a ako sa kreslí každý jej prvok - farba, písmo, veľkosť, symbol, pozadie - sa nastavuje vo vizuálnom editore, bez YAML a bez card-mod. Dva panely, každý s tromi skupinami:

- **Nastavenia** - *Všeobecné, Obsah, Zoznam*: čo karta ukazuje.
- **Rozloženie** - *Všeobecné, Mapa, Zoznam*: ako sa kreslí. Jeden zbaliteľný blok na prvok - názov, odznaky, každý riadok položky, rozbaľovacie zoznamy, oddeľovač medzi položkami - s farbou, písmom, veľkosťou a tam, kde ho prvok má, jeho symbolom.

Každé pole má **i**, ktoré ho opisuje, takže referenciou k jeho približne 200 nastaveniam je samotný editor. Editor zapisuje len to, čo sa líši od predvolenej hodnoty, takže karta nastavená celá v rozhraní zostane v YAML krátka.

![Editor karty: panely Nastavenia a Rozloženie, so záložkou Zoznam v Rozložení otvorenou na jednom bloku pre každú časť položky](../../../assets/docs/tomtom-card-editor.png)

## Premenné CSS

Každé nastavenie z panela **Rozloženie** je zároveň vlastnou vlastnosťou CSS - okrem čiary trasy a pásov, ktoré karta kreslí do mapy - takže motív môže kartu obliecť bez toho, aby niekto otvoril editor. Názvy sa všade riadia jednou schémou:

```
--tomtom-<element>-<css-property>
```

`<element>` je blok, v ktorom ho editor kreslí, a `<css-property>` sa píše tak, ako ho píše CSS. `--tomtom-row-line2-font-size` je veľkosť písma druhého riadku položky. Nastavenie v editore karty má prednosť pred premennou a premenná pred vlastnou predvolenou hodnotou karty.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Prvky a prípony, ktoré každý z nich prijíma - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Predpona premennej | Prvok | Farba | Text | Pozadie | Symbol | Veľkosť |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Názov karty | ✓ | ✓ | | | |
| `--tomtom-sub-` | Informačný riadok | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Značka Nové | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Odznak zdržania | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Text bez hlásení | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Čas jazdy živej trasy | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Výber oblasti | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Tlačidlo Premávka | ✓ | ✓ | | | |
| `--tomtom-planner-` | Panel plánovača | | | ✓ | | |
| `--tomtom-plan-title-` | Nadpis plánovača | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Popisy plánovača | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Tlačidlá plánovača | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Čas naplánovanej trasy | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Údaje vedľa neho | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Tlačidlo obnovenia | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Symbol položky | | | | | ✓ |
| `--tomtom-row-line1-` | Vzdialenosť a druh | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Miesto | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Popis | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Čipy | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimálny formát: celkový počet | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimálny formát: čo je nové | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimálny formát: čo stoja zápchy | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Značka Nové pri položke v zozname vyskakovacieho okna | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Zoskupené hlásenia na mape | ✓ | ✓ | ✓ | | |

Samostatne: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` a `-opacity` pre pozadie karty; `--tomtom-divider-color`, `-width` a `-style` pre oddeľovač medzi položkami; `--tomtom-highlight-background` pre položku, na ktorej hlásenie sa kliklo na mape; a `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` pre výplne za časťami minimálneho riadku.
