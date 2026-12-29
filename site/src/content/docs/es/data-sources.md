---
title: "Fuentes de datos"
description: "blitzer.de y Lufop como otras fuentes además de TomTom: qué añaden, cada cuánto se les pregunta y sus límites."
---

TomTom es la única fuente que tiene cada entrada. Las otras se activan para todas las entradas a la vez en **⚙ TomTom Ajustes → Configurar → Fuentes de datos**, y cada entrada sigue eligiendo sus tipos. Una fuente añade solo lo que TomTom no tiene, con tipos propios: no se toma de ella nada que TomTom también notifique, así que ninguna incidencia aparece dos veces en la lista.

## blitzer.de

Radares y controles de tráfico, fijos y móviles, en Alemania y sus países vecinos. Sin clave, sin cuenta. Vienen en siete tipos según lo que se mide (un radar fijo, uno móvil, un radar en remolque, una cámara de semáforo, un radar de tramo, un control de distancia, un control policial), cada uno con un símbolo propio, todos dibujados en rojo.

Un octavo tipo trae los avisos de tráfico de la policía, que blitzer.de transmite: un boletín redactado en alemán en un punto («A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn») en `description`, con la carretera y la localidad como lugar, bajo un megáfono en el mismo rojo.

Una incidencia recibe el nombre de lo que es exactamente (una cámara de semáforo y velocidad, un radar en un túnel, un control de alcoholemia) con su límite detrás, `speed_limit` como atributo; después la calle y la localidad, y después la nota propia de blitzer.de en `description`, si la tiene. Un radar móvil o un control lleva la confirmación de la comunidad: cuándo fue la última, `confirmed_at`, y cuántas, `confirmations`; la tarjeta muestra ambas, el número como hasta tres estrellas. Los controles de peso y de altura no se piden.

Cada incidencia dice quién la notificó en `provider` (`tomtom`, `blitzer` o `lufop`), y la tarjeta puede mostrar el logotipo de la fuente bajo su símbolo: **Logotipo del proveedor** en **Ajustes → Lista**.

### Cada cuánto se le pregunta

En un área se pregunta a la fuente una vez por consulta; y cuando la respuesta vuelve agrupada, lo que ocurre en una ciudad por encima de unos cientos de marcadores, cada grupo se vuelve a pedir en un recuadro más pequeño: un círculo de 10 km sobre Múnich supuso unas 30 peticiones por consulta. A lo largo de una ruta en directo se pregunta recuadro a recuadro, cada 6 km, como máximo 40 recuadros por consulta, y solo se conserva lo que está a menos de 60 m de la línea de la ruta: la carretera y sus márgenes, la misma tolerancia que mantiene la integración Blitzer para una ruta calculada por TomTom.

Se sabe que blitzer.de ha bloqueado alguna dirección que consultaba con demasiada frecuencia, así que una hora entre consultas es el ritmo sensato para una entrada con esta fuente activada. Cada petición se cuenta en el sensor **blitzer.de este mes** de la entrada y en el total de la instalación; no hay ninguna cuota con la que compararlas. Una consulta a blitzer.de que falla no afecta a la de TomTom: las incidencias que trajo por última vez se quedan hasta que vuelva a responder, y el registro lo dice una vez.

Unas palabras sobre su origen: blitzer.de no ha publicado ninguna API. La integración lee lo que lee el mapa del propio sitio, como la integración Blitzer lleva años haciendo; eso puede cambiar o cerrarse a criterio de blitzer.de, y es la razón por la que la fuente está desactivada hasta que la actives.

## Lufop

Radares fijos, móviles (entre ellos los que hay en obras) y de semáforo, y radares de tramo, de la base de datos de radares de [lufop.net](https://lufop.net): una API documentada con una clave personal gratuita de [api.lufop.net](https://api.lufop.net/), que se introduce en **Fuentes de datos** con el único país por el que pregunta cada entrada. Una petición se limita a un país, y el plan gratuito responde para Francia, Bélgica y Suiza, con 200 peticiones al día, 10 por minuto y 200 radares por petición. Con una clave guardada, la lista ofrece los países que permite su plan.

La integración separa cada petición de la instalación al menos 6,5 s de la anterior y pregunta por una ruta en círculos de 5 km cada 8 km, como máximo 12 por consulta, así que una ruta larga y un intervalo corto son lo que hay que vigilar frente a las 200 del día.

Los radares vienen en los cuatro tipos que Lufop sabe distinguir; `provider` dice `lufop`. Un radar que incluyen tanto blitzer.de como Lufop, del mismo tipo y a menos de 40 m, es una sola incidencia, la de blitzer.de con su nota y sus confirmaciones, y `providers` nombra a ambas.

### El día de Lufop

El plan de Lufop cuenta por días, de medianoche a medianoche UTC, así que sus peticiones se cuentan también por ese mismo día: **Lufop hoy** por entrada y para la instalación, con las 200 del plan y lo que queda como atributos; y el aviso de cuota lo dice, como reparación y en el sensor **Cuota en riesgo**, en cuanto el recuento de hoy alcanza la parte fijada en la sección **Lufop** del aviso de cuota: el 80 % si no se cambia, con un interruptor propio.

Ahí cuentan las cifras del propio Lufop: cada cuarto de hora la integración pregunta al documento de la clave de Lufop (una llamada que no cuesta cuota) cuántas peticiones ha usado hoy la clave y cuántas permite su plan. Lufop cuenta también todo lo demás que usa la clave, y el límite de un plan de pago sustituye a las 200 gratuitas. El sensor lleva lo que queda como `lufop_remaining_today` y el plan como `lufop_plan`.

Una vez gastado el día, la reparación lo dice con sus propias palabras: Lufop rechaza cualquier petición hasta la medianoche UTC, y la reparación indica esa hora en hora local.

![La tarjeta en alemán en una ruta hacia Berlín: la ruta con su flujo de tráfico, la barra de tipos junto al mapa, un carril cerrado de TomTom con su descripción y un radar móvil de blitzer.de confirmado por la comunidad con tres estrellas](../../../assets/docs/tomtom-card-berlin.png)
