---
title: "Kvoot"
description: "Mida iga uuendus maksab, kuidas sidumine loeb, millal see hoiatab ja mis juhtub, kui kvoot on otsas."
---

TomTomi tasuta kvoot on teatud arv päringuid API kohta kuus. Sidumine loeb iga päringut, mille ta saadab, hoiatab enne, kui kuu päringud otsa saavad, võib piirata päeva kulu ja hoiab iga kirje töös ka siis, kui mõnel API-l pole päringuid enam alles.

## Mida uuendus maksab

| API | Milleks kasutatakse | Tasuta kuus |
|---|---|---|
| Traffic Incident Details | ala või jälgija teated: üks päring uuenduse kohta, üks lisaks iga 10 000 km² otsinguala kohta. Marsruudil üks viie uue teate kohta, küsitakse üks kord | **2500** |
| Routing | reaalajas marsruut ja sellel olevad teated: üks päring iga uuenduse kohta selle tundide sees; kaardi planeerijas üks eelvaate jaoks ja üks salvestamisel (koos tagasiteega kaks) | 20 000 |
| Search (Geocoding) | aadressid, millega marsruut seadistatakse; üks päring, mis kontrollib võtit | 20 000 |
| Search API | soovitused, kui kaardi planeerijasse aadressi kirjutatakse: üks päring iga pausi kohta (alates kolmest tähest) | **2500** |
| Traffic Flow rasterpaanid | voog kaardi maakaardil: mõned iga vaate kohta, tuuakse uuesti kirje iga uuendusega, kui keegi vaatab | 200 000 |

