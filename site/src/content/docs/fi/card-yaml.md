---
title: "YAML"
description: "Kortti YAMLina: kaksi toimivaa esimerkkiä ja asetukset, jotka ratkaisevat, mikä kortti on."
---

Toimiva kortti kokonaisuudessaan:

```yaml
type: custom:tomtom-card
```

Yhteen merkintään kiinnitetty kortti minimimuodossa, liikennevirta päällä ponnahdusikkunassa:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Asetukset

Asetukset, jotka ratkaisevat, mikä kortti *on*, eikä sitä, miten se piirretään:

| Asetus | Oletus | Mitä se tekee |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` tai `minimal`. |
| `areas` | *(kaikki)* | Näytettävien merkintöjen laitetunnukset. Tyhjä tarkoittaa jokaista määritettyä. |
| `title` | *(käännetty oletus)* | Kortin oma otsikko. |
| `sort` | `distance` | `distance`, `newest` tai `oldest`. |
| `reference_mode` / `reference` | `area` / - | Mistä etäisyydet mitataan: `area`, `map` tai `entity`, ja entiteetti. Reitillä jokainen etäisyys on matka reittiä pitkin sen alusta, mitä tässä sitten lukeekin. `map` on kortin oman kartan keskipiste; minimimuodossa sitä ei ole, ja mittaus tehdään merkinnästä. |
| `only_new` | `false` | Näytä vain se, mikä on vielä uutta. |
| `show_max` / `max` | `false` / `5` | Rajaa, kuinka monta ilmoitusta listataan. |
| `collapse_list` / `collapse_after` | `false` / `3` | Taita lista näin monen kohteen jälkeen. Vain pystymuodossa. |
| `show_map` / `show_list` | `true` / `true` | Kortin kaksi puoliskoa, minimimuodossa ponnahdusikkunan. |
| `map_theme` | `auto` | Vaalea tai tumma vain kartalle: `auto` seuraa Home Assistantin teemaa, `light` ja `dark` kiinnittävät sen - tummalle kojelaudalle, jossa on vaalea kartta. Koskee myös ponnahdusikkunan karttaa. |
| `map_aspect_ratio` | `16:9` | Kartan muoto. |
| `map_always` | `true` | Pidä kartta, kun ilmoituksia ei ole, sovitettuna ympyrään tai reittiin. |
| `map_scale` | `true` | Mittakaavajana kartan vasemmassa alakulmassa. |
| `map_google` | `false` | Painike kartan oikeassa yläkulmassa, joka avaa merkinnän Google Mapsissa: reitin lähtöineen, välipisteineen ja määränpäineen reittisuunnittelijassa, alueen tai seuraimen sen keskipisteessä. |
| `map_route` | `true` | Piirrä reittimerkinnän reitti kartalle. `route_color` ja `route_width` muotoilevat sen. Live-reitillä väri on viivan reuna; sen sisään piirretään liikennevirta - vihreä, missä liikenne kulkee vapaasti, keltainen, oranssi tai punainen, missä TomTom arvioi viivettä, harmaa, missä tie on suljettu. |
| `map_lines` | `true` | Piirrä jokaisen ilmoituksen tieosuus nauhana kartalle. |
| `map_traffic` | `true` | Aseta TomTomin liikennevirta kartan päälle - katso [Liikennevirta](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Virran väritys - `relative0`, `relative`, `absolute` tai `relative-delay` - ja kuinka peittävänä se piirretään, prosentteina. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Kokoa lähekkäiset ilmoitukset ryhmiksi loitonnettaessa, ja miten ryhmä piirretään Home Assistant 2026.10:stä alkaen. |
| `center_on_click` | `true` | Kohteen napsautus keskittää kartan siihen. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Palkki kartan ja listan välissä - kartan alla tai vaakamuodossa sen vieressä - yksi symboli jokaista kartalla olevaa ilmoitustyyppiä kohti ja niiden määrä. Napsautus piilottaa tyypin kartalta ja listasta, toinen tuo sen takaisin. Piilotetut muistetaan tässä selaimessa tälle kortille, eikä mitään suodateta, kun palkki on pois päältä. |
| `kind_<kind>_icon`, `kind_<kind>_color` | tyhjä | Kortin oma symboli ja väri yhdelle tyypille - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - kartan merkissä, tien varren nauhassa, listassa ja palkissa. Editorissa kohdassa **Asettelu → Yleiset → Ilmoitustyypit**, jokaiselle tyypille, jonka TomTom ja päälle kytketyt lähteet voivat ilmoittaa. Tyhjänä säilyvät integraation symboli ja kortin väri. |
| `map_open_link` | `false` | Ilmoituksen symbolin napsautus avaa sen `url`-osoitteen uuteen välilehteen - blitzer.de:n ilmoituksesta blitzer.de:n kartan, TomTomin ilmoituksesta TomTomin reittisuunnittelijan kyseisessä kohdassa. Lufopin ilmoituksilla ei ole osoitetta, joten niiden napsautus tekee saman kuin ennenkin. Kun tämä on päällä eikä Lufop ole, jokaisella ilmoituksella on sivu: editori näyttää silloin asetuksen **Kartan napsautus korostaa kohteen** pois päältä ja harmaana ja säilyttää sille tallennetun arvon. |
| `show_area_picker` | `true` | Aluevalikko. Ei minimimuodossa, jossa ei ole otsaketta. |
| `show_planner` | `true` | **+ Uusi reitti** pudotusvalikon lopussa ja sen avaama suunnittelija. Ei minimimuodossa. |
| `follow_map` | `true` | Lista seuraa karttaa: se listaa ilmoitukset, jotka ovat kartan näkyvällä alueella, ja kartta näyttää edelleen kaikki. Ei minimimuodossa, jossa kartta kuuluu ponnahdusikkunaan. |
| `show_traffic_switch` | `true` | **Liikenne**-painike päivityspainikkeen vieressä - minimimuodossa ponnahdusikkunan kartan yläpuolella - joka näyttää tai piilottaa virran hetkeksi. |
| `show_row_provider` | `false` | Ilmoittajan logo kohteen symbolin alla - TomTom, blitzer.de tai Lufop. |
| `show_travel_time` | `true` | Live-reitin matka-aika suurena otsikon alla - minimimuodossa ponnahdusikkunassa. |
| `mini_show_travel` | `true` | Minimimuoto: rivin neljäs osa, live-reitin matka-aika. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Kuinka monen minuutin viiveestä alkaen matka-aika muuttuu keltaiseksi ja punaiseksi. `delay_ok_color`, `delay_warn_color` ja `delay_alert_color` korvaavat nuo kolme väriä. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Otsakkeen osat: otsikko, kaksi merkkiä, inforivi. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Inforivin osat: liikenteen osuus (live-reitti), merkinnän nimi, hakutapa tai reitin pituus. Viimeisimmän haun hetki on aina näkyvissä - päivityspainikkeessa tai ilman sitä rivin viimeisenä osana. Minimimuodossa rivi on ponnahdusikkunan matka-ajan alla, ja liikenteen osuus on sen ainoa osa, jolla on kytkin. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Listan kohteen osat: tyypin symboli, etäisyys ja laji, paikka, TomTomin sanamuoto. |
| `show_row_reported` / `show_row_until` | `true` | Tunnisteet: milloin ilmoitus tehtiin ja mihin asti se kestää. |
| `show_row_stars` | `true` | blitzer.de:n vahvistustähdet tunnisteiden vieressä - kuinka usein yhteisö on vahvistanut liikkuvan kameran tai valvonnan, enintään kolme. Kukin kolmesta tunnistekytkimestä piilottaa vain oman osansa; tämä on editorissa tarjolla vain, kun blitzer.de on yksi lähteistä. |
| `show_refresh` | `true` | Päivityspainike ja se, kuinka kauan sitten merkintä viimeksi haettiin - live-reitin matka-ajan vieressä, muuten inforivin lopussa - tai omana osanaan otsikon alla, kun rivi on pois päältä. Minimimuodossa matka-ajan vieressä ponnahdusikkunassa. |
| `mini_tap_action` | *(avaa ponnahdusikkunan)* | Minimimuoto: mitä rivin minkä tahansa osan napautus tekee. |

Loput avaimet kertovat, miten tietty elementti piirretään. Ne kirjoittaa paneeli **Asettelu**, ja saman alueen kattavat [CSS-muuttujat](../card-editor/#css-muuttujat).
