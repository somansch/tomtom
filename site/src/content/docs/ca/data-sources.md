---
title: "Fonts de dades"
description: "blitzer.de i Lufop com a fonts addicionals a més de TomTom: què hi afegeixen, cada quant se'ls pregunta i els seus límits."
---

TomTom és l'única font que tenen totes les entrades. Les altres s'activen per a totes les entrades alhora a **⚙ TomTom Configuració → Configura → Fonts de dades**, i cada entrada continua triant els seus tipus. Una font només afegeix el que TomTom no té, sota tipus propis: no se n'agafa res que TomTom també informi, de manera que cap incidència surt dues vegades a la llista.

## blitzer.de

Radars i controls de trànsit, fixos i mòbils, a Alemanya i els països veïns. Sense clau i sense compte. Arriben sota set tipus segons el que es mesura - un radar fix, un de mòbil, un en remolc, un de semàfor, un radar de tram, un control de distància, un control policial - cadascun amb un símbol propi, tots dibuixats en vermell.

Un vuitè tipus porta els avisos de trànsit de la policia, que blitzer.de transmet: un comunicat redactat en alemany, en un punt - «A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn» - a `description`, amb la carretera i la població com a lloc, sota un megàfon del mateix vermell.

Un avís porta el nom del que és exactament (un radar de semàfor i velocitat, un radar en un túnel, un control d'alcoholèmia) amb el límit al darrere - `speed_limit` com a atribut -, després el carrer i la població, i després la nota pròpia de blitzer.de a `description` quan n'hi ha. Un radar mòbil o un control porta la confirmació de la comunitat: quan va ser l'última, `confirmed_at`, i quantes, `confirmations` - la targeta mostra totes dues coses, el nombre amb fins a tres estrelles. Els controls de pes i d'alçada no es demanen.

Cada incidència diu qui l'ha informada a `provider` - `tomtom`, `blitzer` o `lufop` - i la targeta pot mostrar el logotip de la font sota el seu símbol: **Logotip del proveïdor** a **Configuració → Llista**.

### Cada quant se li pregunta

En una àrea es pregunta a la font una vegada per consulta - i quan la resposta torna agrupada, cosa que passa en una ciutat amb més d'uns centenars de marcadors, cada grup es torna a demanar en una caixa més petita: un cercle de 10 km sobre Munic va arribar a unes 30 peticions per consulta. Al llarg d'una ruta en directe es pregunta caixa per caixa, cada 6 km, com a màxim 40 caixes per consulta, i només es conserva el que és a menys de 60 m de la línia de la ruta - la carretera i els seus marges, la mateixa tolerància que aplica la integració Blitzer a una ruta calculada per TomTom.

Se sap que blitzer.de ha bloquejat adreces que preguntaven massa sovint, de manera que una hora entre consultes és el ritme assenyat per a una entrada amb aquesta font activada. Cada petició es compta al sensor **blitzer.de aquest mes** de l'entrada i al total de la instal·lació; no hi ha cap quota amb què comparar-les. Una consulta a blitzer.de que falla no afecta la de TomTom: les últimes incidències que va portar es queden fins que torna a respondre, i el registre ho diu una vegada.

Unes paraules sobre d'on ve: blitzer.de no ha publicat cap API. La integració llegeix el que llegeix el mapa del mateix lloc web, com fa la integració Blitzer des de fa anys - cosa que pot canviar o tancar-se quan blitzer.de ho decideixi, i és el motiu pel qual la font està desactivada fins que l'actives.

## Lufop

Radars fixos, mòbils (inclosos els de les obres) i de semàfor, i radars de tram, de la base de dades de radars de [lufop.net](https://lufop.net): una API documentada amb una clau personal gratuïta d'[api.lufop.net](https://api.lufop.net/), que s'introdueix a **Fonts de dades** amb l'únic país pel qual pregunten totes les entrades - una petició es limita a un país, i el pla gratuït respon per a França, Bèlgica i Suïssa, amb 200 peticions al dia, 10 per minut i 200 radars per petició. Amb una clau desada, la llista ofereix els països que permet el seu pla.

La integració deixa com a mínim 6,5 s entre una petició i la següent a tota la instal·lació, i pregunta per una ruta en cercles de 5 km cada 8 km, com a màxim 12 per consulta, de manera que una ruta llarga i un interval curt són el que cal vigilar davant de les 200 del dia.

Els radars arriben sota els quatre tipus que Lufop sap distingir; `provider` diu `lufop`. Un radar que tenen tant blitzer.de com Lufop - el mateix tipus a menys de 40 m - és una sola incidència, la de blitzer.de amb la seva nota i les seves confirmacions, i `providers` anomena totes dues.

### El dia de Lufop

El pla de Lufop compta per dies, de mitjanit a mitjanit UTC, i per això les seves peticions també es compten pel mateix dia: **Lufop avui** per entrada i per a la instal·lació, amb les 200 del pla i les que queden com a atributs, i l'avís de quota ho diu - com a reparació i al sensor **Quota en risc** - quan el recompte del dia arriba a la part definida a la secció **Lufop** de l'avís de quota: 80 % si no es canvia, amb un interruptor propi.

Aquí valen les xifres del mateix Lufop: cada quart d'hora la integració demana al document de la clau de Lufop (una crida que no costa quota) quantes peticions ha fet servir avui la clau i quantes en permet el seu pla - Lufop també compta qualsevol altra cosa que faci servir la clau, i el límit d'un pla de pagament substitueix les 200 gratuïtes. El sensor porta el que queda com a `lufop_remaining_today` i el pla com a `lufop_plan`.

Quan el dia s'ha gastat, la reparació ho diu amb les seves paraules: Lufop rebutja totes les peticions fins a mitjanit UTC, i la reparació dona aquesta hora en hora local.

![La targeta en alemany en una ruta cap a Berlín: la ruta amb el seu flux de trànsit, la barra de tipus al costat del mapa, un carril tallat de TomTom amb la seva descripció i un radar mòbil de blitzer.de confirmat per la comunitat amb tres estrelles](../../../assets/docs/tomtom-card-berlin.png)
