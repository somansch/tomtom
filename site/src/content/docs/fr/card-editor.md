---
title: "L'éditeur visuel"
description: "L'éditeur visuel de la carte et les variables CSS avec lesquelles un thème peut l'habiller."
---

L'éditeur est celui de la [carte Annuals](https://github.com/somansch/annuals#custom-dashboard-card), avec la même liberté : ce que la carte affiche et la façon dont chacun de ses éléments est dessiné - couleur, police, taille, symbole, fond - se règlent dans l'éditeur visuel, sans YAML et sans card-mod. Deux panneaux, chacun avec trois groupes :

- **Paramètres** - *Général, Contenu, Liste* : ce que la carte affiche.
- **Mise en page** - *Général, Carte géographique, Liste* : comment elle est dessinée. Un bloc repliable par élément - le titre, les badges, chaque ligne d'une entrée, les listes déroulantes, le filet entre les entrées - avec couleur, police, taille et, quand l'élément en a un, son symbole.

Chaque champ porte un **i** qui le décrit : la référence de ses quelque 200 réglages est donc l'éditeur lui-même. L'éditeur n'écrit que ce qui diffère de la valeur par défaut, si bien qu'une carte entièrement configurée dans l'interface reste courte en YAML.

![L'éditeur de la carte : les panneaux Paramètres et Mise en page, avec l'onglet Liste de Mise en page ouvert sur un bloc par partie d'une entrée](../../../assets/docs/tomtom-card-editor.png)

## Variables CSS

Chaque réglage du panneau **Mise en page** est aussi une propriété personnalisée - à l'exception de la ligne de l'itinéraire et des bandes, que la carte dessine dans la carte géographique - si bien qu'un thème peut habiller la carte sans que personne n'ouvre l'éditeur. Les noms suivent partout un même schéma :

```
--tomtom-<element>-<css-property>
```

`<element>` est le bloc dans lequel l'éditeur le présente, et `<css-property>` s'écrit comme en CSS. `--tomtom-row-line2-font-size` est la taille de police de la deuxième ligne d'une entrée. Un réglage fait dans l'éditeur de la carte l'emporte sur la variable, et la variable l'emporte sur la valeur par défaut de la carte.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Les éléments, et les suffixes que chacun accepte - `-color` ; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing` ; `-background` ; `-icon-color`, `-icon-size` ; `-size` :

| Préfixe de variable | L'élément | Couleur | Texte | Fond | Symbole | Taille |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Titre de la carte | ✓ | ✓ | | | |
| `--tomtom-sub-` | Ligne d'infos | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Marqueur Nouveau | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Le badge de retard | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Texte sans signalements | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Le temps de trajet d'un itinéraire en direct | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Liste déroulante des entrées | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Le bouton Trafic | ✓ | ✓ | | | |
| `--tomtom-planner-` | Le panneau du planificateur | | | ✓ | | |
| `--tomtom-plan-title-` | Le titre du planificateur | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Les libellés du planificateur | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Les boutons du planificateur | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Le temps de l'itinéraire planifié | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Les détails à côté | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Bouton d'actualisation | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Le symbole d'une entrée | | | | | ✓ |
| `--tomtom-row-line1-` | Distance et type | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Lieu | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Description | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Puces | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Format minimal : le total | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Format minimal : ce qui est nouveau | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Format minimal : ce que coûtent les bouchons | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Marqueur Nouveau sur une entrée de la liste du pop-up | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Signalements groupés sur la carte géographique | ✓ | ✓ | ✓ | | |

À part : `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` et `-opacity` pour le fond de la carte ; `--tomtom-divider-color`, `-width` et `-style` pour le filet entre les entrées ; `--tomtom-highlight-background` pour l'entrée dont le signalement a été cliqué sur la carte géographique ; et `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` pour les fonds derrière les parties de la ligne minimale.
