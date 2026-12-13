---
title: "YAML"
description: "La tarjeta en YAML: dos ejemplos que funcionan y las opciones que deciden qué es la tarjeta."
---

Una tarjeta que funciona, completa:

```yaml
type: custom:tomtom-card
```

Una fijada a una entrada, mínima, con el flujo de tráfico activado en su ventana emergente:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Las opciones

Las opciones que deciden qué *es* la tarjeta, y no cómo se dibuja:

| Opción | Predeterminado | Qué hace |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` o `minimal`. |
| `areas` | *(todas)* | Ids de dispositivo de las entradas que mostrar. Vacío significa todas las configuradas. |
| `title` | *(el predeterminado traducido)* | El título propio de la tarjeta. |
| `sort` | `distance` | `distance`, `newest` u `oldest`. |
| `reference_mode` / `reference` | `area` / - | Desde dónde se miden las distancias: `area`, `map` o `entity`, y la entidad. En una ruta, cada distancia es el recorrido a lo largo de la ruta desde su inicio, diga lo que diga esto. `map` es el centro del mapa de la propia tarjeta; el formato mínimo no tiene ninguno y mide desde la entrada. |
| `only_new` | `false` | Mostrar únicamente lo que aún es nuevo. |
| `show_max` / `max` | `false` / `5` | Limitar cuántas incidencias se enumeran. |
| `collapse_list` / `collapse_after` | `false` / `3` | Plegar la lista tras este número de entradas. Solo en vertical. |
| `show_map` / `show_list` | `true` / `true` | Las dos mitades de la tarjeta, y de la ventana emergente en el formato mínimo. |
| `map_theme` | `auto` | El claro u oscuro propio del mapa: `auto` sigue el tema de Home Assistant, `light` y `dark` lo fijan, para un panel oscuro con un mapa claro. También el mapa de la ventana emergente. |
| `map_aspect_ratio` | `16:9` | La forma del mapa. |
| `map_always` | `true` | Mantener el mapa cuando no hay incidencias, ajustado al círculo o a la ruta. |
| `map_scale` | `true` | Una barra de escala en la esquina inferior izquierda del mapa. |
| `map_google` | `false` | Un botón arriba a la derecha en el mapa que abre la entrada en Google Maps: una ruta con su inicio, sus paradas y su destino en el planificador de rutas, un área o un rastreador en su centro. |
| `map_route` | `true` | Dibujar la ruta de una entrada de ruta en el mapa. `route_color` y `route_width` la visten. En una ruta en directo el color es el borde de la línea; dentro se dibuja el flujo de tráfico: verde donde el tráfico circula libre, amarillo, naranja o rojo donde TomTom valora un retraso, gris donde está cortada. |
| `map_lines` | `true` | Dibujar el tramo de carretera de cada incidencia como una banda en el mapa. |
| `map_traffic` | `true` | Poner el flujo de tráfico de TomTom sobre el mapa; consulta [Flujo de tráfico](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | El coloreado del flujo (`relative0`, `relative`, `absolute` o `relative-delay`) y lo opaco que se dibuja, en porcentaje. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Reunir las incidencias cercanas en grupos al alejar el zoom, y cómo se dibuja un grupo a partir de Home Assistant 2026.10. |
| `center_on_click` | `true` | Un clic en una entrada centra el mapa en ella. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Una barra entre el mapa y la lista (debajo del mapa, o a su lado en el formato horizontal) con un símbolo por cada tipo de aviso que contiene el mapa, y cuántos hay. Un clic oculta ese tipo en el mapa y en la lista, un segundo clic lo vuelve a mostrar. Lo oculto se recuerda en este navegador para esta tarjeta, y no se filtra nada mientras la barra está desactivada. |
| `kind_<kind>_icon`, `kind_<kind>_color` | vacío | Un símbolo y un color propios de la tarjeta para un tipo (`kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone`) en el marcador del mapa, la banda a lo largo de la carretera, la lista y la barra. En el editor, en **Diseño → General → Tipos de aviso**, para cada tipo que pueden notificar TomTom y las fuentes activadas. Vacío conserva el símbolo de la integración y el color de la tarjeta. |
| `map_open_link` | `false` | Un clic en el símbolo de una incidencia abre su `url` en una pestaña nueva: el mapa de blitzer.de para una incidencia de blitzer.de, el planificador de rutas de TomTom en el lugar para una de TomTom. Las de Lufop no tienen ninguna, así que un clic en una hace lo que hacía antes. Con esto activado y Lufop sin activar, cada incidencia tiene una página: el editor muestra entonces **El clic en el mapa resalta la entrada** desactivado y en gris, y conserva lo que se había guardado para ello. |
| `show_area_picker` | `true` | El desplegable de entradas. No en el formato mínimo, que no tiene cabecera. |
| `show_planner` | `true` | **+ Nueva ruta** al final del desplegable, y el planificador que abre. No en el formato mínimo. |
| `follow_map` | `true` | La lista sigue al mapa: enumera las incidencias que están dentro de la parte visible del mapa, y el mapa las sigue mostrando todas. No en el formato mínimo, donde el mapa es el de la ventana emergente. |
| `show_traffic_switch` | `true` | El botón **Tráfico** junto al botón de actualizar (en el formato mínimo, encima del mapa de la ventana emergente) que muestra u oculta el flujo por el momento. |
| `show_row_provider` | `false` | El logotipo de quien la notificó, bajo el símbolo de una entrada: TomTom, blitzer.de o Lufop. |
| `show_travel_time` | `true` | El tiempo de viaje de una ruta en directo, en grande bajo el título; en el formato mínimo, en la ventana emergente. |
| `mini_show_travel` | `true` | Formato mínimo: la cuarta parte de la línea, el tiempo de viaje de la ruta en directo. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | A partir de cuántos minutos de retraso el tiempo de viaje se vuelve amarillo, y rojo. `delay_ok_color`, `delay_warn_color` y `delay_alert_color` sustituyen los tres colores. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Las partes de la cabecera: el título, las dos insignias, la línea de información. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Las partes de la línea de información: la parte del tráfico (una ruta en directo), el nombre de la entrada, cómo busca o la longitud de la ruta. El momento de la última consulta está siempre: en el botón de actualizar, o como última parte de la línea si no lo hay. En el formato mínimo la línea está bajo el tiempo de viaje de la ventana emergente, y la parte del tráfico es la única con un interruptor. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Las partes de una entrada de la lista: el símbolo del tipo, distancia y tipo, el lugar, la descripción de TomTom. |
| `show_row_reported` / `show_row_until` | `true` | Los chips: cuándo se notificó y hasta cuándo dura. |
| `show_row_stars` | `true` | Las estrellas de confirmación de blitzer.de junto a los chips: cuántas veces ha confirmado la comunidad un radar móvil o un control, hasta tres. Cada uno de los tres interruptores de los chips oculta solo su propia parte; este se ofrece en el editor solo mientras blitzer.de es una de las fuentes. |
| `show_refresh` | `true` | El botón de actualizar, con cuánto hace que se consultó la entrada por última vez: junto al tiempo de viaje de una ruta en directo, si no, al final de la línea de información; o solo, bajo el título, mientras la línea está desactivada. En el formato mínimo, junto al tiempo de viaje en la ventana emergente. |
| `mini_tap_action` | *(abre la ventana emergente)* | Formato mínimo: qué hace un toque en cualquier parte de la línea. |

El resto de las claves dicen cómo se dibuja un elemento determinado. Son las que escribe el panel **Diseño**, y el mismo terreno lo cubren las [variables CSS](../card-editor/#variables-css).
