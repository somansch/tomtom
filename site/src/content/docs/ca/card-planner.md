---
title: "Planificar una ruta"
description: "El planificador de la targeta: triar els llocs, calcular la ruta amb el seu trànsit i desar-la com a entrada."
---

La targeta calcula una ruta al moment: tria els llocs, mira el camí amb el seu trànsit i les seves incidències, i conserva-la com a entrada si val la pena.

## Els llocs

**+ Ruta nova** al final del desplegable d'entrades obre un planificador a sota: origen, tantes parades com vulguis i la destinació. Cada lloc és la posició d'una entitat, una zona, el centre del mapa o una adreça amb suggeriments mentre escrius - d'arreu, no només del teu país, i mai amb preferència per la posició de casa teva. Intercanvia els extrems, afegeix o treu parades.

![El selector de llocs del planificador: la posició d'una entitat, una zona, el centre del mapa o una adreça](../../../assets/docs/tomtom-card-new-route.png)

## Calcula

**Calcula** dibuixa la ruta de TomTom del moment amb el seu flux de trànsit - verd on el trànsit circula lliurement, groc, taronja o vermell on TomTom valora un retard, gris on està tallada - dins d'una vora taronja, amb el seu temps de viatge i el seu retard. Les seves incidències ocupen el lloc de les de l'entrada: al mapa, com a símbols al llarg de la ruta, i a la llista, amb la distància al llarg de la ruta des de l'origen. Amb blitzer.de o Lufop activats, els seus radars i controls al llarg de la ruta també hi són, demanats amb els tipus que els valors per defecte per a rutes noves activen per a cada font.

**Descarta**, o tancar el planificador, torna la ruta o el cercle de l'entrada i les seves incidències.

![Una ruta planificada de Sweetwater al port de Miami, Florida, dibuixada amb el seu flux de trànsit dins d'una vora taronja, amb el temps de viatge, el retard, la longitud i dues incidències, un embús i unes obres, a punt per desar com a entrada de ruta](../../../assets/docs/tomtom-card-new-route-FL.png)

## Desa com a ruta

**Desa com a ruta** en fa una entrada de ruta, amb els valors per defecte de [TomTom Configuració](../setup/#tomtom-configuració), i la targeta hi canvia tan bon punt arriba la seva primera consulta. El botó hi és per als administradors, que són els qui Home Assistant deixa crear una entrada; tots els altres tenen la ruta i les seves xifres sense el botó.

En el format horitzontal el planificador és al costat del mapa, sobre la llista. El mínim no en té. El que costen una previsualització i una ruta desada és a [què costa una consulta](../quota/#què-costa-una-consulta).
