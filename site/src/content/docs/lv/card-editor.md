---
title: "Vizuālais redaktors"
description: "Kartītes vizuālais redaktors un CSS mainīgie, ar kuriem tēma var noformēt kartīti."
---

Redaktors ir tas pats, kas [Annuals kartītei](https://github.com/somansch/annuals#custom-dashboard-card), ar tādu pašu brīvību: ko kartīte rāda un kā tiek zīmēts katrs tās elements – krāsa, fonts, lielums, simbols, fons –, tiek iestatīts vizuālajā redaktorā, bez YAML un bez card-mod. Divi paneļi, katrs ar trim grupām:

- **Iestatījumi** – *Vispārīgi, Saturs, Saraksts*: ko kartīte rāda.
- **Izkārtojums** – *Vispārīgi, Karte, Saraksts*: kā tas tiek zīmēts. Viens sakļaujams bloks katram elementam – virsrakstam, nozīmītēm, katrai ieraksta rindai, izvēlnēm, atdalītājam starp ierakstiem – ar krāsu, fontu, lielumu un, ja elementam tāds ir, tā simbolu.

Katram laukam ir **i**, kas to apraksta, tāpēc aptuveni 200 iestatījumu uzziņa ir pats redaktors. Redaktors ieraksta tikai to, kas atšķiras no noklusējuma, tāpēc pilnībā saskarnē iestatīta kartīte YAML formā paliek īsa.

![Kartītes redaktors: paneļi Iestatījumi un Izkārtojums, ar atvērtu izkārtojuma cilni Saraksts un vienu bloku katrai ieraksta daļai](../../../assets/docs/tomtom-card-editor.png)

## CSS mainīgie

Katrs iestatījums, ko veic panelis **Izkārtojums**, ir arī pielāgota īpašība – izņemot maršruta līniju un joslas, ko kartīte zīmē kartē –, tāpēc tēma var noformēt kartīti, nevienam neatverot redaktoru. Nosaukumiem visur ir viena shēma:

```
--tomtom-<element>-<css-property>
```

`<element>` ir bloks, kurā redaktors to zīmē, un `<css-property>` ir rakstīts tā, kā to raksta CSS. `--tomtom-row-line2-font-size` ir ieraksta otrās rindas fonta lielums. Kartītes redaktorā veikts iestatījums ir pārāks par mainīgo, un mainīgais ir pārāks par kartītes noklusējumu.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elementi un piedēkļi, ko katrs pieņem – `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Mainīgā prefikss | Elements | Krāsa | Teksts | Fons | Simbols | Lielums |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kartītes virsraksts | ✓ | ✓ | | | |
| `--tomtom-sub-` | Informācijas rinda | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Jauna atzīme | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Aizkaves nozīmīte | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Teksts bez ziņojumiem | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Dzīvā maršruta brauciena laiks | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Ierakstu izvēlne | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Poga „Satiksme” | ✓ | ✓ | | | |
| `--tomtom-planner-` | Plānotāja panelis | | | ✓ | | |
| `--tomtom-plan-title-` | Plānotāja virsraksts | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Plānotāja uzraksti | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Plānotāja pogas | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Plānotā maršruta laiks | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Dati blakus tam | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Atsvaidzināšanas poga | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Ieraksta simbols | | | | | ✓ |
| `--tomtom-row-line1-` | Attālums un veids | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Vieta | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Apraksts | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Birkas | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimālais formāts: kopskaits | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimālais formāts: kas jauns | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimālais formāts: cik laika prasa sastrēgumi | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Jauna atzīme pie ieraksta uznirstošā loga sarakstā | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Grupētie ziņojumi kartē | ✓ | ✓ | ✓ | | |

Atsevišķi: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` un `-opacity` kartītes fonam; `--tomtom-divider-color`, `-width` un `-style` atdalītājam starp ierakstiem; `--tomtom-highlight-background` ierakstam, kura ziņojums tika noklikšķināts kartē; un `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` aizpildījumiem aiz minimālās rindas daļām.
