---
title: "Cuota"
description: "Lo que cuesta cada consulta, cómo cuenta la integración, cuándo avisa y qué ocurre cuando se agota una cuota."
---

El nivel gratuito de TomTom es un número de peticiones por API y mes. La integración cuenta cada petición que envía, avisa antes de que se agoten las peticiones de un mes, puede limitar lo que gasta un día y mantiene todas las entradas en marcha cuando a una API no le queda ninguna.

## Lo que cuesta una consulta

| API | Se usa para | Gratis al mes |
|---|---|---|
| Traffic Incident Details | las incidencias de un área o de un rastreador: una petición por consulta, una más por cada 10.000 km² de búsqueda. En una ruta, una por cada cinco incidencias nuevas, pedida una sola vez | **2.500** |
| Routing | una ruta en directo y sus incidencias: una petición por consulta dentro de sus horas; en el planificador de la tarjeta, una para la vista previa y una al guardarla (dos con el camino de vuelta) | 20.000 |
| Search (Geocoding) | las direcciones con las que se configura una ruta; la única búsqueda que comprueba la clave | 20.000 |
| Search API | las sugerencias mientras se escribe una dirección en el planificador de la tarjeta: una petición por pausa (a partir de tres letras) | **2.500** |
| Teselas ráster de Traffic Flow | el flujo en el mapa de la tarjeta: unas pocas por vista, obtenidas de nuevo con cada consulta de la entrada mientras alguien mira | 200.000 |

