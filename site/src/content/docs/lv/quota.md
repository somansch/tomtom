---
title: "Kvota"
description: "Cik maksā katrs vaicājums, kā integrācija skaita, kad tā brīdina un kas notiek, kad kvota ir izlietota."
---

TomTom bezmaksas līmenis ir noteikts pieprasījumu skaits katram API mēnesī. Integrācija skaita katru nosūtīto pieprasījumu, brīdina, pirms beidzas mēneša pieprasījumi, var ierobežot dienas patēriņu un uztur katru ierakstu darbībā, kad kādam API to vairs nav.

## Cik maksā viens vaicājums

| API | Izmantošana | Bez maksas mēnesī |
|---|---|---|
| Traffic Incident Details | apgabala vai izsekotāja ziņojumi: viens pieprasījums katrā vaicājumā, par vienu vairāk uz katriem 10 000 km² meklēšanas platības. Maršrutā viens uz pieciem jauniem ziņojumiem, vaicāts vienreiz | **2 500** |
| Routing | dzīvais maršruts un ziņojumi uz tā: viens pieprasījums katrā vaicājumā tā stundās; kartītes plānotājā viens priekšskatījumam un viens, kad to saglabā (divi ar atpakaļceļu) | 20 000 |
| Search (Geocoding) | adreses, ar kurām maršrutu iestata; viena meklēšana, kas pārbauda atslēgu | 20 000 |
| Search API | ieteikumi, kamēr kartītes plānotājā raksta adresi: viens pieprasījums katrā pauzē (no trim burtiem) | **2 500** |
| Traffic Flow rastra flīzes | plūsma kartītes kartē: dažas katram skatam, ielādētas no jauna ar katru ieraksta vaicājumu, kamēr kāds skatās | 200 000 |

