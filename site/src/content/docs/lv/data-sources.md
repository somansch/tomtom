---
title: "Datu avoti"
description: "blitzer.de un Lufop kā papildu avoti blakus TomTom: ko tie pievieno, cik bieži tiem vaicā un kādi ir to ierobežojumi."
---

TomTom ir vienīgais avots, kas ir katram ierakstam. Papildu avotus ieslēdz visiem ierakstiem uzreiz sadaļā **⚙ TomTom Iestatījumi → Konfigurēt → Datu avoti**, un katrs ieraksts joprojām izvēlas savus veidus. Avots pievieno tikai to, kā TomTom nav, ar saviem veidiem: no tā netiek ņemts nekas, par ko ziņo arī TomTom, tāpēc neviens ziņojums sarakstā nav divreiz.

## blitzer.de

Ātruma radari un satiksmes pārbaudes, stacionāras un mobilas, Vācijā un tās kaimiņvalstīs. Bez atslēgas, bez konta. Tie ir iedalīti septiņos veidos pēc tā, kas tiek mērīts – stacionārs ātruma radars, mobilais, piekabe, sarkanās gaismas kamera, vidējā ātruma kontrole, distances pārbaude, policijas pārbaude –, katrs ar savu simbolu, visi sarkanā krāsā.

Astotais veids nes policijas satiksmes paziņojumus, ko blitzer.de nodod tālāk: izrakstīts paziņojums vācu valodā par vienu punktu – „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn” – atribūtā `description`, ar ceļu un pilsētu kā vietu, zem megafona tajā pašā sarkanajā krāsā.

Ziņojumu nosauc pēc tā, kas tas tieši ir (sarkanās gaismas un ātruma kamera, kamera tunelī, alkohola pārbaude), aiz tā ierobežojums – `speed_limit` kā atribūts –, tad iela un pilsēta, tad atribūtā `description` blitzer.de paša piezīme, ja tāda ir. Mobilajam radaram vai pārbaudei ir kopienas apstiprinājums: kad bija pēdējais, `confirmed_at`, un cik to ir, `confirmations` – kartīte rāda abus, skaitu kā līdz trim zvaigznēm. Svara un augstuma pārbaudes netiek vaicātas.

Katrs ziņojums atribūtā `provider` pasaka, kas par to ziņoja – `tomtom`, `blitzer` vai `lufop` –, un kartīte var rādīt avota logotipu zem tā simbola: **Nodrošinātāja logotips** sadaļā **Iestatījumi → Saraksts**.

### Cik bieži tam vaicā

Apgabalā avotam vaicā vienreiz katrā vaicājumā – un tur, kur atbilde atnāk grupēta, kā tas pilsētā notiek virs dažiem simtiem marķieru, katrai grupai vaicā vēlreiz mazākā laukā: 10 km aplis ap Minheni prasīja aptuveni 30 pieprasījumu vienā vaicājumā. Gar dzīvo maršrutu tam vaicā lauku pa laukam ik pēc 6 km, ne vairāk kā 40 lauku vienā vaicājumā, un paliek tikai tas, kas atrodas 60 m robežās no maršruta līnijas – ceļš un tā malas, tā pati pielaide, ko integrācija Blitzer izmanto TomTom aprēķinātam maršrutam.

Ir zināms, ka blitzer.de bloķē adresi, kas tam vaicā pārāk bieži, tāpēc stunda starp vaicājumiem ir saprātīgs temps ierakstam ar ieslēgtu šo avotu. Katrs pieprasījums tiek skaitīts ieraksta sensorā **blitzer.de šomēnes** un instalācijas kopskaitā; kvotas, ar ko to salīdzināt, nav. Neizdevies blitzer.de vaicājums TomTom neko nemaksā: pēdējie tā atnestie ziņojumi paliek, līdz tas atkal atbild, un žurnāls to pasaka vienreiz.

Par izcelsmi: blitzer.de nav publicējis API. Integrācija lasa to, ko lasa vietnes pašas karte, tāpat kā integrācija Blitzer to dara gadiem – tas var mainīties vai tikt slēgts pēc blitzer.de ieskatiem, un tāpēc avots ir izslēgts, līdz tu to ieslēdz.

## Lufop

Ātruma radari – stacionāri, mobilie (to vidū iekārtas pie ceļa darbiem) un sarkanās gaismas – un vidējā ātruma kontrole no radaru datubāzes [lufop.net](https://lufop.net): dokumentēts API ar bezmaksas personīgo atslēgu no [api.lufop.net](https://api.lufop.net/), ko ievada sadaļā **Datu avoti** kopā ar vienu valsti, par kuru vaicā katrs ieraksts – pieprasījums attiecas uz vienu valsti, un bezmaksas plāns atbild par Franciju, Beļģiju un Šveici, 200 pieprasījumi dienā, 10 minūtē un 200 radari pieprasījumā. Ja atslēga ir saglabāta, saraksts piedāvā valstis, kuras atļauj tās plāns.

Integrācija ietur vismaz 6,5 s starp visiem instalācijas pieprasījumiem un maršrutam vaicā 5 km apļos ik pēc 8 km, ne vairāk kā 12 vienā vaicājumā, tāpēc, ņemot vērā 200 pieprasījumus dienā, jāuzmanās ar garu maršrutu un īsu intervālu.

Radari ir iedalīti četros veidos, ko Lufop spēj atšķirt; `provider` ir `lufop`. Radars, kas ir gan blitzer.de, gan Lufop sarakstā – tas pats veids 40 m robežās –, ir viens ziņojums, blitzer.de ziņojums ar tā piezīmi un apstiprinājumiem, un `providers` nosauc abus.

### Lufop diena

Lufop plāns skaita pa dienām, no pusnakts līdz pusnaktij UTC, tāpēc arī tā pieprasījumi tiek skaitīti pēc tās pašas dienas: **Lufop šodien** katram ierakstam un instalācijai, ar plāna 200 un atlikumu kā atribūtiem, un kvotas brīdinājums to pasaka – kā labojums un sensorā **Kvota apdraudēta** –, kad šodienas skaits sasniedz daļu, kas iestatīta kvotas brīdinājuma daļā **Lufop** – 80 %, ja nav mainīts, ar savu slēdzi.

Tur skaitās Lufop paša skaitļi: ik pēc ceturtdaļstundas integrācija vaicā Lufop atslēgas dokumentu (izsaukums, kas nemaksā kvotu), cik pieprasījumu atslēga šodien ir izmantojusi un cik atļauj tās plāns – Lufop skaita arī visu pārējo, kas izmanto atslēgu, un maksas plāna limits aizstāj bezmaksas 200. Sensors nes atlikumu kā `lufop_remaining_today` un plānu kā `lufop_plan`.

Kad diena ir iztērēta, labojums to pasaka saviem vārdiem: Lufop noraida katru pieprasījumu līdz pusnaktij UTC, un labojums norāda šo brīdi vietējā laikā.

![Kartīte vācu valodā maršrutā uz Berlīni: maršruts ar satiksmes plūsmu, veidu josla blakus kartei, slēgta josla no TomTom ar aprakstu un mobilais ātruma radars no blitzer.de, ko kopiena apstiprinājusi ar trim zvaigznēm](../../../assets/docs/tomtom-card-berlin.png)
