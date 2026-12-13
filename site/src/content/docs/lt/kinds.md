---
title: "Pranešimų rūšys"
description: "Trylika rūšių, kurioms TomTom priskiria pranešimą, ir aštuonios, kurias prideda papildomi šaltiniai."
---

TomTom kiekvieną pranešimą priskiria vienai kategorijai. Trylika jo kategorijų ir kiekvienos raktas:

| Raktas | Pavadinimas |
|---|---|
| `jam` | Spūstis |
| `lane_closed` | Uždaryta eismo juosta |
| `road_closed` | Uždarytas kelias |
| `road_works` | Kelio darbai |
| `accident` | Avarija |
| `broken_down_vehicle` | Sugedusi transporto priemonė |
| `dangerous_conditions` | Pavojingos sąlygos |
| `fog` | Rūkas |
| `rain` | Lietus |
| `ice` | Plikledis |
| `wind` | Vėjas |
| `flooding` | Potvynis |
| `unknown` | Nežinoma |

Raktas yra tai, ką turi atributas `type` ir pagal ką filtruoja brėžinys bei įvykiai. Be kategorijos, kiekvienas pranešimas turi ir paties TomTom formuluotę – `description`, „Uždaryta eismo juosta; Uždaryta kairioji eismo juosta; Kelio darbai“ – kuri dažnai pasako daugiau nei kategorija.

Visos TomTom rūšys gaunamos tomis pačiomis užklausomis: pažymėjus mažiau rūšių nieko nesutaupoma, jos tik praleidžiamos. Aštuonios greičio matuoklių, patikrų ir policijos pranešimų rūšys ateina iš papildomų šaltinių – visos aštuonios iš blitzer.de, keturios iš jų ir iš Lufop – ir lieka tuščios, kol šaltinis neįjungtas; žr. [Duomenų šaltiniai](../data-sources/).

| Raktas | Pavadinimas |
|---|---|
| `camera_fixed` | Stacionarus greičio matuoklis – tik iš [blitzer.de ir Lufop](../data-sources/), kaip atskira skiltis po sąrašu su jungikliu kiekvienam šaltiniui |
| `camera_mobile` | Mobilusis greičio matuoklis – tik iš [blitzer.de ir Lufop](../data-sources/), kaip atskira skiltis po sąrašu su jungikliu kiekvienam šaltiniui |
| `camera_trailer` | Greičio matuoklio priekaba – tik iš [blitzer.de](../data-sources/) |
| `camera_redlight` | Raudonos šviesos kamera – tik iš [blitzer.de ir Lufop](../data-sources/), kaip atskira skiltis po sąrašu su jungikliu kiekvienam šaltiniui |
| `camera_section` | Vidutinio greičio matavimas – tik iš [blitzer.de ir Lufop](../data-sources/), kaip atskira skiltis po sąrašu su jungikliu kiekvienam šaltiniui |
| `check_distance` | Atstumo patikra – tik iš [blitzer.de](../data-sources/) |
| `check_police` | Policijos patikra – tik iš [blitzer.de](../data-sources/) |
| `police_report` | Policijos pranešimas – eismo valdymo centro biuletenis, tik iš [blitzer.de](../data-sources/) |
