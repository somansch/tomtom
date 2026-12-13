---
title: "Blueprint: Report Alerts"
description: "Il blueprint incluso: avvisi dal vivo per le nuove segnalazioni e un riepilogo di tutto ciò che è segnalato, senza YAML."
---

Un [blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) di automazione pronto all'uso copre entrambe le cose che di solito si vogliono, senza scrivere YAML. I suoi campi sono in inglese: Home Assistant non traduce i blueprint.

**È incluso nell'integrazione.** Una volta configurata l'integrazione, ti aspetta in **Impostazioni → Automazioni e scenari → Progetti**, e **Crea automazione** è tutto ciò che resta da fare. Una versione che modifica il blueprint porta con sé quello nuovo, finché la tua copia è invariata. Una copia che hai modificato non viene toccata; eliminala e riavvia per avere quella nuova.

## Cosa fa

- **Avvisi dal vivo** (Live alerts) - solo ciò che è nuovo. Una notifica per ogni incidente appena segnalato, nel momento in cui compare. Mai per uno già noto, e mai subito dopo un riavvio. Una fascia oraria lo tiene in silenzio di notte.
- **Riepilogo** (Digest) - tutto ciò che è segnalato in quel momento. Un messaggio che elenca ciò che c'è adesso, prima le più vicine, limitato a una lunghezza a tua scelta. Attivalo a un'ora del giorno, quando qualcuno lascia una zona, al cambio di stato di un'entità qualsiasi, o su richiesta tramite `automation.trigger`.
- **Un solo insieme di filtri per entrambi.** Quali voci, quali tipi di segnalazione, e un ritardo minimo perché una coda di un minuto resti in silenzio.
- **Prossimità** (Proximity). Misura rispetto a una zona, una persona o un tracciatore dispositivo, segnala solo ciò che sta entro un raggio da lì, e ordina il riepilogo per quella distanza.
- **Notifiche ovunque**: push tramite la Companion App, la campanella delle notifiche e un aiutante per la dashboard, sintesi vocale, e qualsiasi altra cosa con il normale editor delle azioni.
- **Testo personalizzabile.** `{{ summary }}` dà la descrizione già pronta su una riga; il riepilogo scorre da sé `reports`.

![Il blueprint Report Alerts: sezioni per cosa segnalare, gli avvisi dal vivo, il riepilogo, la prossimità, il testo della notifica, il push sul telefono, le notifiche, la sintesi vocale e le azioni personalizzate](../../../assets/docs/tomtom-blueprint.png)

## Importarlo a mano

[![Apri la tua istanza di Home Assistant e mostra la finestra di importazione dei blueprint con un blueprint specifico già compilato.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Il pulsante importa invece il blueprint direttamente da GitHub. Con l'integrazione installata non ti serve: la sua copia finisce in `config/blueprints/automation/somansch/`, compare una seconda volta nell'elenco e non viene tenuta aggiornata dall'integrazione.
