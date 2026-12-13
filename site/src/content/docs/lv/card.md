---
title: "TomTom kartīte"
description: "Kartīte, kas nāk līdzi integrācijai: tās pievienošana, trīs formāti un ko tā spēj."
---

Integrācijas pašas kartīte. Viens saraksts, kas atbild uz jautājumu „kas pašlaik ir manā ceļā”, katram ierakstam: visi ziņojumi, kas TomTom par to ir, tuvākie vispirms, virs tiem karte, kas var vai nu atspoguļot sarakstu, vai to vadīt – un dzīvajam maršrutam arī tas, cik ilgs ceļš ir pašlaik.

Tā nāk līdzi integrācijai. Nekas nav jālejupielādē, nekas nav jākopē uz `www` un nekas nav jāreģistrē kā infopaneļa resurss: kartīte jau ir kartīšu atlasītājā ar nosaukumu **TomTom**. Resurss, kas redzams sadaļā **Konfigurācija → Infopaneļi → Resursi**, pieder integrācijai.

Viss, ko tā zīmē, jau ir lietotāja saskarnes stāvoklī: ziņojumi ir `geo_location` entītijas, ierakstu nosaukumi un to meklēšanas režīms nāk no ierīču reģistra, pēdējās atjaunināšanas brīdis un brauciena laiks no ieraksta sensora **Ziņojumi**, un tas, kas vēl skaitās jauns, no ieraksta paša laika loga. Attālumi ir km vai jūdzēs, kā iestatīts ierakstā [TomTom Iestatījumi](../setup/#tomtom-iestatījumi) vai pēc tavas Home Assistant mērvienību sistēmas, un skaitļi, laiki un datumi ir rakstīti tā, kā nosaka tavs profils – tā skaitļu, laika un datuma formāts un laika josla.

Kartīti ar tās redaktoru vari izmēģināt šīs vietnes [sākumlapā](../../#playground).

## Pievienošana

- **Pievienot kartīti → TomTom.** Ja ieraksts nav izvēlēts, kartīte savā izvēlnē piedāvā visus iestatītos.
- **Kartīšu atlasītāja cilne „Pēc vienības”.** Izvēlies jebkuru ziņojumu, skaitu vai laika logu, un kartīte tiek piedāvāta tam, jau piesaistīta ierakstam, kuram šī entītija pieder.

## Formāti

`layout`, pirmais iestatījums redaktorā. Attēlā ir visi trīs, maršrutā Atlantā:

![TomTom kartīte tās trīs formātos maršrutā no Marietta uz Atlantas centru: vertikālais un horizontālais ar brauciena laiku, satiksmes aizkavi, satiksmes plūsmu kartē un gar maršrutu, avāriju un sastrēgumiem pa ceļam, veidu joslu un Google Maps pogu, un minimālais vienas rindas formāts](../../../assets/docs/tomtom-card-overview.png)

| Vērtība | Kas tas ir |
|---|---|
| `portrait` | Karte augšā, saraksts zem tās. Noklusējums. |
| `landscape` | Karte un saraksts blakus. |
| `minimal` | Viena rinda ar līdz četrām daļām – viss, par ko ieraksts ziņo, kas no tā vēl ir jauns, cik laika prasa sastrēgumi, un dzīvajam maršrutam, cik ilgs tas ir pašlaik, iekrāsots pēc aizkaves –, katra atver uznirstošo logu ar to, ko tā saskaitīja. |

## Ko tā spēj

- **Izvēlēties ierakstu kartītē** vai piesaistīt to vienam.
- **Rādīt, cik ilgs dzīvais maršruts ir pašlaik.** Brauciena laiks ir lieliem burtiem zem virsraksta, un rinda zem tā pasaka, cik no tā ir satiksmes dēļ – zaļā, dzeltenā vai sarkanā krāsā pēc tevis izvēlētiem sliekšņiem.
- **Karte, kas atbild sarakstam.** Klikšķis uz ieraksta var centrēt karti uz šo ziņojumu.
- **Zīmēt maršrutu kartē** zem ziņojumiem, ietilpinātu skatā, kad kartīte to pirmoreiz zīmē; maršruta ierakstam katrs attālums ir ceļš gar maršrutu no tā sākuma, tāpēc saraksts ir braukšanas secībā.
- **Zīmēt ceļa posmu, ko aptver katrs ziņojums**, kā joslu zem tā simbola veida krāsā: tumši sarkanu slēgtam ceļam ar baltām svītrām pa vidu; oranžu ceļa darbiem un slēgtai joslai; sarkanu sastrēgumam; dzintara visam pārējam. Simbols kartē un simbols ziņojuma rindas sākumā ir tajā pašā krāsā, tāpēc saraksts lasāms kā karte.
- **Savs simbols un krāsa katram ziņojumu veidam** sadaļā **Izkārtojums → Vispārīgi → Ziņojumu veidi** – kartes marķierī, joslā gar ceļu, sarakstā un veidu joslā. Tukšs patur integrācijas simbolu un iepriekš minētās krāsas.
- **Veidu josla pie kartes**, starp karti un sarakstu, viens simbols katram veidam, kas ir kartē, ar to skaitu; klikšķis paslēpj šo veidu kartē un sarakstā, otrs to atgriež – šai kartītei tas tiek atcerēts šajā pārlūkā.
- **Klikšķis uz ziņojuma atver tā lapu.** Ar **Klikšķis kartē atver ziņojumu** kartes iestatījumos klikšķis uz simbola atver blitzer.de ziņojumu blitzer.de kartē un TomTom ziņojumu TomTom maršruta plānotājā, pietuvinātu tā posmam. Lufop radaram lapas nav.
- **Paturēt karti, kad nekas nav ziņots**, ietilpinātu aplī, ko ieraksts pārmeklē, vai tā maršrutā.
- **Sava kartes tēma.** **Kartes tēma** sadaļā **Izkārtojums → Karte** zīmē karti gaišu vai tumšu neatkarīgi no infopaneļa tēmas – piemēram, gaišu karti tumšā infopanelī; **Automātiska** seko Home Assistant tēmai.
- **Atvērt ierakstu pakalpojumā Google Maps.** **Rādīt pogu Google Maps** sadaļā **Iestatījumi → Vispārīgi** novieto Google spraudīti kartes augšējā labajā stūrī, arī minimālā formāta uznirstošā loga kartē. Klikšķis jaunā cilnē atver maršrutu ar tā sākumu, pieturām un galamērķi Google maršruta plānotājā, bet apgabalu vai izsekotāju tā centrā. Pēc noklusējuma izslēgts.
- **Rādīt satiksmes plūsmu.** TomTom paša ceļu krāsojums, pārklāts kartei, kamēr kartīte ir redzama. Skat. [Satiksmes plūsma](../card-traffic/).
- **Saraksts seko kartei.** Karte rāda visus ieraksta ziņojumus; saraksts – tos, kas ir redzamajā kartes daļā: pārvieto vai tuvini karti, un saraksts seko. **Saraksts seko kartei** sadaļā **Saturs** to izslēdz, un saraksts rāda visus. Katra ziņojuma simbols atrodas tieši uz sava punkta, tāpat arī grupas burbulis – nevis uz kātiņa zem tā –, tāpēc ziņojuma vietu var nolasīt kartē.
- **Plānot maršrutu kartītē** ar sākumu, pieturām un galamērķi un saglabāt to kā ierakstu. Skat. [Maršruta plānošana](../card-planner/).
- **Kārtot pēc attāluma, jaunākajiem vai vecākajiem.** **Mērīt attālumu no ieraksta centra, no kartes vai no personas vai zonas.**
- **Atzīmēt jauno** pēc ieraksta paša laika loga, ar nozīmīti, kas sašaurina kartīti līdz jaunajiem ziņojumiem.
- **Pateikt, cik laika prasa sastrēgumi**: sarkana nozīmīte blakus JAUNS saskaita visu ziņojumu aizkavi, kuriem tāda ir, un noklikšķināta sašaurina kartīti līdz šiem ziņojumiem.
- **Sakļaut garu sarakstu**, **atsvaidzināt pēc pieprasījuma** ar pogu, kas arī pasaka, pirms cik ilga laika ieraksts pēdējoreiz ielādēts, un **pieskāriena darbība minimālajā formātā**.
- **Pateikt, kad kaut kā trūkst.** Rinda virs saraksta un virs uznirstošā loga saraksta, kamēr ieraksta pēdējā atjaunināšana nav izdevusies un redzamais ir no agrāka laika, kamēr apgabals vai izsekotājs ir bez TomTom ziņojumiem, jo Incident Details pieprasījumu vairs nav, un kamēr maršruta jaunie ziņojumi nāk bez detaļām.

![Google Maps poga augšā pa labi kartē ar maršrutu no Elizabeth gar Newark un Clifton uz Paterson Ņūdžersijā, ar rīka padomu „Atvērt Google Maps”](../../../assets/docs/tomtom-card-google-maps.png)
