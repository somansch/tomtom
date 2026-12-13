---
title: "Flujo de tráfico"
description: "El flujo de tráfico de TomTom en el mapa de la tarjeta: de dónde vienen las teselas, lo que cuestan y cómo se dibujan."
---

**Mostrar el flujo de tráfico**, debajo del interruptor del mapa y activado de forma predeterminada, pone las teselas de flujo de TomTom sobre el mapa: cada carretera coloreada según cómo circula el tráfico por ella, del verde al rojo oscuro pasando por el amarillo y el rojo. Las teselas se sirven a través de la integración (la clave no llega nunca al navegador) y las obtiene el mapa para la vista que muestra, de nuevo cada vez que llega la consulta de la entrada, así que el flujo tiene la misma antigüedad que las incidencias que hay a su lado; ninguna mientras nadie mira. La integración guarda una tesela durante dos minutos, así que dos tarjetas con la misma vista comparten una descarga. Cada tesela cuenta en la entrada que mostraba la tarjeta (su sensor **Teselas de flujo este mes**) y en TomTom General; una clave gratuita tiene 200.000 al mes, y un panel que está abierto todo el día usa unos cientos.

## Coloreado y botón

**Diseño → Mapa** elige el coloreado (el predeterminado de TomTom muestra la congestión donde hay tráfico; los demás añaden las carreteras libres en verde, muestran la velocidad absoluta o el retraso) y lo opacas que se dibujan las teselas. Con la opción activada, un botón **Tráfico** junto al botón de actualizar, y otro bajo el título de la ventana emergente del formato mínimo, muestra u oculta el flujo por el momento, relleno mientras se muestra el flujo; **Mostrar el botón Tráfico**, en **General**, lo quita y deja el flujo dibujado, y **Diseño → Botón Tráfico** ajusta su símbolo, sus colores, su fondo y su fuente, como lo hace el del botón de actualizar. Funciona con los dos motores de mapas de Home Assistant.
