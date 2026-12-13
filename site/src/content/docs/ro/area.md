---
title: "Zonă și tracker de dispozitiv"
description: "Câmpurile unei zone și ale unui tracker de dispozitiv: centru, rază, tipuri de raport, limite și intervalul de actualizare."
---

O zonă este un punct central plus o rază; un tracker este același cerc în jurul locului în care se află un dispozitiv. Ambele se configurează la fel.

## Zonă (rază)

| Câmp | Descriere |
|---|---|
| **Nume afișat** | Nume ales liber pentru această intrare. El denumește dispozitivul intrării și, prin el, fiecare id de entitate (`sensor.home_reports`). Este și atributul `area` al fiecărei entități. Redenumirea ulterioară este sigură: entitățile sunt identificate după intrare, nu după numele ei. |
| **Zonă** | Trage harta la punctul central dorit, apoi ajustează cercul razei. Tot ce este în interior este raportat, în funcție de comutatoarele din **Rapoarte**. Până la **50 km** - cea mai mare suprafață la care TomTom răspunde într-o singură cerere este de 10.000 km², adică un pătrat cu latura de 100 km. |
| **Rapoarte** | O listă de treisprezece, câte unul pentru fiecare tip - vezi [Tipuri de raport](../kinds/). Toate sunt bifate implicit. |
| **Doar rapoartele de care TomTom este sigur** | TomTom evaluează fiecare raport `certain`, `probable`, `risk_of` sau `improbable`: un ambuteiaj măsurat din mașinile în mișcare este sigur, lucrările anunțate de o administrație a drumurilor sunt probabile, raportul unui singur șofer este un risc. Pornit - implicit - se păstrează primele două. Oprit, vin și cele nesigure. |
| **Ambuteiaj de la această întârziere** | Un ambuteiaj este raportat când întârzierea pe care i-o măsoară TomTom ajunge la acest număr de minute. Implicit **0**: orice ambuteiaj, și de câteva secunde; 5 le păstrează pe cele care merită un ocol. Un ambuteiaj pentru care TomTom nu trimite întârziere contează ca niciuna. |
| **Numărul de rapoarte** | Limita superioară a rapoartelor urmărite simultan ca entități, cele mai apropiate primele. Implicit 20. Un centru de oraș are sute de închideri mici; limita păstrează lista de entități lizibilă. |
| **Interval de actualizare** | Minute între interogări. Implicit **60**, și este cifra de urmărit: fiecare interogare este o cerere către Incident Details de la TomTom, care are 2.500 gratuite pe lună - vezi [cât costă o interogare](../quota/#cât-costă-o-interogare). **0** oprește interogarea automată; intrarea se actualizează atunci doar prin acțiunea `tomtom.refresh`. Indiferent de valoare, o intrare nouă preia datele o dată imediat, și la fel face fiecare intrare după o repornire. |
| **Contează ca nou timp de** | Câte minute un raport contează ca nou, pentru atributul `new` al senzorului de numărare și insigna NOU de pe card. Implicit 60. **0** oprește marcarea. Se află și pe pagina dispozitivului intrării, ca entitate numerică. |
| **Doar aceste drumuri** | Numere de drum separate prin virgulă, `A8, A99, B2`. Se păstrează doar rapoartele pe care TomTom le înregistrează sub unul dintre ele - de exemplu autostrăzile unei navete, fără fiecare stradă laterală de pe parcurs. Comparate fără a ține cont de majuscule sau spații. Gol păstrează toate drumurile. |
| **Listă neagră** | ID-uri de incident de lăsat deoparte, separate prin virgulă. Aplicațiile proprii ale TomTom nu afișează niciodată un id; este atributul `id` al entității unui raport - sau `short_id`, finalul lui după ultima cratimă - în detaliile entității. |

## Tracker de dispozitiv (rază)

Același cerc ca la o zonă, în jurul locului în care se află un tracker de dispozitiv în momentul fiecărei interogări. Sunt oferite doar trackerele care raportează coordonate în acel moment: unul care știe doar acasă și plecat nu are o poziție în jurul căreia să se pună un cerc.

| Câmp | Descriere |
|---|---|
| **Tracker de dispozitiv** | Trackerul de urmărit. |
| **Rază (metri)** | Cât de larg este cercul de căutare din jurul lui, de la 50 la 50.000 m. Implicit 1000. |

Restul este formularul zonei, câmp cu câmp. Un tracker fără poziție face interogarea să eșueze - entitățile apar ca indisponibile în loc să raporteze un cerc în jurul a nimic - iar trei interogări eșuate la rând ridică o reparație care numește motivul.
