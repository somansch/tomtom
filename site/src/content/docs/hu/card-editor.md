---
title: "A vizuális szerkesztő"
description: "A kártya vizuális szerkesztője és a CSS-változók, amelyekkel egy téma felöltöztetheti a kártyát."
---

A szerkesztő ugyanaz, mint az [Annuals kártyáé](https://github.com/somansch/annuals#custom-dashboard-card), ugyanazzal a szabadsággal: hogy mit mutat a kártya, és hogyan rajzolódik ki minden eleme - szín, betű, méret, szimbólum, háttér -, az a vizuális szerkesztőben állítható be, YAML és card-mod nélkül. Két panel van, mindkettő három csoporttal:

- **Beállítások** - *Általános, Tartalom, Lista*: mit mutat a kártya.
- **Elrendezés** - *Általános, Térkép, Lista*: hogyan rajzolódik ki. Elemenként egy összecsukható blokk - a cím, a jelvények, egy bejegyzés minden sora, a legördülő listák, a bejegyzések közötti elválasztó vonal - színnel, betűtípussal, mérettel és, ahol az elemnek van ilyenje, a szimbólumával.

Minden mezőnél egy **i** írja le, mire való, így a nagyjából 200 beállítás leírása maga a szerkesztő. A szerkesztő csak azt írja ki, ami eltér az alapértelmezéstől, ezért a teljesen a felületen beállított kártya YAML-ben is rövid marad.

![A kártyaszerkesztő: a Beállítások és az Elrendezés panel, az Elrendezés Lista lapja nyitva, egy bejegyzés minden részéhez egy blokkal](../../../assets/docs/tomtom-card-editor.png)

## CSS-változók

Az **Elrendezés** panel minden beállítása egyúttal egyéni CSS-tulajdonság is - kivéve az útvonal vonalát és a sávokat, amelyeket a kártya a térképbe rajzol -, így egy téma a szerkesztő megnyitása nélkül is felöltöztetheti a kártyát. A nevek mindenütt egyetlen sémát követnek:

```
--tomtom-<element>-<css-property>
```

Az `<element>` az a blokk, amelyben a szerkesztő megjeleníti, a `<css-property>` írásmódja pedig ugyanaz, mint a CSS-ben. A `--tomtom-row-line2-font-size` egy bejegyzés második sorának betűmérete. A kártya szerkesztőjében megadott beállítás erősebb a változónál, a változó pedig a kártya saját alapértelmezésénél.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Az elemek, és hogy melyik mely utótagokat fogadja - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Változó előtagja | Az elem | Szín | Szöveg | Háttér | Szimbólum | Méret |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kártya címe | ✓ | ✓ | | | |
| `--tomtom-sub-` | Információs sor | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Új jelölés | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | A késés jelvény | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Szöveg jelentések nélkül | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Egy élő útvonal menetideje | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Bejegyzések legördülő listája | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | A Forgalom gomb | ✓ | ✓ | | | |
| `--tomtom-planner-` | A tervező panelje | | | ✓ | | |
| `--tomtom-plan-title-` | A tervező címe | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | A tervező feliratai | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | A tervező gombjai | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | A tervezett útvonal ideje | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | A mellette lévő adatok | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Frissítés gomb | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Egy bejegyzés szimbóluma | | | | | ✓ |
| `--tomtom-row-line1-` | Távolság és fajta | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Hely | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Leírás | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chipek | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimális formátum: az összes | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimális formátum: ami új | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimális formátum: amibe a dugók kerülnek | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Új jelölés a felugró ablak listájának egy bejegyzésén | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Csoportosított jelentések a térképen | ✓ | ✓ | ✓ | | |

Önállóan: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` és `-opacity` a kártya hátteréhez; `--tomtom-divider-color`, `-width` és `-style` a bejegyzések közötti elválasztó vonalhoz; `--tomtom-highlight-background` ahhoz a bejegyzéshez, amelynek jelentésére a térképen kattintottak; valamint `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` a minimális sor részei mögötti kitöltésekhez.
