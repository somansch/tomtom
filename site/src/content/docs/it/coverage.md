---
title: "Nel mondo"
description: "Dove segnalano TomTom, blitzer.de e Lufop, e cosa aspettarsi dove non lo fanno."
---

L'integrazione e la sua scheda parlano 30 lingue ovunque. Ciò che riempie l'elenco dipende da dove si trova l'area o il percorso, perché ogni fonte segnala nei propri paesi:

| Fonte | Dove segnala |
|---|---|
| **TomTom** | Code, chiusure, lavori in corso e incidenti in più di 70 paesi - gran parte dell'Europa, gli Stati Uniti e il Canada, buona parte dell'Asia e del Medio Oriente, l'Australia e la Nuova Zelanda, parti dell'Africa e dell'America Latina; vedi la [copertura dei mercati](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) di TomTom. Percorsi e tempi di percorrenza funzionano ovunque TomTom abbia mappe. Non coperti dalla Traffic API che questa integrazione usa: Giappone e Cina. La Corea del Sud è servita solo tramite un endpoint coreano separato che l'integrazione non usa. |
| **blitzer.de** | Autovelox e controlli, soprattutto in Germania e nel resto d'Europa, con autovelox anche più lontano - a Dubai, per esempio. Nessuno in Giappone. |
| **Lufop** | I 24 paesi del suo elenco: gran parte dell'Europa, il Regno Unito, il Canada, l'Australia, la Nuova Zelanda, il Marocco e gli Emirati Arabi Uniti. Il suo piano gratuito è pensato per Francia, Belgio e Svizzera; un piano a pagamento apre gli altri. |

Un percorso in Giappone mostra quindi il suo tempo di percorrenza e la sua lunghezza, e un elenco vuoto. L'arabo e l'ebraico si leggono da destra a sinistra, scheda compresa.

![La scheda in arabo, letta da destra a sinistra: un percorso a Dubai con il suo tempo di percorrenza, una coda da TomTom e telecamere semaforiche e autovelox da blitzer.de e Lufop](../../../assets/docs/tomtom-card-dubai.png)

![La scheda in giapponese: un percorso da Yokohama alla stazione di Tokyo con il suo tempo di percorrenza e la sua lunghezza, e nessuna segnalazione, perché la Traffic API di TomTom non copre il Giappone](../../../assets/docs/tomtom-card-japan.png)

Conosci una fonte con un'API pubblica per un paese che queste tre lasciano vuoto? I suggerimenti sono benvenuti come [richiesta di funzionalità](https://github.com/somansch/tomtom/issues).