Plaani pidades arvesta just Incident Detailsi 2500 päringuga: see on umbes kolm uuendust tunnis kõigi paigalduse kirjete peale kokku. Vaiketunniga kulutab ala umbes 720 kuus; reaalajas marsruut ainult seda, mida maksavad selle uued teated, sest teated ise tulevad Routingu päringuga kaasa. Iga vorm ütleb, mida selle kirje maksab. Mida TomTom tasuta kvooti ületava osa eest küsib, on kirjas tema [hinnalehel](https://developer.tomtom.com/pricing).

Mis hoiab arvu väiksena:

- **Pikem uuendusintervall** alal või jälgijal: iga uuendus on üks Incident Detailsi päring. Väärtusega **0** uuendatakse kirjet ainult siis, kui toiming `tomtom.refresh` seda küsib.
- **Päevad ja tunnid marsruudil**: väljaspool neid ei tooda midagi.
- **Too teadete üksikasjad** marsruudil välja lülitatud või selle all **Minuteid üksikasjade päringute vahel** – vaata [Marsruut (start/sihtkoht)](../route/).
- **Liiklusvoog vähematel kaartidel**: selle paanidel on oma kvoot.

## Arvestuse pidamine

Igal kirjel on andur **TomTomi päringud sel kuul**, mille atribuudid näitavad arvu API kaupa, ja selle kõrval üks andur iga API kohta. Seadmel **TomTom Üldine** on sama kõigi kirjete kohta kokku, nii et kuu kulu on näha seadme lehel ja ajaloos – vaata [Loodud olemid](../entities/). Need loevad seda, mida see sidumine küsib: mujal ka kasutatava võtme näit on TomTomis suurem.

![Seadme TomTom Üldine diagnostikaandurid: kõik päringud sel kuul, üks loendur iga API kohta koos blitzer.de ja voopaanidega, Lufop täna ja Kvoot ohus näiduga OK](../../../assets/docs/tomtom-quota-check.png)

## Hoiatus enne, kui kuu päringud otsa saavad

Alates kuu kaheksandast päevast arvestatakse iga API arv senise tempoga kuu lõpuni ette, lähtudes selle kuu pikkusest. Hoiatus tuleb kahes astmes, kumbki parandusena jaotises **Seaded → Süsteem → Parandused**, mis nimetab API ja arvud – „14200 / 20000 tasuta Routing päringut 18 päeva järel; sellise tempoga umbes 24500 kuu lõpuks“:

| Aste | Millal | Parandus |
|---|---|---|
| Esimene | Prognoos jõuab teatud osani tasuta kvoodist – 80 %, kui pole teisiti määratud. | **Kuu Routing päringud hakkavad otsa saama** |
| Teine | Prognoos jõuab kogu kvoodini. | **Routing kvoodist kuu lõpuni ei jätku** |

Mõlemad kaovad ise, kui tempo langeb, ja uue kuuga. Seadme TomTom Üldine andur **Kvoot ohus** on mõlema ajal sees, automatiseeringu jaoks, mis selle edasi saadab, ja prognoos on iga API anduril atribuudina `projected_month`.

## Incident Detailsi päevapiir

Hoiatus ei peata midagi, päevapiir peatab. **Incident Detailsi päringuid päevas kõige rohkem** loeb kõiki kirjeid kokku keskööst keskööni UTC. Kui see on täis, ei saadeta järgmise päevani ühtegi Incident Detailsi päringut – sama mõjuga nagu [otsa saanud kvoodil](#kui-kvoot-on-otsas) – ja parandus **Päeva Incident Detailsi päringud on otsas** nimetab arvu, piiri ja aja sinu ajavööndis, millal see lõpeb. **Kvoot ohus** on seni sees.

**80**, kui pole teisiti määratud, millega 2500 päringust jätkub kuu lõpuni; **0** tähendab piiranguta. Üksainus iga 15 minuti järel uuendatav ala teeb 96 päevas: pikenda selle intervalli või suurenda arvu.

## Kui kvoot on otsas

TomTom loeb API kaupa ja vastab sellele, millel pole päringuid enam alles, teatega *insufficient funds*, samal ajal kui teised vastavad edasi. See pole tagasi lükatud võti: sidumine toob esile paranduse **TomTomil pole enam ühtegi vaba Incident Details päringut** koos API ja kuu arvuga ning iga kirje töötab edasi sellega, mida ta veel saab.

| Kirje | Ilma Incident Detailsita |
|---|---|
| Ala, jälgija | TomTomi teateid pole. Teiste allikate kiiruskaamerad ja liiklusvoog jäävad. |
| Marsruut | Marsruut, selle sõiduaeg ja teated jäävad. Uued teated tulevad nii, nagu marsruut ise neid nimetab – liik, koht ja viivitus –, ilma kogu lõigu, teenumbrite, TomTomi sõnastuse ja aegadeta. |

- Kirje andur **Teated** näitab seni `incident_details_ok: false` ja [kaart](../card/) ütleb seda oma loendi kohal.
- API-lt küsitakse uuesti järgmise päringuga, mis sellele tehakse, kõige varem tund pärast keeldumist. Parandus kaob esimese vastusega ja sellega tagasi tulevaid teateid ei kuulutata uuteks.
- Ilma Routinguta ei saa marsruuti arvutada: selle uuendus ebaõnnestub – vaata [kui päring ebaõnnestub](#kui-päring-ebaõnnestub).

![Kaart marsruudil Mariettast Atlanta kesklinna koos sõiduaja, maakaardi ja teetööde teatega ning loendi kohal rida: Uued teated tulevad ilma üksikasjadeta: Incident Detailsi päringud on praeguseks otsas](../../../assets/docs/tomtom-card-quota-reached.png)

## Kvoodi seaded

Jaotises **TomTom Seaded → Seadista → Kvoodihoiatus** on kaks osa, mõlemad kokku volditud, kuni need avatakse:

| Osa | Väli | Vaikimisi | Mida see teeb |
|---|---|---|---|
| **TomTom** | **Hoiata, kui kuu päringud hakkavad otsa saama või ei jätku** | sees | [Kuu hoiatuse](#hoiatus-enne-kui-kuu-päringud-otsa-saavad) mõlemad astmed. |
| **TomTom** | **Hoiata alates sellest osast kuu päringutest** | 80 % | Kus algab esimene aste; 100 % juures langevad mõlemad astmed kokku. Versioonist 1.1.0 varasem paigaldus säilitab oma senise 100 %. |
| **TomTom** | **Incident Detailsi päringuid päevas kõige rohkem** | 80 | [Päevapiir](#incident-detailsi-päevapiir); 0 on piiranguta. |
| **Lufop** | **Hoiata, kui päeva päringud hakkavad otsa saama või on otsas** | sees | Sama Lufopi päeva kohta – vaata [Andmeallikad](../data-sources/). |
| **Lufop** | **Hoiata alates sellest päeva päringute osast** | 80 % | Kus algab Lufopi esimene aste; teine tuleb, kui kõik päeva päringud on kasutatud. |

Lülitid käivad hoiatuste kohta. Kvoodist, mille TomTom on otsas olevaks tunnistanud, ja täis saanud päevapiirist teatatakse nende asendist sõltumata.

## Kui päring ebaõnnestub

Kui TomTom päringu tagasi lükkab, ebaõnnestub uuendus seal, kus kirje ilma selleta hakkama ei saa – võti, mis enam ei tööta, või marsruut, mille jaoks pole Routingu päringuid alles. Kolm järjestikust ebaõnnestunud uuendust toovad jaotises **Seaded → Süsteem → Parandused** esile paranduse, mis nimetab põhjuse.

TomTom piirab tasuta võtit ka viie päringuga sekundis, kõigi API-de peale kokku. Sidumine hoiab kõik paigalduse päringud ühe värava taga, neli sekundis ja korraga kõige rohkem neli pooleli, nii et taaskäivitus, mis käivitab kõik kirjed korraga, jääb selle piiridesse.
