---
title: "YAML"
description: "Kaart YAML-is: kaks töötavat näidet ja valikud, mis otsustavad, mis kaart on."
---

Töötav kaart tervikuna:

```yaml
type: custom:tomtom-card
```

Ühele kirjele kinnitatud minimaalne kaart, mille hüpikaknas on liiklusvoog sees:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Valikud

Valikud, mis otsustavad, mis kaart *on*, mitte kuidas see joonistatakse:

| Valik | Vaikimisi | Mida see teeb |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` või `minimal`. |
| `areas` | *(kõik)* | Näidatavate kirjete seadmete ID-d. Tühi tähendab kõiki seadistatuid. |
| `title` | *(tõlgitud vaikepealkiri)* | Kaardi enda pealkiri. |
| `sort` | `distance` | `distance`, `newest` või `oldest`. |
| `reference_mode` / `reference` | `area` / - | Kust kaugusi mõõdetakse: `area`, `map` või `entity`, ja olem. Marsruudil on iga kaugus tee mööda marsruuti selle algusest, olenemata sellest väärtusest. `map` on kaardi enda maakaardi keskpunkt; minimaalses vormingus seda pole ja mõõdetakse kirjest. |
| `only_new` | `false` | Näita ainult seda, mis on veel uus. |
| `show_max` / `max` | `false` / `5` | Piira loendis olevate teadete arvu. |
| `collapse_list` / `collapse_after` | `false` / `3` | Voldi loend pärast nii mitut kirjet kokku. Ainult püstises vormingus. |
| `show_map` / `show_list` | `true` / `true` | Kaardi kaks poolt, minimaalses vormingus hüpikakna omad. |
| `map_theme` | `auto` | Maakaardi enda hele või tume: `auto` järgib Home Assistanti teemat, `light` ja `dark` määravad selle kindlalt – tumeda vaate jaoks heleda maakaardiga. Ka hüpikakna maakaart. |
| `map_aspect_ratio` | `16:9` | Maakaardi kuju. |
| `map_always` | `true` | Jäta maakaart alles, kui midagi pole teatatud, mahutatuna ringile või marsruudile. |
| `map_scale` | `true` | Mõõtkava maakaardi vasakus alanurgas. |
| `map_google` | `false` | Nupp maakaardi paremas ülanurgas, mis avab kirje Google Mapsis: marsruudi koos stardi, peatuste ja sihtkohaga marsruudiplaneerijas, ala või jälgija selle keskpunktis. |
| `map_route` | `true` | Joonista marsruudikirje marsruut maakaardile. Seda kujundavad `route_color` ja `route_width`. Reaalajas marsruudil on värv joone ääris; selle sisse joonistatakse liiklusvoog – roheline, kus liiklus liigub vabalt, kollane, oranž või punane, kus TomTom hindab viivitust, hall, kus on suletud. |
| `map_lines` | `true` | Joonista iga teate teelõik maakaardile ribana. |
| `map_traffic` | `true` | Pane maakaardi peale TomTomi liiklusvoog – vaata [Liiklusvoog](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Voo värvimine – `relative0`, `relative`, `absolute` või `relative-delay` – ja kui tihedalt see joonistatakse, protsentides. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Kogu lähestikused teated välja suumides rühmadesse ja kuidas rühm joonistatakse alates Home Assistant 2026.10-st. |
| `center_on_click` | `true` | Klõps kirjel tsentreerib maakaardi sellele. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Riba maakaardi ja loendi vahel – maakaardi all või rõhtses vormingus selle kõrval –, üks sümbol iga maakaardil oleva teateliigi kohta ja kui palju neid on. Klõps peidab selle liigi maakaardil ja loendis, teine toob selle tagasi. Mis on peidetud, jäetakse selles brauseris selle kaardi jaoks meelde ja midagi ei filtreerita, kui riba on väljas. |
| `kind_<kind>_icon`, `kind_<kind>_color` | tühi | Kaardi oma sümbol ja värv ühe liigi jaoks – `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` – maakaardi märgil, tee äärsel ribal, loendis ja ribal. Redaktoris jaotises **Paigutus → Üldine → Teateliigid**, iga liigi jaoks, millest TomTom ja sisse lülitatud allikad teatada saavad. Tühi jätab sidumise sümboli ja kaardi värvi. |
| `map_open_link` | `false` | Klõps teate sümbolil avab selle `url` uuel vahelehel – blitzer.de teate puhul blitzer.de maakaardi, TomTomi teate puhul TomTomi marsruudiplaneerija selle kohal. Lufopi teadetel seda pole, nii et klõps neil teeb sama mis enne. Kui see on sees ja Lufopit pole sisse lülitatud, on igal teatel leht: redaktor näitab siis valikut **Klõps maakaardil tõstab kirje esile** väljas ja hallina ning jätab alles selle, mis selle jaoks salvestatud oli. |
| `show_area_picker` | `true` | Kirje rippmenüü. Mitte minimaalses vormingus, millel pole päist. |
| `show_planner` | `true` | **+ Uus marsruut** rippmenüü lõpus ja planeerija, mille see avab. Mitte minimaalses vormingus. |
| `follow_map` | `true` | Loend järgib maakaarti: see loetleb teated, mis on maakaardi nähtavas osas, ja maakaart näitab neid endiselt kõiki. Mitte minimaalses vormingus, kus maakaart kuulub hüpikaknale. |
| `show_traffic_switch` | `true` | Nupp **Liiklus** värskendusnupu kõrval – minimaalses vormingus hüpikakna maakaardi kohal –, mis näitab või peidab voo hetkeks. |
| `show_row_provider` | `false` | Teataja logo kirje sümboli all – TomTom, blitzer.de või Lufop. |
| `show_travel_time` | `true` | Reaalajas marsruudi sõiduaeg, suurelt pealkirja all – minimaalses vormingus hüpikaknas. |
| `mini_show_travel` | `true` | Minimaalne vorming: rea neljas osa, reaalajas marsruudi sõiduaeg. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Mitmest viivituse minutist alates muutub sõiduaeg kollaseks ja punaseks. `delay_ok_color`, `delay_warn_color` ja `delay_alert_color` asendavad need kolm värvi. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Päise osad: pealkiri, kaks märki, inforida. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Inforea osad: liikluse osakaal (reaalajas marsruut), kirje nimi, kuidas see otsib või marsruudi pikkus. Viimase uuenduse hetk on alati olemas – värskendusnupul või ilma selleta rea viimase osana. Minimaalses vormingus on rida hüpikakna sõiduaja all ja liikluse osakaal on selle ainus lülitiga osa. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Loendi kirje osad: liigi sümbol, kaugus ja liik, koht, TomTomi sõnastus. |
| `show_row_reported` / `show_row_until` | `true` | Sildid: millal sellest teatati ja mis ajani see kestab. |
| `show_row_stars` | `true` | blitzer.de kinnituste tärnid siltide kõrval – kui tihti kogukond mobiilset kaamerat või kontrolli kinnitas, kuni kolm. Kõik kolm sildi lülitit peidavad ainult oma osa; seda pakutakse redaktoris ainult siis, kui blitzer.de on üks allikatest. |
| `show_refresh` | `true` | Värskendusnupp koos sellega, kui kaua tagasi kirjet viimati uuendati – reaalajas marsruudi sõiduaja kõrval, muidu inforea lõpus – või üksi pealkirja all, kui see rida on väljas. Minimaalses vormingus sõiduaja kõrval hüpikaknas. |
| `mini_tap_action` | *(avab hüpikakna)* | Minimaalne vorming: mida teeb puudutus rea mis tahes osal. |

Ülejäänud võtmed ütlevad, kuidas mingit elementi joonistatakse. Neid kirjutab paneel **Paigutus** ja sama katavad ka [CSS-muutujad](../card-editor/#css-muutujad).
