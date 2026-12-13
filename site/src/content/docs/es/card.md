---
title: "La tarjeta TomTom"
description: "La tarjeta que viene con la integración: cómo añadirla, sus tres formatos y lo que puede hacer."
---

La tarjeta propia de la integración. Una lista que responde a «qué hay en mi camino ahora mismo», por entrada: todas las incidencias que TomTom tiene para ella, las más cercanas primero, con un mapa encima que puede reflejar la lista o dirigirla; y, en una ruta en directo, cuánto se tarda ahora mismo.

Viene con la integración. No hay nada que descargar, nada que copiar en `www` y nada que registrar como recurso del panel: la tarjeta está ahí, como **TomTom** en el selector de tarjetas. El recurso que aparece en **Configuración → Paneles de control → Recursos** es el de la propia integración.

Todo lo que dibuja está ya en el estado del propio frontend: las incidencias son entidades `geo_location`, los nombres de las entradas y su modo de búsqueda vienen del registro de dispositivos, el momento de la última actualización y el tiempo de viaje del sensor **Incidencias** de la entrada, y lo que todavía cuenta como nuevo del periodo de la propia entrada. Las distancias vienen en km o millas, según [TomTom Ajustes](../setup/#tomtom-ajustes) o el sistema de unidades de tu Home Assistant, y los números, las horas y las fechas se escriben como dice tu perfil: su formato de número, de hora y de fecha, y su zona horaria.

Puedes probar la tarjeta, con su editor, en la [página de inicio](../../#playground) de este sitio.

## Añadirla

- **Añadir tarjeta → TomTom.** Sin ninguna entrada elegida, la tarjeta ofrece todas las configuradas en un desplegable propio.
- **La pestaña «Por entidad» del selector de tarjetas.** Elige cualquier incidencia, recuento o la entidad «Nueva durante», y la tarjeta se ofrece para ella, ya fijada a la entrada a la que pertenece esa entidad.

## Formatos

`layout`, el primer ajuste del editor. La imagen muestra los tres, en una ruta en Atlanta:

![La tarjeta TomTom en sus tres formatos en una ruta de Marietta a Downtown Atlanta: vertical y horizontal con el tiempo de viaje, el retraso por tráfico, el flujo de tráfico en el mapa y a lo largo de la ruta, el accidente y los atascos del camino, la barra de tipos y el botón de Google Maps, y el formato mínimo de una línea](../../../assets/docs/tomtom-card-overview.png)

| Valor | Qué es |
|---|---|
| `portrait` | El mapa arriba, la lista debajo. El predeterminado. |
| `landscape` | Mapa y lista uno al lado del otro. |
| `minimal` | Una línea con hasta cuatro partes: todo lo que notifica la entrada, lo que aún es nuevo, lo que cuestan los atascos que hay entre ello y, en una ruta en directo, cuánto se tarda ahora mismo, coloreado según su retraso. Cada una abre la ventana emergente con lo que ha contado. |

## Lo que puede hacer

- **Elegir la entrada en la tarjeta**, o fijarla a una.
- **Mostrar cuánto se tarda ahora mismo en una ruta en directo.** El tiempo de viaje está en grande bajo el título, y la línea que tiene debajo dice cuánto de él es tráfico, en verde, amarillo o rojo según los umbrales que elijas.
- **Un mapa que responde a la lista.** Al hacer clic en una entrada, el mapa puede centrarse en esa incidencia.
- **Dibujar una ruta en el mapa**, debajo de las incidencias, ajustada a la vista cuando la tarjeta la dibuja por primera vez; en una entrada de ruta, cada distancia es el recorrido a lo largo de la ruta desde su inicio, así que la lista se lee en el orden de marcha.
- **Dibujar el tramo de carretera que abarca cada incidencia**, como una banda bajo su símbolo en el color de su tipo: rojo oscuro para una carretera cortada, con una raya blanca discontinua en el centro; naranja para obras y un carril cerrado; rojo para un atasco; ámbar para todo lo demás. El símbolo del mapa y el que está al principio de la fila de la incidencia también llevan ese color, así que la lista se lee como el mapa.
- **Tu propio símbolo y color por tipo de aviso**, en **Diseño → General → Tipos de aviso**: en el marcador del mapa, la banda a lo largo de la carretera, la lista y la barra. Vacío conserva el símbolo de la integración y los colores de arriba.
- **Una barra de los tipos que hay en el mapa**, entre el mapa y la lista, con un símbolo por cada tipo que contiene el mapa y cuántos hay; un clic oculta ese tipo en el mapa y en la lista, un segundo clic lo vuelve a mostrar. Se recuerda en este navegador para esta tarjeta.
- **Un clic en una incidencia abre su página.** **Un clic en el mapa abre el aviso**, en los ajustes del mapa, hace que un clic en un símbolo abra una incidencia de blitzer.de en el mapa de blitzer.de y una de TomTom en el planificador de rutas de TomTom, con el zoom ajustado a su tramo. Lufop no tiene página para un radar.
- **Mantener el mapa cuando no hay incidencias**, ajustado al círculo en el que busca la entrada o a su ruta.
- **Un tema propio para el mapa.** **Tema del mapa**, en **Diseño → Mapa**, dibuja el mapa claro u oscuro sea cual sea el tema del panel, por ejemplo un mapa claro en un panel oscuro; **Automático** sigue el tema de Home Assistant.
- **Abrir la entrada en Google Maps.** **Mostrar el botón de Google Maps**, en **Ajustes → General**, pone la chincheta de Google arriba a la derecha en el mapa, y en el mapa de la ventana emergente del formato mínimo. Un clic abre una ruta con su inicio, sus paradas y su destino en el planificador de rutas de Google, y un área o un rastreador en su centro, en una pestaña nueva. Desactivado de forma predeterminada.
- **Mostrar el flujo de tráfico.** La coloración de las carreteras propia de TomTom, puesta sobre el mapa mientras la tarjeta está visible. Consulta [Flujo de tráfico](../card-traffic/).
- **La lista sigue al mapa.** El mapa muestra todas las incidencias de la entrada; la lista, las que están dentro de la parte visible: mueve el mapa o cambia el zoom, y la lista lo sigue. **La lista sigue al mapa**, en **Contenido**, lo desactiva, y la lista las muestra todas. El símbolo de cada incidencia está sobre su punto, igual que la burbuja de un grupo, y no sobre una punta debajo de él, así que en el mapa se lee dónde está una incidencia.
- **Planificar una ruta en la tarjeta**, con inicio, paradas y destino, y guardarla como entrada. Consulta [Planificar una ruta](../card-planner/).
- **Ordenar por distancia, las más recientes o las más antiguas.** **Medir la distancia desde el centro de la entrada, desde el mapa o desde una persona o zona.**
- **Marcar lo que es nuevo**, según los periodos de la propia entrada, con una insignia que reduce la tarjeta a las incidencias nuevas.
- **Decir lo que cuestan los atascos**: una insignia roja junto a la de NUEVO suma el retraso de todas las incidencias que llevan uno y, al hacer clic, reduce la tarjeta a esas incidencias.
- **Plegar una lista larga**, **actualizar a petición** con un botón que también dice cuánto hace que se consultó la entrada por última vez, y **una acción al tocar en el formato mínimo**.
- **Decir cuándo falta algo.** Una línea encima de la lista, y encima de la de la ventana emergente, mientras la última actualización de la entrada ha fallado y lo que se muestra es de antes, mientras un área o un rastreador se queda sin incidencias de TomTom porque no quedan peticiones de Incident Details, y mientras las incidencias nuevas de una ruta llegan sin sus detalles.

![El botón de Google Maps arriba a la derecha en el mapa de una ruta de Elizabeth, pasando por Newark y Clifton, a Paterson, Nueva Jersey, con su descripción emergente Abrir en Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
