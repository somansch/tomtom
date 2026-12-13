---
title: "Rodzaje zgłoszeń"
description: "Trzynaście rodzajów, na które TomTom dzieli zgłoszenia, i osiem dodawanych przez dalsze źródła."
---

TomTom przypisuje każde zgłoszenie do jednej kategorii. Trzynaście, które ma, i klucz każdej z nich:

| Klucz | Nazwa |
|---|---|
| `jam` | Korek |
| `lane_closed` | Pas zamknięty |
| `road_closed` | Droga zamknięta |
| `road_works` | Roboty drogowe |
| `accident` | Wypadek |
| `broken_down_vehicle` | Unieruchomiony pojazd |
| `dangerous_conditions` | Niebezpieczne warunki |
| `fog` | Mgła |
| `rain` | Deszcz |
| `ice` | Gołoledź |
| `wind` | Wiatr |
| `flooding` | Podtopienie |
| `unknown` | Nieznane |

Klucz to wartość atrybutu `type` i to, według czego filtrują schemat i zdarzenia. Obok kategorii każde zgłoszenie ma własny opis TomTom – `description`, „Lane closed; Left lane closed; Roadworks” – który często mówi więcej niż kategoria.

Wszystkie rodzaje TomTom przychodzą w tych samych zapytaniach: zaznaczenie mniejszej liczby niczego nie oszczędza, tylko je pomija. Osiem rodzajów fotoradarów, kontroli i komunikatów policji pochodzi z dalszych źródeł – wszystkie osiem z blitzer.de, cztery z nich z Lufop – i pozostaje pustych, dopóki nie włączysz źródła; zobacz [Źródła danych](../data-sources/).

| Klucz | Nazwa |
|---|---|
| `camera_fixed` | Fotoradar stacjonarny – tylko z [blitzer.de i Lufop](../data-sources/), jako osobna sekcja pod listą z przełącznikiem na każde źródło |
| `camera_mobile` | Fotoradar mobilny – tylko z [blitzer.de i Lufop](../data-sources/), jako osobna sekcja pod listą z przełącznikiem na każde źródło |
| `camera_trailer` | Fotoradar na przyczepie – tylko z [blitzer.de](../data-sources/) |
| `camera_redlight` | Kamera na czerwone światło – tylko z [blitzer.de i Lufop](../data-sources/), jako osobna sekcja pod listą z przełącznikiem na każde źródło |
| `camera_section` | Odcinkowy pomiar prędkości – tylko z [blitzer.de i Lufop](../data-sources/), jako osobna sekcja pod listą z przełącznikiem na każde źródło |
| `check_distance` | Kontrola odstępu – tylko z [blitzer.de](../data-sources/) |
| `check_police` | Kontrola policyjna – tylko z [blitzer.de](../data-sources/) |
| `police_report` | Komunikat policji – komunikat centrum zarządzania ruchem, tylko z [blitzer.de](../data-sources/) |
