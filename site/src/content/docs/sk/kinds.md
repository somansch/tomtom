---
title: "Druhy hlásení"
description: "Trinásť druhov, pod ktoré TomTom hlásenie zaraďuje, a osem, ktoré pridávajú ďalšie zdroje."
---

TomTom zaraďuje každé hlásenie pod jednu kategóriu. Trinásť, ktoré má, a kľúč každej z nich:

| Kľúč | Názov |
|---|---|
| `jam` | Dopravná zápcha |
| `lane_closed` | Uzavretý jazdný pruh |
| `road_closed` | Cesta uzavretá |
| `road_works` | Práce na ceste |
| `accident` | Nehoda |
| `broken_down_vehicle` | Porucha vozidla |
| `dangerous_conditions` | Nebezpečné podmienky |
| `fog` | Hmla |
| `rain` | Dážď |
| `ice` | Poľadovica |
| `wind` | Vietor |
| `flooding` | Záplava |
| `unknown` | Neznáme |

Kľúč je to, čo nesie atribút `type` a podľa čoho filtrujú blueprint a udalosti. Popri kategórii nesie každé hlásenie aj vlastné znenie od TomTom - `description`, v angličtine napríklad „Lane closed; Left lane closed; Roadworks“ - ktoré často povie viac než kategória.

Všetky druhy TomTom prichádzajú v tých istých požiadavkách: zaškrtnutím menšieho počtu druhov sa nič neušetrí, len sa vynechajú. Osem druhov radarov, kontrol a policajných hlásení pochádza z ďalších zdrojov - všetkých osem z blitzer.de, štyri z nich z Lufop - a zostávajú prázdne, kým sa niektorý zdroj nezapne; pozri [Zdroje údajov](../data-sources/).

| Kľúč | Názov |
|---|---|
| `camera_fixed` | Pevný radar - len z [blitzer.de a Lufop](../data-sources/), ako vlastná sekcia pod zoznamom s prepínačom pre každý zdroj |
| `camera_mobile` | Mobilný radar - len z [blitzer.de a Lufop](../data-sources/), ako vlastná sekcia pod zoznamom s prepínačom pre každý zdroj |
| `camera_trailer` | Radar na prívese - len z [blitzer.de](../data-sources/) |
| `camera_redlight` | Kamera na červenú - len z [blitzer.de a Lufop](../data-sources/), ako vlastná sekcia pod zoznamom s prepínačom pre každý zdroj |
| `camera_section` | Úsekové meranie rýchlosti - len z [blitzer.de a Lufop](../data-sources/), ako vlastná sekcia pod zoznamom s prepínačom pre každý zdroj |
| `check_distance` | Kontrola odstupu - len z [blitzer.de](../data-sources/) |
| `check_police` | Policajná kontrola - len z [blitzer.de](../data-sources/) |
| `police_report` | Policajné hlásenie - správa dopravnej centrály, len z [blitzer.de](../data-sources/) |
