---
title: "Kavand: Report Alerts"
description: "Kaasasolev kavand: reaalajas teavitused uutest teadetest ja kokkuvõte kõigest, millest on teatatud, ilma YAML-ita."
---

Kasutusvalmis automatiseeringu [kavand](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) katab mõlemad asjad, mida tegelikult soovitakse, ilma et peaksid YAML-i kirjutama. Selle väljad on inglise keeles: Home Assistant kavandeid ei tõlgi.

**See on sidumisega kaasas.** Kui sidumine on seadistatud, ootab see jaotises **Seaded → Automatiseeringud ja stseenid → Kavandid** ja teha jääb ainult **Loo automatiseering**. Väljalase, mis kavandit muudab, toob uue versiooni kaasa, kui sinu koopia on muutmata. Koopia, mida oled muutnud, jäetakse rahule; uue saamiseks kustuta see ja taaskäivita.

## Mida see teeb

- **Reaalajas teavitused (Live alerts)** – ainult see, mis on uus. Üks teavitus iga uue teate kohta, hetkel, kui see ilmub. Mitte kunagi juba tuntud teate kohta ja mitte kunagi kohe pärast taaskäivitust. Ajavahemik hoiab selle öösel vaikse.
- **Kokkuvõte (Digest)** – kõik, millest praegu on teatatud. Üks sõnum, mis loetleb praegu kehtiva, lähimad enne, piiratud sinu valitud pikkusega. Käivita see kindlal kellaajal, kui keegi lahkub tsoonist, mis tahes olemi oleku muutumisel või nõudmisel toiminguga `automation.trigger`.
- **Üks filtrite komplekt mõlema jaoks.** Millised kirjed, millised teateliigid ja vähim viivitus, et minutiline ummik vaikseks jääks.
- **Lähedus (Proximity).** Mõõda kaugust tsoonist, isikust või seadmejälgijast, teata ainult sellest, mis jääb selle ümber raadiusse, ja järjesta kokkuvõte selle kauguse järgi.
- **Teavita kõikjal**: tõuketeavitus Companion Appi kaudu, teavituste kelluke ja vaate abistaja, kõnesüntees ja kõik muu tavalise toimingute redaktoriga.
- **Kohandatav tekst.** `{{ summary }}` annab valmis üherealise kirjelduse; kokkuvõte käib ise läbi loendi `reports`.

![Kavand Report Alerts: jaotised selle jaoks, millest teatada, reaalajas teavitused, kokkuvõte, lähedus, teavituse tekst, mobiilne tõuketeavitus, teavitused, kõnesüntees ja kohandatud toimingud](../../../assets/docs/tomtom-blueprint.png)

## Käsitsi importimine

[![Ava oma Home Assistant ja näita kavandi importimise akent, kus konkreetne kavand on juba täidetud.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Nupp impordib kavandi selle asemel otse GitHubist. Kui sidumine on paigaldatud, pole seda vaja: selle koopia läheb kausta `config/blueprints/automation/somansch/`, ilmub loendisse teist korda ja sidumine seda ajakohasena ei hoia.
