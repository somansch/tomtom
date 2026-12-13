---
title: "Asennus"
description: "TomTom-integraation asentaminen Marketplacen (HACS) kautta tai käsin."
---

Tarvitset Home Assistantin version **2024.12** tai uudemman ja ilmaisen [TomTom-API-avaimen](../api-key/).

## Mitä saat

Kolme asiaa yhdellä latauksella:

- Itse **integraation**.
- **[TomTom-kortin](../card/)**. Integraatio tarjoilee sen jokaiselle kojelaudalle, joten mitään tiedostoa ei tarvitse kopioida kansioon `www` eikä resurssia rekisteröidä.
  Lataa kojelaudan sivu kerran uudelleen ensimmäisen asennuksen jälkeen - jo avoinna olevalla sivulla ei vielä ole kortista mitään. Siitä eteenpäin päivitys saapuu jokaiselle avoimelle sivulle itsestään: Home Assistantin uudelleenkäynnistyksen jälkeen kortti tarkistaa, mikä versio on tarjolla, ja ottaa uuden käyttöön paikallaan ilman sivun uudelleenlatausta ja välimuistin tyhjentämistä.
- **[Report Alerts -mallipohjan](../blueprint/)**, joka viedään käynnistyksessä kansioon `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Suositeltu tapa. TomTom on Marketplacen oletuslistassa - kaupassa, joka tulee Home Assistant 2026.11:n mukana, aiemmissa versioissa HACSissa - joten tietovarastoa ei tarvitse lisätä:

[![Avaa Marketplace-tietovarasto My Home Assistantissa](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Napsauta yllä olevaa painiketta tai avaa Marketplace (HACS) Home Assistantissa ja hae ”TomTom”
2. Napsauta **Lataa**

## Käsin

Lataa `tomtom.zip` [uusimmasta julkaisusta](https://github.com/somansch/tomtom/releases/latest) ja pura se kansioon `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
