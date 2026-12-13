---
title: "Alue ja laiteseurain"
description: "Alueen ja laiteseuraimen kentät: keskipiste, säde, ilmoitustyypit, rajat ja päivitysväli."
---

Alue on keskipiste ja säde; seurain on sama ympyrä sen ympärillä, missä laite kulloinkin on. Molemmat määritetään samalla tavalla.

## Alue (säde)

| Kenttä | Kuvaus |
|---|---|
| **Näyttönimi** | Tämän merkinnän vapaasti valittava nimi. Se antaa nimen merkinnän laitteelle ja sen kautta jokaiselle entiteettitunnukselle (`sensor.home_reports`). Se on myös jokaisen entiteetin attribuutti `area`. Nimen voi vaihtaa myöhemmin turvallisesti: entiteetit tunnistetaan merkinnän, ei sen nimen perusteella. |
| **Alue** | Vedä kartta haluamaasi keskipisteeseen ja säädä sitten säteen ympyrää. Kaikki sen sisällä ilmoitetaan kohdan **Ilmoitukset** kytkinten mukaan. Enintään **50 km** - suurin laatikko, johon TomTom vastaa yhdellä pyynnöllä, on 10 000 km² eli neliö, jonka sivu on 100 km. |
| **Ilmoitukset** | Kolmentoista kohdan lista, yksi kutakin tyyppiä kohti - katso [Ilmoitustyypit](../kinds/). Oletuksena kaikki on valittu. |
| **Vain ilmoitukset, joista TomTom on varma** | TomTom arvioi jokaisen ilmoituksen: `certain`, `probable`, `risk_of` tai `improbable`. Liikkuvista autoista mitattu ruuhka on varma, tieviranomaisen tietyö todennäköinen, yksittäisen kuljettajan ilmoitus riski. Päällä - oletus - kaksi ensimmäistä pidetään. Pois päältä epävarmatkin tulevat mukaan. |
| **Ruuhka tästä viiveestä alkaen** | Ruuhka ilmoitetaan, kun TomTomin sille mittaama viive saavuttaa näin monta minuuttia. Oletus **0**: jokainen ruuhka, myös muutaman sekunnin; 5 säilyttää ne, joiden takia kiertotie kannattaa. Ruuhka, jolle TomTom ei lähetä viivettä, lasketaan nollaksi. |
| **Ilmoitusten määrä** | Yläraja sille, kuinka montaa ilmoitusta seurataan entiteetteinä samanaikaisesti, lähin ensin. Oletus 20. Kaupungin keskustassa on satoja pieniä sulkuja; raja pitää entiteettilistan luettavana. |
| **Päivitysväli** | Minuutit hakujen välissä. Oletus **60**, ja tätä lukua kannattaa seurata: jokainen haku on yksi pyyntö TomTomin Incident Detailsiin, jossa on 2 500 ilmaista pyyntöä kuukaudessa - katso [mitä haku maksaa](../quota/#mitä-haku-maksaa). **0** kytkee automaattisen haun pois; merkintä päivittyy silloin vain toiminnolla `tomtom.refresh`. Arvosta riippumatta uusi merkintä hakee kerran heti, samoin jokainen merkintä uudelleenkäynnistyksen jälkeen. |
| **Lasketaan uudeksi** | Kuinka monta minuuttia ilmoitus lasketaan uudeksi; koskee määräanturin attribuuttia `new` ja kortin UUSI-merkkiä. Oletus 60. **0** kytkee merkinnän uudeksi pois. Löytyy myös merkinnän laitesivulta numeroentiteettinä. |
| **Vain nämä tiet** | Pilkuilla erotellut tienumerot, `A8, A99, B2`. Vain ilmoitukset, jotka TomTom kirjaa jollekin niistä, pidetään - vaikkapa työmatkan moottoritiet ilman jokaista sivukatua niiden varrella. Kirjainkoolla ja välilyönneillä ei ole väliä. Tyhjänä kaikki tiet pysyvät mukana. |
| **Estolista** | Pois jätettävien ilmoitusten tunnukset pilkuilla eroteltuina. TomTomin omat sovellukset eivät koskaan näytä tunnusta; se on ilmoituksen entiteetin attribuutti `id` - tai `short_id`, sen viimeisen viivan jälkeinen loppuosa - entiteetin tiedoissa. |

## Laiteseurain (säde)

Sama ympyrä kuin alueella, mutta sen ympärillä, missä laiteseurain on kunkin haun hetkellä. Tarjolla ovat vain seuraimet, jotka parhaillaan ilmoittavat koordinaatteja: sellaisella, joka tuntee vain kotona ja poissa, ei ole sijaintia, jonka ympärille ympyrän voisi piirtää.

| Kenttä | Kuvaus |
|---|---|
| **Laiteseurain** | Seurattava seurain. |
| **Säde (metriä)** | Kuinka laaja ympyrä sen ympäriltä haetaan, 50-50 000 m. Oletus 1000. |

Kaikki muu on samaa kuin alueen lomakkeessa, kenttä kentältä. Seurain ilman sijaintia saa haun epäonnistumaan - entiteetit eivät ole käytettävissä sen sijaan, että ne ilmoittaisivat ympyrästä tyhjyyden ympärillä - ja kolme epäonnistunutta hakua peräkkäin luo korjauksen, joka nimeää syyn.
