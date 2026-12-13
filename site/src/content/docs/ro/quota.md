---
title: "Cotă"
description: "Cât costă fiecare interogare, cum numără integrarea, când avertizează și ce se întâmplă după epuizarea unei cote."
---

Nivelul gratuit TomTom este un număr de cereri pe API și pe lună. Integrarea numără fiecare cerere pe care o trimite, avertizează înainte ca cererile unei luni să se epuizeze, poate limita consumul unei zile și ține fiecare intrare în funcțiune când un API nu mai are niciuna.

## Cât costă o interogare

| API | Folosit pentru | Gratuit pe lună |
|---|---|---|
| Traffic Incident Details | rapoartele unei zone sau ale unui tracker: o cerere pe interogare, una în plus la fiecare 10.000 km² de căutare. Pe o rută, una la cinci rapoarte noi, cerută o singură dată | **2.500** |
| Routing | o rută live și rapoartele de pe ea: o cerere pe interogare în orele ei; în planificatorul cardului, una pentru previzualizare și una la salvare (două cu drumul de întoarcere) | 20.000 |
| Search (Geocoding) | adresele cu care este configurată o rută; singura căutare care verifică cheia | 20.000 |
| Search API | sugestiile cât timp se scrie o adresă în planificatorul cardului: o cerere la fiecare pauză (de la trei litere în sus) | **2.500** |
| Dale raster Traffic Flow | fluxul de pe harta cardului: câteva pentru fiecare vizualizare, preluate din nou la fiecare interogare a intrării cât timp se uită cineva | 200.000 |

