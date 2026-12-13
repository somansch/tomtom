---
title: "Flux de trànsit"
description: "El flux de trànsit de TomTom al mapa de la targeta: d'on venen les tessel·les, què costen i com es dibuixen."
---

**Mostra el flux de trànsit** sota l'interruptor del mapa - activat per defecte - posa les tessel·les de flux de TomTom sobre el mapa: cada carretera acolorida segons com s'hi mou el trànsit, del verd al vermell fosc passant pel groc i el vermell. Les tessel·les se serveixen a través de la integració - la clau no arriba mai al navegador - i el mapa les obté per a la vista que mostra, de nou cada vegada que arriba la consulta de l'entrada, de manera que el flux té la mateixa antiguitat que les incidències del costat; i gens mentre ningú mira. La integració conserva una tessel·la dos minuts, de manera que dues targetes amb la mateixa vista en comparteixen l'obtenció. Cada tessel·la es compta a l'entrada que mostrava la targeta - el seu sensor **Tessel·les de flux aquest mes** - i a TomTom General; una clau gratuïta en té 200.000 al mes, i un panell obert tot el dia en fa servir uns centenars.

## Coloració i botó

**Disposició → Mapa** tria la coloració - la per defecte de TomTom mostra la congestió allà on el trànsit es mou; les altres hi afegeixen les carreteres lliures en verd, mostren la velocitat absoluta o el retard - i com d'opaques es dibuixen les tessel·les. Amb l'opció activada, un botó **Trànsit** al costat del botó d'actualitzar - i un sota el títol de la finestra emergent del format mínim - mostra o amaga el flux de moment, ple mentre el flux es mostra; **Mostra el botó Trànsit** a **General** el treu i deixa el flux dibuixat, i **Disposició → Botó Trànsit** en defineix el símbol, els colors, el fons i la lletra, com fa el del botó d'actualitzar. Funciona amb els dos motors de mapa de Home Assistant.
