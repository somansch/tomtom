---
title: "Edytor wizualny"
description: "Edytor wizualny karty i zmienne CSS, którymi motyw może nadać karcie wygląd."
---

Edytor jest taki jak w [karcie Annuals](https://github.com/somansch/annuals#custom-dashboard-card), z tą samą swobodą: to, co karta pokazuje i jak rysowany jest każdy jej element – kolor, czcionka, rozmiar, symbol, tło – ustawia się w edytorze wizualnym, bez YAML i bez card-mod. Dwa panele, każdy z trzema grupami:

- **Ustawienia** – *Ogólne, Treść, Lista*: co karta pokazuje.
- **Układ** – *Ogólne, Mapa, Lista*: jak jest rysowana. Jeden zwijany blok na element – tytuł, odznaki, każdy wiersz wpisu, listy rozwijane, linia między wpisami – z kolorem, krojem pisma, rozmiarem i, tam gdzie element go ma, symbolem.

Każde pole ma **i**, które je opisuje, więc opisem jego około 200 ustawień jest sam edytor. Edytor zapisuje tylko to, co różni się od wartości domyślnej, więc karta skonfigurowana w całości w interfejsie pozostaje w YAML krótka.

![Edytor karty: panele Ustawienia i Układ, z otwartą kartą Lista w Układzie i po jednym bloku na każdą część wpisu](../../../assets/docs/tomtom-card-editor.png)

## Zmienne CSS

Każde ustawienie panelu **Układ** jest też własną właściwością CSS – oprócz linii trasy i pasm, które karta rysuje na mapie – więc motyw może nadać karcie wygląd bez otwierania edytora. Nazwy wszędzie trzymają się jednego schematu:

```
--tomtom-<element>-<css-property>
```

`<element>` to blok, w którym edytor go umieszcza, a `<css-property>` pisze się tak, jak w CSS. `--tomtom-row-line2-font-size` to rozmiar czcionki drugiego wiersza wpisu. Ustawienie w edytorze karty ma pierwszeństwo przed zmienną, a zmienna przed własną wartością domyślną karty.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elementy i przyrostki, które każdy przyjmuje – `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Przedrostek zmiennej | Element | Kolor | Tekst | Tło | Symbol | Rozmiar |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Tytuł karty | ✓ | ✓ | | | |
| `--tomtom-sub-` | Wiersz informacyjny | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Znacznik nowości | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Odznaka opóźnienia | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Tekst bez zgłoszeń | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Czas przejazdu trasy na żywo | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Lista rozwijana wpisów | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Przycisk Ruch | ✓ | ✓ | | | |
| `--tomtom-planner-` | Panel planera | | | ✓ | | |
| `--tomtom-plan-title-` | Nagłówek planera | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Etykiety planera | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Przyciski planera | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Czas zaplanowanej trasy | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Dane obok niego | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Przycisk odświeżania | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Symbol wpisu | | | | | ✓ |
| `--tomtom-row-line1-` | Odległość i rodzaj | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Miejsce | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Opis | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chipy | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Format minimalny: suma | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Format minimalny: co jest nowe | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Format minimalny: ile kosztują korki | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Znacznik nowości przy wpisie na liście okienka | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Zgrupowane zgłoszenia na mapie | ✓ | ✓ | ✓ | | |

Osobno: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` i `-opacity` dla tła karty; `--tomtom-divider-color`, `-width` i `-style` dla linii między wpisami; `--tomtom-highlight-background` dla wpisu, którego zgłoszenie kliknięto na mapie; oraz `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` dla wypełnień za częściami wiersza formatu minimalnego.