Cele 2.500 ale Incident Details sunt cele după care trebuie planificat: înseamnă cam trei interogări pe oră pentru toate intrările instalării la un loc. Cu ora implicită, o zonă consumă circa 720 pe lună; o rută live doar cât costă rapoartele ei noi, fiindcă rapoartele însele vin odată cu cererea Routing. Fiecare formular spune cât costă intrarea lui. Ce taxează TomTom peste nivelul gratuit se află pe [pagina lui de prețuri](https://developer.tomtom.com/pricing).

Ce ține numărul jos:

- **Un interval de actualizare mai lung** la o zonă sau un tracker: fiecare interogare este o cerere Incident Details. Cu **0**, intrarea este preluată doar când o cere acțiunea `tomtom.refresh`.
- **Zile și ore la o rută**: în afara lor nu se preia nimic.
- **Preia detaliile rapoartelor** oprit la o rută, sau **Minute între cererile de detalii** de sub el - vezi [Rută (start/destinație)](../route/).
- **Fluxul de trafic pe mai puține carduri**: dalele lui au o cotă proprie.

## Evidența cererilor

Fiecare intrare are un senzor **Cereri TomTom luna aceasta**, cu numărul pe API ca atribute, și câte un senzor pentru fiecare API alături. Dispozitivul **TomTom General** are același lucru pentru toate intrările la un loc, astfel încât consumul lunii se află pe pagina dispozitivului și în istoric - vezi [Entitățile create](../entities/). Ei numără ce cere această integrare; o cheie folosită și în altă parte are la TomTom un număr mai mare.

![Senzorii de diagnostic ai TomTom General: toate cererile luna aceasta, câte un contor pentru fiecare API, cu blitzer.de și dalele de flux, Lufop azi și Cotă în pericol, care arată OK](../../../assets/docs/tomtom-quota-check.png)

## Avertizarea înainte de epuizarea unei luni

Din a opta zi a lunii, numărul fiecărui API este proiectat până la sfârșitul lunii în ritmul de până atunci, cu lungimea proprie a lunii. Avertizarea vine în două etape, fiecare ca reparație în **Configurare → Sistem → Remedieri**, care numește API-ul și cifrele - „14200 din 20000 cereri Routing gratuite după 18 zile; în acest ritm, circa 24500 până la sfârșitul lunii”:

| Etapă | Când | Reparație |
|---|---|---|
| Prima | Proiecția atinge o parte din nivelul gratuit - 80 % dacă nu este setat altfel. | **Cererile Routing ale lunii se împuținează** |
| A doua | Proiecția atinge întregul nivel. | **Cota Routing nu va ajunge pentru lună** |

Ambele dispar singure când ritmul scade și odată cu luna nouă. Senzorul **Cotă în pericol** de pe TomTom General este activ în ambele, pentru o automatizare care transmite mai departe, iar proiecția se află pe senzorul fiecărui API ca `projected_month`.

## Limita zilnică pentru Incident Details

O avertizare nu oprește nimic; limita zilnică, da. **Cereri Incident Details pe zi, cel mult** numără toate intrările la un loc, de la miezul nopții la miezul nopții UTC. Odată atinsă, nu se mai trimite nicio cerere Incident Details până a doua zi - cu efectul pe care îl are [o cotă epuizată](#când-o-cotă-este-epuizată) - iar reparația **Cererile Incident Details ale zilei sunt epuizate** numește numărul, limita și ora la care se termină, în fusul tău orar. **Cotă în pericol** este activ între timp.

**80** dacă nu este setat altfel, ceea ce face ca cele 2.500 să ajungă toată luna; **0** înseamnă fără limită. O singură zonă interogată la fiecare 15 minute înseamnă 96 pe zi: mărește-i intervalul sau ridică numărul.

## Când o cotă este epuizată

TomTom numără pe API și îi răspunde celui care nu mai are cereri cu *insufficient funds*, în timp ce celelalte răspund în continuare. Asta nu este o cheie refuzată: integrarea ridică reparația **TomTom nu mai are cereri Incident Details disponibile**, cu API-ul și numărul lunii, iar fiecare intrare funcționează mai departe cu ce mai primește.

| Intrare | Fără Incident Details |
|---|---|
| Zonă, tracker | Niciun raport TomTom. Radarele celorlalte surse și fluxul de trafic rămân. |
| Rută | Ruta, timpul ei de călătorie și rapoartele ei rămân. Rapoartele noi vin așa cum le numește ruta însăși - tip, loc și întârziere - fără porțiunea întreagă, numerele de drum, formularea TomTom și orele ei. |

- Senzorul **Rapoarte** al intrării arată `incident_details_ok: false` în tot acest timp, iar [cardul](../card/) o spune deasupra listei.
- API-ul este întrebat din nou cu următoarea cerere care apare pentru el, nu mai devreme de o oră după refuz. Reparația dispare odată cu primul răspuns, iar rapoartele care revin cu el nu sunt anunțate ca noi.
- Fără Routing, o rută nu poate fi calculată: interogarea ei eșuează - vezi [când o cerere eșuează](#când-o-cerere-eșuează).

![Cardul pe o rută din Marietta în Downtown Atlanta, cu timpul ei de călătorie, harta și un raport despre lucrări, iar deasupra listei linia: Rapoartele noi vin fără detalii: cererile Incident Details sunt epuizate deocamdată](../../../assets/docs/tomtom-card-quota-reached.png)

## Setările de cotă

**TomTom Setări → Configurare → Avertizare de cotă** are două secțiuni, ambele pliate până le deschizi:

| Secțiune | Câmp | Implicit | Ce face |
|---|---|---|---|
| **TomTom** | **Avertizează când cererile lunii se împuținează sau nu vor ajunge** | pornit | Ambele etape ale [avertizării lunare](#avertizarea-înainte-de-epuizarea-unei-luni). |
| **TomTom** | **Avertizează de la această parte a cererilor lunii** | 80 % | Unde începe prima etapă; la 100 % cele două etape sunt una singură. O instalare dinainte de 1.1.0 păstrează cele 100 % pe care le avea. |
| **TomTom** | **Cereri Incident Details pe zi, cel mult** | 80 | [Limita zilnică](#limita-zilnică-pentru-incident-details); 0 înseamnă fără limită. |
| **Lufop** | **Avertizează când cererile zilei se împuținează sau se epuizează** | pornit | Același lucru pentru ziua Lufop - vezi [Surse de date](../data-sources/). |
| **Lufop** | **Avertizează de la această parte a cererilor zilei** | 80 % | Unde începe prima etapă a Lufop; a doua vine când toate cererile zilei sunt folosite. |

Comutatoarele sunt pentru avertizări. O cotă pe care TomTom o declară epuizată și o limită zilnică atinsă sunt raportate indiferent de ele.

## Când o cerere eșuează

O cerere refuzată de TomTom face interogarea să eșueze acolo unde intrarea nu se poate lipsi de ea - o cheie care nu mai funcționează sau o rută fără cereri Routing rămase. Trei interogări eșuate la rând ridică o reparație în **Configurare → Sistem → Remedieri**, care numește motivul.

TomTom limitează o cheie gratuită și la cinci cereri pe secundă, pentru toate API-urile la un loc. Integrarea ține toate cererile instalării în spatele unei singure porți, patru pe secundă și cel mult patru simultan în curs, astfel încât o repornire care pornește toate intrările deodată rămâne în această limită.
