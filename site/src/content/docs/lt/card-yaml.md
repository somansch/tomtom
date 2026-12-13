---
title: "YAML"
description: "Kortelė YAML formatu: du veikiantys pavyzdžiai ir parinktys, lemiančios, kas kortelė yra."
---

Visa veikianti kortelė:

```yaml
type: custom:tomtom-card
```

Kortelė, pririšta prie vieno įrašo, minimali, su įjungtu eismo srautu iškylančiajame lange:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Parinktys

Parinktys, lemiančios, kas kortelė *yra*, o ne kaip ji piešiama:

| Parinktis | Numatytoji | Ką daro |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` arba `minimal`. |
| `areas` | *(visi)* | Rodytinų įrašų įrenginių ID. Tuščia reiškia kiekvieną sukonfigūruotą. |
| `title` | *(išversta numatytoji)* | Pačios kortelės pavadinimas. |
| `sort` | `distance` | `distance`, `newest` arba `oldest`. |
| `reference_mode` / `reference` | `area` / - | Nuo ko matuojami atstumai: `area`, `map` arba `entity`, ir pats subjektas. Maršrute kiekvienas atstumas yra kelias maršrutu nuo jo pradžios, kad ir kas čia nurodyta. `map` yra pačios kortelės žemėlapio centras; minimalus formatas jo neturi ir matuoja nuo įrašo. |
| `only_new` | `false` | Rodyti tik tai, kas dar nauja. |
| `show_max` / `max` | `false` / `5` | Apriboti, kiek pranešimų išvardijama. |
| `collapse_list` / `collapse_after` | `false` / `3` | Suskleisti sąrašą po tiek įrašų. Tik stačiame formate. |
| `show_map` / `show_list` | `true` / `true` | Dvi kortelės pusės, o minimaliame formate – iškylančiojo lango. |
| `map_theme` | `auto` | Šviesi arba tamsi tik žemėlapiui: `auto` seka Home Assistant temą, `light` ir `dark` ją užfiksuoja – pavyzdžiui, tamsiam prietaisų skydeliui su šviesiu žemėlapiu. Galioja ir iškylančiojo lango žemėlapiui. |
| `map_aspect_ratio` | `16:9` | Žemėlapio forma. |
| `map_always` | `true` | Palikti žemėlapį, kol nieko nepranešta, pritaikytą prie apskritimo arba maršruto. |
| `map_scale` | `true` | Mastelio juosta žemėlapio apatiniame kairiajame kampe. |
| `map_google` | `false` | Mygtukas žemėlapio viršuje dešinėje, atveriantis įrašą Google Maps: maršrutą su jo pradžia, sustojimais ir tikslu maršrutų planuoklyje, sritį arba seklį – ties jo centru. |
| `map_route` | `true` | Piešti maršruto įrašo maršrutą žemėlapyje. Jį apipavidalina `route_color` ir `route_width`. Gyvame maršrute spalva yra linijos apvadas; jo viduje piešiamas eismo srautas – žaliai, kur eismas juda laisvai, geltonai, oranžine arba raudona spalva, kur TomTom nurodo vėlavimą, pilkai, kur uždaryta. |
| `map_lines` | `true` | Piešti kiekvieno pranešimo kelio atkarpą kaip juostą žemėlapyje. |
| `map_traffic` | `true` | Uždėti ant žemėlapio TomTom eismo srautą – žr. [Eismo srautas](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Srauto spalvinimas – `relative0`, `relative`, `absolute` arba `relative-delay` – ir kaip tankiai jis piešiamas, procentais. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Nutolinus surinkti netoliese esančius pranešimus į grupes ir kaip grupė piešiama nuo Home Assistant 2026.10. |
| `center_on_click` | `true` | Spustelėjus įrašą, žemėlapis centruojamas ties juo. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Juosta tarp žemėlapio ir sąrašo – po žemėlapiu arba gulsčiame formate šalia jo – su po vieną simbolį kiekvienai žemėlapyje esančiai pranešimų rūšiai ir jų skaičiumi. Spustelėjimas paslepia tą rūšį žemėlapyje ir sąraše, antras ją grąžina. Kas paslėpta, šioje naršyklėje įsimenama šiai kortelei, o kol juosta išjungta, niekas nefiltruojama. |
| `kind_<kind>_icon`, `kind_<kind>_color` | tuščia | Pačios kortelės simbolis ir spalva vienai rūšiai – `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` – žemėlapio žymeklyje, juostoje palei kelią, sąraše ir rūšių juostoje. Redaktoriuje tai yra skiltyje **Išdėstymas → Bendra → Pranešimų rūšys**, kiekvienai rūšiai, apie kurią gali pranešti TomTom ir įjungti šaltiniai. Tuščia palieka integracijos simbolį ir kortelės spalvą. |
| `map_open_link` | `false` | Spustelėjus pranešimo simbolį, jo `url` atveriamas naujame skirtuke – blitzer.de pranešimui blitzer.de žemėlapis, TomTom pranešimui TomTom maršrutų planuoklis toje vietoje. Lufop pranešimai jo neturi, todėl ten spustelėjimas daro tai, ką darė anksčiau. Kai tai įjungta, o Lufop neįjungtas, kiekvienas pranešimas turi puslapį: tada redaktorius rodo **Spustelėjimas žemėlapyje paryškina įrašą** kaip išjungtą ir neaktyvų ir palieka, kas jam buvo išsaugota. |
| `show_area_picker` | `true` | Įrašų išskleidžiamasis sąrašas. Ne minimaliame formate, kuris neturi antraštės. |
| `show_planner` | `true` | **+ Naujas maršrutas** išskleidžiamojo sąrašo gale ir juo atveriamas planuoklis. Ne minimaliame formate. |
| `follow_map` | `true` | Sąrašas seka žemėlapį: jis išvardija pranešimus, esančius matomoje žemėlapio dalyje, o žemėlapis toliau rodo visus. Ne minimaliame formate, kur žemėlapis priklauso iškylančiajam langui. |
| `show_traffic_switch` | `true` | Mygtukas **Eismas** šalia atnaujinimo mygtuko – minimaliame formate virš iškylančiojo lango žemėlapio – laikinai parodantis arba paslepiantis srautą. |
| `show_row_provider` | `false` | Pranešusiojo logotipas po įrašo simboliu – TomTom, blitzer.de arba Lufop. |
| `show_travel_time` | `true` | Gyvo maršruto kelionės laikas, stambiai po pavadinimu – minimaliame formate iškylančiajame lange. |
| `mini_show_travel` | `true` | Minimalus formatas: ketvirtoji eilutės dalis, gyvo maršruto kelionės laikas. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Nuo kiek vėlavimo minučių kelionės laikas tampa geltonas ir raudonas. `delay_ok_color`, `delay_warn_color` ir `delay_alert_color` pakeičia šias tris spalvas. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Antraštės dalys: pavadinimas, du ženkliukai, informacinė eilutė. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Informacinės eilutės dalys: eismo dalis (gyvas maršrutas), įrašo pavadinimas, kaip jis ieško, arba maršruto ilgis. Paskutinio gavimo laikas rodomas visada – atnaujinimo mygtuke arba, jei jo nėra, kaip paskutinė eilutės dalis. Minimaliame formate eilutė yra po iškylančiojo lango kelionės laiku, o eismo dalis yra vienintelė jos dalis su jungikliu. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Sąrašo įrašo dalys: rūšies simbolis, atstumas ir rūšis, vieta, TomTom formuluotė. |
| `show_row_reported` / `show_row_until` | `true` | Žymelės: kada pranešta ir iki kada tai truks. |
| `show_row_stars` | `true` | blitzer.de patvirtinimo žvaigždutės šalia žymelių – kiek kartų bendruomenė patvirtino mobilųjį greičio matuoklį arba patikrą, iki trijų. Kiekvienas iš trijų žymelių jungiklių slepia tik savo dalį; šis redaktoriuje siūlomas tik tada, kai blitzer.de yra vienas iš šaltinių. |
| `show_refresh` | `true` | Atnaujinimo mygtukas, nurodantis, prieš kiek laiko įrašo duomenys gauti paskutinį kartą – šalia gyvo maršruto kelionės laiko, kitur informacinės eilutės gale – arba atskirai po pavadinimu, kol eilutė išjungta. Minimaliame formate – šalia kelionės laiko iškylančiajame lange. |
| `mini_tap_action` | *(atveria iškylantįjį langą)* | Minimalus formatas: ką daro bet kurios eilutės dalies palietimas. |

Likę raktai nurodo, kaip piešiamas konkretus elementas. Juos įrašo skydelis **Išdėstymas**, o tą patį apima ir [CSS kintamieji](../card-editor/#css-kintamieji).
