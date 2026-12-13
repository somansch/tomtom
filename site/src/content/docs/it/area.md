---
title: "Area e tracciatore dispositivo"
description: "I campi di un'area e di un tracciatore dispositivo: centro, raggio, tipi di segnalazione, limiti e intervallo di aggiornamento."
---

Un'area è un punto centrale più un raggio; un tracciatore è lo stesso cerchio attorno al punto in cui si trova un dispositivo. Entrambi si configurano allo stesso modo.

## Area (raggio)

| Campo | Descrizione |
|---|---|
| **Nome visualizzato** | Nome a scelta per questa voce. Dà il nome al dispositivo della voce e, tramite esso, a ogni id di entità (`sensor.home_reports`). È anche l'attributo `area` di ogni entità. Rinominarla in seguito è sicuro: le entità sono identificate dalla voce, non dal suo nome. |
| **Area** | Trascina la mappa sul punto centrale che vuoi, poi regola il cerchio del raggio. Tutto ciò che sta dentro viene segnalato, secondo gli interruttori in **Segnalazioni**. Fino a **50 km** - il riquadro più grande a cui TomTom risponde in una richiesta è di 10.000 km², cioè un quadrato di 100 km di lato. |
| **Segnalazioni** | Un elenco di tredici, uno per tipo - vedi [Tipi di segnalazione](../kinds/). Tutti selezionati per impostazione predefinita. |
| **Solo segnalazioni di cui TomTom è sicuro** | TomTom valuta ogni segnalazione `certain`, `probable`, `risk_of` o `improbable`: una coda misurata dalle auto in movimento è certa, dei lavori in corso comunicati dall'ente stradale sono probabili, la segnalazione di un singolo automobilista è un rischio. Acceso - l'impostazione predefinita - restano le prime due. Spento, arrivano anche quelle incerte. |
| **Coda da questo ritardo** | Una coda viene segnalata quando il ritardo che TomTom le misura raggiunge questi minuti. Predefinito **0**: ogni coda, anche di pochi secondi; 5 mantiene quelle che meritano una deviazione. Una coda per cui TomTom non invia un ritardo conta come senza ritardo. |
| **Numero di segnalazioni** | Limite massimo di segnalazioni tenute contemporaneamente come entità, prima le più vicine. Predefinito 20. Il centro di una città ha centinaia di piccole chiusure; il limite mantiene leggibile l'elenco delle entità. |
| **Intervallo di aggiornamento** | Minuti tra le interrogazioni. Predefinito **60**, ed è il numero da tenere d'occhio: ogni interrogazione è una richiesta a Incident Details di TomTom, che ne ha 2.500 gratuite al mese - vedi [quanto costa un'interrogazione](../quota/#quanto-costa-uninterrogazione). **0** disattiva l'interrogazione automatica; la voce si aggiorna allora solo tramite l'azione `tomtom.refresh`. Qualunque sia il valore, una nuova voce recupera i dati una volta subito, e così fa ogni voce dopo un riavvio. |
| **Conta come nuova per** | Per quanti minuti una segnalazione conta come nuova, per l'attributo `new` del sensore di conteggio e per il badge NUOVO sulla scheda. Predefinito 60. **0** disattiva il contrassegno. Anche nella pagina del dispositivo della voce, come entità numero. |
| **Solo queste strade** | Numeri di strada separati da virgola, `A8, A99, B2`. Restano solo le segnalazioni che TomTom classifica sotto uno di essi - ad esempio le autostrade di un tragitto pendolare, senza ogni strada laterale. Il confronto ignora maiuscole e spazi. Vuoto mantiene tutte le strade. |
| **Lista nera** | Id di incidenti da escludere, separati da virgola. Le app di TomTom non mostrano mai un id; è l'attributo `id` dell'entità di una segnalazione - o `short_id`, la sua parte finale dopo l'ultimo trattino - nei dettagli dell'entità. |

## Tracciatore dispositivo (raggio)

Lo stesso cerchio di un'area, attorno al punto in cui si trova un tracciatore dispositivo al momento di ogni interrogazione. Vengono proposti solo i tracciatori che in quel momento riportano coordinate: uno che conosce solo casa e fuori casa non ha una posizione attorno a cui mettere un cerchio.

| Campo | Descrizione |
|---|---|
| **Tracciatore dispositivo** | Il tracciatore da seguire. |
| **Raggio (metri)** | Quanto è largo il cerchio in cui cercare attorno a esso, da 50 a 50.000 m. Predefinito 1000. |

Tutto il resto è il modulo dell'area, campo per campo. Un tracciatore senza posizione fa fallire l'interrogazione - le entità risultano non disponibili invece di segnalare un cerchio attorno al nulla - e tre interrogazioni fallite di seguito generano una riparazione che ne indica il motivo.
