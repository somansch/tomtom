---
title: "El editor visual"
description: "El editor visual de la tarjeta y las variables CSS con las que un tema puede vestirla."
---

El editor es el que tiene la [tarjeta Annuals](https://github.com/somansch/annuals#custom-dashboard-card), con la misma libertad: lo que muestra la tarjeta y cómo se dibuja cada uno de sus elementos (color, fuente, tamaño, símbolo, fondo) se ajusta en el editor visual, sin YAML y sin card-mod. Dos paneles, cada uno con tres grupos:

- **Ajustes**: *General, Contenido, Lista*; qué muestra la tarjeta.
- **Diseño**: *General, Mapa, Lista*; cómo se dibuja. Un bloque plegable por elemento (el título, las insignias, cada línea de una entrada, los desplegables, la línea entre entradas) con color, tipo de letra, tamaño y, donde el elemento lo tiene, su símbolo.

Cada campo lleva una **i** que lo describe, así que la referencia de sus cerca de 200 ajustes es el propio editor. El editor escribe solo lo que difiere del valor predeterminado, de modo que una tarjeta configurada por completo en la interfaz sigue siendo corta en YAML.

![El editor de la tarjeta: los paneles Ajustes y Diseño, con la pestaña Lista de Diseño abierta y un bloque por cada parte de una entrada](../../../assets/docs/tomtom-card-editor.png)

## Variables CSS

Cada ajuste que hace el panel **Diseño** es también una propiedad personalizada (salvo la línea de la ruta y las bandas, que la tarjeta dibuja en el mapa), así que un tema puede vestir la tarjeta sin que nadie abra el editor. Los nombres siguen siempre un mismo esquema:

```
--tomtom-<element>-<css-property>
```

`<element>` es el bloque en el que lo dibuja el editor, y `<css-property>` se escribe como lo escribe CSS. `--tomtom-row-line2-font-size` es el tamaño de fuente de la segunda línea de una entrada. Un ajuste hecho en el editor de la tarjeta prevalece sobre la variable, y la variable prevalece sobre el valor predeterminado de la tarjeta.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Los elementos, y qué sufijos admite cada uno: `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Prefijo de la variable | El elemento | Color | Texto | Fondo | Símbolo | Tamaño |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Título de la tarjeta | ✓ | ✓ | | | |
| `--tomtom-sub-` | Línea de información | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Marca de nuevo | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | La insignia de retraso | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Texto sin incidencias | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | El tiempo de viaje de una ruta en directo | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Desplegable de entradas | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | El botón Tráfico | ✓ | ✓ | | | |
| `--tomtom-planner-` | El panel del planificador | | | ✓ | | |
| `--tomtom-plan-title-` | El encabezado del planificador | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Las etiquetas del planificador | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Los botones del planificador | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | El tiempo de la ruta planificada | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Los datos que hay a su lado | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Botón de actualizar | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | El símbolo de una entrada | | | | | ✓ |
| `--tomtom-row-line1-` | Distancia y tipo | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Lugar | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Descripción | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chips | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Formato mínimo: el total | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Formato mínimo: lo que es nuevo | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Formato mínimo: lo que cuestan los atascos | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Marca de nuevo en una entrada de la lista de la ventana emergente | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Incidencias agrupadas en el mapa | ✓ | ✓ | ✓ | | |

Por su cuenta: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` y `-opacity` para el fondo de la tarjeta; `--tomtom-divider-color`, `-width` y `-style` para la línea entre entradas; `--tomtom-highlight-background` para la entrada cuya incidencia se pulsó en el mapa; y `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` para los rellenos detrás de las partes de la línea mínima.
