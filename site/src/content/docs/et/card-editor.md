---
title: "Visuaalne redaktor"
description: "Kaardi visuaalne redaktor ja CSS-muutujad, millega teema saab kaarti kujundada."
---

Redaktor on sama mis [Annualsi kaardil](https://github.com/somansch/annuals#custom-dashboard-card), sama vabadusega: mida kaart näitab ja kuidas iga selle element joonistatakse – värv, kiri, suurus, sümbol, taust – määratakse visuaalses redaktoris, YAML-i ega card-modi pole vaja. Kaks paneeli, kummaski kolm rühma:

- **Seaded** – *Üldine, Sisu, Loend*: mida kaart näitab.
- **Paigutus** – *Üldine, Maakaart, Loend*: kuidas see joonistatakse. Üks kokkuvolditav plokk iga elemendi kohta – pealkiri, märgid, kirje iga rida, rippmenüüd, joon kirjete vahel – värvi, kirja, suuruse ja, kus elemendil see on, sümboliga.

Igal väljal on **i**, mis seda kirjeldab, nii et selle umbes 200 seade teatmik on redaktor ise. Redaktor kirjutab ainult selle, mis vaikeväärtusest erineb, seega jääb täielikult kasutajaliideses seadistatud kaart YAML-is lühikeseks.

![Kaardi redaktor: paneelid Seaded ja Paigutus, paigutuse vahekaardil Loend on avatud üks plokk kirje iga osa kohta](../../../assets/docs/tomtom-card-editor.png)

## CSS-muutujad

Iga seade, mille teeb paneel **Paigutus**, on ka kohandatud omadus – välja arvatud marsruudijoon ja ribad, mille kaart joonistab maakaardile –, nii et teema saab kaarti kujundada, ilma et keegi redaktorit avaks. Nimed järgivad kõikjal sama skeemi:

```
--tomtom-<element>-<css-property>
```

`<element>` on plokk, mille all redaktor selle joonistab, ja `<css-property>` kirjutatakse nii, nagu CSS seda kirjutab. `--tomtom-row-line2-font-size` on kirje teise rea kirjasuurus. Kaardi redaktoris tehtud seade on muutujast ülem ja muutuja on ülem kaardi enda vaikeväärtusest.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elemendid ja järelliited, mida igaüks võtab – `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Muutuja eesliide | Element | Värv | Tekst | Taust | Sümbol | Suurus |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kaardi pealkiri | ✓ | ✓ | | | |
| `--tomtom-sub-` | Inforida | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Uue märk | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Viivituse märk | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Tekst ilma teadeteta | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Reaalajas marsruudi sõiduaeg | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Kirje rippmenüü | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Nupp Liiklus | ✓ | ✓ | | | |
| `--tomtom-planner-` | Planeerija paneel | | | ✓ | | |
| `--tomtom-plan-title-` | Planeerija pealkiri | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Planeerija pealdised | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Planeerija nupud | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Planeeritud marsruudi aeg | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Andmed selle kõrval | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Värskendusnupp | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Kirje sümbol | | | | | ✓ |
| `--tomtom-row-line1-` | Kaugus ja liik | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Koht | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Kirjeldus | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Sildid | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimaalne vorming: koguarv | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimaalne vorming: mis on uus | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimaalne vorming: mida ummikud maksavad | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Uue märgis hüpikakna loendi kirjel | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Rühmitatud teated maakaardil | ✓ | ✓ | ✓ | | |

Omaette: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` ja `-opacity` kaardi tausta jaoks; `--tomtom-divider-color`, `-width` ja `-style` kirjete vahelise joone jaoks; `--tomtom-highlight-background` kirje jaoks, mille teadet maakaardil klõpsati; ning `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` minimaalse rea osade täidete jaoks.
