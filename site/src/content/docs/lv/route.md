---
title: "Maršruts"
description: "Maršruts, ko TomTom katrā vaicājumā aprēķina no jauna ar šī brīža satiksmi: tā lauki, sensori un izmaksas."
---

Maršruts, ko TomTom aprēķina no sākuma, galamērķa un neobligātiem starppunktiem – un katrā vaicājumā aprēķina no jauna, ar šī brīža satiksmi: šobrīd ātrākais ceļš, cik ilgs tas ir, cik no tā ir aizkave un ziņojumi tieši uz šī ceļa. Katrs gals ir zona, punkts kartē vai adrese; adrese tiek meklēta ar TomTom ģeokodētāju un parādīta tev, pirms tā tiek pieņemta.

## Lauki

| Lauks | Apraksts |
|---|---|
| **Izveidot arī atpakaļceļu** | Otrs ieraksts, no galamērķa uz sākumu, aprēķināts šajā virzienā – uz šosejas atpakaļceļš ir otra brauktuve, un sastrēgums uz vienas nav sastrēgums uz otras. **Atpakaļceļa nosaukums** dod tam nosaukumu; piemēram, „Mājas” un „Darbs”. Tiek piedāvāts tikai maršruta iestatīšanas laikā. |
| **Dienas, kurās maršruts tiek uzturēts aktuāls**, **No**, **Līdz** | Kad maršruts vispār vaicā. Ārpus šīm stundām nekas netiek ielādēts – ne maršruts, ne ziņojumi – līdz to prasa darbība `tomtom.refresh`. Visas dienas un vienāds laiks abos galos nozīmē vienmēr; laika posms pāri pusnaktij turpinās nākamajā dienā. Atpakaļceļam tajā pašā veidlapā ir savas stundas, jo to brauc citā diennakts laikā. |
| **Ielādēt ziņojumu detaļas** | Vai Incident Details tiek vaicāts pārējais par jaunu ziņojumu: viss posms, kur tas sākas un beidzas, ceļu numuri, TomTom formulējums un laiki – viens pieprasījums uz pieciem jauniem ziņojumiem. Pēc noklusējuma ieslēgts. Ja izslēgts, maršruts nemaksā nevienu Incident Details pieprasījumu, un tā ziņojumi rāda to, ko nosauc pats maršruts: veidu, vietu un aizkavi. |
| **Minūtes starp detaļu ielādēm** | Cik bieži tiek vaicātas detaļas, neatkarīgi no tā, cik bieži tiek vaicāts maršruts. Tukšs – noklusējums – nozīmē katrā vaicājumā. Ar 30 jauns ziņojums uzreiz parādās tāds, kādu to nosauc maršruts, un tā detaļas seko pusstundas laikā: vairāki ziņojumi vienā pieprasījumā un neviens par sastrēgumu, kas pa to laiku jau izzudis. |

Pats maršruts tiek izretināts līdz dažiem simtiem punktu un saglabāts kopā ar ierakstu, un katrā vaicājumā to aizstāj šī brīža maršruts. Kad ātrākais ceļš kļūst cits, ieraksts izraisa notikumu `tomtom_route_changed`.

## Ko pievieno maršruts

Dzīvais maršruts dod vairāk nekā tikai ziņojumus:

- Vēl trīs sensorus: **Brauciena laiks**, **Satiksmes aizkave** un **Maršruta garums**, minūtēs un kilometros, ar atribūtiem par laiku bez satiksmes, šai stundai raksturīgo laiku un brīdi, kad tie aprēķināti.
- **Aizkave** ir brauciena laiks mīnus laiks pa brīvu ceļu – lai kas arī traucētu. TomTom paša `trafficDelayInSeconds` skaita tikai sastrēgumus, un ceļa darbi gliemeža gaitā prasa minūtes, ko tas neskaita.
- [Kartītē](../card/): brauciena laiks lieliem burtiem zem virsraksta, rinda zem tā, kas zaļā, dzeltenā vai sarkanā krāsā pasaka, cik no tā ir satiksmes dēļ, un maršruta posmi, ko satiksme palēnina, iekrāsoti gar līniju.
- Paši ziņojumi nāk līdzi katram maršrutam bez papildu pieprasījuma: Routing API nosauc to, caur ko maršruts ved – sastrēgumu, ceļa darbus, slēgumu, avāriju – kā tā posmus, katru ar TomTom ID. Par jaunajiem Incident Details tiek vaicāts pārējais – TomTom formulējums, ceļš, kur posms sākas un beidzas, kopš kura un līdz kuram laikam – pieci ziņojumi vienā pieprasījumā, un atbilde tiek paturēta, tāpēc sastrēgums, kas stāv stundu, tiek ielādēts vienreiz, nevis katrā vaicājumā. Kamēr tā kārta nav pienākusi, ziņojums rāda to, ko saka posms. Ielādētas tiek tikai to ziņojumu detaļas, kurus ieraksts rāda – izslēgts veids, sastrēgums zem **Sastrēgums no šīs kavēšanās** vai ziņojums melnajā sarakstā nemaksā nevienu pieprasījumu – un **Ielādēt ziņojumu detaļas** ielādi izslēdz vai padara retāku.

## Ieteikums ikdienas ceļam

Viens maršruts turp un viens atpakaļ, katrs ar savām stundām – darbdienās no 06:00 līdz 09:00 ceļam uz darbu, no 15:00 līdz 19:00 ceļam mājup – ar vaicājumu ik pēc 15 minūtēm. Šajās stundās katrs vaicājums ir viens Routing pieprasījums un viens Incident Details pieprasījums uz katriem pieciem jauniem ziņojumiem; ārpus tām – neviens.
