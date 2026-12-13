---
title: "L'editor visual"
description: "L'editor visual de la targeta i les variables CSS amb què un tema pot vestir la targeta."
---

L'editor és el que té la [targeta Annuals](https://github.com/somansch/annuals#custom-dashboard-card), amb la mateixa llibertat: el que mostra la targeta i com es dibuixa cadascun dels seus elements - color, lletra, mida, símbol, fons - es defineix a l'editor visual, sense YAML ni card-mod. Dos taulers, cadascun amb tres grups:

- **Configuració** - *General, Contingut, Llista*: el que mostra la targeta.
- **Disposició** - *General, Mapa, Llista*: com es dibuixa. Un bloc plegable per element - el títol, les insígnies, cada línia d'una entrada, els desplegables, la línia entre entrades - amb color, lletra, mida i, quan l'element en té, el seu símbol.

Cada camp porta una **i** que el descriu, de manera que la referència de les seves prop de 200 opcions és l'editor mateix. L'editor només escriu el que difereix del valor per defecte, i així una targeta configurada del tot a la interfície continua sent curta en YAML.

![L'editor de la targeta: els taulers Configuració i Disposició, amb la pestanya Llista de Disposició oberta en un bloc per cada part d'una entrada](../../../assets/docs/tomtom-card-editor.png)

## Variables CSS

Cada opció del tauler **Disposició** és també una propietat personalitzada - tret de la línia de la ruta i les franges, que la targeta dibuixa dins del mapa -, de manera que un tema pot vestir la targeta sense que ningú obri l'editor. Els noms segueixen sempre un mateix esquema:

```
--tomtom-<element>-<css-property>
```

`<element>` és el bloc on el dibuixa l'editor, i `<css-property>` s'escriu tal com ho fa CSS. `--tomtom-row-line2-font-size` és la mida de lletra de la segona línia d'una entrada. Una opció definida a l'editor de la targeta passa per davant de la variable, i la variable per davant del valor per defecte de la targeta.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Els elements, i quins sufixos accepta cadascun - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Prefix de la variable | L'element | Color | Text | Fons | Símbol | Mida |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Títol de la targeta | ✓ | ✓ | | | |
| `--tomtom-sub-` | Línia d'informació | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Marca de nou | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | La insígnia de retard | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Text sense incidències | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | El temps de viatge d'una ruta en directe | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Desplegable d'entrades | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | El botó Trànsit | ✓ | ✓ | | | |
| `--tomtom-planner-` | El tauler del planificador | | | ✓ | | |
| `--tomtom-plan-title-` | L'encapçalament del planificador | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Les etiquetes del planificador | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Els botons del planificador | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | El temps de la ruta planificada | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Les dades del costat | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Botó d'actualitzar | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | El símbol d'una entrada | | | | | ✓ |
| `--tomtom-row-line1-` | Distància i tipus | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Lloc | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Descripció | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Xips | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Format mínim: el total | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Format mínim: el que és nou | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Format mínim: el que costen els embussos | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Marca de nou en una entrada de la llista de la finestra emergent | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Incidències agrupades al mapa | ✓ | ✓ | ✓ | | |

A part: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` i `-opacity` per al fons de la targeta; `--tomtom-divider-color`, `-width` i `-style` per a la línia entre entrades; `--tomtom-highlight-background` per a l'entrada la incidència de la qual s'ha clicat al mapa; i `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` per als emplenaments darrere de les parts de la línia mínima.
