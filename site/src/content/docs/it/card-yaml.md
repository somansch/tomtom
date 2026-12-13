---
title: "YAML"
description: "La scheda in YAML: due esempi funzionanti e le opzioni che decidono cos'è la scheda."
---

Una scheda funzionante, per intero:

```yaml
type: custom:tomtom-card
```

Una fissata su una voce, minimale, con il flusso del traffico attivo nel suo popup:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Le opzioni

Le opzioni che decidono cosa *è* la scheda, più che come è disegnata:

| Opzione | Predefinito | Cosa fa |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` o `minimal`. |
| `areas` | *(tutte)* | Id dei dispositivi delle voci da mostrare. Vuoto significa tutte quelle configurate. |
| `title` | *(il predefinito tradotto)* | Il titolo proprio della scheda. |
| `sort` | `distance` | `distance`, `newest` o `oldest`. |
| `reference_mode` / `reference` | `area` / - | Da dove si misurano le distanze: `area`, `map` o `entity`, e l'entità. Su un percorso ogni distanza è il tragitto lungo il percorso dalla sua partenza, qualunque cosa dica questa opzione. `map` è il centro della mappa della scheda; il formato minimale non ne ha e misura dalla voce. |
| `only_new` | `false` | Mostra soltanto ciò che è ancora nuovo. |
| `show_max` / `max` | `false` / `5` | Limita quante segnalazioni vengono elencate. |
| `collapse_list` / `collapse_after` | `false` / `3` | Ripiega l'elenco dopo questo numero di voci. Solo in verticale. |
| `show_map` / `show_list` | `true` / `true` | Le due metà della scheda, e del popup nel formato minimale. |
| `map_theme` | `auto` | Chiaro o scuro per la sola mappa: `auto` segue il tema di Home Assistant, `light` e `dark` lo fissano - per una dashboard scura con una mappa chiara. Anche la mappa del popup. |
| `map_aspect_ratio` | `16:9` | La forma della mappa. |
| `map_always` | `true` | Mantiene la mappa quando non c'è nulla di segnalato, inquadrata sul cerchio o sul percorso. |
| `map_scale` | `true` | Una barra della scala nell'angolo in basso a sinistra della mappa. |
| `map_google` | `false` | Un pulsante in alto a destra sulla mappa che apre la voce in Google Maps: un percorso con la sua partenza, le sue tappe e la sua destinazione nel pianificatore di percorsi, un'area o un tracciatore sul suo centro. |
| `map_route` | `true` | Disegna sulla mappa il percorso di una voce di tipo percorso. `route_color` e `route_width` ne definiscono l'aspetto. Su un percorso live il colore è il bordo della linea; al suo interno è disegnato il flusso del traffico - verde dove il traffico scorre libero, giallo, arancione o rosso dove TomTom valuta un ritardo, grigio dove è chiuso. |
| `map_lines` | `true` | Disegna il tratto di strada di ogni segnalazione come una fascia sulla mappa. |
| `map_traffic` | `true` | Stende il flusso del traffico di TomTom sulla mappa - vedi [Flusso del traffico](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | La colorazione del flusso - `relative0`, `relative`, `absolute` o `relative-delay` - e quanto è coprente, in percento. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Riunisce le segnalazioni vicine in gruppi quando si rimpicciolisce, e come viene disegnato un gruppo da Home Assistant 2026.10 in poi. |
| `center_on_click` | `true` | Un clic su una voce centra la mappa su di essa. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Una barra tra mappa ed elenco - sotto la mappa, o accanto a essa nel formato orizzontale - con un simbolo per ogni tipo di segnalazione presente sulla mappa, e quante sono. Un clic nasconde quel tipo sulla mappa e nell'elenco, un secondo lo riporta. Ciò che è nascosto viene ricordato in questo browser per questa scheda, e non viene filtrato nulla finché la barra è spenta. |
| `kind_<kind>_icon`, `kind_<kind>_color` | vuoto | Un simbolo e un colore propri della scheda per un tipo - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - sul marcatore della mappa, sulla fascia lungo la strada, nell'elenco e nella barra. Nell'editor in **Layout → Generale → Tipi di segnalazione**, per ogni tipo che TomTom e le fonti attive possono segnalare. Vuoto mantiene il simbolo dell'integrazione e il colore della scheda. |
| `map_open_link` | `false` | Un clic sul simbolo di una segnalazione apre il suo `url` in una nuova scheda del browser - la mappa di blitzer.de per una segnalazione di blitzer.de, il pianificatore di percorsi di TomTom in quel punto per una di TomTom. Le segnalazioni di Lufop non ne hanno, quindi un clic su una di esse fa ciò che faceva prima. Con questa opzione attiva e Lufop non attivo, ogni segnalazione ha una pagina: l'editor mostra allora **Il clic sulla mappa evidenzia la voce** spento e in grigio, e mantiene ciò che era salvato. |
| `show_area_picker` | `true` | Il menu a tendina delle voci. Non nel formato minimale, che non ha un'intestazione. |
| `show_planner` | `true` | **+ Nuovo percorso** in fondo al menu a tendina, e il pianificatore che apre. Non nel formato minimale. |
| `follow_map` | `true` | L'elenco segue la mappa: elenca le segnalazioni nella parte visibile della mappa, e la mappa continua a mostrarle tutte. Non nel formato minimale, dove la mappa è quella del popup. |
| `show_traffic_switch` | `true` | Il pulsante **Traffico** accanto al pulsante di aggiornamento - nel formato minimale, sopra la mappa del popup - che mostra o nasconde il flusso per il momento. |
| `show_row_provider` | `false` | Il logo di chi l'ha segnalata sotto il simbolo di una voce - TomTom, blitzer.de o Lufop. |
| `show_travel_time` | `true` | Il tempo di percorrenza di un percorso live, in grande sotto il titolo - nel formato minimale, nel popup. |
| `mini_show_travel` | `true` | Formato minimale: la quarta parte della riga, il tempo di percorrenza del percorso live. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Da quanti minuti di ritardo il tempo di percorrenza diventa giallo, e rosso. `delay_ok_color`, `delay_warn_color` e `delay_alert_color` sostituiscono i tre colori. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Le parti dell'intestazione: il titolo, i due badge, la riga informativa. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Le parti della riga informativa: la quota del traffico (un percorso live), il nome della voce, come cerca o la lunghezza del percorso. Il momento dell'ultimo recupero c'è sempre - nel pulsante di aggiornamento, o come ultima parte della riga se il pulsante manca. Nel formato minimale la riga sta sotto il tempo di percorrenza del popup, e la quota del traffico è l'unica sua parte con un interruttore. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Le parti di una voce dell'elenco: il simbolo del tipo, distanza e tipo, il luogo, la descrizione di TomTom. |
| `show_row_reported` / `show_row_until` | `true` | I chip: quando è stata segnalata, e fino a quando dura. |
| `show_row_stars` | `true` | Le stelle di conferma di blitzer.de accanto ai chip - quante volte la comunità ha confermato un autovelox o un controllo mobile, fino a tre. Ognuno dei tre interruttori dei chip nasconde solo la propria parte; questo è proposto nell'editor solo finché blitzer.de è una delle fonti. |
| `show_refresh` | `true` | Il pulsante di aggiornamento, con quanto tempo fa la voce è stata recuperata l'ultima volta - accanto al tempo di percorrenza di un percorso live, altrimenti in fondo alla riga informativa - o da solo sotto il titolo finché la riga è spenta. Nel formato minimale, accanto al tempo di percorrenza nel popup. |
| `mini_tap_action` | *(apre il popup)* | Formato minimale: cosa fa un tocco su una parte qualsiasi della riga. |

Le altre chiavi dicono come è disegnato un determinato elemento. Sono quelle che scrive il pannello **Layout**, e lo stesso ambito è coperto dalle [variabili CSS](../card-editor/#variabili-css).
