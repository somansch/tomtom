---
title: "Entidades creadas"
description: "Todos los sensores que crea la integración, el dispositivo TomTom General y todos los atributos de una incidencia."
---

Cada entrada crea estas entidades. Los sensores se nombran en el idioma de tu Home Assistant:

| Entidad | ID de ejemplo | Descripción |
|---|---|---|
| Sensor de recuento: **Incidencias** | `sensor.<entry>_reports` | Cuántas incidencias entrega la entrada: las más cercanas, con **Número de incidencias** como límite; `in_range` dice cuántas hay en total. Sus atributos desglosan el recuento por tipo, llevan `last_update` y `new` (contados sobre las mismas incidencias entregadas, así que coinciden con la insignia de la tarjeta) y son el único lugar donde se pueden leer los ajustes de la entrada y las cifras de una ruta en directo: `search_mode`, `new_minutes`, `distance_unit` y, en una ruta en directo, `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` y `route_changed`. `incident_details_ok` es false mientras la entrada prescinde de Incident Details, porque a TomTom no le queda ninguna petición o porque se ha alcanzado el límite diario; consulta [cuando se agota una cuota](../quota/#cuando-se-agota-una-cuota). |
| Una entidad `geo_location` por incidencia | `geo_location.<entry>_road_closed_a8` | Se crean y se eliminan según aparecen y desaparecen las incidencias. No hay un conjunto fijo de entidades. Reciben el nombre del tipo y de la carretera, o del lugar donde empieza el tramo. |
| Número: **Nueva durante** | `number.<entry>_new_for` | Cuántos minutos cuenta una incidencia como nueva. El mismo ajuste que en el formulario de opciones, puesto donde aparece el sensor que gobierna. Cambiarlo es el único cambio que **no** vuelve a crear la entrada. |
| Botón: **Actualizar** | `button.<entry>_refresh` | Consulta la entrada ahora mismo, sea cual sea su intervalo. Lo mismo que la acción `tomtom.refresh`. |
| Sensor de diagnóstico: **Última actualización** | `sensor.<entry>_last_updated` | Cuándo consultó la entrada sus avisos por última vez. |
| Sensores de recuento: **Todos los radares**, **Radares nuevos** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Cuántas de las incidencias entregadas vienen de blitzer.de o Lufop, y cuántas de ellas se notificaron dentro del periodo en que la entrada las cuenta como nuevas: las mismas incidencias que cuenta **Incidencias** y que muestra la tarjeta, así que el recuento de nuevos es la insignia de la tarjeta. El recuento de nuevos envejece por sí solo, una vez por minuto, entre consultas. El recuento por fuente (`blitzer`, `lufop`) y por tipo como atributos, `in_range` para el número más allá del límite y `sources_ok`: false mientras blitzer.de o Lufop no responde; tras tres consultas así, sus incidencias desaparecen del recuento hasta que responda. Un radar que notifican ambas fuentes cuenta una vez, en las dos. |
| Solo ruta en directo: **Tiempo de viaje**, **Retraso por tráfico**, **Longitud de la ruta** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Cuánto se tarda en la ruta ahora mismo, cuánto de ello es retraso y lo larga que es; consulta [Ruta (inicio/destino)](../route/). |
| Sensor de diagnóstico: **Peticiones a TomTom este mes** | `sensor.<entry>_tomtom_requests_this_month` | Cada petición que esta entrada ha enviado a TomTom en este mes natural, con el recuento por API y el total del mes pasado como atributos. Empieza en cero con el mes. A su lado hay un sensor más por API, entre ellos **blitzer.de este mes** cuando esa fuente está activada. |
| Sensores de diagnóstico: **Incident Details este mes**, **Routing este mes**, **Geocoding este mes**, **Teselas de flujo este mes** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Lo mismo, uno por cada API que se carga a esta entrada, cada uno frente a su propia cuota gratuita; las teselas de flujo son las que obtuvo una tarjeta mientras mostraba esta entrada. |

## TomTom General

La entrada **⚙ TomTom Ajustes** ([Configuración inicial](../setup/#tomtom-ajustes)) lleva el dispositivo **TomTom General** con los totales de la instalación: todas las entradas juntas, más lo que no pertenece a ninguna, la comprobación de la clave y las teselas de flujo.

| Entidad | ID de ejemplo | Descripción |
|---|---|---|
| **Todas las peticiones este mes** | `sensor.tomtom_general_all_requests_this_month` | Cada petición del mes, con el recuento por API como atributos. |
| Sensor binario **Cuota en riesgo** | `binary_sensor.tomtom_general_quota_at_risk` | Encendido mientras se prevé que la cuota gratuita de una API se agote este mes, mientras TomTom dice que una está agotada y mientras se ha alcanzado el límite diario de Incident Details; consulta [Cuota](../quota/). Qué API están en riesgo y el recuento previsto de cada API a fin de mes, como atributos; `used_up` enumera las que TomTom rechaza, y `incident_details_day_limit` e `incident_details_day_limit_reached` llevan el límite diario y si hoy se ha alcanzado. |
| **Incident Details este mes**, **Routing este mes**, **Geocoding este mes**, **Reverse Geocoding este mes**, **Búsqueda este mes**, **Teselas de flujo este mes** y, con una fuente activada, **blitzer.de este mes** y **Lufop hoy** | `sensor.tomtom_general_incident_details_this_month`, ... | Uno por API, las seis que enumera el propio panel de TomTom, cada uno con su cuota gratuita como `free_per_month`, y con `remaining` y `used_percent` a su lado. |

## El dispositivo de la entrada

Cada entrada recibe un **dispositivo** propio, con el nombre de la entrada. El campo **modelo** del dispositivo dice cómo busca: `Radius`, `Tracker` o `Route`. Todas las entidades de una entrada, marcadores incluidos, se agrupan en esa única tarjeta de dispositivo.

Cada `last_update` es el momento en que la entrada *consultó* por última vez, no el momento en que sus datos cambiaron por última vez.

## Atributos de una incidencia

La entidad `geo_location` de cada incidencia lleva:

| Atributo | Descripción |
|---|---|
| `state` | Distancia en km (o millas). Desde el punto central del área, desde el rastreador o, en una ruta, el recorrido a lo largo de la ruta desde su inicio hasta donde empieza la incidencia, así que los marcadores se leen como el viaje: este en el km 3, aquel en el km 23. |
| `source` | `tomtom_<entry>`, el nombre para mostrar en minúsculas y convertido en slug. Permite que una tarjeta de mapa seleccione una entrada. |
| `area` | El nombre para mostrar que diste a esta entrada. |
| `type` | El tipo, como clave; consulta [Tipos de aviso](../kinds/). |
| `type_name` | Lo mismo en palabras, en el idioma del **servidor** que está en **Configuración → Sistema → General**: «Obras» en uno en español. |
| `summary` | Toda la incidencia en una línea legible, para que una tarjeta muestre un campo en lugar de seis: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. El tipo, la longitud del tramo, los minutos que cuesta, dónde está y, tras la raya, la descripción de TomTom. Solo aparecen las cifras que envió TomTom. |
| `description` | La descripción propia de TomTom de lo que ocurre, en el idioma del servidor si la tiene: «Carril cerrado; Carril izquierdo cerrado; Calzada reducida a un carril; Obras». |
| `events` | Lo mismo como lista, cada elemento con el `code` de evento de TomTom, su `description` y su `category`. |
| `id`, `short_id` | El id de TomTom de la incidencia, y su final tras el último guion: la forma que nombran las secciones de una ruta en directo y bajo la que se archiva la entidad; la parte anterior nombra la fuente de la que TomTom tomó la incidencia y varía entre regiones. Una incidencia de blitzer.de se archiva bajo el id de blitzer.de tras su cifra inicial (`94657`, o `98878-T1` para un segundo radar en un mismo punto), y una de Lufop bajo el id de Lufop. Cualquiera de los dos sirve para la lista negra. |
| `road`, `roads` | Los números de carretera, «A8 / E52», y como lista. Vacío en una calle. |
| `from`, `to`, `place` | Dónde empieza y termina el tramo, tal como lo nombra TomTom, y ambos en una sola pieza con la carretera. |
| `length` | El tramo en metros. |
| `delay`, `delay_minutes` | Lo que cuesta: en segundos tal como los envía TomTom, y redondeado hacia arriba a minutos enteros. Ausente cuando TomTom no da ninguno, en una carretera cortada, por ejemplo. En una ruta, el retraso medido en la ruta ahora mismo. |
| `speed`, `speed_unit` | En la incidencia de una ruta, a qué velocidad circula el tráfico por el tramo, en la unidad de velocidad del sistema: km/h, o mph en un sistema imperial. |
| `magnitude`, `magnitude_name` | Lo grave que es: `minor`, `moderate`, `major`, `indefinite` (un corte) o `unknown`, y la palabra para ello. |
| `probability` | `certain`, `probable`, `risk_of` o `improbable`. |
| `created`, `created_at` | Cuándo la notificó TomTom por primera vez o, en la incidencia de una ruta cuyos detalles aún no han llegado, cuándo la vio esta entrada por primera vez: `2026-10-16 21:25:30` en hora local, y lo mismo como ISO 8601. |
| `ends_at` | Cuándo espera TomTom que termine, en ISO 8601, si lo dice. |
| `polyline` | El tramo de carretera, como polilínea en la codificación de Google. La [tarjeta TomTom](../card/) lo dibuja como una banda a lo largo de la carretera. |
| `end_latitude`, `end_longitude` | El extremo final de ese tramo; `latitude` y `longitude` son su inicio. |
| `reports`, `last_report_at` | Cuántos conductores la notificaron y cuándo lo hizo el último, en un aviso de la comunidad. |
| `provider`, `providers` | Quién la notificó (`tomtom`, `blitzer` o `lufop`) y todas las fuentes que la incluyen. |
| `speed_limit`, `confirmed_at`, `confirmations` | En un radar de blitzer.de: su límite en km/h, cuándo lo confirmó la comunidad por última vez y cuántas veces. |
| `url` | Un enlace a la incidencia. De blitzer.de: el mapa de blitzer.de con el aviso abierto, `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. De TomTom: el planificador de rutas de TomTom centrado en el tramo y con el zoom ajustado a él, `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; el planificador no tiene una página para una sola incidencia, así que este es su lugar, y la incidencia aparece allí cuando la información de tráfico del planificador está activada. Sin idioma en el enlace: el planificador elige el del lector. Ninguno en una incidencia de Lufop. |
| `blitzer_key` | En una incidencia de blitzer.de: el id propio de blitzer.de, el que nombran los enlaces de su mapa. |

El `icon` de la entidad es el propio del tipo (`mdi:car-multiple` para un atasco, `mdi:excavator` para obras) y es lo que la tarjeta dibuja en el marcador y al principio de una entrada de la lista.
