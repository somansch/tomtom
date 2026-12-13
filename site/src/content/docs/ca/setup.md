---
title: "Configuració"
description: "Afegir la integració, la seva primera entrada, els tres modes de cerca i l'entrada TomTom Configuració."
---

Ves a **Configuració → Dispositius i serveis**. Fes servir **Afegeix integració** a baix a la dreta i cerca «TomTom». La primera vegada, això és la configuració mateixa: la [clau d'API](../api-key/), després els [valors per defecte per a rutes noves](#tomtom-configuració) - els dies i les hores, el camí de tornada, els tipus d'incidència i la configuració opcional amb què comença cada ruta, tot modificable més endavant a **TomTom Configuració → Configura** - i després l'elecció: **Acaba la configuració** o **Afegeix ara la primera àrea, rastrejador o ruta**.

La integració s'afegeix només una vegada. Per vigilar diversos llocs - per exemple «Casa» i «Trajecte» - obre la fitxa «TomTom» i fes servir el seu propi **Afegeix entrada**. Una entrada per àrea o ruta, cadascuna amb les seves entitats.

## Els modes de cerca

Després de posar nom a l'entrada, tria un mode de cerca:

- **Àrea (radi)** - el mode clàssic: un punt central més un cercle amb un radi - vegeu [Àrea i rastrejador de dispositiu](../area/).
- **Rastrejador de dispositiu (radi)** - el mateix cercle, al voltant d'un rastrejador en lloc d'un punt fix - vegeu [Rastrejador de dispositiu](../area/#rastrejador-de-dispositiu-radi).
- **Ruta (origen/destinació, en directe amb el trànsit)** - la ruta que TomTom calcula a partir d'un origen, una destinació i punts de pas opcionals, de nou a cada consulta - vegeu [Ruta](../route/).

La clau s'ha donat durant la configuració, de manera que cap entrada la demana; **Configura** a l'entrada **TomTom Configuració** la substitueix.

## Canviar una entrada

Tots els camps es poden canviar més endavant. Obre **Configuració → Dispositius i serveis**, troba l'entrada i fes clic a **Configura**. La clau es canvia en un sol lloc per a totes les entrades: **Configura** a l'entrada **TomTom Configuració** que la integració crea per a si mateixa.

## TomTom Configuració

**⚙ TomTom Configuració** és una entrada que la configuració crea sola, abans de qualsevol àrea o ruta. El seu **Configura** té cinc coses:

- **La clau d'API**, per a totes les entrades - vegeu [La clau d'API](../api-key/).
- **Valors per defecte per a rutes noves** - els dies i les hores en què una ruta es manté actualitzada, si el camí de tornada es crea juntament amb ella, els tipus d'incidència i la configuració opcional amb què comença cada ruta nova, i l'entitat des d'on surt una ruta planificada a la targeta.
- **Avís de quota** - vegeu [Quota](../quota/).
- **Fonts de dades** - vegeu [Fonts de dades](../data-sources/).
- **Unitat de distància** - quilòmetres o milles per a totes les entrades alhora, mesuri el que mesuri la resta de Home Assistant: les distàncies de les incidències, el seu `summary`, els esdeveniments i tot el que hi ha a la targeta. **Unitat de Home Assistant** és el valor per defecte. El sensor **Longitud de la ruta** té una unitat pròpia, que es canvia a la configuració de l'entitat.

![Configura a l'entrada TomTom Configuració: canviar la clau d'API, els valors per defecte per a rutes noves, l'avís de quota i les fonts de dades](../../../assets/docs/tomtom-config.png)