Plānojot jāņem vērā Incident Details 2 500: tas ir aptuveni trīs vaicājumi stundā visiem instalācijas ierakstiem kopā. Ar noklusējuma stundu apgabals patērē aptuveni 720 mēnesī; dzīvais maršruts tikai to, ko maksā tā jaunie ziņojumi, jo paši ziņojumi nāk līdzi Routing pieprasījumam. Katra veidlapa pasaka, cik maksā tās ieraksts. Ko TomTom prasa virs bezmaksas līmeņa, ir rakstīts tā [cenu lapā](https://developer.tomtom.com/pricing).

Kas samazina skaitu:

- **Garāks atjaunināšanas intervāls** apgabalam vai izsekotājam: katrs vaicājums ir viens Incident Details pieprasījums. Ar **0** ieraksts tiek ielādēts tikai tad, kad to prasa darbība `tomtom.refresh`.
- **Dienas un stundas maršrutam**: ārpus tām nekas netiek ielādēts.
- Maršrutā izslēgts **Ielādēt ziņojumu detaļas** vai zem tā esošais **Minūtes starp detaļu ielādēm** – skat. [Maršruts (sākums/galamērķis)](../route/).
- **Satiksmes plūsma mazāk kartītēs**: tās flīzēm ir sava kvota.

## Uzskaite

Katram ierakstam ir sensors **TomTom pieprasījumi šomēnes** ar skaitu katram API kā atribūtiem un blakus tam viens sensors katram API. Ierīcei **TomTom Vispārīgi** ir tas pats visiem ierakstiem kopā, tāpēc mēneša patēriņš ir redzams ierīces lapā un vēsturē – skat. [Izveidotās entītijas](../entities/). Tie skaita to, ko pieprasa šī integrācija: ja atslēgu izmanto arī citur, pie TomTom skaitlis ir lielāks.

![TomTom Vispārīgi diagnostikas sensori: visi pieprasījumi šomēnes, viens skaitītājs katram API kopā ar blitzer.de un plūsmas flīzēm, Lufop šodien, un Kvota apdraudēta ar stāvokli OK](../../../assets/docs/tomtom-quota-check.png)

## Brīdinājums pirms mēneša kvotas beigām

No mēneša astotās dienas katra API skaits tiek prognozēts līdz mēneša beigām līdzšinējā tempā, ņemot vērā paša mēneša garumu. Brīdinājums nāk divos posmos, katrs kā labojums sadaļā **Konfigurācija → Sistēma → Problēmu novēršana**, kas nosauc API un skaitļus – „14200 no 20000 bezmaksas Routing pieprasījumiem pēc 18 dienām; šādā tempā ap 24500 līdz mēneša beigām”:

| Posms | Kad | Labojums |
|---|---|---|
| Pirmais | Prognoze sasniedz noteiktu bezmaksas līmeņa daļu – 80 %, ja nav iestatīts citādi. | **Mēneša Routing pieprasījumi iet uz beigām** |
| Otrais | Prognoze sasniedz visu līmeni. | **Routing kvotas mēnesim nepietiks** |

Abi pazūd paši, kad temps nokrīt, un ar jauno mēnesi. Ierīces TomTom Vispārīgi sensors **Kvota apdraudēta** ir ieslēgts abos posmos – automatizācijai, kas to nosūta tālāk –, un prognoze ir katra API sensorā kā `projected_month`.

## Incident Details dienas limits

Brīdinājums neko neaptur; dienas limits gan. **Maksimālais Incident Details pieprasījumu skaits dienā** skaita visus ierakstus kopā no pusnakts līdz pusnaktij UTC. Kad tas ir sasniegts, līdz nākamajai dienai vairs netiek sūtīts neviens Incident Details pieprasījums – ar tādu pašu ietekmi kā [izlietotai kvotai](#kad-kvota-ir-izlietota) –, un labojums **Dienas Incident Details pieprasījumi ir izlietoti** nosauc skaitu, limitu un laiku tavā laika joslā, kad tas beidzas. Pa to laiku **Kvota apdraudēta** ir ieslēgts.

**80**, ja nav iestatīts citādi, un ar to 2 500 pietiek visam mēnesim; **0** nozīmē bez limita. Viens apgabals ar vaicājumu ik pēc 15 minūtēm ir 96 dienā: pagarini tā intervālu vai palielini skaitli.

## Kad kvota ir izlietota

TomTom skaita katram API atsevišķi, un tam, kuram pieprasījumu vairs nav, atbild ar *insufficient funds*, kamēr pārējie turpina atbildēt. Tā nav noraidīta atslēga: integrācija izraisa labojumu **TomTom vairs nav brīvu Incident Details pieprasījumu** ar API un mēneša skaitu, un katrs ieraksts turpina darboties ar to, ko vēl saņem.

| Ieraksts | Bez Incident Details |
|---|---|
| Apgabals, izsekotājs | Nav TomTom ziņojumu. Papildu avotu ātruma radari un satiksmes plūsma paliek. |
| Maršruts | Maršruts, tā brauciena laiks un ziņojumi paliek. Jauni ziņojumi nāk tādi, kādus tos nosauc pats maršruts – veids, vieta un aizkave –, bez visa posma, ceļu numuriem, TomTom formulējuma un laikiem. |

- Ieraksta sensors **Ziņojumi** pa to laiku rāda `incident_details_ok: false`, un [kartīte](../card/) to pasaka virs sava saraksta.
- API tiek vaicāts no jauna ar nākamo tam paredzēto pieprasījumu, ne agrāk kā stundu pēc atteikuma. Labojums pazūd ar pirmo atbildi, un par ziņojumiem, kas atgriežas līdz ar to, netiek paziņots kā par jauniem.
- Bez Routing maršrutu nevar aprēķināt: tā vaicājums neizdodas – skat. [kad pieprasījums neizdodas](#kad-pieprasījums-neizdodas).

![Kartīte maršrutā no Marietta uz Atlantas centru ar brauciena laiku, karti un ceļa darbu ziņojumu, un virs saraksta rinda: jauni ziņojumi nāk bez detaļām, jo Incident Details pieprasījumi pagaidām ir izlietoti](../../../assets/docs/tomtom-card-quota-reached.png)

## Kvotas iestatījumi

Sadaļā **TomTom Iestatījumi → Konfigurēt → Kvotas brīdinājums** ir divas daļas, abas sakļautas, līdz tās atver:

| Daļa | Lauks | Noklusējums | Ko tas dara |
|---|---|---|---|
| **TomTom** | **Brīdināt, kad mēneša pieprasījumi iet uz beigām vai nepietiks** | ieslēgts | Abi [mēneša brīdinājuma](#brīdinājums-pirms-mēneša-kvotas-beigām) posmi. |
| **TomTom** | **Brīdināt no šīs mēneša pieprasījumu daļas** | 80 % | Kur sākas pirmais posms; pie 100 % abi posmi ir viens. Instalācija no laika pirms 1.1.0 patur savus 100 %. |
| **TomTom** | **Maksimālais Incident Details pieprasījumu skaits dienā** | 80 | [Dienas limits](#incident-details-dienas-limits); 0 nozīmē bez limita. |
| **Lufop** | **Brīdināt, kad dienas pieprasījumi sāk beigties vai ir beigušies** | ieslēgts | Tas pats Lufop dienai – skat. [Datu avoti](../data-sources/). |
| **Lufop** | **Brīdināt no šīs dienas pieprasījumu daļas** | 80 % | Kur sākas Lufop pirmais posms; otrais nāk, kad visi dienas pieprasījumi ir izlietoti. |

Slēdži attiecas uz brīdinājumiem. Par kvotu, ko TomTom sauc par izlietotu, un par sasniegtu dienas limitu tiek ziņots neatkarīgi no tiem.

## Kad pieprasījums neizdodas

Ja TomTom noraida pieprasījumu, bez kura ieraksts nevar iztikt, vaicājums neizdodas – atslēga, kas vairs nedarbojas, vai maršruts bez atlikušiem Routing pieprasījumiem. Trīs neizdevušies vaicājumi pēc kārtas izraisa labojumu sadaļā **Konfigurācija → Sistēma → Problēmu novēršana**, kas nosauc iemeslu.

TomTom arī ierobežo bezmaksas atslēgu līdz pieciem pieprasījumiem sekundē visiem API kopā. Integrācija visus instalācijas pieprasījumus laiž caur vieniem vārtiem, ne vairāk kā četrus sekundē un četrus vienlaikus, tāpēc arī restartēšana, kas startē visus ierakstus reizē, iekļaujas šajā robežā.
