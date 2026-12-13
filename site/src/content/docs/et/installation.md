---
title: "Paigaldamine"
description: "TomTomi sidumise paigaldamine Marketplace'i (HACS) kaudu või käsitsi."
---

Vajab Home Assistanti versiooni **2024.12** või uuemat ja tasuta [TomTomi API võtit](../api-key/).

## Mida saad

Kolm asja ühe allalaadimisega:

- **Sidumine** ise.
- **[TomTomi kaart](../card/)**. Seda pakub sidumine, mis annab selle igale vaatele, nii et pole ühtegi faili, mida kausta `www` kopeerida, ega ressurssi, mida registreerida.
  Pärast esimest paigaldamist laadi vaate leht üks kord uuesti – juba avatud lehel kaarti veel pole. Edaspidi jõuab uuendus igale avatud lehele ise: pärast Home Assistanti taaskäivitust kontrollib kaart, millist versiooni pakutakse, ja võtab uue kohapeal üle, ilma lehte uuesti laadimata ja vahemälu tühjendamata.
- **[Kavand Report Alerts](../blueprint/)**, mis pannakse käivitumisel kausta `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Soovitatav viis. TomTom on Marketplace'i vaikeloendis – see on pood, mis on kaasas Home Assistant 2026.11-ga, varasemates versioonides HACS –, nii et ühtegi hoidlat pole vaja lisada:

[![Ava Marketplace'i hoidla My Home Assistanti kaudu](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Klõpsa ülaloleval nupul või ava Home Assistantis Marketplace (HACS) ja otsi „TomTom“
2. Klõpsa **Allalaadimine**

## Käsitsi

Laadi `tomtom.zip` alla [uusimast väljalaskest](https://github.com/somansch/tomtom/releases/latest) ja paki see lahti kausta `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
