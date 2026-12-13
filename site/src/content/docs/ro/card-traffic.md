---
title: "Flux de trafic"
description: "Fluxul de trafic TomTom pe harta cardului: de unde vin dalele, cât costă și cum sunt desenate."
---

**Afișează fluxul de trafic** de sub comutatorul hărții - pornit implicit - așază dalele de flux TomTom peste hartă: fiecare drum colorat după cum se mișcă traficul pe el, de la verde, prin galben și roșu, la roșu închis. Dalele sunt servite prin integrare - cheia nu ajunge niciodată în browser - și preluate de hartă pentru porțiunea pe care o arată, din nou de fiecare dată când sosește interogarea intrării, deci fluxul este la fel de vechi ca rapoartele de lângă el; deloc cât timp nu se uită nimeni. Integrarea păstrează o dală două minute, astfel încât două carduri cu aceeași vizualizare împart o preluare. Fiecare dală se numără la intrarea pe care o afișa cardul - senzorul ei **Dale de flux luna aceasta** - și la TomTom General; o cheie gratuită are 200.000 pe lună, iar un dashboard deschis toată ziua folosește câteva sute.

## Colorarea și butonul

**Aspect → Hartă** alege colorarea - varianta implicită TomTom arată congestia acolo unde traficul se mișcă totuși; celelalte adaugă drumurile libere în verde, arată viteza absolută sau întârzierea - și cât de opac sunt desenate dalele. Cu opțiunea pornită, un buton **Trafic** lângă butonul de reîmprospătare - și unul sub titlul pop-up-ului din formatul minimal - afișează sau ascunde fluxul pentru moment, plin cât timp fluxul este afișat; **Afișează butonul Trafic** din **General** îl elimină și lasă fluxul desenat, iar **Aspect → Butonul Trafic** îi setează simbolul, culorile, fundalul și fontul, la fel ca la butonul de reîmprospătare. Funcționează pe ambele motoare de hartă ale Home Assistant.
