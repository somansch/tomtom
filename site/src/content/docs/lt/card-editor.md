---
title: "Vizualusis redaktorius"
description: "Kortelės vizualusis redaktorius ir CSS kintamieji, kuriais kortelę gali apipavidalinti tema."
---

Redaktorius yra toks pat, kokį turi [Annuals kortelė](https://github.com/somansch/annuals#custom-dashboard-card), su ta pačia laisve: ką kortelė rodo ir kaip piešiamas kiekvienas jos elementas – spalva, šriftas, dydis, simbolis, fonas – nustatoma vizualiajame redaktoriuje, nereikia nei YAML, nei card-mod. Du skydeliai, kiekvienas su trimis grupėmis:

- **Nustatymai** – *Bendra, Turinys, Sąrašas*: ką kortelė rodo.
- **Išdėstymas** – *Bendra, Žemėlapis, Sąrašas*: kaip tai piešiama. Po vieną suskleidžiamą bloką kiekvienam elementui – pavadinimui, ženkliukams, kiekvienai įrašo eilutei, išskleidžiamiesiems sąrašams, skirtukui tarp įrašų – su spalva, šriftu, dydžiu ir, jei elementas jį turi, simboliu.

Prie kiekvieno lauko yra jį aprašantis **i**, todėl maždaug 200 nustatymų žinynas yra pats redaktorius. Redaktorius įrašo tik tai, kas skiriasi nuo numatytųjų reikšmių, todėl vien sąsajoje nustatytos kortelės YAML lieka trumpas.

![Kortelės redaktorius: skydeliai Nustatymai ir Išdėstymas, atvertas skilties Išdėstymas skirtukas Sąrašas su atskiru bloku kiekvienai įrašo daliai](../../../assets/docs/tomtom-card-editor.png)

## CSS kintamieji

Kiekvienas nustatymas skydelyje **Išdėstymas** yra ir pasirinktinė savybė – išskyrus maršruto liniją ir juostas, kurias kortelė piešia į žemėlapį – todėl tema gali apipavidalinti kortelę niekam neatveriant redaktoriaus. Visi pavadinimai sudaromi pagal vieną schemą:

```
--tomtom-<element>-<css-property>
```

`<element>` yra blokas, kuriame jį rodo redaktorius, o `<css-property>` rašoma taip, kaip ją rašo CSS. `--tomtom-row-line2-font-size` yra įrašo antros eilutės šrifto dydis. Kortelės redaktoriuje atliktas nustatymas viršesnis už kintamąjį, o kintamasis – už kortelės numatytąją reikšmę.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elementai ir kokias galūnes kiekvienas priima – `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Kintamojo priešdėlis | Elementas | Spalva | Tekstas | Fonas | Simbolis | Dydis |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kortelės pavadinimas | ✓ | ✓ | | | |
| `--tomtom-sub-` | Informacinė eilutė | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Naujumo žyma | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Vėlavimo ženkliukas | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Tekstas be pranešimų | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Gyvo maršruto kelionės laikas | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Įrašų išskleidžiamasis sąrašas | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Mygtukas „Eismas“ | ✓ | ✓ | | | |
| `--tomtom-planner-` | Planuoklio skydelis | | | ✓ | | |
| `--tomtom-plan-title-` | Planuoklio antraštė | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Planuoklio užrašai | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Planuoklio mygtukai | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Suplanuoto maršruto laikas | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Duomenys šalia jo | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Atnaujinimo mygtukas | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Įrašo simbolis | | | | | ✓ |
| `--tomtom-row-line1-` | Atstumas ir rūšis | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Vieta | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Aprašymas | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Žymelės | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimalus formatas: bendras skaičius | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimalus formatas: kas nauja | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimalus formatas: kiek kainuoja spūstys | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Naujumo žyma prie iškylančiojo lango sąrašo įrašo | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Sugrupuoti pranešimai žemėlapyje | ✓ | ✓ | ✓ | | |

Atskirai: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` ir `-opacity` kortelės fonui; `--tomtom-divider-color`, `-width` ir `-style` skirtukui tarp įrašų; `--tomtom-highlight-background` įrašui, kurio pranešimas spustelėtas žemėlapyje; ir `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` minimalios eilutės dalių užpildams.
