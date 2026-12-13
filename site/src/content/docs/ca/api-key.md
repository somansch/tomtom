---
title: "La clau d'API"
description: "Com aconseguir una clau d'API gratuïta de TomTom, on es desa i què arriba a veure TomTom."
---

Tot el que hi ha aquí ve de TomTom, que necessita una clau d'API. És gratuïta, i no cal introduir cap mètode de pagament:

1. Registra't a [developer.tomtom.com](https://developer.tomtom.com/).
2. Just després, **API & SDK Keys** al tauler ja mostra una clau, *My First API key*, amb totes les API activades. Copia-la.
3. Enganxa-la a la configuració de la primera entrada. Es desa a l'emmagatzematge privat de Home Assistant, mai en una entrada, i serveix per a totes les entrades d'aquesta instal·lació. **Configura** a l'entrada **TomTom Configuració** la substitueix per a totes.

## Què arriba a veure TomTom

Allò de què tracta una entrada i res més: la caixa on cerca una àrea o un rastrejador, l'origen, la destinació i els punts de pas d'una ruta, i una adreça tal com l'has escrit. La posició de casa del teu Home Assistant no s'envia mai - la comprovació de la clau pregunta per un punt fix d'Amsterdam, i una adreça es cerca sense donar preferència a casa teva, de manera que si un carrer existeix en dues poblacions cal escriure també la població.
