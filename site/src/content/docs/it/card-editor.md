---
title: "L'editor visivo"
description: "L'editor visivo della scheda e le variabili CSS con cui un tema può vestirla."
---

L'editor è quello della [scheda Annuals](https://github.com/somansch/annuals#custom-dashboard-card), con la stessa libertà: cosa mostra la scheda e come è disegnato ogni suo elemento - colore, carattere, dimensione, simbolo, sfondo - si imposta nell'editor visivo, senza YAML e senza card-mod. Due pannelli, ognuno con tre gruppi:

- **Impostazioni** - *Generale, Contenuto, Elenco*: cosa mostra la scheda.
- **Layout** - *Generale, Mappa, Elenco*: come è disegnata. Un blocco richiudibile per elemento - il titolo, i badge, ogni riga di una voce, i menu a tendina, la linea tra le voci - con colore, carattere, dimensione e, dove l'elemento ne ha uno, il suo simbolo.

Ogni campo ha una **i** che lo descrive, quindi il riferimento per le sue circa 200 impostazioni è l'editor stesso. L'editor scrive solo ciò che differisce dal valore predefinito, così una scheda configurata interamente nell'interfaccia resta breve in YAML.

![L'editor della scheda: i pannelli Impostazioni e Layout, con la sezione Elenco di Layout aperta su un blocco per ogni parte di una voce](../../../assets/docs/tomtom-card-editor.png)

## Variabili CSS

Ogni impostazione del pannello **Layout** è anche una proprietà personalizzata - tranne la linea del percorso e le fasce, che la scheda disegna nella mappa - così un tema può vestire la scheda senza che nessuno apra l'editor. I nomi seguono ovunque un solo schema:

```
--tomtom-<element>-<css-property>
```

`<element>` è il blocco in cui lo disegna l'editor, e `<css-property>` è scritto come lo scrive CSS. `--tomtom-row-line2-font-size` è la dimensione del carattere della seconda riga di una voce. Un'impostazione fatta nell'editor della scheda prevale sulla variabile, e la variabile prevale sul valore predefinito della scheda.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Gli elementi, e quali suffissi accetta ognuno - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Prefisso della variabile | L'elemento | Colore | Testo | Sfondo | Simbolo | Dimensione |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Titolo della scheda | ✓ | ✓ | | | |
| `--tomtom-sub-` | Riga informativa | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Contrassegno Nuovo | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Il badge del ritardo | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Testo senza segnalazioni | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Il tempo di percorrenza di un percorso live | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Menu a tendina della voce | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Il pulsante Traffico | ✓ | ✓ | | | |
| `--tomtom-planner-` | Il pannello del pianificatore | | | ✓ | | |
| `--tomtom-plan-title-` | L'intestazione del pianificatore | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Le etichette del pianificatore | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | I pulsanti del pianificatore | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Il tempo del percorso pianificato | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | I dati accanto a esso | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Pulsante di aggiornamento | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Il simbolo di una voce | | | | | ✓ |
| `--tomtom-row-line1-` | Distanza e tipo | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Luogo | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Descrizione | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chip | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Formato minimale: il totale | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Formato minimale: ciò che è nuovo | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Formato minimale: quanto costano le code | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Contrassegno Nuovo su una voce dell'elenco del popup | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Segnalazioni raggruppate sulla mappa | ✓ | ✓ | ✓ | | |

A sé stanti: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` e `-opacity` per lo sfondo della scheda; `--tomtom-divider-color`, `-width` e `-style` per la linea tra le voci; `--tomtom-highlight-background` per la voce la cui segnalazione è stata cliccata sulla mappa; e `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` per i riempimenti dietro le parti della riga minimale.
