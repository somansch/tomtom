---
title: "Rută"
description: "O rută recalculată de TomTom la fiecare interogare, cu traficul momentului: câmpurile ei, senzorii ei și cât costă."
---

O rută pe care TomTom o calculează de la un start la o destinație, cu puncte intermediare opționale - și o recalculează la fiecare interogare, cu traficul momentului: drumul cel mai rapid chiar acum, cât durează, cât din asta este întârziere și rapoartele exact de pe acel drum. Fiecare capăt este o zonă, un punct pe hartă sau o adresă; o adresă este căutată prin geocodorul TomTom și îți este arătată înainte de a fi preluată.

## Câmpurile

| Câmp | Descriere |
|---|---|
| **Creează și drumul de întoarcere** | O a doua intrare, de la destinație la start, calculată în acel sens - pe autostradă drumul de întoarcere este celălalt sens, iar un ambuteiaj pe unul nu este unul pe celălalt. **Numele drumului de întoarcere** îi dă numele; de exemplu „Acasă” și „Serviciu”. Se oferă doar cât timp o rută este în curs de configurare. |
| **Zilele în care ruta este ținută la zi**, **De la**, **Până la** | Când interoghează ruta în general. În afara acelor ore nu se preia nimic - nici ruta, nici rapoartele - până când o cere acțiunea `tomtom.refresh`. Toate zilele și aceeași oră la ambele capete înseamnă mereu; un interval care trece de miezul nopții continuă în ziua următoare. Drumul de întoarcere are propriile ore în același formular, fiindcă este parcurs la altă oră din zi. |
| **Preia detaliile rapoartelor** | Dacă Incident Details este întrebat despre restul unui raport nou: toată porțiunea, unde începe și unde se termină, numerele de drum, formularea TomTom și orele ei - o cerere la cinci rapoarte noi. Pornit implicit. Oprit, ruta nu costă nicio cerere Incident Details, iar rapoartele ei arată ce numește ruta însăși: tip, loc și întârziere. |
| **Minute între cererile de detalii** | Cât de des sunt cerute detaliile, independent de cât de des este interogată ruta. Gol - implicit - înseamnă la fiecare interogare. Cu 30, un raport nou apare imediat așa cum îl numește ruta, iar detaliile lui urmează în cel mult o jumătate de oră: mai multe rapoarte la o cerere și niciuna pentru un ambuteiaj care a dispărut între timp. |

Ruta însăși este redusă la câteva sute de puncte și stocată cu intrarea, apoi înlocuită cu ruta momentului la fiecare interogare. Când drumul cel mai rapid devine altul, intrarea declanșează un eveniment `tomtom_route_changed`.

## Ce adaugă o rută

O rută live aduce mai mult decât rapoartele ei:

- Încă trei senzori: **Timp de călătorie**, **Întârziere din trafic** și **Lungimea rutei**, în minute și kilometri, având ca atribute timpul fără trafic, timpul obișnuit pentru ora respectivă și momentul în care au fost calculați.
- **Întârzierea** este timpul de călătorie minus timpul pe un drum liber - orice ar sta în cale. `trafficDelayInSeconds`, valoarea proprie a TomTom, numără doar ambuteiajele, iar lucrările la care se merge la pas costă minute pe care nu le numără.
- Pe [card](../card/): timpul de călătorie mare sub titlu, linia de sub el care spune cât este trafic, în verde, galben sau roșu, și porțiunile rutei încetinite de trafic, colorate de-a lungul liniei.
- Rapoartele însele vin cu fiecare rută, fără nicio cerere în plus: Routing API numește ce traversează ruta - un ambuteiaj, lucrări, o închidere, un accident - ca secțiuni ale ei, fiecare cu id-ul TomTom. Pentru cele noi, Incident Details este întrebat despre rest - formularea TomTom, drumul, unde începe și unde se termină porțiunea, de când și până când - cinci rapoarte la o cerere, iar răspunsul este păstrat, astfel încât un ambuteiaj care durează o oră este căutat o dată, nu la fiecare interogare. Până îi vine rândul, un raport arată ce spune secțiunea. Sunt căutate doar rapoartele pe care intrarea le afișează - un tip oprit, un ambuteiaj sub **Ambuteiaj de la această întârziere** sau un raport de pe lista neagră nu costă nimic - iar **Preia detaliile rapoartelor** oprește căutările sau le rărește.

## Recomandat pentru o navetă

O rută dus și drumul de întoarcere, fiecare cu propriile ore - 06:00 - 09:00 în zilele lucrătoare pentru drumul spre serviciu, 15:00 - 19:00 pentru drumul spre casă - interogate la fiecare 15 minute. În acele ore, fiecare interogare este o cerere Routing, plus o cerere Incident Details la cinci rapoarte noi; în afara lor, niciuna.
