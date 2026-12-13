---
title: "Quota"
description: "Què costa cada consulta, com compta la integració, quan avisa i què passa quan s'esgota una quota."
---

La quota gratuïta de TomTom és un nombre de peticions per API i mes. La integració compta cada petició que envia, avisa abans que s'acabin les peticions d'un mes, pot limitar el que gasta un dia, i manté totes les entrades en marxa quan a una API no li'n queda cap.

## Què costa una consulta

| API | Per a què serveix | Gratis al mes |
|---|---|---|
| Traffic Incident Details | les incidències d'una àrea o d'un rastrejador: una petició per consulta, una més per cada 10.000 km² de cerca. En una ruta, una per cada cinc incidències noves, demanada una sola vegada | **2.500** |
| Routing | una ruta en directe i les seves incidències: una petició per consulta dins de les seves hores; al planificador de la targeta, una per a la previsualització i una en desar-la (dues amb el camí de tornada) | 20.000 |
| Search (Geocoding) | les adreces amb què es configura una ruta; l'única cerca que comprova la clau | 20.000 |
| Search API | els suggeriments mentre s'escriu una adreça al planificador de la targeta: una petició per pausa (a partir de tres lletres) | **2.500** |
| Traffic Flow raster tiles | el flux al mapa de la targeta: unes quantes per vista, obtingudes de nou a cada consulta de l'entrada mentre algú mira | 200.000 |

