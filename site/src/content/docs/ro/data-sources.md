---
title: "Surse de date"
description: "blitzer.de și Lufop ca alte surse pe lângă TomTom: ce adaugă, cât de des sunt întrebate și limitele lor."
---

TomTom este singura sursă pe care o are fiecare intrare. Altele se pornesc pentru toate intrările deodată în **⚙ TomTom Setări → Configurare → Surse de date**, iar fiecare intrare își alege în continuare tipurile. O sursă adaugă doar ce TomTom nu are, sub tipuri proprii: nu se preia din ea nimic ce raportează și TomTom, deci niciun raport nu apare de două ori în listă.

## blitzer.de

Radare și controale rutiere, fixe și mobile, în Germania și în țările vecine. Fără cheie, fără cont. Vin sub șapte tipuri, după ce se măsoară - un radar fix, unul mobil, unul pe remorcă, o cameră de semafor, un control de viteză medie, un control de distanță, un control polițienesc - fiecare cu propriul simbol, toate desenate în roșu.

Un al optulea tip aduce anunțurile de trafic ale poliției, pe care blitzer.de le transmite mai departe: un buletin redactat în limba germană, legat de un punct - „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn” - în `description`, cu drumul și localitatea ca loc, sub un megafon în același roșu.

Un raport este numit după ce este exact (o cameră de semafor și viteză, un radar într-un tunel, un control de alcoolemie), urmat de limita lui - `speed_limit` ca atribut - apoi strada și localitatea, apoi nota proprie a blitzer.de în `description`, acolo unde există. Un radar sau un control mobil poartă confirmarea comunității: când a fost ultima, `confirmed_at`, și câte au fost, `confirmations` - cardul le arată pe ambele, numărul ca până la trei stele. Controalele de greutate și înălțime nu sunt cerute.

Fiecare raport spune cine l-a raportat în `provider` - `tomtom`, `blitzer` sau `lufop` - iar cardul poate afișa logoul sursei sub simbolul lui: **Logoul furnizorului** în **Setări → Listă**.

### Cât de des este întrebat

Într-o zonă, sursa este întrebată o dată la fiecare interogare - iar acolo unde răspunsul vine grupat, cum se întâmplă într-un oraș peste câteva sute de marcaje, fiecare grup este cerut din nou într-un dreptunghi mai mic: un cerc de 10 km peste München a însemnat circa 30 de cereri pe interogare. De-a lungul unei rute live este întrebat dreptunghi cu dreptunghi, la 6 km distanță, cel mult 40 de dreptunghiuri pe interogare, și se păstrează doar ce se află la cel mult 60 m de linia rutei - drumul și marginile lui, aceeași toleranță pe care o păstrează integrarea Blitzer pentru o rută calculată de TomTom.

Se știe că blitzer.de a blocat adrese care îl interoghează prea des, așa că o oră între interogări este ritmul potrivit pentru o intrare cu această sursă pornită. Fiecare cerere este numărată la senzorul **blitzer.de luna aceasta** al intrării și la totalul instalării; nu există o cotă cu care să fie comparate. O interogare blitzer.de care eșuează nu îl costă nimic pe TomTom: rapoartele aduse ultima dată rămân până când răspunde din nou, iar jurnalul o spune o singură dată.

Un cuvânt despre proveniență: blitzer.de nu a publicat un API. Integrarea citește ce citește și harta proprie a site-ului, așa cum face integrarea Blitzer de ani de zile - ceea ce se poate schimba sau închide după voia blitzer.de, și de aceea sursa este oprită până o pornești tu.

## Lufop

Radare fixe, mobile (inclusiv cele de la lucrări) și camere de semafor, precum și controale de viteză medie, din baza de date de la [lufop.net](https://lufop.net): un API documentat, cu o cheie personală gratuită de la [api.lufop.net](https://api.lufop.net/), introdusă în **Surse de date** împreună cu singura țară pentru care întreabă fiecare intrare - o cerere este limitată la o țară, iar planul gratuit răspunde pentru Franța, Belgia și Elveția, 200 de cereri pe zi, 10 pe minut și 200 de radare pe cerere. Cu o cheie salvată, lista oferă țările pe care le permite planul ei.

Integrarea păstrează fiecare cerere a instalării la cel puțin 6,5 s de precedenta și întreabă pentru o rută în cercuri de 5 km la fiecare 8 km, cel mult 12 pe interogare, deci o rută lungă și un interval scurt sunt de urmărit față de cele 200 ale zilei.

Radarele vin sub cele patru tipuri pe care Lufop le poate deosebi; `provider` spune `lufop`. Un radar listat atât de blitzer.de, cât și de Lufop - același tip la cel mult 40 m - este un singur raport, cel al blitzer.de, cu nota și confirmările lui, iar `providers` le numește pe ambele.

### Ziua Lufop

Planul Lufop numără pe zi, de la miezul nopții la miezul nopții UTC, așa că și cererile lui sunt numărate după aceeași zi: **Lufop azi** pentru fiecare intrare și pentru instalare, cu cele 200 ale planului și ce a mai rămas ca atribute, iar avertizarea de cotă o spune - ca reparație și pe senzorul **Cotă în pericol** - când numărul de azi ajunge la partea setată în secțiunea **Lufop** a avertizării de cotă - 80 % dacă nu o schimbi, cu un comutator propriu.

Acolo contează cifrele proprii ale Lufop: la fiecare sfert de oră, integrarea întreabă documentul cheii de la Lufop (un apel care nu consumă cotă) câte cereri a folosit cheia azi și câte permite planul ei - Lufop numără și orice altceva folosește cheia, iar limita unui plan plătit înlocuiește cele 200 gratuite. Senzorul conține ce a mai rămas ca `lufop_remaining_today` și planul ca `lufop_plan`.

Când ziua este consumată, reparația o spune cu propriile cuvinte: Lufop refuză orice cerere până la miezul nopții UTC, iar reparația dă această oră în ora locală.

![Cardul în germană, pe o rută spre Berlin: ruta cu fluxul ei de trafic, bara tipurilor lângă hartă, o bandă închisă de la TomTom cu descrierea ei și un radar mobil de la blitzer.de confirmat de comunitate cu trei stele](../../../assets/docs/tomtom-card-berlin.png)
