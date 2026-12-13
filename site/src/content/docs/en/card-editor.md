---
title: "The visual editor"
description: "The card's visual editor and the CSS variables a theme can dress the card with."
---

The editor is the one the [Annuals card](https://github.com/somansch/annuals#custom-dashboard-card) has, with the same freedom: what the card shows and how every element of it is drawn - colour, font, size, symbol, background - is set in the visual editor, no YAML and no card-mod required. Two panels, each with three groups:

- **Settings** - *General, Content, List*: what the card shows.
- **Layout** - *General, Map, List*: how it is drawn. One collapsible block per element - the title, the badges, each line of an entry, the dropdowns, the rule between entries - with colour, typeface, size and, where the element has one, its symbol.

Every field carries an **i** describing it, so the reference for its roughly 200 settings is the editor itself. The editor writes only what differs from the default, so a card configured entirely in the interface stays short in YAML.

![The card editor: the Settings and Layout panels, with the List tab of Layout open on one block per part of an entry](../../../assets/docs/tomtom-card-editor.png)

## CSS variables

Every setting the **Layout** panel makes is also a custom property - bar the route line and the bands, which the card draws into the map - so a theme can dress the card without anyone opening the editor. The names follow one scheme throughout:

```
--tomtom-<element>-<css-property>
```

`<element>` is the block the editor draws it in, and `<css-property>` is spelled the way CSS spells it. `--tomtom-row-line2-font-size` is the font size of an entry's second line. A setting made in the card's editor beats the variable, and the variable beats the card's own default.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

The elements, and which suffixes each takes - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Variable prefix | The element | Colour | Text | Background | Symbol | Size |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Card title | ✓ | ✓ | | | |
| `--tomtom-sub-` | Info line | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | New marker | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | The delay badge | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Text without reports | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | A live route's travel time | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Entry dropdown | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | The Traffic button | ✓ | ✓ | | | |
| `--tomtom-planner-` | The planner's panel | | | ✓ | | |
| `--tomtom-plan-title-` | The planner's heading | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | The planner's labels | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | The planner's buttons | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | The planned route's time | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | The facts beside it | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Refresh button | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | An entry's symbol | | | | | ✓ |
| `--tomtom-row-line1-` | Distance and kind | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Place | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Description | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chips | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimal format: the total | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimal format: what is new | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimal format: what the jams cost | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | New marker on an entry of the pop-up's list | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Grouped reports on the map | ✓ | ✓ | ✓ | | |

On their own: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` and `-opacity` for the card's background; `--tomtom-divider-color`, `-width` and `-style` for the rule between entries; `--tomtom-highlight-background` for the entry whose report was clicked on the map; and `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` for the fills behind the minimal line's parts.