Les 2.500 d'Incident Details són les que cal tenir en compte: són unes tres consultes per hora entre totes les entrades de la instal·lació. Amb l'hora per defecte una àrea en gasta unes 720 al mes; una ruta en directe, només el que costen les seves incidències noves, ja que les incidències mateixes venen amb la petició a Routing. Cada formulari diu què costa la seva entrada. El que TomTom cobra més enllà de la quota gratuïta és a la seva [pàgina de preus](https://developer.tomtom.com/pricing).

Què manté baix el recompte:

- **Un interval d'actualització més llarg** en una àrea o un rastrejador: cada consulta és una petició a Incident Details. Amb **0** l'entrada només es consulta quan ho demana l'acció `tomtom.refresh`.
- **Dies i hores en una ruta**: fora d'ells no s'obté res.
- **Obtén els detalls de les incidències** desactivat en una ruta, o **Minuts entre les peticions de detalls** a sota - vegeu [Ruta (origen/destinació)](../route/).
- **El flux de trànsit en menys targetes**: les seves tessel·les tenen una quota pròpia.

## Portar el compte

Cada entrada té un sensor **Peticions a TomTom aquest mes**, amb el recompte per API com a atributs, i un sensor per API al costat. El dispositiu **TomTom General** té el mateix per a totes les entrades juntes, de manera que la despesa del mes és a la pàgina del dispositiu i a l'historial - vegeu [Entitats creades](../entities/). Compten el que demana aquesta integració: una clau que també es fa servir en altres llocs té un recompte més alt a TomTom.

![Els sensors de diagnòstic de TomTom General: totes les peticions d'aquest mes, un comptador per API amb blitzer.de i les tessel·les de flux, Lufop avui, i Quota en risc sense cap problema](../../../assets/docs/tomtom-quota-check.png)

## L'avís abans que s'esgoti un mes

A partir del vuitè dia del mes, el recompte de cada API es projecta fins a final de mes al ritme que ha portat fins aleshores, amb la durada del mes en curs. L'avís arriba en dues etapes, cadascuna com a reparació a **Configuració → Sistema → Reparacions**, que anomena l'API i les xifres - «14200 de 20000 sol·licituds Routing gratuïtes després de 18 dies; a aquest ritme, unes 24500 a final de mes»:

| Etapa | Quan | Reparació |
|---|---|---|
| Primera | La projecció arriba a una part de la quota gratuïta - 80 % si no es defineix una altra cosa. | **Les sol·licituds Routing del mes escassegen** |
| Segona | La projecció arriba a tota la quota. | **La quota Routing no arribarà per al mes** |

Totes dues desapareixen soles quan baixa el ritme, i amb el mes nou. El sensor **Quota en risc** de TomTom General està activat durant totes dues, per a una automatització que ho transmeti, i la projecció és a cada sensor per API com a `projected_month`.

## El límit diari d'Incident Details

Un avís no atura res; el límit del dia sí. **Peticions a Incident Details al dia, com a màxim** compta totes les entrades juntes de mitjanit a mitjanit UTC. Quan s'hi arriba no s'envia cap més petició a Incident Details fins a l'endemà - amb el mateix efecte que [una quota esgotada](#quan-sesgota-una-quota) - i la reparació **Les peticions a Incident Details del dia s'han esgotat** indica el recompte, el límit i l'hora en què s'acaba, en la teva zona horària. Mentrestant **Quota en risc** està activat.

**80** si no es defineix una altra cosa, cosa que fa que les 2.500 arribin per a tot el mes; **0** és sense límit. Una sola àrea consultada cada 15 minuts són 96 al dia: allarga'n l'interval o apuja el nombre.

## Quan s'esgota una quota

TomTom compta per API, i a la que no li queden peticions respon *insufficient funds* mentre les altres continuen responent. Això no és una clau rebutjada: la integració genera la reparació **A TomTom no li queden peticions de Incident Details**, amb l'API i el recompte del mes, i totes les entrades continuen en marxa amb el que encara reben.

| Entrada | Sense Incident Details |
|---|---|
| Àrea, rastrejador | Cap incidència de TomTom. Els radars de les altres fonts i el flux de trànsit es mantenen. |
| Ruta | La ruta, el seu temps de viatge i les seves incidències es mantenen. Les incidències noves arriben tal com les anomena la ruta mateixa - tipus, lloc i retard - sense tot el tram, els números de carretera, el text de TomTom i els horaris. |

- El sensor **Incidències** de l'entrada indica `incident_details_ok: false` mentre dura, i la [targeta](../card/) ho diu sobre la llista.
- L'API es torna a provar amb la propera petició que hi hagi per a ella, no abans d'una hora després del rebuig. La reparació desapareix amb la primera resposta, i les incidències que tornen amb ella no s'anuncien com a noves.
- Sense Routing no es pot calcular una ruta: la seva consulta falla - vegeu [quan falla una petició](#quan-falla-una-petició).

![La targeta en una ruta de Marietta al centre d'Atlanta amb el seu temps de viatge, el seu mapa i una incidència d'obres, i sobre la llista la línia: Les incidències noves arriben sense detalls: les peticions a Incident Details s'han esgotat de moment](../../../assets/docs/tomtom-card-quota-reached.png)

## Configuració de la quota

**TomTom Configuració → Configura → Avís de quota** té dues seccions, totes dues plegades fins que s'obren:

| Secció | Camp | Per defecte | Què fa |
|---|---|---|---|
| **TomTom** | **Avisa quan les sol·licituds del mes escassegin o no arribin** | activat | Les dues etapes de [l'avís del mes](#lavís-abans-que-sesgoti-un-mes). |
| **TomTom** | **Avisa a partir d'aquesta part de les sol·licituds del mes** | 80 % | On comença la primera etapa; al 100 % les dues etapes són una. Una instal·lació anterior a la 1.1.0 conserva el 100 % que tenia. |
| **TomTom** | **Peticions a Incident Details al dia, com a màxim** | 80 | [El límit del dia](#el-límit-diari-dincident-details); 0 és sense límit. |
| **Lufop** | **Avisa quan quedin poques peticions del dia o s'hagin esgotat** | activat | El mateix per al dia de Lufop - vegeu [Fonts de dades](../data-sources/). |
| **Lufop** | **Avisa a partir d'aquesta part de les peticions del dia** | 80 % | On comença la primera etapa de Lufop; la segona arriba quan s'han fet servir totes les peticions del dia. |

Els interruptors són per als avisos. Una quota que TomTom dona per esgotada i un límit del dia al qual s'ha arribat s'informen diguin el que diguin.

## Quan falla una petició

Una petició que TomTom rebutja fa fallar la consulta quan l'entrada no pot prescindir-ne - una clau que ha deixat de funcionar, o una ruta sense peticions a Routing. Tres consultes fallades seguides generen una reparació a **Configuració → Sistema → Reparacions** que n'indica el motiu.

TomTom també limita una clau gratuïta a cinc peticions per segon, entre totes les API. La integració fa passar totes les peticions de la instal·lació per una sola porta, com a màxim quatre per segon i quatre alhora, de manera que un reinici que engega totes les entrades de cop es manté dins del límit.
