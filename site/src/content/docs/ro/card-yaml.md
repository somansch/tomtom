---
title: "YAML"
description: "Cardul în YAML: două exemple funcționale și opțiunile care hotărăsc ce este cardul."
---

Un card funcțional, în întregime:

```yaml
type: custom:tomtom-card
```

Unul fixat pe o intrare, minimal, cu fluxul de trafic pornit în pop-up:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Opțiunile

Opțiunile care hotărăsc ce *este* cardul, nu cum este desenat:

| Opțiune | Implicit | Ce face |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` sau `minimal`. |
| `areas` | *(toate)* | Id-urile de dispozitiv ale intrărilor de afișat. Gol înseamnă toate cele configurate. |
| `title` | *(titlul implicit tradus)* | Titlul propriu al cardului. |
| `sort` | `distance` | `distance`, `newest` sau `oldest`. |
| `reference_mode` / `reference` | `area` / - | De unde se măsoară distanțele: `area`, `map` sau `entity`, și entitatea. Pe o rută, fiecare distanță este drumul de-a lungul rutei de la startul ei, orice ar spune aceasta. `map` este centrul hărții proprii a cardului; formatul minimal nu are una și măsoară de la intrare. |
| `only_new` | `false` | Afișează doar ce este încă nou. |
| `show_max` / `max` | `false` / `5` | Limitează câte rapoarte sunt listate. |
| `collapse_list` / `collapse_after` | `false` / `3` | Pliază lista după acest număr de intrări. Doar în portret. |
| `show_map` / `show_list` | `true` / `true` | Cele două jumătăți ale cardului, și ale pop-up-ului în formatul minimal. |
| `map_theme` | `auto` | Deschis sau întunecat, doar pentru hartă: `auto` urmează tema Home Assistant, `light` și `dark` o fixează - pentru un dashboard întunecat cu o hartă deschisă. Și pentru harta din pop-up. |
| `map_aspect_ratio` | `16:9` | Forma hărții. |
| `map_always` | `true` | Păstrează harta cât timp nu este raportat nimic, încadrată pe cerc sau pe rută. |
| `map_scale` | `true` | O bară de scară în colțul din stânga jos al hărții. |
| `map_google` | `false` | Un buton în dreapta sus pe hartă, care deschide intrarea în Google Maps: o rută cu startul, opririle și destinația ei în planificatorul de rute, o zonă sau un tracker în centrul lor. |
| `map_route` | `true` | Desenează pe hartă ruta unei intrări de tip rută. `route_color` și `route_width` o stilizează. La o rută live, culoarea este conturul liniei; în interiorul lui este desenat fluxul de trafic - verde unde traficul se mișcă liber, galben, portocaliu sau roșu unde TomTom constată o întârziere, gri unde este închis. |
| `map_lines` | `true` | Desenează pe hartă porțiunea de drum a fiecărui raport ca o bandă. |
| `map_traffic` | `true` | Așază fluxul de trafic TomTom peste hartă - vezi [Flux de trafic](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Colorarea fluxului - `relative0`, `relative`, `absolute` sau `relative-delay` - și cât de opac este desenat, în procente. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Adună rapoartele apropiate în grupuri la micșorare, și cum este desenat un grup începând cu Home Assistant 2026.10. |
| `center_on_click` | `true` | Un clic pe o intrare centrează harta pe ea. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | O bară între hartă și listă - sub hartă, sau lângă ea în formatul peisaj - cu câte un simbol pentru fiecare tip de raport de pe hartă și câte sunt. Un clic ascunde acel tip pe hartă și în listă, al doilea îl aduce înapoi. Ce este ascuns se reține în acest browser pentru acest card și nimic nu este filtrat cât timp bara este oprită. |
| `kind_<kind>_icon`, `kind_<kind>_color` | gol | Un simbol și o culoare proprii cardului pentru un tip - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - pe marcajul hărții, pe banda de-a lungul drumului, în listă și în bară. În editor la **Aspect → General → Tipuri de raport**, pentru fiecare tip pe care îl pot raporta TomTom și sursele pornite. Gol păstrează simbolul integrării și culoarea cardului. |
| `map_open_link` | `false` | Un clic pe simbolul unui raport îi deschide `url` într-o filă nouă - harta blitzer.de pentru un raport de la blitzer.de, planificatorul de rute TomTom la locul respectiv pentru unul de la TomTom. Rapoartele Lufop nu au niciunul, deci un clic pe unul face ce făcea și înainte. Cu aceasta pornită și Lufop nepornit, fiecare raport are o pagină: editorul arată atunci **Clicul pe hartă evidențiază intrarea** oprit și estompat și păstrează ce era salvat pentru el. |
| `show_area_picker` | `true` | Lista derulantă a intrărilor. Nu în formatul minimal, care nu are antet. |
| `show_planner` | `true` | **+ Rută nouă** la sfârșitul listei derulante și planificatorul pe care îl deschide. Nu în formatul minimal. |
| `follow_map` | `true` | Lista urmează harta: listează rapoartele din partea hărții aflată în vizor, iar harta continuă să le arate pe toate. Nu în formatul minimal, unde harta este cea din pop-up. |
| `show_traffic_switch` | `true` | Butonul **Trafic** de lângă butonul de reîmprospătare - în formatul minimal, deasupra hărții din pop-up - care afișează sau ascunde fluxul pentru moment. |
| `show_row_provider` | `false` | Logoul celui care l-a raportat, sub simbolul unei intrări - TomTom, blitzer.de sau Lufop. |
| `show_travel_time` | `true` | Timpul de călătorie al unei rute live, mare sub titlu - în formatul minimal, în pop-up. |
| `mini_show_travel` | `true` | Formatul minimal: a patra parte a liniei, timpul de călătorie al rutei live. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | De la câte minute de întârziere timpul de călătorie devine galben, respectiv roșu. `delay_ok_color`, `delay_warn_color` și `delay_alert_color` înlocuiesc cele trei culori. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Părțile antetului: titlul, cele două insigne, linia de informații. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Părțile liniei de informații: partea traficului (rută live), numele intrării, cum caută sau lungimea rutei. Momentul ultimei preluări este mereu acolo - în butonul de reîmprospătare sau, fără el, ca ultima parte a liniei. În formatul minimal, linia stă sub timpul de călătorie din pop-up, iar partea traficului este singura ei parte cu un comutator. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Părțile unei intrări din listă: simbolul tipului, distanța și tipul, locul, formularea TomTom. |
| `show_row_reported` / `show_row_until` | `true` | Chip-urile: când a fost raportat și până când durează. |
| `show_row_stars` | `true` | Stelele de confirmare blitzer.de de lângă chip-uri - de câte ori a confirmat comunitatea un radar sau un control mobil, până la trei. Fiecare dintre cele trei comutatoare de chip ascunde doar propria parte; acesta este oferit în editor doar cât timp blitzer.de este una dintre surse. |
| `show_refresh` | `true` | Butonul de reîmprospătare, cu cât timp în urmă a fost preluată ultima dată intrarea - lângă timpul de călătorie al unei rute live, altfel la capătul liniei de informații - sau singur sub titlu cât timp linia este oprită. În formatul minimal, lângă timpul de călătorie din pop-up. |
| `mini_tap_action` | *(deschide pop-up-ul)* | Formatul minimal: ce face o atingere pe orice parte a liniei. |

Restul cheilor spun cum este desenat un anumit element. Pe acestea le scrie panoul **Aspect**, iar același lucru este acoperit de [variabilele CSS](../card-editor/#variabile-css).
