---
title: "Flusso del traffico"
description: "Il flusso del traffico di TomTom sulla mappa della scheda: da dove vengono i tasselli, quanto costano e come sono disegnati."
---

**Mostra il flusso del traffico** sotto l'interruttore della mappa - acceso per impostazione predefinita - stende i tasselli del flusso di TomTom sulla mappa: ogni strada colorata in base a come vi scorre il traffico, dal verde al giallo e al rosso fino al rosso scuro. I tasselli sono serviti tramite l'integrazione - la chiave non raggiunge mai il browser - e recuperati dalla mappa per la vista che mostra, di nuovo ogni volta che arriva l'interrogazione della voce, quindi il flusso è vecchio quanto le segnalazioni accanto; per niente quando nessuno guarda. L'integrazione conserva un tassello per due minuti, così due schede sulla stessa vista condividono un recupero. Ogni tassello conta sulla voce che la scheda stava mostrando - il suo sensore **Tasselli del flusso questo mese** - e su TomTom Generale; una chiave gratuita ne ha 200.000 al mese, e una dashboard aperta tutto il giorno ne usa qualche centinaio.

## Colorazione e pulsante

**Layout → Mappa** sceglie la colorazione - quella predefinita di TomTom mostra la congestione dove c'è traffico in movimento; le altre aggiungono le strade libere in verde, mostrano la velocità assoluta, o il ritardo - e quanto sono coprenti i tasselli disegnati. Con l'opzione attiva, un pulsante **Traffico** accanto al pulsante di aggiornamento - e uno sotto il titolo del popup nel formato minimale - mostra o nasconde il flusso per il momento, pieno mentre il flusso è mostrato; **Mostra il pulsante Traffico** in **Generale** lo toglie e lascia il flusso disegnato, e **Layout → Pulsante Traffico** ne imposta il simbolo, i colori, lo sfondo e il carattere, come fa quello del pulsante di aggiornamento. Funziona con entrambi i motori di mappa di Home Assistant.
