---
title: "De visuele editor"
description: "De visuele editor van de kaart en de CSS-variabelen waarmee een thema de kaart kan aankleden."
---

De editor is dezelfde als die van de [Annuals-kaart](https://github.com/somansch/annuals#custom-dashboard-card), met dezelfde vrijheid: wat de kaart toont en hoe elk element ervan wordt getekend - kleur, lettertype, grootte, symbool, achtergrond - stel je in de visuele editor in, zonder YAML en zonder card-mod. Twee panelen, elk met drie groepen:

- **Instellingen** - *Algemeen, Inhoud, Lijst*: wat de kaart toont.
- **Lay-out** - *Algemeen, Landkaart, Lijst*: hoe het wordt getekend. Eén inklapbaar blok per element - de titel, de badges, elke regel van een item, de keuzelijsten, de scheidingslijn tussen items - met kleur, lettertype, grootte en, waar het element er een heeft, het symbool.

Elk veld heeft een **i** die het beschrijft, dus het naslagwerk voor de ongeveer 200 instellingen is de editor zelf. De editor schrijft alleen wat afwijkt van de standaard, zodat een kaart die volledig in de interface is ingesteld, in YAML kort blijft.

![De kaarteditor: de panelen Instellingen en Lay-out, met het tabblad Lijst van Lay-out geopend met één blok per deel van een item](../../../assets/docs/tomtom-card-editor.png)

## CSS-variabelen

Elke instelling van het paneel **Lay-out** is ook een custom property - behalve de routelijn en de banden, die de kaart in de landkaart tekent - zodat een thema de kaart kan aankleden zonder dat iemand de editor opent. De namen volgen overal één schema:

```
--tomtom-<element>-<css-property>
```

`<element>` is het blok waarin de editor het tekent, en `<css-property>` wordt gespeld zoals CSS het spelt. `--tomtom-row-line2-font-size` is de lettergrootte van de tweede regel van een item. Een instelling in de editor van de kaart gaat boven de variabele, en de variabele gaat boven de eigen standaard van de kaart.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

De elementen, en welke achtervoegsels elk kent - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Voorvoegsel van de variabele | Het element | Kleur | Tekst | Achtergrond | Symbool | Grootte |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kaarttitel | ✓ | ✓ | | | |
| `--tomtom-sub-` | Inforegel | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Nieuw-markering | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | De vertragingsbadge | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Tekst zonder meldingen | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | De reistijd van een live route | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Gebiedskeuzelijst | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | De knop Verkeer | ✓ | ✓ | | | |
| `--tomtom-planner-` | Het paneel van de planner | | | ✓ | | |
| `--tomtom-plan-title-` | De kop van de planner | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | De labels van de planner | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | De knoppen van de planner | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | De tijd van de geplande route | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | De gegevens ernaast | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Vernieuwknop | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Het symbool van een item | | | | | ✓ |
| `--tomtom-row-line1-` | Afstand en soort | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Plaats | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Omschrijving | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chips | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimaal formaat: het totaal | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimaal formaat: wat nieuw is | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimaal formaat: wat de files kosten | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Nieuw-markering bij een item in de lijst van de pop-up | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Gegroepeerde meldingen op de landkaart | ✓ | ✓ | ✓ | | |

Op zichzelf staan: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` en `-opacity` voor de achtergrond van de kaart; `--tomtom-divider-color`, `-width` en `-style` voor de scheidingslijn tussen items; `--tomtom-highlight-background` voor het item waarvan de melding op de landkaart is aangeklikt; en `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` voor de vullingen achter de delen van de minimale regel.
