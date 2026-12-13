---
title: "Diegimas"
description: "TomTom integracijos diegimas per Marketplace (HACS) arba rankiniu būdu."
---

Reikia Home Assistant **2024.12** arba naujesnės versijos ir nemokamo [TomTom API rakto](../api-key/).

## Ką gaunate

Tris dalykus vienu atsisiuntimu:

- Pačią **integraciją**.
- **[TomTom kortelę](../card/)**. Ją pateikia integracija ir perduoda kiekvienam prietaisų skydeliui, todėl nėra failo, kurį reikėtų kopijuoti į `www`, ir nėra ištekliaus, kurį reikėtų registruoti.
  Po pirmojo diegimo vieną kartą įkelkite prietaisų skydelio puslapį iš naujo – jau atidarytas puslapis kortelės dar neturi. Nuo tada atnaujinimas pats pasiekia kiekvieną atidarytą puslapį: Home Assistant paleidus iš naujo, kortelė patikrina, kuri versija pateikiama, ir perima naująją vietoje, neperkraunant puslapio ir nevalant podėlio.
- **[Brėžinį Report Alerts](../blueprint/)**, kuris paleidžiant įdedamas į `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Rekomenduojamas būdas. TomTom yra numatytajame Marketplace sąraše – tai parduotuvė, kurią turi Home Assistant 2026.11, o ankstesnėse versijose – HACS, – todėl jokios saugyklos pridėti nereikia:

[![Atidaryti Marketplace saugyklą per My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Spustelėkite mygtuką aukščiau arba atidarykite Marketplace (HACS) programoje Home Assistant ir ieškokite „TomTom“
2. Spustelėkite **Atsisiųsti**

## Rankiniu būdu

Atsisiųskite `tomtom.zip` iš [naujausio leidimo](https://github.com/somansch/tomtom/releases/latest) ir išskleiskite jį į `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
