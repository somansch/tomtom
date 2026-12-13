---
title: "Prezentare generală"
description: "Ce face integrarea TomTom pentru Home Assistant, cui i se adresează și pornirea rapidă."
---

Ca să știi ce te așteaptă pe drum, de obicei deschizi o aplicație pe telefon. Această integrare aduce rapoartele de trafic TomTom în Home Assistant: ambuteiaje, drumuri și benzi închise, lucrări, accidente, vehicule în pană și vremea de pe șosea - iar pentru o navetă, cât durează drumul chiar acum. Ele pot sta pe dashboard, pot alimenta notificările pe care le folosești deja și pot răspunde la „ce e pe drum chiar acum” fără să cauți tu.

Configurezi o zonă sau o rută. O zonă este un punct central plus o rază. O rută este calculată de TomTom de la un start la o destinație - din nou la fiecare interogare, cu traficul momentului. Ce raportează TomTom acolo sosește sub formă de entități `geo_location`. Acestea funcționează nativ pe [cardul hartă](https://www.home-assistant.io/dashboards/map/) din Home Assistant, fiecare cu distanța ei, drumul ei, porțiunea pe care o acoperă și ce este de fapt.

Totul vine de la API-urile proprii ale TomTom, cu o singură cheie gratuită: Traffic Incident Details pentru rapoartele unei zone, Routing API pentru o rută live și rapoartele de pe ea, Search API pentru adresele cu care este configurată o rută și dalele Traffic Flow pe care cardul le așază peste harta lui.

![Cardul TomTom în cele trei formate ale sale, pe o rută din Marietta în Downtown Atlanta: portret și peisaj cu timpul de călătorie, întârzierea din trafic, fluxul de trafic pe hartă și de-a lungul rutei, accidentul și ambuteiajele de pe drum, bara tipurilor și butonul Google Maps, și formatul minimal de o singură linie](../../../assets/docs/tomtom-card-overview.png)

Motive tipice pentru a o folosi:

- **Afli în clipa în care apare ceva nou.** O notificare push, un anunț vocal sau orice folosești deja. [Șablonul](blueprint/) inclus configurează asta fără niciun YAML.
- **Întreabă ce e pe drum înainte să pornești.** Un singur mesaj care listează tot ce este raportat în prezent - la o oră stabilită, când pleci de acasă sau la cerere.
- **Știi cât durează drumul chiar acum.** O rută de la start la destinație este calculată la fiecare interogare cu traficul momentului: drumul cel mai rapid chiar acum, minutele pe care le ia și câte dintre ele sunt întârziere, ca senzori și pe card - și rapoartele exact de pe acel drum. Vezi [Rută](route/).
- **Pune-o pe un dashboard.** [Cardul TomTom](card/) vine cu integrarea: rapoartele intrării ca listă, cele mai apropiate primele, cu o hartă deasupra, porțiunea de drum acoperită de fiecare raport desenată sub simbolul lui și timpul de călătorie mare sub titlu. Nimic de descărcat și nicio resursă de înregistrat.
- **Vezi cum curge traficul.** Harta cardului așază fluxul de trafic TomTom peste drumuri, preluat pentru porțiunea de pe ecran cât timp te uiți - astfel, o navetă urmărită arată ambuteiajul formându-se înainte să fie raportat. Vezi [Flux de trafic](card-traffic/).
- **Vezi totul pe o hartă**, cu câte un simbol pentru fiecare tip de raport, pe câte o sursă de hartă pentru fiecare intrare.
- **Urmărește o navetă în loc de un cerc.** Lasă TomTom să calculeze ruta, iar căutarea merge de-a lungul ei.
- **Scrie un raport pe o singură linie.** Fiecare entitate are un `summary` gata făcut, astfel încât un card sau o notificare folosește un câmp în loc de șase.

TomTom încadrează fiecare raport într-unul din treisprezece tipuri: un ambuteiaj, o bandă închisă, un drum închis, lucrări, un accident, un vehicul în pană, condiții periculoase, ceață, ploaie, polei, vânt, inundație - și tot ce nu poate numi. Fiecare este un comutator pe intrare, deci o intrare poate raporta doar închideri și accidente, în timp ce alta preia totul; vezi [Tipuri de raport](kinds/).

Încă un lucru există doar pe card, nu într-o entitate: [fluxul de trafic](card-traffic/), drumurile colorate după cum se mișcă traficul pe ele, preluat pentru partea de hartă de pe ecran doar cât timp se uită cineva la ea.

## Pornire rapidă

1. **Instalează** prin [Marketplace (HACS)](installation/#marketplace-hacs) sau [manual](installation/#manual).
2. Obține o cheie API TomTom gratuită - configurarea primei intrări îți spune cum, și durează un minut: înregistrează-te pe [developer.tomtom.com](https://developer.tomtom.com/), iar cheia te așteaptă în panoul de acolo. Fără metodă de plată.
3. Mergi la **Configurare → Dispozitive și servicii → Adaugă integrare** și caută „TomTom”. Lipește cheia, setează valorile implicite cu care pornește fiecare rută nouă - sau lasă-le așa cum sunt - și fie termină, fie treci direct la prima intrare: dă-i un nume și alege un mod de căutare ([Adăugarea unei zone, a unui tracker sau a unei rute](setup/)).
4. Alege ce să fie raportat: cele treisprezece [tipuri de raport](kinds/). Toate sunt pornite implicit.
5. Pune-o pe un dashboard. **Adaugă card → TomTom** îți dă [cardul care vine cu integrarea](card/). Sau pune sursa `tomtom_<entry>` a intrării în [cardul hartă](map-card/).
6. Vrei să fii anunțat în loc să cauți? Creează o automatizare din [șablonul Report Alerts](blueprint/), care se instalează odată cu integrarea. Fără YAML.

Adaugă integrarea însăși o singură dată. Fiecare intrare următoare se adaugă din **Adaugă intrare** de pe dala „TomTom” - câte una pentru fiecare zonă sau rută, fiecare cu propriile entități. Cheia este cerută o dată și le servește pe toate.

Asta este toată configurarea. Celelalte pagini tratează opțiunile individuale mai în profunzime.
