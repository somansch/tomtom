---
title: "La scheda TomTom"
description: "La scheda inclusa nell'integrazione: come aggiungerla, i suoi tre formati e cosa sa fare."
---

La scheda propria dell'integrazione. Un solo elenco che risponde a "cosa c'è adesso sul mio tragitto", per ogni voce: ogni segnalazione che TomTom ha per essa, prima le più vicine, con sopra una mappa che può rispecchiare l'elenco o guidarlo - e, su un percorso live, quanto tempo richiede il tragitto adesso.

È inclusa nell'integrazione. Non c'è nulla da scaricare, nulla da copiare in `www` e nulla da registrare come risorsa della dashboard: la scheda è lì, sotto **TomTom** nel selettore delle schede. La risorsa che compare in **Impostazioni → Plance → Risorse** è quella dell'integrazione stessa.

Tutto ciò che disegna è già nello stato del frontend: le segnalazioni sono entità `geo_location`, i nomi delle voci e la loro modalità di ricerca vengono dal registro dei dispositivi, il momento dell'ultimo aggiornamento e il tempo di percorrenza dal sensore **Segnalazioni** della voce, e ciò che conta ancora come nuovo dalla finestra propria della voce. Le distanze sono in km o miglia, come impostato in [TomTom Impostazioni](../setup/#tomtom-impostazioni) o secondo il sistema di unità del tuo Home Assistant, e numeri, ore e date sono scritti come indica il tuo profilo - il suo formato di numeri, ora e data, e il suo fuso orario.

