---
title: "La targeta de TomTom"
description: "La targeta que ve amb la integració: com afegir-la, els seus tres formats i què sap fer."
---

La targeta pròpia de la integració. Una llista que respon «què hi ha ara mateix al meu camí», per entrada: totes les incidències que TomTom hi té, primer les més properes, amb un mapa a sobre que pot reflectir la llista o dirigir-la - i, en una ruta en directe, quant es triga ara mateix.

Ve amb la integració. No hi ha res a baixar, res a copiar a `www` ni res a registrar com a recurs del panell: la targeta ja hi és, com a **TomTom** al selector de targetes. El recurs que apareix a **Configuració → Panells → Recursos** és el de la mateixa integració.

Tot el que dibuixa ja és a l'estat de la interfície: les incidències són entitats `geo_location`, els noms de les entrades i el seu mode de cerca venen del registre de dispositius, el moment de l'última actualització i el temps de viatge del sensor **Incidències** de l'entrada, i el que encara compta com a nou del termini de la mateixa entrada. Les distàncies surten en km o milles, segons [TomTom Configuració](../setup/#tomtom-configuració) o el sistema d'unitats del teu Home Assistant, i els nombres, les hores i les dates s'escriuen com diu el teu perfil - el seu format de nombres, d'hora i de data, i la seva zona horària.

Pots provar la targeta, amb el seu editor, a la [pàgina d'inici](../../#playground) d'aquest lloc web.

## Afegir-la

- **Afegeix targeta → TomTom.** Si no hi ha cap entrada triada, la targeta ofereix totes les configurades en un desplegable propi.
- **La pestanya «Per entitat» del selector de targetes.** Tria qualsevol incidència, recompte o termini i se t'ofereix la targeta, ja fixada a l'entrada a què pertany aquella entitat.

## Formats

`layout`, la primera opció de l'editor. La imatge mostra els tres, en una ruta a Atlanta:

![La targeta de TomTom en els seus tres formats en una ruta de Marietta al centre d'Atlanta: vertical i horitzontal amb el temps de viatge, el retard per trànsit, el flux de trànsit al mapa i al llarg de la ruta, l'accident i els embussos del camí, la barra de tipus i el botó de Google Maps, i el format mínim d'una sola línia](../../../assets/docs/tomtom-card-overview.png)

| Valor | Què és |
|---|---|
| `portrait` | El mapa a dalt, la llista a baix. El valor per defecte. |
| `landscape` | Mapa i llista l'un al costat de l'altre. |
| `minimal` | Una línia amb fins a quatre parts - tot el que informa l'entrada, el que encara és nou, el que costen els embussos i, en una ruta en directe, quant es triga ara mateix, acolorit segons el retard - i cadascuna obre la finestra emergent amb el que ha comptat. |

## Què sap fer

- **Triar l'entrada a la targeta**, o fixar-la a una.
- **Mostrar quant es triga ara mateix en una ruta en directe.** El temps de viatge va en gran sota el títol, i la línia de sota diu quina part és trànsit, en verd, groc o vermell segons els llindars que triïs.
- **Un mapa que respon a la llista.** Un clic en una entrada pot centrar el mapa en aquella incidència.
- **Dibuixar una ruta al mapa**, sota les incidències, ajustada a la vista quan la targeta la dibuixa per primer cop; en una entrada de ruta cada distància és el camí al llarg de la ruta des del seu inici, de manera que la llista es llegeix en l'ordre de marxa.
- **Dibuixar el tram de carretera que cobreix cada incidència**, com una franja sota el seu símbol del color del seu tipus: vermell fosc per a una carretera tallada, amb ratlles blanques pel mig; taronja per a obres i un carril tallat; vermell per a un embús; ambre per a la resta. El símbol del mapa i el de l'inici de la fila de la incidència també porten aquest color, de manera que la llista es llegeix com el mapa.
- **Un símbol i un color propis per tipus d'incidència**, a **Disposició → General → Tipus d'avís** - al marcador del mapa, la franja al llarg de la carretera, la llista i la barra. Buit conserva el símbol de la integració i els colors de més amunt.
- **Una barra dels tipus del mapa**, entre el mapa i la llista, amb un símbol per cada tipus que hi ha al mapa i quantes n'hi ha; un clic amaga aquest tipus al mapa i a la llista, un segon el torna - es recorda en aquest navegador per a aquesta targeta.
- **Un clic en una incidència n'obre la pàgina.** **Un clic al mapa obre l'avís**, a les opcions del mapa, fa que un clic en un símbol obri un avís de blitzer.de al mapa de blitzer.de i una incidència de TomTom al planificador de rutes de TomTom, amb el zoom ajustat al seu tram. Lufop no té cap pàgina per a un radar.
- **Mantenir el mapa quan no hi ha res informat**, ajustat al cercle on cerca l'entrada o a la seva ruta.
- **Un tema propi per al mapa.** **Tema del mapa** a **Disposició → Mapa** dibuixa el mapa clar o fosc sigui quin sigui el tema del panell - un mapa clar en un panell fosc, per exemple; **Automàtic** segueix el tema de Home Assistant.
- **Obrir l'entrada a Google Maps.** **Mostra el botó de Google Maps** a **Configuració → General** posa la xinxeta de Google a dalt a la dreta del mapa, i al mapa de la finestra emergent del format mínim. Un clic obre una ruta amb el seu origen, parades i destinació al planificador de rutes de Google, i una àrea o un rastrejador al seu centre, en una pestanya nova. Desactivat per defecte.
- **Mostrar el flux de trànsit.** La coloració de les carreteres del mateix TomTom, posada sobre el mapa mentre la targeta és visible. Vegeu [Flux de trànsit](../card-traffic/).
- **La llista segueix el mapa.** El mapa mostra totes les incidències de l'entrada; la llista, les de la part que es veu - desplaça'l o canvia el zoom, i la llista el segueix. **La llista segueix el mapa** a **Contingut** ho desactiva, i la llista les mostra totes. El símbol de cada incidència és sobre el seu punt, i també la bombolla d'un grup - no en una cua a sota -, de manera que al mapa es pot llegir on és una incidència.
- **Planificar una ruta a la targeta**, amb origen, parades i destinació, i desar-la com a entrada. Vegeu [Planificar una ruta](../card-planner/).
- **Ordenar per distància, primer les més noves o les més antigues.** **Mesurar la distància des del centre de l'entrada, des del mapa, o des d'una persona o zona.**
- **Marcar el que és nou**, segons els terminis de la mateixa entrada, amb una insígnia que redueix la targeta a les incidències noves.
- **Dir què costen els embussos**: una insígnia vermella al costat de la de NOU suma el retard de totes les incidències que en tenen, i en fer-hi clic redueix la targeta a aquestes.
- **Plegar una llista llarga**, **actualitzar quan vulguis** amb un botó que també diu quant fa de l'última consulta de l'entrada, i **una acció en tocar al format mínim**.
- **Dir quan falta alguna cosa.** Una línia sobre la llista, i sobre la de la finestra emergent, mentre l'última actualització de l'entrada ha fallat i el que es mostra és d'abans, mentre una àrea o un rastrejador es queda sense incidències de TomTom perquè no queden peticions a Incident Details, i mentre les incidències noves d'una ruta arriben sense els seus detalls.

![El botó de Google Maps a dalt a la dreta del mapa d'una ruta d'Elizabeth, passant per Newark i Clifton, fins a Paterson, Nova Jersey, amb el seu indicador que diu Obre a Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
