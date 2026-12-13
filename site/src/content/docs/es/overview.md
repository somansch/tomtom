---
title: "Resumen"
description: "Qué hace la integración TomTom para Home Assistant, para quién es y el inicio rápido."
---

Saber qué hay en la carretera suele significar abrir una aplicación en el móvil. Esta integración trae las incidencias de tráfico de TomTom a Home Assistant: atascos, carreteras y carriles cortados, obras, accidentes, vehículos averiados y el tiempo que hace en la carretera; y, para un trayecto diario, cuánto se tarda ahora mismo. Pueden estar en tu panel, alimentar las notificaciones que ya usas y responder a «¿qué hay ahí fuera ahora mismo?» sin que tengas que buscarlo.

Configuras un área o una ruta. Un área es un punto central más un radio. Una ruta la calcula TomTom a partir de un inicio y un destino, de nuevo en cada consulta, con el tráfico del momento. Lo que TomTom notifica allí llega como entidades `geo_location`. Estas funcionan de forma nativa en la [tarjeta de mapa](https://www.home-assistant.io/dashboards/map/) de Home Assistant, y cada una lleva su distancia, su carretera, el tramo que abarca y lo que es en realidad.

Todo viene de las propias API de TomTom, con una sola clave gratuita: Traffic Incident Details para las incidencias de un área, la Routing API para una ruta en directo y las incidencias que hay en ella, la Search API para las direcciones con las que se configura una ruta, y las teselas de Traffic Flow que la tarjeta pone sobre su mapa.

![La tarjeta TomTom en sus tres formatos en una ruta de Marietta a Downtown Atlanta: vertical y horizontal con el tiempo de viaje, el retraso por tráfico, el flujo de tráfico en el mapa y a lo largo de la ruta, el accidente y los atascos del camino, la barra de tipos y el botón de Google Maps, y el formato mínimo de una línea](../../../assets/docs/tomtom-card-overview.png)

Razones habituales para usarla:

- **Enterarte en el momento en que aparece algo nuevo.** Una notificación push, un anuncio de voz o lo que ya uses. El [plano](blueprint/) incluido lo configura sin nada de YAML.
- **Preguntar qué hay ahí fuera antes de salir.** Un mensaje que enumera todo lo notificado en ese momento: a una hora fija, cuando sales de casa o a petición.
- **Saber cuánto se tarda ahora mismo.** Una ruta de inicio a destino se calcula en cada consulta con el tráfico del momento: el camino más rápido ahora mismo, los minutos que lleva y cuántos de ellos son retraso, como sensores y en la tarjeta; y las incidencias de exactamente ese camino. Consulta [Ruta](route/).
- **Ponerla en un panel.** La [tarjeta TomTom](card/) viene con la integración: las incidencias de la entrada como lista, las más cercanas primero, con un mapa encima, el tramo de carretera de cada incidencia dibujado bajo su símbolo y el tiempo de viaje en grande bajo el título. Nada que descargar y ningún recurso que registrar.
- **Ver cómo fluye el tráfico.** El mapa de la tarjeta pone el flujo de tráfico de TomTom sobre las carreteras, obtenido para la vista en pantalla mientras miras; así, un trayecto vigilado muestra cómo se forma el atasco antes de que se notifique. Consulta [Flujo de tráfico](card-traffic/).
- **Verlo en un mapa**, con un símbolo por tipo de aviso, con una fuente de mapa por entrada.
- **Vigilar un trayecto en lugar de un círculo.** Deja que TomTom calcule la ruta, y la búsqueda la recorre.
- **Mostrar una incidencia en una línea.** Cada entidad lleva un `summary` ya preparado, así que una tarjeta o una notificación usa un campo en lugar de seis.

TomTom archiva cada incidencia bajo uno de trece tipos: un atasco, un carril cerrado, una carretera cortada, obras, un accidente, un vehículo averiado, condiciones peligrosas, niebla, lluvia, hielo, viento, inundación, y lo que no sabe nombrar. Cada uno es un interruptor en la entrada, así que una entrada puede notificar solo cortes y accidentes mientras otra lo toma todo; consulta [Tipos de aviso](kinds/).

Hay algo más que solo existe en la tarjeta, no en una entidad: el [flujo de tráfico](card-traffic/), las carreteras coloreadas según cómo circula el tráfico por ellas, obtenido para la parte del mapa en pantalla y solo mientras alguien la mira.

## Inicio rápido

1. **Instala** a través del [Marketplace (HACS)](installation/#marketplace-hacs) o [a mano](installation/#manual).
2. Consigue una clave de API de TomTom gratuita. La configuración de la primera entrada te dice cómo, y se tarda un minuto: regístrate en [developer.tomtom.com](https://developer.tomtom.com/), y la clave te espera en el panel de allí. Sin método de pago.
3. Ve a **Configuración → Dispositivos y servicios → Añadir integración** y busca «TomTom». Pega la clave, fija los valores predeterminados con los que empieza cada ruta nueva, o déjalos como están, y termina o pasa directamente a tu primera entrada: dale un nombre y elige un modo de búsqueda ([Añadir un área, un rastreador o una ruta](setup/)).
4. Elige qué notificar: los trece [tipos de aviso](kinds/). Todos activados de forma predeterminada.
5. Ponlo en un panel. **Añadir tarjeta → TomTom** te da la [tarjeta que viene con la integración](card/). O pon la fuente `tomtom_<entry>` de la entrada en la [tarjeta de mapa](map-card/).
6. ¿Prefieres que te avise en lugar de mirarlo? Crea una automatización a partir del [plano Report Alerts](blueprint/), que se instala junto con la integración. Sin YAML.

La integración en sí se añade una sola vez. Cada entrada posterior se añade con **Añadir entrada** en el propio mosaico «TomTom»: una por área o ruta, cada una con sus propias entidades. La clave se pide una vez y sirve para todas.

Esa es toda la configuración. Las demás páginas tratan cada opción con más detalle.
