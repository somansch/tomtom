---
title: "Planificar una ruta"
description: "El planificador de la tarjeta: elegir los lugares, calcular la ruta con su tráfico y guardarla como entrada."
---

La tarjeta calcula una ruta en el acto: elige los lugares, mira el camino con su tráfico y sus incidencias, y consérvalo como entrada si merece la pena.

## Los lugares

**+ Nueva ruta**, al final del desplegable de entradas, abre debajo un planificador: inicio, tantas paradas como quieras y el destino. Cada uno es la posición de una entidad, una zona, el centro del mapa o una dirección con sugerencias mientras escribes, de cualquier parte, no solo de tu país, y sin dar nunca preferencia a la posición de tu casa. Intercambia los extremos, añade o quita paradas.

![El selector de lugares del planificador: la posición de una entidad, una zona, el centro del mapa o una dirección](../../../assets/docs/tomtom-card-new-route.png)

## Calcular

**Calcular** dibuja la ruta de TomTom del momento con su flujo de tráfico (verde donde el tráfico circula libre, amarillo, naranja o rojo donde TomTom valora un retraso, gris donde está cortada) dentro de un borde naranja, con su tiempo de viaje y su retraso. Sus incidencias ocupan el lugar de las propias de la entrada: en el mapa, como símbolos a lo largo de la ruta, y en la lista, con su distancia a lo largo de ella desde el inicio. Con blitzer.de o Lufop activados, sus radares y controles a lo largo de la ruta están entre ellas, pedidos con los tipos que los valores predeterminados para rutas nuevas activan para cada fuente.

**Descartar**, o cerrar el planificador, devuelve la ruta o el círculo de la propia entrada y sus incidencias.

![Una ruta planificada de Sweetwater al puerto de Miami, Florida, dibujada con su flujo de tráfico dentro de un borde naranja, con su tiempo de viaje, su retraso, su longitud y dos incidencias, un atasco y unas obras, lista para guardarse como entrada de ruta](../../../assets/docs/tomtom-card-new-route-FL.png)

## Guardar como ruta

**Guardar como ruta** la convierte en una entrada de ruta, con los valores predeterminados de [TomTom Ajustes](../setup/#tomtom-ajustes), y la tarjeta cambia a ella en cuanto llega su primera consulta. El botón está para los administradores, que son a quienes Home Assistant permite crear una entrada; todos los demás reciben la ruta y sus cifras sin él.

En el formato horizontal el planificador está junto al mapa, encima de la lista. El formato mínimo no tiene ninguno. Lo que cuestan una vista previa y una ruta guardada se indica en [lo que cuesta una consulta](../quota/#lo-que-cuesta-una-consulta).