Las 2.500 de Incident Details son las que hay que planificar: son unas tres consultas por hora entre todas las entradas de la instalación. Con la hora predeterminada, un área gasta unas 720 al mes; una ruta en directo, solo lo que cuestan sus incidencias nuevas, ya que las incidencias en sí vienen con la petición de Routing. Cada formulario dice lo que cuesta su entrada. Lo que TomTom cobra más allá del nivel gratuito está en su [página de precios](https://developer.tomtom.com/pricing).

Lo que mantiene bajo el recuento:

- **Un intervalo de actualización más largo** en un área o un rastreador: cada consulta es una petición de Incident Details. Con **0**, la entrada se consulta solo cuando lo pide la acción `tomtom.refresh`.
- **Días y horas en una ruta**: fuera de ellos no se obtiene nada.
- **Obtener los detalles de las incidencias** desactivado en una ruta, o **Minutos entre las peticiones de detalles** debajo; consulta [Ruta (inicio/destino)](../route/).
- **El flujo de tráfico en menos tarjetas**: sus teselas tienen una cuota propia.

## Llevar la cuenta

Cada entrada lleva un sensor **Peticiones a TomTom este mes**, con el recuento por API como atributos, y a su lado un sensor por API. El dispositivo **TomTom General** tiene lo mismo para todas las entradas juntas, así que el gasto del mes está en la página del dispositivo y en el historial; consulta [Entidades creadas](../entities/). Cuentan lo que pide esta integración: una clave que se usa también en otro sitio tiene un recuento más alto en TomTom.

![Los sensores de diagnóstico de TomTom General: todas las peticiones este mes, un contador por API con blitzer.de y las teselas de flujo, Lufop hoy, y Cuota en riesgo sin problemas](../../../assets/docs/tomtom-quota-check.png)

## El aviso antes de que se agote un mes

Desde el octavo día del mes, el recuento de cada API se proyecta al final del mes con el ritmo llevado hasta entonces y la duración real del mes. El aviso llega en dos etapas, cada una como reparación en **Configuración → Sistema → Reparaciones** que nombra la API y las cifras: «14200 de 20000 solicitudes Routing gratuitas tras 18 días; a este ritmo, unas 24500 a fin de mes»:

| Etapa | Cuándo | Reparación |
|---|---|---|
| Primera | La proyección alcanza una parte del cupo gratuito: el 80 % si no se fija otra cosa. | **Las solicitudes Routing del mes escasean** |
| Segunda | La proyección alcanza el cupo completo. | **El cupo Routing no alcanzará para el mes** |

Ambas desaparecen por sí solas cuando baja el ritmo, y con el mes nuevo. El sensor **Cuota en riesgo** de TomTom General está encendido durante las dos, para una automatización que lo reenvíe, y la proyección está en cada sensor por API como `projected_month`.

## El límite diario de Incident Details

Un aviso no detiene nada; el límite diario sí. **Peticiones de Incident Details al día, como máximo** cuenta todas las entradas juntas de medianoche a medianoche UTC. Una vez alcanzado, no se envía ninguna petición de Incident Details hasta el día siguiente, con el efecto que tiene [una cuota agotada](#cuando-se-agota-una-cuota), y la reparación **Las peticiones de Incident Details del día se han agotado** nombra el recuento, el límite y la hora a la que termina en tu zona horaria. **Cuota en riesgo** está encendido mientras tanto.

**80** si no se fija otra cosa, con lo que las 2.500 alcanzan para el mes; **0** es sin límite. Una sola área consultada cada 15 minutos son 96 al día: alarga su intervalo o sube el número.

## Cuando se agota una cuota

TomTom cuenta por API, y responde con *insufficient funds* (fondos insuficientes) por la que no tiene más peticiones, mientras las demás siguen respondiendo. Eso no es una clave rechazada: la integración crea la reparación **A TomTom no le quedan peticiones de Incident Details**, con la API y el recuento del mes, y cada entrada sigue funcionando con lo que todavía recibe.

| Entrada | Sin Incident Details |
|---|---|
| Área, rastreador | Sin incidencias de TomTom. Los radares de las otras fuentes y el flujo de tráfico se mantienen. |
| Ruta | La ruta, su tiempo de viaje y sus incidencias se mantienen. Las incidencias nuevas llegan tal como las nombra la propia ruta (tipo, lugar y retraso), sin el tramo completo, los números de carretera, la descripción de TomTom y sus horarios. |

- El sensor **Incidencias** de la entrada muestra `incident_details_ok: false` mientras dure, y la [tarjeta](../card/) lo dice encima de su lista.
- Se vuelve a preguntar a la API con la siguiente petición que haya para ella, no antes de una hora tras el rechazo. La reparación desaparece con la primera respuesta, y las incidencias que vuelven con ella no se anuncian como nuevas.
- Sin Routing no se puede calcular una ruta: su consulta falla; consulta [cuando falla una petición](#cuando-falla-una-petición).

![La tarjeta en una ruta de Marietta a Downtown Atlanta con su tiempo de viaje, su mapa y una incidencia de obras, y encima de la lista la línea: Las incidencias nuevas llegan sin detalles: las peticiones de Incident Details están agotadas por ahora](../../../assets/docs/tomtom-card-quota-reached.png)

## Ajustes de la cuota

**TomTom Ajustes → Configurar → Aviso de cuota** tiene dos secciones, ambas plegadas hasta que se abren:

| Sección | Campo | Predeterminado | Qué hace |
|---|---|---|---|
| **TomTom** | **Avisar cuando las solicitudes del mes escaseen o no vayan a alcanzar** | activado | Las dos etapas del [aviso del mes](#el-aviso-antes-de-que-se-agote-un-mes). |
| **TomTom** | **Avisar a partir de esta parte de las solicitudes del mes** | 80 % | Dónde empieza la primera etapa; con 100 % las dos etapas son una. Una instalación anterior a la 1.1.0 conserva el 100 % que tenía. |
| **TomTom** | **Peticiones de Incident Details al día, como máximo** | 80 | [El límite diario](#el-límite-diario-de-incident-details); 0 es sin límite. |
| **Lufop** | **Avisar cuando las peticiones del día escaseen o se agoten** | activado | Lo mismo para el día de Lufop; consulta [Fuentes de datos](../data-sources/). |
| **Lufop** | **Avisar a partir de esta parte de las peticiones del día** | 80 % | Dónde empieza la primera etapa de Lufop; la segunda llega cuando se han usado todas las peticiones del día. |

Los interruptores son para los avisos. Una cuota que TomTom declara agotada y un límite diario alcanzado se notifican digan lo que digan.

## Cuando falla una petición

Una petición que TomTom rechaza hace fallar la consulta cuando la entrada no puede prescindir de ella: una clave que ha dejado de funcionar, o una ruta sin más peticiones de Routing. Tres consultas fallidas seguidas crean una reparación en **Configuración → Sistema → Reparaciones** que nombra el motivo.

TomTom también limita una clave gratuita a cinco peticiones por segundo, entre todas las API. La integración mantiene cada petición de la instalación detrás de una sola compuerta, cuatro por segundo y cuatro en curso como máximo, así que un reinicio que arranca todas las entradas a la vez se queda dentro del límite.
