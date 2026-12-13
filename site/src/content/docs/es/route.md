---
title: "Ruta"
description: "Una ruta que TomTom vuelve a calcular en cada consulta, con el tráfico del momento: sus campos, sus sensores y lo que cuesta."
---

Una ruta que TomTom calcula a partir de un inicio, un destino y puntos de paso opcionales, y que vuelve a calcular en cada consulta con el tráfico del momento: el camino más rápido ahora mismo, cuánto se tarda, cuánto de ello es retraso y las incidencias de exactamente ese camino. Cada extremo es una zona, un punto en el mapa o una dirección; una dirección se busca con el geocodificador de TomTom y se te muestra antes de aceptarla.

## Los campos

| Campo | Descripción |
|---|---|
| **Crear también el camino de vuelta** | Una segunda entrada, de destino a inicio, calculada en esa dirección: en una autopista el camino de vuelta es la otra calzada, y un atasco en una no lo es en la otra. **Nombre del camino de vuelta** le da nombre; «Casa» y «Trabajo», por ejemplo. Solo se ofrece mientras se configura una ruta. |
| **Días en que la ruta se mantiene al día**, **Desde**, **Hasta** | Cuándo consulta la ruta. Fuera de esas horas no se obtiene nada, ni la ruta ni las incidencias, hasta que lo pida la acción `tomtom.refresh`. Todos los días y la misma hora en ambos extremos significa siempre; un intervalo que pasa de medianoche continúa al día siguiente. El camino de vuelta tiene sus propias horas en el mismo formulario, ya que se recorre a otra hora del día. |
| **Obtener los detalles de las incidencias** | Si se pide a Incident Details el resto de una incidencia nueva: el tramo completo, dónde empieza y termina, los números de carretera, la descripción de TomTom y sus horarios; una petición por cada cinco incidencias nuevas. Activado de forma predeterminada. Desactivado, la ruta no cuesta ninguna petición de Incident Details, y sus incidencias muestran lo que nombra la propia ruta: tipo, lugar y retraso. |
| **Minutos entre las peticiones de detalles** | Cada cuánto se piden los detalles, con independencia de cada cuánto se consulta la ruta. Vacío, que es lo predeterminado, es en cada consulta. Con 30, una incidencia nueva aparece enseguida tal como la nombra la ruta y sus detalles llegan en media hora como máximo: varias incidencias por petición, y ninguna para un atasco que entretanto ha desaparecido. |

La ruta en sí se reduce a unos cientos de puntos, se guarda con la entrada y se sustituye por la ruta del momento en cada consulta. Cuando el camino más rápido pasa a ser otro, la entrada lanza un evento `tomtom_route_changed`.

## Lo que añade una ruta

Una ruta en directo trae más que sus incidencias:

- Tres sensores más: **Tiempo de viaje**, **Retraso por tráfico** y **Longitud de la ruta**, en minutos y kilómetros, con el tiempo sin tráfico, el tiempo habitual a esa hora y el momento en que se calcularon como atributos.
- El **retraso** es el tiempo de viaje menos el tiempo con la carretera libre, sea lo que sea lo que haya en la carretera. El propio `trafficDelayInSeconds` de TomTom cuenta solo los atascos, y unas obras a paso lento cuestan minutos que no cuenta.
- En la [tarjeta](../card/): el tiempo de viaje en grande bajo el título, la línea que tiene debajo, que dice cuánto es tráfico en verde, amarillo o rojo, y los tramos de la ruta que el tráfico ralentiza, coloreados a lo largo de la línea.
- Las incidencias en sí vienen con cada ruta, sin ninguna petición adicional: la Routing API nombra lo que la ruta atraviesa (un atasco, unas obras, un corte, un accidente) como secciones de ella, cada una con el id de TomTom. Para las nuevas se pide el resto a Incident Details (la descripción de TomTom, la carretera, dónde empieza y termina el tramo, desde cuándo y hasta cuándo), cinco incidencias por petición, y la respuesta se guarda, así que los detalles de un atasco que dura una hora se piden una vez y no en cada consulta. Hasta que llegan sus detalles, una incidencia muestra lo que dice la sección. Solo se piden los detalles de las incidencias que muestra la entrada: un tipo desactivado, un atasco por debajo de **Atasco a partir de este retraso** o una incidencia en la lista negra no cuestan ninguna petición; y **Obtener los detalles de las incidencias** desactiva estas peticiones o las espacia.

## Recomendado para un trayecto diario

Una ruta de ida y el camino de vuelta, cada una con sus propias horas (de 06:00 a 09:00 entre semana para ir al trabajo, de 15:00 a 19:00 para volver a casa), consultada cada 15 minutos. Dentro de esas horas cada consulta es una petición de Routing, más una petición de Incident Details por cada cinco incidencias nuevas; fuera de ellas, ninguna.
