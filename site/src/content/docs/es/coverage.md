---
title: "En todo el mundo"
description: "Dónde notifican TomTom, blitzer.de y Lufop, y qué esperar donde no lo hacen."
---

La integración y su tarjeta hablan 30 idiomas en cualquier lugar. Lo que llena la lista depende de dónde esté el área o la ruta, porque cada fuente notifica en sus propios países:

| Fuente | Dónde notifica |
|---|---|
| **TomTom** | Atascos, cortes, obras y accidentes en más de 70 países: la mayor parte de Europa, Estados Unidos y Canadá, gran parte de Asia y Oriente Medio, Australia y Nueva Zelanda, partes de África y América Latina; consulta la [cobertura de mercados](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) de TomTom. Las rutas y los tiempos de viaje funcionan allí donde TomTom tiene mapas. No cubiertos por la Traffic API que usa esta integración: Japón y China. Corea del Sur solo se atiende a través de un punto de acceso coreano independiente que la integración no usa. |
| **blitzer.de** | Radares y controles, sobre todo en Alemania y el resto de Europa, con radares también más lejos, en Dubái, por ejemplo. Ninguno en Japón. |
| **Lufop** | Los 24 países de su lista: la mayor parte de Europa, el Reino Unido, Canadá, Australia, Nueva Zelanda, Marruecos y los Emiratos Árabes Unidos. Su plan gratuito está pensado para Francia, Bélgica y Suiza; un plan de pago abre el resto. |

Por eso, una ruta en Japón muestra su tiempo de viaje y su longitud, y una lista vacía. El árabe y el hebreo se leen de derecha a izquierda, también en la tarjeta.

![La tarjeta en árabe, leída de derecha a izquierda: una ruta en Dubái con su tiempo de viaje, un atasco de TomTom y cámaras de semáforo y radares de blitzer.de y Lufop](../../../assets/docs/tomtom-card-dubai.png)

![La tarjeta en japonés: una ruta de Yokohama a la estación de Tokio con su tiempo de viaje y su longitud, y sin incidencias, ya que la Traffic API de TomTom no cubre Japón](../../../assets/docs/tomtom-card-japan.png)

¿Conoces una fuente con una API pública para un país que estas tres dejan vacío? Las sugerencias son bienvenidas como [solicitud de función](https://github.com/somansch/tomtom/issues).
