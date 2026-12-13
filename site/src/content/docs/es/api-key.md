---
title: "La clave de API"
description: "Cómo conseguir una clave de API de TomTom gratuita, dónde se guarda y qué llega a ver TomTom."
---

Todo lo de aquí viene de TomTom, que necesita una clave de API. Es gratuita, y no hay que introducir ningún método de pago:

1. Regístrate en [developer.tomtom.com](https://developer.tomtom.com/).
2. Justo después, **API & SDK Keys** en el panel de allí ya muestra una clave, *My First API key*, con todas las API habilitadas. Cópiala.
3. Pégala en la configuración de la primera entrada. Se guarda en el almacenamiento privado del propio Home Assistant, nunca en una entrada, y sirve para todas las entradas de esta instalación. **Configurar** en la entrada **TomTom Ajustes** la sustituye para todas.

## Qué llega a ver TomTom

Lo que trata una entrada y nada más: el recuadro en el que busca un área o un rastreador, el inicio, el destino y los puntos de paso de una ruta, y una dirección tal como la escribiste. La posición de la casa de tu Home Assistant no se envía nunca: la comprobación de la clave pregunta por un punto fijo de Ámsterdam, y una dirección se busca sin dar preferencia a tu casa, así que una calle que existe en dos localidades necesita que escribas la suya.
