---
title: "Configuración inicial"
description: "Añadir la integración, su primera entrada, los tres modos de búsqueda y la entrada TomTom Ajustes."
---

Ve a **Configuración → Dispositivos y servicios**. Usa **Añadir integración**, abajo a la derecha, y busca «TomTom». La primera vez, eso es la propia configuración: la [clave de API](../api-key/), después los [valores predeterminados para rutas nuevas](#tomtom-ajustes) (los días y las horas, el camino de vuelta, los tipos de aviso y los ajustes opcionales con los que empieza cada ruta, todo modificable más tarde en **TomTom Ajustes → Configurar**) y luego la elección: **Finalizar la configuración** o **Añadir ahora la primera área, rastreador o ruta**.

La integración se añade una sola vez. Para vigilar varios lugares, por ejemplo «Casa» y «Trayecto», abre el mosaico «TomTom» y usa su propio **Añadir entrada**. Una entrada por área o ruta, cada una con sus propias entidades.

## Los modos de búsqueda

Después de dar nombre a la entrada, elige un modo de búsqueda:

- **Área (radio)**: el modo clásico, un punto central más un círculo con su radio; consulta [Área y rastreador de dispositivos](../area/).
- **Rastreador de dispositivos (radio)**: el mismo círculo, alrededor de un rastreador en lugar de un punto fijo; consulta [Rastreador de dispositivos](../area/#rastreador-de-dispositivos-radio).
- **Ruta (inicio/destino, en directo con el tráfico)**: la ruta que TomTom calcula a partir de un inicio, un destino y puntos de paso opcionales, de nuevo en cada consulta; consulta [Ruta](../route/).

La clave se introdujo durante la configuración, así que ninguna entrada la pide; **Configurar** en la entrada **TomTom Ajustes** la sustituye.

## Cambiar una entrada

Todos los campos se pueden cambiar más tarde. Abre **Configuración → Dispositivos y servicios**, busca la entrada y haz clic en **Configurar**. La clave se cambia en un solo lugar para todas las entradas: **Configurar** en la entrada **TomTom Ajustes** que la integración crea para sí misma.

## TomTom Ajustes

**⚙ TomTom Ajustes** es una entrada que la configuración crea por sí sola, antes de cualquier área o ruta. Su **Configurar** tiene cinco cosas:

- **La clave de API**, para todas las entradas; consulta [La clave de API](../api-key/).
- **Valores predeterminados para rutas nuevas**: los días y las horas en que una ruta se mantiene al día, si se crea con ella el camino de vuelta, los tipos de aviso y los ajustes opcionales con los que empieza cada ruta nueva, y la entidad desde la que parte una ruta planificada en la tarjeta.
- **Aviso de cuota**: consulta [Cuota](../quota/).
- **Fuentes de datos**: consulta [Fuentes de datos](../data-sources/).
- **Unidad de distancia**: kilómetros o millas para todas las entradas a la vez, mida lo que mida el resto de Home Assistant: las distancias de las incidencias, su `summary`, los eventos y todo lo que hay en la tarjeta. **Unidad de Home Assistant** es el valor predeterminado. El sensor **Longitud de la ruta** tiene su propia unidad, que se cambia en los ajustes de la entidad.

![Configurar en la entrada TomTom Ajustes: cambiar la clave de API, los valores predeterminados para rutas nuevas, el aviso de cuota y las fuentes de datos](../../../assets/docs/tomtom-config.png)