Puoi provare la scheda, con il suo editor, nella [pagina iniziale](../../#playground) di questo sito.

## Aggiungerla

- **Aggiungi scheda → TomTom.** Senza una voce scelta, la scheda offre tutte quelle configurate in un proprio menu a tendina.
- **La sezione "Per entità" del selettore delle schede.** Scegli una segnalazione, un conteggio o una finestra qualsiasi e la scheda viene proposta per essa, già fissata sulla voce a cui appartiene quell'entità.

## Formati

`layout`, la prima impostazione nell'editor. L'immagine li mostra tutti e tre, su un percorso ad Atlanta:

![La scheda TomTom nei suoi tre formati su un percorso da Marietta al centro di Atlanta: verticale e orizzontale con il tempo di percorrenza, il ritardo da traffico, il flusso del traffico sulla mappa e lungo il percorso, l'incidente e le code lungo il tragitto, la barra dei tipi e il pulsante Google Maps, e il formato minimale su una sola riga](../../../assets/docs/tomtom-card-overview.png)

| Valore | Cos'è |
|---|---|
| `portrait` | La mappa sopra, l'elenco sotto. L'impostazione predefinita. |
| `landscape` | Mappa ed elenco affiancati. |
| `minimal` | Una riga con fino a quattro parti - tutto ciò che la voce segnala, quanto di esso è ancora nuovo, quanto costano le code, e su un percorso live quanto tempo richiede adesso, colorato in base al suo ritardo - ognuna apre il popup su ciò che ha contato. |

## Cosa sa fare

- **Scegliere la voce sulla scheda**, o fissarla su una sola.
- **Mostrare quanto tempo richiede adesso un percorso live.** Il tempo di percorrenza sta in grande sotto il titolo, e la riga sotto dice quanto di esso è traffico, in verde, giallo o rosso secondo soglie a tua scelta.
- **Una mappa che risponde all'elenco.** Un clic su una voce può centrare la mappa su quella segnalazione.
- **Disegnare un percorso sulla mappa**, sotto le segnalazioni, inquadrato quando la scheda lo disegna la prima volta; su una voce di tipo percorso ogni distanza è il tragitto lungo il percorso dalla sua partenza, così l'elenco si legge in ordine di marcia.
- **Disegnare il tratto di strada coperto da ogni segnalazione**, come una fascia sotto il suo simbolo nel colore del suo tipo: rosso scuro per una strada chiusa, con strisce bianche al centro; arancione per i lavori in corso e una corsia chiusa; rosso per una coda; ambra per tutto il resto. Anche il simbolo sulla mappa e quello all'inizio della riga della segnalazione portano quel colore, così l'elenco si legge come la mappa.
- **Il tuo simbolo e il tuo colore per ogni tipo di segnalazione**, in **Layout → Generale → Tipi di segnalazione** - sul marcatore della mappa, sulla fascia lungo la strada, nell'elenco e nella barra. Vuoto mantiene il simbolo dell'integrazione e i colori di cui sopra.
- **Una barra dei tipi sulla mappa**, tra mappa ed elenco, un simbolo per ogni tipo presente sulla mappa con quante ce ne sono; un clic nasconde quel tipo sulla mappa e nell'elenco, un secondo lo riporta - ricordato in questo browser per questa scheda.
- **Un clic su una segnalazione apre la sua pagina.** **Un clic sulla mappa apre la segnalazione**, nelle impostazioni della mappa, fa sì che un clic su un simbolo apra una segnalazione di blitzer.de sulla mappa di blitzer.de e una di TomTom nel pianificatore di percorsi di TomTom, ingrandito sul suo tratto. Lufop non ha una pagina per un radar.
- **Mantenere la mappa quando non c'è nulla di segnalato**, inquadrata sul cerchio in cui cerca la voce o sul suo percorso.
- **Un tema proprio per la mappa.** **Tema della mappa** in **Layout → Mappa** disegna la mappa chiara o scura qualunque sia il tema della dashboard - ad esempio una mappa chiara su una dashboard scura; **Automatico** segue il tema di Home Assistant.
- **Aprire la voce in Google Maps.** **Mostra il pulsante Google Maps** in **Impostazioni → Generale** mette il segnaposto di Google in alto a destra sulla mappa, e sulla mappa del popup nel formato minimale. Un clic apre un percorso con la sua partenza, le sue tappe e la sua destinazione nel pianificatore di percorsi di Google, e un'area o un tracciatore sul suo centro, in una nuova scheda del browser. Spento per impostazione predefinita.
- **Mostrare il flusso del traffico.** La colorazione delle strade di TomTom, stesa sulla mappa finché la scheda è visibile. Vedi [Flusso del traffico](../card-traffic/).
- **L'elenco segue la mappa.** La mappa mostra ogni segnalazione della voce; l'elenco, quelle nella parte visibile - sposta o ingrandisci, e l'elenco segue. **L'elenco segue la mappa** in **Contenuto** lo disattiva, e l'elenco le mostra tutte. Il simbolo di ogni segnalazione sta sul suo punto, e così la bolla di un gruppo - non su una punta sotto di essa - quindi dove si trova una segnalazione si legge sulla mappa.
- **Pianificare un percorso sulla scheda**, con partenza, tappe e destinazione, e salvarlo come voce. Vedi [Pianificare un percorso](../card-planner/).
- **Ordinare per distanza, più recenti o più vecchie.** **Misurare la distanza dal centro della voce, dalla mappa, o da una persona o una zona.**
- **Contrassegnare ciò che è nuovo**, secondo le finestre proprie della voce, con un badge che restringe la scheda alle nuove segnalazioni.
- **Dire quanto costano le code**: un badge rosso accanto a quello NUOVO somma il ritardo di ogni segnalazione che ne ha uno, e con un clic restringe la scheda a quelle segnalazioni.
- **Ripiegare un elenco lungo**, **aggiornare su richiesta** con un pulsante che dice anche quanto tempo fa la voce è stata recuperata l'ultima volta, e **un'azione al tocco nel formato minimale**.
- **Dire quando manca qualcosa.** Una riga sopra l'elenco, e sopra quello del popup, quando l'ultimo aggiornamento della voce non è riuscito e ciò che è mostrato risale a prima, quando un'area o un tracciatore resta senza segnalazioni TomTom perché non ci sono più richieste Incident Details, e quando le nuove segnalazioni di un percorso arrivano senza i loro dettagli.

![Il pulsante Google Maps in alto a destra sulla mappa di un percorso da Elizabeth a Paterson, New Jersey, passando per Newark e Clifton, con il suggerimento Apri in Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
