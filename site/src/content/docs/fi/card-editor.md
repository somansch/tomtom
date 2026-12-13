---
title: "Visuaalinen editori"
description: "Kortin visuaalinen editori ja CSS-muuttujat, joilla teema voi muotoilla kortin."
---

Editori on sama kuin [Annuals-kortilla](https://github.com/somansch/annuals#custom-dashboard-card), samoin vapauksin: se, mitä kortti näyttää ja miten sen jokainen elementti piirretään - väri, fontti, koko, symboli, tausta - asetetaan visuaalisessa editorissa ilman YAMLia ja card-modia. Kaksi paneelia, kummassakin kolme ryhmää:

- **Asetukset** - *Yleiset, Sisältö, Lista*: mitä kortti näyttää.
- **Asettelu** - *Yleiset, Kartta, Lista*: miten se piirretään. Yksi taitettava lohko elementtiä kohti - otsikko, merkit, kohteen jokainen rivi, pudotusvalikot, viiva kohteiden välissä - ja siinä väri, kirjasin, koko ja, jos elementillä on sellainen, sen symboli.

Jokaisessa kentässä on sitä kuvaava **i**, joten noin 200 asetuksen hakuteos on editori itse. Editori kirjoittaa vain sen, mikä poikkeaa oletuksesta, joten kokonaan käyttöliittymässä määritetty kortti pysyy YAMLissa lyhyenä.

![Kortin editori: paneelit Asetukset ja Asettelu, Asettelun välilehti Lista avattuna, yksi lohko kohteen kutakin osaa varten](../../../assets/docs/tomtom-card-editor.png)

## CSS-muuttujat

Jokainen paneelin **Asettelu** asetus on myös CSS-muuttuja - paitsi reittiviiva ja nauhat, jotka kortti piirtää karttaan - joten teema voi muotoilla kortin kenenkään avaamatta editoria. Nimet noudattavat kauttaaltaan yhtä kaavaa:

```
--tomtom-<element>-<css-property>
```

`<element>` on lohko, jossa editori sen esittää, ja `<css-property>` kirjoitetaan kuten CSS:ssä. `--tomtom-row-line2-font-size` on kohteen toisen rivin fonttikoko. Kortin editorissa tehty asetus voittaa muuttujan, ja muuttuja voittaa kortin oman oletuksen.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elementit ja niiden hyväksymät päätteet - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Muuttujan etuliite | Elementti | Väri | Teksti | Tausta | Symboli | Koko |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kortin otsikko | ✓ | ✓ | | | |
| `--tomtom-sub-` | Inforivi | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Uusi-merkki | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Viivemerkki | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Teksti ilman ilmoituksia | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Live-reitin matka-aika | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Aluevalikko | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Liikenne-painike | ✓ | ✓ | | | |
| `--tomtom-planner-` | Suunnittelijan paneeli | | | ✓ | | |
| `--tomtom-plan-title-` | Suunnittelijan otsikko | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Suunnittelijan nimikkeet | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Suunnittelijan painikkeet | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Suunnitellun reitin aika | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Tiedot sen vieressä | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Päivityspainike | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Kohteen symboli | | | | | ✓ |
| `--tomtom-row-line1-` | Etäisyys ja laji | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Paikka | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Kuvaus | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Tunnisteet | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimimuoto: kokonaismäärä | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimimuoto: mikä on uutta | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimimuoto: ruuhkien viive | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Uusi-merkki ponnahdusikkunan listan kohteessa | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Ryhmitetyt ilmoitukset kartalla | ✓ | ✓ | ✓ | | |

Omillaan: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` ja `-opacity` kortin taustalle; `--tomtom-divider-color`, `-width` ja `-style` viivalle kohteiden välissä; `--tomtom-highlight-background` kohteelle, jonka ilmoitusta napsautettiin kartalla; sekä `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` minimimuodon rivin osien takana oleville täytöille.
