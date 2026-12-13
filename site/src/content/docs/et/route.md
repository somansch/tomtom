---
title: "Marsruut"
description: "Marsruut, mille TomTom arvutab igal uuendusel uuesti, hetke liiklusega: selle väljad, andurid ja mida see maksab."
---

Marsruut, mille TomTom arvutab stardist, sihtkohast ja valikulistest vahepunktidest – ja igal uuendusel uuesti, hetke liiklusega: praegu kiireim tee, kui kaua see võtab, kui palju sellest on viivitus, ja teated täpselt sellel teel. Kumbki ots on tsoon, punkt maakaardil või aadress; aadress otsitakse üles TomTomi geokoodri kaudu ja näidatakse sulle enne, kui see kasutusele võetakse.

## Väljad

| Väli | Kirjeldus |
|---|---|
| **Loo ka tagasitee** | Teine kirje, sihtkohast starti, arvutatud selles suunas – kiirteel on tagasitee teine sõidutee ja ummik ühel pole ummik teisel. **Tagasitee nimi** annab sellele nime; näiteks „Kodu“ ja „Töö“. Pakutakse ainult marsruudi seadistamise ajal. |
| **Päevad, mil marsruuti ajakohasena hoitakse**, **Alates**, **Kuni** | Millal marsruuti üldse uuendatakse. Väljaspool neid tunde ei tooda midagi – ei marsruuti ega teateid –, kuni toiming `tomtom.refresh` seda küsib. Iga päev ja mõlemas otsas sama aeg tähendab alati; üle kesköö ulatuv vahemik jätkub järgmisel päeval. Tagasiteel on samal vormil oma tunnid, sest seda sõidetakse teisel kellaajal. |
| **Too teadete üksikasjad** | Kas küsida Incident Detailsilt uue teate kohta ülejäänut: kogu lõik, selle algus ja lõpp, teenumbrid, TomTomi sõnastus ja ajad – üks päring viie uue teate kohta. Vaikimisi sees. Kui see on väljas, ei kulu marsruudile ühtegi Incident Detailsi päringut ja selle teated näitavad seda, mida marsruut ise nimetab: liik, koht ja viivitus. |
| **Minuteid üksikasjade päringute vahel** | Kui tihti üksikasju küsitakse, sõltumata sellest, kui tihti marsruuti uuendatakse. Tühi – vaikimisi – tähendab iga uuendusega. 30 puhul ilmub uus teade kohe nii, nagu marsruut seda nimetab, ja selle üksikasjad järgnevad poole tunni jooksul: mitu teadet ühes päringus ja mitte ühtegi ummiku kohta, mis on vahepeal jälle kadunud. |

Marsruuti ennast hõrendatakse mõnesaja punktini ja see salvestatakse kirjega ning asendatakse igal uuendusel hetke marsruudiga. Kui kiireimaks teeks saab mõni teine, käivitab kirje sündmuse `tomtom_route_changed`.

## Mida marsruut lisab

Reaalajas marsruut toob kaasa rohkem kui oma teated:

- Kolm lisaandurit: **Sõiduaeg**, **Liiklusviivitus** ja **Marsruudi pikkus**, minutites ja kilomeetrites, atribuutidena aeg ilma liikluseta, selle tunni tavaline aeg ja hetk, mil need arvutati.
- **Viivitus** on sõiduaeg miinus aeg vabal teel – mis iganes teel ees seisab. TomTomi enda `trafficDelayInSeconds` loeb ainult ummikuid ja roomava liiklusega teetööd maksavad minuteid, mida see ei loe.
- [Kaardil](../card/): sõiduaeg suurelt pealkirja all, rida selle all ütleb rohelise, kollase või punasega, kui palju sellest on liiklus, ja marsruudi lõigud, mida liiklus aeglustab, on joonel värvitud.
- Teated ise tulevad iga marsruudiga kaasa, ilma lisapäringuta: Routing API nimetab selle, millest marsruut läbi kulgeb – ummik, teetööd, sulgemine, liiklusõnnetus –, marsruudi lõikudena, igaühel TomTomi ID. Uute kohta küsitakse Incident Detailsilt ülejäänut – TomTomi sõnastus, tee, lõigu algus ja lõpp, mis ajast ja mis ajani –, viis teadet päringu kohta, ja vastus jäetakse meelde, nii et tund aega kestva ummiku kohta küsitakse üks kord, mitte iga uuendusega. Kuni päringu kord pole kätte jõudnud, näitab teade seda, mida lõik ütleb. Küsitakse ainult nende teadete kohta, mida kirje näitab – välja lülitatud liik, väljast **Ummik alates sellest viivitusest** väiksem ummik või mustas nimekirjas teade ei maksa midagi –, ja **Too teadete üksikasjad** lülitab päringud välja või hõrendab neid.

## Soovitus töötee jaoks

Üks marsruut sinna ja teine tagasi, kummalgi oma tunnid – tööpäeviti 06:00 kuni 09:00 tööle ja 15:00 kuni 19:00 koju – uuendatud iga 15 minuti järel. Nende tundide sees on iga uuendus üks Routingu päring ja lisaks üks Incident Detailsi päring viie uue teate kohta; väljaspool neid mitte ühtegi.
