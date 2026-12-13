---
title: "Ruta"
description: "Una ruta que TomTom torna a calcular a cada consulta, amb el trànsit del moment: els seus camps, els seus sensors i què costa."
---

Una ruta que TomTom calcula a partir d'un origen, una destinació i punts de pas opcionals - i que torna a calcular a cada consulta, amb el trànsit del moment: el camí més ràpid ara mateix, quant es triga, quina part és retard i les incidències exactament d'aquest camí. Cada extrem és una zona, un punt al mapa o una adreça; una adreça es cerca amb el geocodificador de TomTom i es mostra abans d'acceptar-la.

## Els camps

| Camp | Descripció |
|---|---|
| **Crea també el camí de tornada** | Una segona entrada, de destinació a origen, calculada en aquest sentit - en una autopista el camí de tornada és l'altra calçada, i un embús en una no ho és a l'altra. **Nom del camí de tornada** li posa nom; «Casa» i «Feina», per exemple. Només s'ofereix mentre es configura una ruta. |
| **Dies en què la ruta es manté actualitzada**, **Des de**, **Fins a** | Quan es consulta la ruta. Fora d'aquestes hores no s'obté res - ni la ruta ni les incidències - fins que ho demana l'acció `tomtom.refresh`. Tots els dies i la mateixa hora als dos extrems vol dir sempre; un interval que passa de mitjanit continua l'endemà. El camí de tornada té les seves pròpies hores al mateix formulari, ja que es fa a una altra hora del dia. |
| **Obtén els detalls de les incidències** | Si es demana a Incident Details la resta d'una incidència nova: tot el tram, on comença i on acaba, els números de carretera, el text de TomTom i els horaris - una petició per cada cinc incidències noves. Activat per defecte. Desactivat, la ruta no costa cap petició a Incident Details, i les seves incidències mostren el que la ruta mateixa anomena: tipus, lloc i retard. |
| **Minuts entre les peticions de detalls** | Cada quant es demanen els detalls, independentment de cada quant es consulta la ruta. Buit - el valor per defecte - és a cada consulta. Amb 30, una incidència nova apareix de seguida tal com l'anomena la ruta i els detalls arriben en mitja hora com a molt: diverses incidències per petició, i cap per a un embús que mentrestant ja ha desaparegut. |

La ruta mateixa es redueix a uns centenars de punts i es desa amb l'entrada, i a cada consulta se substitueix per la ruta del moment. Quan el camí més ràpid passa a ser un altre, l'entrada dispara un esdeveniment `tomtom_route_changed`.

## Què afegeix una ruta

Una ruta en directe aporta més que les seves incidències:

- Tres sensors més: **Temps de viatge**, **Retard per trànsit** i **Longitud de la ruta**, en minuts i quilòmetres, amb el temps sense trànsit, el temps habitual per a aquella hora i el moment en què es van calcular com a atributs.
- El **retard** és el temps de viatge menys el temps en carretera lliure - sigui el que sigui el que hi ha pel mig. El `trafficDelayInSeconds` de TomTom només compta els embussos, i unes obres a pas de tortuga costen minuts que no hi compta.
- A la [targeta](../card/): el temps de viatge en gran sota el títol, la línia de sota que diu quina part és trànsit en verd, groc o vermell, i els trams de la ruta que el trànsit alenteix, acolorits al llarg de la línia.
- Les incidències mateixes venen amb cada ruta, sense cap petició addicional: la Routing API anomena el que la ruta travessa - un embús, unes obres, un tall, un accident - com a seccions seves, cadascuna amb l'id de TomTom. Per a les noves es demana a Incident Details la resta - el text de TomTom, la carretera, on comença i on acaba el tram, des de quan i fins quan - cinc incidències per petició, i la resposta es conserva, de manera que un embús que dura una hora es demana una sola vegada i no a cada consulta. Mentre no li arriba el torn, una incidència mostra el que diu la secció. Només es demanen els detalls de les incidències que l'entrada mostra - un tipus desactivat, un embús per sota d'**Embús a partir d'aquest retard** o una incidència de la llista negra no costen res - i **Obtén els detalls de les incidències** desactiva aquestes peticions o les espaia.

## Recomanat per a un trajecte diari

Una ruta d'anada i el camí de tornada, cadascuna amb les seves hores - de 06:00 a 09:00 els dies feiners per anar a la feina, de 15:00 a 19:00 per tornar a casa - consultades cada 15 minuts. Dins d'aquestes hores cada consulta és una petició a Routing, més una petició a Incident Details per cada cinc incidències noves; fora d'elles, cap.
