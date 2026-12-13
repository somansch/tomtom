---
title: "Iestatīšana"
description: "Integrācijas pievienošana, tās pirmais ieraksts, trīs meklēšanas režīmi un ieraksts TomTom Iestatījumi."
---

Atver **Konfigurācija → Ierīces un pakalpojumi**. Apakšā pa labi izmanto **Pievienot integrāciju** un meklē „TomTom”. Pirmajā reizē tā ir pati iestatīšana: [API atslēga](../api-key/), tad [noklusējumi jauniem maršrutiem](#tomtom-iestatījumi) – dienas un stundas, atpakaļceļš, ziņojumu veidi un papildu iestatījumi, ar kuriem sākas katrs maršruts, vēlāk viss maināms sadaļā **TomTom Iestatījumi → Konfigurēt** – un tad izvēle: **Pabeigt iestatīšanu** vai **Pievienot pirmo apgabalu, izsekotāju vai maršrutu tagad**.

Integrāciju pievieno tikai vienreiz. Lai vērotu vairākas vietas – piemēram, „Mājas” un „Ikdienas ceļš” – atver flīzi „TomTom” un izmanto tās pogu **Pievienot ierakstu**. Viens ieraksts katram apgabalam vai maršrutam, katrs ar savām entītijām.

## Meklēšanas režīmi

Pēc ieraksta nosaukšanas izvēlies meklēšanas režīmu:

- **Apgabals (rādiuss)** – klasiskais režīms: viens centra punkts un rādiusa aplis – skat. [Apgabals un ierīces izsekotājs](../area/).
- **Ierīces izsekotājs (rādiuss)** – tāds pats aplis ap izsekotāju, nevis ap nemainīgu punktu – skat. [Ierīces izsekotājs](../area/#ierīces-izsekotājs-rādiuss).
- **Maršruts (sākums/galamērķis, dzīvajā režīmā ar satiksmi)** – maršruts, ko TomTom aprēķina no sākuma, galamērķa un neobligātiem starppunktiem, katrā vaicājumā no jauna – skat. [Maršruts](../route/).

Atslēga tika ievadīta iestatīšanā, tāpēc neviens ieraksts to neprasa; **Konfigurēt** pie ieraksta **TomTom Iestatījumi** to nomaina.

## Ieraksta mainīšana

Katru lauku var mainīt vēlāk. Atver **Konfigurācija → Ierīces un pakalpojumi**, atrodi ierakstu un noklikšķini uz **Konfigurēt**. Atslēgu visiem ierakstiem maina vienā vietā: ar **Konfigurēt** pie ieraksta **TomTom Iestatījumi**, ko integrācija izveido sev pati.

## TomTom Iestatījumi

**⚙ TomTom Iestatījumi** ir ieraksts, ko iestatīšana izveido pati, pirms jebkura apgabala vai maršruta. Tā **Konfigurēt** ietver piecas lietas:

- **API atslēga** visiem ierakstiem – skat. [API atslēga](../api-key/).
- **Noklusējumi jauniem maršrutiem** – dienas un stundas, kurās maršruts tiek uzturēts aktuāls, vai līdz ar to izveidot atpakaļceļu, ziņojumu veidi un papildu iestatījumi, ar kuriem sākas katrs jauns maršruts, un entītija, no kuras sākas kartītē plānots maršruts.
- **Kvotas brīdinājums** – skat. [Kvota](../quota/).
- **Datu avoti** – skat. [Datu avoti](../data-sources/).
- **Attāluma mērvienība** – kilometri vai jūdzes visiem ierakstiem uzreiz, lai kādās vienībās mērītu pārējā Home Assistant: ziņojumu attālumi, to `summary`, notikumi un viss kartītē. **Home Assistant mērvienība** ir noklusējums. Sensoram **Maršruta garums** ir sava mērvienība, ko maina entītijas iestatījumos.

![Konfigurēt pie ieraksta TomTom Iestatījumi: mainīt API atslēgu, noklusējumi jauniem maršrutiem, kvotas brīdinājums un datu avoti](../../../assets/docs/tomtom-config.png)
