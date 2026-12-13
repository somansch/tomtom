---
title: "Configurarea"
description: "Adăugarea integrării, prima ei intrare, cele trei moduri de căutare și intrarea TomTom Setări."
---

Mergi la **Configurare → Dispozitive și servicii**. Folosește **Adaugă integrare** din dreapta jos și caută „TomTom”. Prima dată, aceasta este configurarea însăși: [cheia API](../api-key/), apoi [valorile implicite pentru rutele noi](#tomtom-setări) - zilele și orele, drumul de întoarcere, tipurile de raport și setările opționale cu care pornește fiecare rută, toate modificabile ulterior în **TomTom Setări → Configurare** - și apoi alegerea: **Finalizează configurarea** sau **Adaugă acum prima zonă, primul tracker sau prima rută**.

Integrarea se adaugă o singură dată. Pentru a urmări locuri - de exemplu atât „Acasă”, cât și „Navetă” - deschide dala „TomTom” și folosește **Adaugă intrare** de acolo. Câte o intrare pentru fiecare zonă sau rută, fiecare cu propriile entități.

## Modurile de căutare

După ce dai un nume intrării, alege un mod de căutare:

- **Zonă (rază)** - modul clasic: un punct central plus un cerc de o anumită rază - vezi [Zonă și tracker de dispozitiv](../area/).
- **Tracker de dispozitiv (rază)** - același cerc, în jurul unui tracker în locul unui punct fix - vezi [Tracker de dispozitiv](../area/#tracker-de-dispozitiv-rază).
- **Rută (start/destinație, live cu traficul)** - ruta pe care TomTom o calculează de la un start la o destinație, cu puncte intermediare opționale, din nou la fiecare interogare - vezi [Rută](../route/).

Cheia a fost dată la configurare, deci nicio intrare nu o cere; **Configurare** de pe intrarea **TomTom Setări** o înlocuiește.

## Modificarea unei intrări

Fiecare câmp poate fi modificat ulterior. Deschide **Configurare → Dispozitive și servicii**, găsește intrarea și apasă **Configurare**. Cheia se schimbă într-un singur loc pentru toate intrările: **Configurare** de pe intrarea **TomTom Setări**, pe care integrarea și-o creează singură.

## TomTom Setări

**⚙ TomTom Setări** este o intrare pe care configurarea o creează singură, înaintea oricărei zone sau rute. **Configurare** de pe ea are cinci lucruri:

- **Cheia API**, pentru toate intrările - vezi [Cheia API](../api-key/).
- **Valori implicite pentru rutele noi** - zilele și orele în care o rută este ținută la zi, dacă drumul de întoarcere este creat odată cu ea, tipurile de raport și setările opționale cu care pornește fiecare rută nouă și entitatea de la care pornește o rută planificată pe card.
- **Avertizare de cotă** - vezi [Cotă](../quota/).
- **Surse de date** - vezi [Surse de date](../data-sources/).
- **Unitate de distanță** - kilometri sau mile pentru toate intrările deodată, indiferent în ce măsoară restul Home Assistant: distanțele rapoartelor, `summary`, evenimentele și tot ce e pe card. **Unitatea Home Assistant** este valoarea implicită. Senzorul **Lungimea rutei** are propria unitate, schimbată în setările entității.

![Configurare de pe intrarea TomTom Setări: schimbarea cheii API, valorile implicite pentru rutele noi, avertizarea de cotă și sursele de date](../../../assets/docs/tomtom-config.png)
