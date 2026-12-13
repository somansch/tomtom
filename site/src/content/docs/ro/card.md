---
title: "Cardul TomTom"
description: "Cardul care vine cu integrarea: adăugarea lui, cele trei formate și ce poate face."
---

Cardul propriu al integrării. O singură listă care răspunde la „ce e pe drumul meu chiar acum”, pentru fiecare intrare: fiecare raport pe care TomTom îl are pentru ea, cele mai apropiate primele, cu o hartă deasupra care poate fie să oglindească lista, fie să o conducă - iar la o rută live, cât durează drumul chiar acum.

Vine cu integrarea. Nu e nimic de descărcat, nimic de copiat în `www` și nimic de înregistrat ca resursă de dashboard: cardul este acolo, la **TomTom** în selectorul de carduri. Resursa care apare în **Configurare → Tablouri de bord → Resurse** este cea proprie a integrării.

Tot ce desenează se află deja în starea frontendului: rapoartele sunt entități `geo_location`, numele intrărilor și modul lor de căutare vin din registrul dispozitivelor, momentul „ultimei actualizări” și timpul de călătorie din senzorul **Rapoarte** al intrării, iar ce contează încă drept nou din fereastra proprie a intrării. Distanțele vin în km sau mile, după cum e setat în [TomTom Setări](../setup/#tomtom-setări) sau după sistemul de unități al Home Assistant, iar numerele, orele și datele sunt scrise așa cum spune profilul tău - formatul lui de număr, oră și dată și fusul lui orar.

Poți încerca cardul, cu editorul lui, pe [pagina de start](../../#playground) a acestui site.

## Adăugarea lui

- **Adaugă card → TomTom.** Fără o intrare aleasă, cardul le oferă pe toate cele configurate într-o listă derulantă proprie.
- **Fila „După entitate” din selectorul de carduri.** Alege orice raport, număr sau fereastră, iar cardul este oferit pentru ea, deja fixat pe intrarea căreia îi aparține entitatea.

## Formate

`layout`, prima setare din editor. Imaginea le arată pe toate trei, pe o rută din Atlanta:

![Cardul TomTom în cele trei formate ale sale, pe o rută din Marietta în Downtown Atlanta: portret și peisaj cu timpul de călătorie, întârzierea din trafic, fluxul de trafic pe hartă și de-a lungul rutei, accidentul și ambuteiajele de pe drum, bara tipurilor și butonul Google Maps, și formatul minimal de o singură linie](../../../assets/docs/tomtom-card-overview.png)

| Valoare | Ce este |
|---|---|
| `portrait` | Harta sus, lista jos. Implicit. |
| `landscape` | Harta și lista una lângă alta. |
| `minimal` | O linie cu până la patru părți - tot ce raportează intrarea, ce este încă nou din asta, cât costă ambuteiajele dintre ele și, la o rută live, cât durează chiar acum, colorat după întârziere - fiecare deschizând pop-up-ul cu ce a numărat. |

## Ce poate face

- **Alege intrarea pe card** sau fixează-l pe una singură.
- **Arată cât durează o rută live chiar acum.** Timpul de călătorie stă mare sub titlu, iar linia de sub el spune cât din el este trafic, în verde, galben sau roșu, după praguri alese de tine.
- **O hartă care răspunde listei.** Un clic pe o intrare poate centra harta pe acel raport.
- **Desenează o rută pe hartă**, sub rapoarte, încadrată în vizor când cardul o desenează prima dată; la o intrare de tip rută, fiecare distanță este drumul de-a lungul rutei de la startul ei, deci lista se citește în ordinea parcursului.
- **Desenează porțiunea de drum acoperită de fiecare raport**, ca o bandă sub simbolul lui, în culoarea tipului: roșu închis pentru un drum închis, cu dungi albe pe mijloc; portocaliu pentru lucrări și o bandă închisă; roșu pentru un ambuteiaj; chihlimbar pentru rest. Simbolul de pe hartă și cel de la începutul rândului poartă și ele acea culoare, deci lista se citește ca harta.
- **Simbol și culoare proprii pentru fiecare tip de raport**, în **Aspect → General → Tipuri de raport** - pe marcajul hărții, pe banda de-a lungul drumului, în listă și în bară. Gol păstrează simbolul integrării și culorile de mai sus.
- **O bară a tipurilor pe hartă**, între hartă și listă, câte un simbol pentru fiecare tip de pe hartă, cu numărul lor; un clic ascunde acel tip pe hartă și în listă, al doilea îl aduce înapoi - reținut în acest browser pentru acest card.
- **Un clic pe un raport îi deschide pagina.** **Un clic pe hartă deschide raportul**, la setările hărții, face ca un clic pe un simbol să deschidă un raport blitzer.de pe harta blitzer.de și un raport TomTom în planificatorul de rute TomTom, mărit pe porțiunea lui. Lufop nu are pagină pentru un radar.
- **Păstrează harta când nu este raportat nimic**, încadrată pe cercul în care caută intrarea sau pe ruta ei.
- **O temă proprie a hărții.** **Tema hărții** din **Aspect → Hartă** desenează harta deschisă sau întunecată, oricare ar fi tema dashboardului - de exemplu o hartă deschisă pe un dashboard întunecat; **Automat** urmează tema Home Assistant.
- **Deschide intrarea în Google Maps.** **Afișează butonul Google Maps** din **Setări → General** pune acul Google în dreapta sus pe hartă, și pe harta din pop-up-ul formatului minimal. Un clic deschide o rută cu startul, opririle și destinația ei în planificatorul de rute Google, iar o zonă sau un tracker în centrul lor, într-o filă nouă. Oprit implicit.
- **Arată fluxul de trafic.** Colorarea proprie a drumurilor de la TomTom, așezată peste hartă cât timp cardul este vizibil. Vezi [Flux de trafic](../card-traffic/).
- **Lista urmează harta.** Harta arată toate rapoartele intrării; lista, pe cele din partea ei aflată în vizor - deplasează sau mărește, iar lista o urmează. **Lista urmează harta** din **Conținut** oprește asta, iar lista le arată pe toate. Simbolul fiecărui raport stă chiar pe punctul lui, la fel și balonul unui grup - nu pe un vârf sub el - deci locul unui raport se poate citi de pe hartă.
- **Planifică o rută pe card**, cu start, opriri și destinație, și salveaz-o ca intrare. Vezi [Planificarea unei rute](../card-planner/).
- **Sortează după distanță, cele mai noi sau cele mai vechi.** **Măsoară distanța de la centrul intrării, de la hartă sau de la o persoană ori o zonă.**
- **Marchează ce este nou**, după ferestrele proprii ale intrării, cu o insignă care restrânge cardul la rapoartele noi.
- **Spune cât costă ambuteiajele**: o insignă roșie lângă cea NOU adună întârzierea fiecărui raport care are una și restrânge cardul la acele rapoarte când o apeși.
- **Pliază o listă lungă**, **reîmprospătează la cerere** cu un buton care spune și cu cât timp în urmă a fost preluată ultima dată intrarea, și **o acțiune la atingere în formatul minimal**.
- **Spune când lipsește ceva.** O linie deasupra listei, și deasupra celei din pop-up, cât timp ultima actualizare a intrării a eșuat și ce se vede este de dinainte, cât timp o zonă sau un tracker rămâne fără rapoarte TomTom fiindcă nu mai sunt cereri Incident Details și cât timp rapoartele noi ale unei rute vin fără detalii.

![Butonul Google Maps din dreapta sus pe harta unei rute din Elizabeth, pe lângă Newark și Clifton, până în Paterson, New Jersey, cu tooltipul Deschide în Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
