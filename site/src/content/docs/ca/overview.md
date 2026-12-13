---
title: "Visió general"
description: "Què fa la integració TomTom per a Home Assistant, per a qui és i l'inici ràpid."
---

Saber què hi ha a la carretera sol voler dir obrir una app al mòbil. Aquesta integració porta les incidències de trànsit de TomTom a Home Assistant: embussos, carreteres i carrils tallats, obres, accidents, vehicles avariats i el temps que fa a la carretera - i, per a un trajecte diari, quant es triga ara mateix. Poden ser al teu panell, alimentar les notificacions que ja fas servir i respondre «què hi ha ara mateix allà fora» sense que ho hagis de buscar.

Configures una àrea o una ruta. Una àrea és un punt central més un radi. Una ruta la calcula TomTom a partir d'un origen i una destinació - de nou a cada consulta, amb el trànsit del moment. El que TomTom hi informa arriba com a entitats `geo_location`. Funcionen de manera nativa a la [targeta de mapa](https://www.home-assistant.io/dashboards/map/) de Home Assistant, cadascuna amb la seva distància, la seva carretera, el tram que cobreix i què és realment.

Tot ve de les API pròpies de TomTom, amb una sola clau gratuïta: Traffic Incident Details per a les incidències d'una àrea, la Routing API per a una ruta en directe i les seves incidències, la Search API per a les adreces amb què es configura una ruta, i les tessel·les de Traffic Flow que la targeta posa sobre el seu mapa.

![La targeta de TomTom en els seus tres formats en una ruta de Marietta al centre d'Atlanta: vertical i horitzontal amb el temps de viatge, el retard per trànsit, el flux de trànsit al mapa i al llarg de la ruta, l'accident i els embussos del camí, la barra de tipus i el botó de Google Maps, i el format mínim d'una sola línia](../../../assets/docs/tomtom-card-overview.png)

Motius habituals per fer-la servir:

- **Assabentar-te'n en el moment que apareix alguna cosa nova.** Una notificació push, un avís de veu o el que ja facis servir. El [blueprint](blueprint/) inclòs ho configura sense gens de YAML.
- **Preguntar què hi ha abans de sortir.** Un sol missatge que enumera tot el que hi ha informat - a una hora fixa, quan surts de casa o quan el demanes.
- **Saber quant es triga ara mateix.** Una ruta d'origen a destinació es calcula a cada consulta amb el trànsit del moment: el camí més ràpid ara mateix, els minuts que es triga i quants són de retard, com a sensors i a la targeta - i les incidències exactament d'aquest camí. Vegeu [Ruta](route/).
- **Posar-ho en un panell.** La [targeta de TomTom](card/) ve amb la integració: les incidències de l'entrada en una llista, primer les més properes, amb un mapa a sobre, el tram de carretera que cobreix cada incidència dibuixat sota el seu símbol i el temps de viatge en gran sota el títol. Res a baixar ni cap recurs a registrar.
- **Veure com flueix el trànsit.** El mapa de la targeta posa el flux de trànsit de TomTom sobre les carreteres, obtingut per a la vista que tens en pantalla mentre mires - així un trajecte vigilat mostra com es forma l'embús abans que se n'informi. Vegeu [Flux de trànsit](card-traffic/).
- **Veure-ho en un mapa**, amb un símbol per tipus d'incidència i una font de mapa per entrada.
- **Vigilar un trajecte en lloc d'un cercle.** Deixa que TomTom calculi la ruta, i la cerca la segueix.
- **Mostrar una incidència en una línia.** Cada entitat porta un `summary` ja preparat, de manera que una targeta o una notificació fa servir un camp en lloc de sis.

TomTom registra cada incidència sota un de tretze tipus: un embús, un carril tallat, una carretera tallada, obres, un accident, un vehicle avariat, condicions perilloses, boira, pluja, gel, vent, una inundació - i el que no sap anomenar. Cadascun és un interruptor de l'entrada, de manera que una entrada pot informar només de talls i accidents mentre una altra ho agafa tot; vegeu [Tipus d'incidència](kinds/).

Hi ha una cosa més que només és a la targeta, no en una entitat: el [flux de trànsit](card-traffic/), les carreteres acolorides segons com s'hi mou el trànsit, obtingut per a la part del mapa en pantalla només mentre algú la mira.

## Inici ràpid

1. **Instal·la-la** des del [Marketplace (HACS)](installation/#marketplace-hacs) o [a mà](installation/#manual).
2. Aconsegueix una clau d'API gratuïta de TomTom - la configuració de la primera entrada t'explica com, i és cosa d'un minut: registra't a [developer.tomtom.com](https://developer.tomtom.com/) i la clau t'espera al tauler. Sense mètode de pagament.
3. Ves a **Configuració → Dispositius i serveis → Afegeix integració** i cerca «TomTom». Enganxa la clau, defineix els valors per defecte amb què comença cada ruta nova - o deixa'ls com són - i acaba o passa directament a la teva primera entrada: dona-li un nom i tria un mode de cerca ([Afegir una àrea, un rastrejador o una ruta](setup/)).
4. Tria de què s'ha d'informar: els tretze [tipus d'incidència](kinds/). Tots activats per defecte.
5. Posa-ho en un panell. **Afegeix targeta → TomTom** et dona la [targeta que ve amb la integració](card/). O posa la font `tomtom_<entry>` de l'entrada a la [targeta de mapa](map-card/).
6. Prefereixes que t'avisin en lloc de mirar-ho? Crea una automatització a partir del [blueprint Report Alerts](blueprint/), que s'instal·la juntament amb la integració. Sense YAML.

Afegeix la integració mateixa només una vegada. Cada entrada posterior s'afegeix des d'**Afegeix entrada** a la mateixa fitxa «TomTom» - una per àrea o ruta, cadascuna amb les seves entitats. La clau es demana una sola vegada i serveix per a totes.

Aquesta és tota la configuració. Les altres pàgines expliquen les opcions amb més detall.
