---
title: "Área y rastreador de dispositivos"
description: "Los campos de un área y de un rastreador de dispositivos: centro, radio, tipos de aviso, límites y el intervalo de actualización."
---

Un área es un punto central más un radio; un rastreador es el mismo círculo alrededor de donde esté un dispositivo. Ambos se configuran de la misma manera.

## Área (radio)

| Campo | Descripción |
|---|---|
| **Nombre para mostrar** | Nombre de libre elección para esta entrada. Da nombre al dispositivo de la entrada y, a través de él, a cada id de entidad (`sensor.home_reports`). También es el atributo `area` de cada entidad. Cambiarlo más tarde no es un problema: las entidades se identifican por la entrada, no por su nombre. |
| **Área** | Arrastra el mapa hasta el punto central que quieras y después ajusta el círculo del radio. Se notifica todo lo que hay dentro, según los interruptores de **Incidencias**. Hasta **50 km**: el recuadro más grande que TomTom responde en una sola petición es de 10.000 km², es decir, un cuadrado de 100 km de lado. |
| **Incidencias** | Una lista de trece, una por tipo; consulta [Tipos de aviso](../kinds/). Todas marcadas de forma predeterminada. |
| **Solo incidencias de las que TomTom está seguro** | TomTom valora cada incidencia como `certain`, `probable`, `risk_of` o `improbable`: un atasco medido a partir de coches en movimiento es seguro; unas obras comunicadas por la autoridad de carreteras, probables; el aviso aislado de un conductor, un riesgo. Activado, que es lo predeterminado, se conservan las dos primeras. Desactivado, también vienen las inciertas. |
| **Atasco a partir de este retraso** | Un atasco se notifica en cuanto el retraso que TomTom le mide llega a estos minutos. Valor predeterminado **0**: todos los atascos, también los de unos segundos; 5 conserva los que merecen un desvío. Un atasco para el que TomTom no envía retraso cuenta como ninguno. |
| **Número de incidencias** | Límite superior de cuántas incidencias se siguen a la vez como entidades, las más cercanas primero. Valor predeterminado 20. El centro de una ciudad tiene cientos de pequeños cortes; el límite mantiene legible la lista de entidades. |
| **Intervalo de actualización** | Minutos entre consultas. Valor predeterminado **60**, y el número que hay que vigilar: cada consulta es una petición a Incident Details de TomTom, que tiene 2.500 gratuitas al mes; consulta [lo que cuesta una consulta](../quota/#lo-que-cuesta-una-consulta). **0** desactiva la consulta automática; la entrada se actualiza entonces solo mediante la acción `tomtom.refresh`. Diga lo que diga, una entrada nueva consulta una vez enseguida, y también lo hace cada entrada tras un reinicio. |
| **Cuenta como nueva durante** | Cuántos minutos cuenta una incidencia como nueva, para el atributo `new` del sensor de recuento y la insignia NUEVO de la tarjeta. Valor predeterminado 60. **0** desactiva la marca. También está en la página del dispositivo de la entrada, como entidad numérica. |
| **Solo estas carreteras** | Números de carretera separados por comas, `A8, A99, B2`. Solo se conservan las incidencias que TomTom archiva bajo uno de ellos: las autopistas de un trayecto diario, por ejemplo, sin todas las calles secundarias que hay a su lado. Se comparan sin tener en cuenta mayúsculas ni espacios. Vacío conserva todas las carreteras. |
| **Lista negra** | Ids de incidencia separados por comas que se dejan fuera. Las aplicaciones de TomTom no muestran nunca un id; es el atributo `id` de la entidad de una incidencia (o `short_id`, su final tras el último guion), en los detalles de la entidad. |

## Rastreador de dispositivos (radio)

El mismo círculo que el de un área, alrededor de donde esté un rastreador de dispositivos en el momento de cada consulta. Solo se ofrecen los rastreadores que ahora mismo informan de coordenadas: uno que solo sabe de casa y fuera no tiene una posición alrededor de la cual poner un círculo.

| Campo | Descripción |
|---|---|
| **Rastreador de dispositivos** | El rastreador que seguir. |
| **Radio (metros)** | Lo amplio que es el círculo en el que buscar a su alrededor, de 50 a 50.000 m. Valor predeterminado 1000. |

Todo lo demás es el formulario del área, campo por campo. Con un rastreador sin posición, la consulta falla: las entidades quedan como no disponibles en lugar de informar de un círculo alrededor de ninguna parte. Tres consultas fallidas seguidas crean una reparación que nombra el motivo.
