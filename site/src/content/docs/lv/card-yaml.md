---
title: "YAML"
description: "Kartīte YAML formā: divi strādājoši piemēri un opcijas, kas nosaka, kas kartīte ir."
---

Viss, kas vajadzīgs strādājošai kartītei:

```yaml
type: custom:tomtom-card
```

Vienam ierakstam piesaistīta, minimāla, ar ieslēgtu satiksmes plūsmu uznirstošajā logā:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Opcijas

Opcijas, kas nosaka, kas kartīte *ir*, nevis kā tā tiek zīmēta:

| Opcija | Noklusējums | Ko tā dara |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` vai `minimal`. |
| `areas` | *(visi)* | Rādāmo ierakstu ierīču ID. Tukšs nozīmē visus iestatītos. |
| `title` | *(tulkotais noklusējums)* | Kartītes pašas virsraksts. |
| `sort` | `distance` | `distance`, `newest` vai `oldest`. |
| `reference_mode` / `reference` | `area` / - | No kurienes mēra attālumus: `area`, `map` vai `entity`, un entītija. Maršrutā katrs attālums ir ceļš gar maršrutu no tā sākuma, lai kas te būtu iestatīts. `map` ir kartītes pašas kartes centrs; minimālajam formātam tādas nav, un tas mēra no ieraksta. |
| `only_new` | `false` | Rādīt tikai to, kas vēl ir jauns. |
| `show_max` / `max` | `false` / `5` | Ierobežot, cik ziņojumu ir sarakstā. |
| `collapse_list` / `collapse_after` | `false` / `3` | Sakļaut sarakstu pēc tik ierakstiem. Tikai vertikālajā formātā. |
| `show_map` / `show_list` | `true` / `true` | Kartītes abas puses, un minimālajā formātā uznirstošā loga abas puses. |
| `map_theme` | `auto` | Kartes pašas gaišais vai tumšais izskats: `auto` seko Home Assistant tēmai, `light` un `dark` to nostiprina – tumšam infopanelim ar gaišu karti. Arī uznirstošā loga kartei. |
| `map_aspect_ratio` | `16:9` | Kartes forma. |
| `map_always` | `true` | Paturēt karti, kamēr nekas nav ziņots, ietilpinātu aplī vai maršrutā. |
| `map_scale` | `true` | Mēroga josla kartes apakšējā kreisajā stūrī. |
| `map_google` | `false` | Poga kartes augšējā labajā stūrī, kas atver ierakstu pakalpojumā Google Maps: maršrutu ar tā sākumu, pieturām un galamērķi maršruta plānotājā, apgabalu vai izsekotāju tā centrā. |
| `map_route` | `true` | Zīmēt maršruta ieraksta maršrutu kartē. `route_color` un `route_width` to noformē. Dzīvajam maršrutam krāsa ir līnijas apmale; tās iekšpusē tiek zīmēta satiksmes plūsma – zaļa, kur satiksme virzās brīvi, dzeltena, oranža vai sarkana, kur TomTom konstatē aizkavi, pelēka, kur slēgts. |
| `map_lines` | `true` | Zīmēt katra ziņojuma ceļa posmu kā joslu kartē. |
| `map_traffic` | `true` | Pārklāt karti ar TomTom satiksmes plūsmu – skat. [Satiksmes plūsma](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Plūsmas krāsojums – `relative0`, `relative`, `absolute` vai `relative-delay` – un cik blīvi tā tiek zīmēta, procentos. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Attālinātā skatā apvienot tuvos ziņojumus grupās, un kā grupa tiek zīmēta no Home Assistant 2026.10. |
| `center_on_click` | `true` | Klikšķis uz ieraksta centrē karti uz to. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Josla starp karti un sarakstu – zem kartes vai horizontālajā formātā blakus tai – ar vienu simbolu katram ziņojumu veidam, kas ir kartē, un to skaitu. Klikšķis paslēpj šo veidu kartē un sarakstā, otrs to atgriež. Paslēptais šai kartītei tiek atcerēts šajā pārlūkā, un, kamēr josla ir izslēgta, nekas netiek filtrēts. |
| `kind_<kind>_icon`, `kind_<kind>_color` | tukšs | Kartītes pašas simbols un krāsa vienam veidam – `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` – kartes marķierī, joslā gar ceļu, sarakstā un veidu joslā. Redaktorā sadaļā **Izkārtojums → Vispārīgi → Ziņojumu veidi**, katram veidam, par ko var ziņot TomTom un ieslēgtie avoti. Tukšs patur integrācijas simbolu un kartītes krāsu. |
| `map_open_link` | `false` | Klikšķis uz ziņojuma simbola jaunā cilnē atver tā `url` – blitzer.de karti ziņojumam no blitzer.de, TomTom maršruta plānotāju šajā vietā ziņojumam no TomTom. Lufop ziņojumiem tā nav, tāpēc klikšķis uz tiem dara to, ko līdz šim. Ja šis ir ieslēgts un Lufop nav ieslēgts, katram ziņojumam ir lapa: tad redaktors rāda **Klikšķis kartē izceļ ierakstu** izslēgtu un pelēkotu un patur tam saglabāto vērtību. |
| `show_area_picker` | `true` | Ierakstu izvēlne. Nav minimālajā formātā, kam nav galvenes. |
| `show_planner` | `true` | **+ Jauns maršruts** izvēlnes beigās un plānotājs, ko tas atver. Nav minimālajā formātā. |
| `follow_map` | `true` | Saraksts seko kartei: tajā ir ziņojumi no redzamās kartes daļas, un karte turpina rādīt visus. Nav minimālajā formātā, kur karte pieder uznirstošajam logam. |
| `show_traffic_switch` | `true` | Poga **Satiksme** blakus atsvaidzināšanas pogai – minimālajā formātā virs uznirstošā loga kartes –, kas uz brīdi parāda vai paslēpj plūsmu. |
| `show_row_provider` | `false` | Ziņotāja logotips zem ieraksta simbola – TomTom, blitzer.de vai Lufop. |
| `show_travel_time` | `true` | Dzīvā maršruta brauciena laiks, lieliem burtiem zem virsraksta – minimālajā formātā uznirstošajā logā. |
| `mini_show_travel` | `true` | Minimālais formāts: rindas ceturtā daļa, dzīvā maršruta brauciena laiks. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | No cik aizkaves minūtēm brauciena laiks kļūst dzeltens un sarkans. `delay_ok_color`, `delay_warn_color` un `delay_alert_color` aizstāj šīs trīs krāsas. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Galvenes daļas: virsraksts, abas nozīmītes, informācijas rinda. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Informācijas rindas daļas: satiksmes daļa (dzīvais maršruts), ieraksta nosaukums, meklēšanas veids vai maršruta garums. Pēdējās ielādes brīdis tur ir vienmēr – atsvaidzināšanas pogā vai, ja tās nav, kā rindas pēdējā daļa. Minimālajā formātā rinda ir zem uznirstošā loga brauciena laika, un satiksmes daļa ir vienīgā tās daļa ar slēdzi. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Saraksta ieraksta daļas: veida simbols, attālums un veids, vieta, TomTom formulējums. |
| `show_row_reported` / `show_row_until` | `true` | Birkas: kad par to ziņots un līdz kuram laikam tas ilgst. |
| `show_row_stars` | `true` | blitzer.de apstiprinājuma zvaigznes blakus birkām – cik bieži kopiena apstiprinājusi mobilo radaru vai pārbaudi, līdz trim. Katrs no trim birku slēdžiem paslēpj tikai savu daļu; šis redaktorā tiek piedāvāts tikai tad, kad blitzer.de ir viens no avotiem. |
| `show_refresh` | `true` | Atsvaidzināšanas poga ar laiku kopš ieraksta pēdējās ielādes – blakus dzīvā maršruta brauciena laikam, citādi informācijas rindas beigās – vai atsevišķi zem virsraksta, kamēr rinda ir izslēgta. Minimālajā formātā blakus brauciena laikam uznirstošajā logā. |
| `mini_tap_action` | *(atver uznirstošo logu)* | Minimālais formāts: ko dara pieskāriens jebkurai rindas daļai. |

Pārējās atslēgas nosaka, kā tiek zīmēts konkrēts elements. Tās ieraksta panelis **Izkārtojums**, un to pašu aptver [CSS mainīgie](../card-editor/#css-mainīgie).
