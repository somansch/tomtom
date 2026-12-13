---
title: "Tipos de aviso"
description: "Los trece tipos bajo los que TomTom archiva una incidencia y los ocho que añaden las otras fuentes."
---

TomTom archiva cada incidencia bajo una categoría. Las trece que tiene, y la clave con la que se conoce cada una:

| Clave | Nombre |
|---|---|
| `jam` | Atasco |
| `lane_closed` | Carril cerrado |
| `road_closed` | Carretera cortada |
| `road_works` | Obras |
| `accident` | Accidente |
| `broken_down_vehicle` | Vehículo averiado |
| `dangerous_conditions` | Condiciones peligrosas |
| `fog` | Niebla |
| `rain` | Lluvia |
| `ice` | Hielo |
| `wind` | Viento |
| `flooding` | Inundación |
| `unknown` | Desconocido |

La clave es lo que lleva el atributo `type` y por lo que filtran el plano y los eventos. Además de la categoría, cada incidencia lleva la descripción propia de TomTom, `description`, «Carril cerrado; Carril izquierdo cerrado; Obras», que a menudo dice más que la categoría.

Todas las de TomTom salen de las mismas peticiones: marcar menos tipos no ahorra nada, solo los deja fuera. Los ocho tipos de radar, control y aviso policial vienen de las otras fuentes (los ocho de blitzer.de, cuatro de ellos de Lufop) y quedan vacíos hasta que se activa una fuente; consulta [Fuentes de datos](../data-sources/).

| Clave | Nombre |
|---|---|
| `camera_fixed` | Radar fijo; solo de [blitzer.de y Lufop](../data-sources/), como sección propia debajo de la lista con un interruptor por fuente |
| `camera_mobile` | Radar móvil; solo de [blitzer.de y Lufop](../data-sources/), como sección propia debajo de la lista con un interruptor por fuente |
| `camera_trailer` | Radar en remolque; solo de [blitzer.de](../data-sources/) |
| `camera_redlight` | Cámara de semáforo; solo de [blitzer.de y Lufop](../data-sources/), como sección propia debajo de la lista con un interruptor por fuente |
| `camera_section` | Radar de tramo; solo de [blitzer.de y Lufop](../data-sources/), como sección propia debajo de la lista con un interruptor por fuente |
| `check_distance` | Control de distancia; solo de [blitzer.de](../data-sources/) |
| `check_police` | Control policial; solo de [blitzer.de](../data-sources/) |
| `police_report` | Aviso policial: el boletín de un centro de control de tráfico, solo de [blitzer.de](../data-sources/) |
