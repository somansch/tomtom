---
title: "Ülevaade"
description: "Mida TomTomi sidumine Home Assistanti jaoks teeb, kellele see mõeldud on, ja kiire algus."
---

Et teada saada, mis teel ees ootab, tuleb tavaliselt avada telefonis mõni rakendus. See sidumine toob TomTomi liiklusteated Home Assistanti: ummikud, suletud teed ja sõidurajad, teetööd, liiklusõnnetused, rikkis sõidukid ja ilm teel – ning töötee puhul ka selle, kui kaua sõit praegu aega võtab. Need võivad olla sinu vaates, jõuda teavitustesse, mida juba kasutad, ja vastata küsimusele „mis praegu teedel toimub“, ilma et peaksid seda ise otsima.

Seadistad ala või marsruudi. Ala on keskpunkt koos raadiusega. Marsruudi arvutab TomTom stardist ja sihtkohast – igal uuendusel uuesti, hetke liiklusega. See, millest TomTom seal teatab, jõuab kohale `geo_location` olemitena. Need toimivad otse Home Assistanti [maakaardi kaardil](https://www.home-assistant.io/dashboards/map/) ja igaüks neist kannab kaasas oma kaugust, teed, lõiku, mida see hõlmab, ja seda, millega tegelikult tegu on.

Kõik tuleb TomTomi enda API-dest, ühe tasuta võtmega: Traffic Incident Details ala teadete jaoks, Routing API reaalajas marsruudi ja sellel olevate teadete jaoks, Search API aadresside jaoks, millega marsruut seadistatakse, ja Traffic Flow paanid, mille kaart oma maakaardi peale paneb.

![TomTomi kaart kolmes vormingus marsruudil Mariettast Atlanta kesklinna: püstine ja rõhtne koos sõiduaja, liiklusviivituse, liiklusvooga maakaardil ja mööda marsruuti, liiklusõnnetuse ja ummikutega teel, liikide riba ja Google Mapsi nupuga, ning üherealine minimaalne vorming](../../../assets/docs/tomtom-card-overview.png)

Tavalised põhjused seda kasutada:

- **Saa teada kohe, kui ilmub midagi uut.** Tõuketeavitus, ette loetud teadaanne või see, mida juba kasutad. Kaasasolev [kavand](blueprint/) seab selle üles ilma igasuguse YAML-ita.
- **Küsi enne teeleasumist, mis ees ootab.** Üks sõnum, mis loetleb kõik praegused teated – kindlal kellaajal, kodust lahkudes või siis, kui seda küsid.
- **Tea, kui kaua sõit praegu aega võtab.** Marsruut stardist sihtkohta arvutatakse igal uuendusel hetke liiklusega: praegu kiireim tee, minutid, mis sellele kulub, ja kui palju neist on viivitus, anduritena ja kaardil – ning teated täpselt sellel teel. Vaata [Marsruut](route/).
- **Pane see vaatesse.** [TomTomi kaart](card/) on sidumisega kaasas: kirje teated loendina, lähimad enne, nende kohal maakaart, iga teate teelõik joonistatud selle sümboli alla ja sõiduaeg suurelt pealkirja all. Pole midagi alla laadida ega ühtegi ressurssi registreerida.
- **Vaata, kuidas liiklus voolab.** Kaardi maakaart paneb teede peale TomTomi liiklusvoo, mis tuuakse ekraanil oleva osa kohta siis, kui seda vaatad – nii on jälgitaval tööteel näha, kuidas ummik tekib, enne kui sellest teatatakse. Vaata [Liiklusvoog](card-traffic/).
- **Vaata seda maakaardil**, iga teateliigi jaoks oma sümboliga, iga kirje kohta ühe maakaardi allikana.
- **Jälgi tööteed, mitte ringi.** Lase TomTomil marsruut arvutada ja otsing käib mööda seda.
- **Näita teadet ühel real.** Igal olemil on kaasas valmis `summary`, nii et kaart või teavitus kasutab kuue välja asemel üht.

TomTom paigutab iga teate ühe alla kolmeteistkümnest liigist: ummik, suletud sõidurada, suletud tee, teetööd, liiklusõnnetus, rikkis sõiduk, ohtlikud olud, udu, vihm, libedus, tuul, üleujutus – ja see, mida ta nimetada ei oska. Igaüks neist on kirjel omaette lüliti, nii et üks kirje võib teatada ainult sulgemistest ja liiklusõnnetustest, teine aga kõigest; vaata [Teateliigid](kinds/).

Üks asi elab ainult kaardil, mitte olemis: [liiklusvoog](card-traffic/), teed värvitud selle järgi, kuidas liiklus neil liigub, toodud maakaardi ekraanil oleva osa kohta ainult siis, kui keegi seda vaatab.

## Kiire algus

1. **Paigalda** [Marketplace'i (HACS) kaudu](installation/#marketplace-hacs) või [käsitsi](installation/#käsitsi).
2. Hangi tasuta TomTomi API võti – esimese kirje seadistamine ütleb, kuidas, ja see võtab minuti: registreeru aadressil [developer.tomtom.com](https://developer.tomtom.com/) ja võti ootab seal töölaual. Makseviisi pole vaja.
3. Ava **Seaded → Seadmed ja teenused → Lisa sidumine** ja otsi „TomTom“. Kleebi võti, määra vaikeväärtused, millega iga uus marsruut algab – või jäta need nii, nagu on – ning kas lõpeta või jätka kohe esimese kirjega: anna sellele nimi ja vali otsingurežiim ([Ala, jälgija või marsruudi lisamine](setup/)).
4. Vali, millest teatada: kolmteist [teateliiki](kinds/). Vaikimisi on kõik sees.
5. Pane see vaatesse. **Lisa kaart → TomTom** annab sulle [kaardi, mis on sidumisega kaasas](card/). Või lisa kirje allikas `tomtom_<entry>` [maakaardi kaardile](map-card/).
6. Kas soovid, et sulle teatataks, selle asemel et ise vaadata? Loo automatiseering [kavandist Report Alerts](blueprint/), mis paigaldatakse koos sidumisega. YAML-i pole vaja.

Sidumine ise lisa ainult üks kord. Iga järgmine kirje lisatakse „TomTomi“ paani enda nupuga **Lisa kirje** – üks iga ala või marsruudi kohta, igaühel oma olemid. Võtit küsitakse üks kord ja see teenib neid kõiki.

See ongi kogu seadistamine. Teised lehed käsitlevad üksikuid valikuid põhjalikumalt.
