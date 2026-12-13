---
title: "Apgabals un ierīces izsekotājs"
description: "Apgabala un ierīces izsekotāja lauki: centrs, rādiuss, ziņojumu veidi, ierobežojumi un atjaunināšanas intervāls."
---

Apgabals ir centra punkts un rādiuss; izsekotājs ir tāds pats aplis ap vietu, kur ierīce atrodas. Abus iestata vienādi.

## Apgabals (rādiuss)

| Lauks | Apraksts |
|---|---|
| **Attēlojamais nosaukums** | Brīvi izvēlēts šī ieraksta nosaukums. Tas dod nosaukumu ieraksta ierīcei un caur to katram entītijas ID (`sensor.home_reports`). Tas ir arī atribūts `area` katrai entītijai. Vēlāka pārdēvēšana ir droša: entītijas tiek atpazītas pēc ieraksta, nevis pēc tā nosaukuma. |
| **Apgabals** | Velc karti uz vajadzīgo centra punktu un tad pielāgo rādiusa apli. Tiek ziņots par visu tā iekšienē, ievērojot slēdžus sadaļā **Ziņojumi**. Līdz **50 km** – lielākais lauks, ko TomTom atbild vienā pieprasījumā, ir 10 000 km², tas ir, kvadrāts ar 100 km garu malu. |
| **Ziņojumi** | Trīspadsmit ierakstu saraksts, viens katram veidam – skat. [Ziņojumu veidi](../kinds/). Pēc noklusējuma atzīmēti visi. |
| **Tikai ziņojumi, par kuriem TomTom ir pārliecināts** | TomTom katru ziņojumu novērtē ar `certain`, `probable`, `risk_of` vai `improbable`: no braucošām automašīnām izmērīts sastrēgums ir drošs, ceļa pārvaldes ceļa darbi ir ticami, viena vadītāja ziņojums ir risks. Ieslēgts – noklusējums – paliek pirmie divi. Izslēgts – līdzi nāk arī nedrošie. |
| **Sastrēgums no šīs kavēšanās** | Par sastrēgumu ziņo, kad TomTom izmērītā aizkave sasniedz tik minūšu. Noklusējums **0**: katrs sastrēgums, arī dažu sekunžu; 5 patur tos, kuru dēļ ir vērts braukt apkārt. Sastrēgums, kam TomTom aizkavi nesūta, skaitās kā bez aizkaves. |
| **Ziņojumu skaits** | Augšējā robeža tam, cik ziņojumu vienlaikus tiek uzturēti kā entītijas, tuvākie vispirms. Noklusējums 20. Pilsētas centrā ir simtiem mazu slēgumu; ierobežojums saglabā entītiju sarakstu pārskatāmu. |
| **Atjaunināšanas intervāls** | Minūtes starp vaicājumiem. Noklusējums **60**, un šim skaitlim ir jāseko: katrs vaicājums ir viens pieprasījums TomTom Incident Details, kam mēnesī ir 2 500 bezmaksas pieprasījumu – skat. [cik maksā viens vaicājums](../quota/#cik-maksā-viens-vaicājums). **0** izslēdz automātiskos vaicājumus; tad ieraksts atsvaidzinās tikai ar darbību `tomtom.refresh`. Lai kāda būtu vērtība, jauns ieraksts vienreiz ielādē datus uzreiz, un tāpat dara katrs ieraksts pēc restartēšanas. |
| **Skaitās jauns** | Cik minūšu ziņojums skaitās jauns – skaita sensora atribūtam `new` un nozīmītei JAUNS kartītē. Noklusējums 60. **0** atzīmēšanu izslēdz. Pieejams arī ieraksta ierīces lapā kā skaitļa entītija. |
| **Tikai šie ceļi** | Ceļu numuri, atdalīti ar komatu, `A8, A99, B2`. Paliek tikai ziņojumi, ko TomTom iekļauj zem kāda no tiem – piemēram, ikdienas ceļa šosejas bez katras blakusielas gar tām. Lielie un mazie burti un atstarpes netiek ņemti vērā. Tukšs patur katru ceļu. |
| **Melnais saraksts** | Izlaižamo negadījumu ID, atdalīti ar komatu. TomTom paša lietotnes ID nekad nerāda; tas ir ziņojuma entītijas atribūts `id` – vai `short_id`, tā beigu daļa aiz pēdējās domuzīmes – entītijas detaļās. |

## Ierīces izsekotājs (rādiuss)

Tāds pats aplis kā apgabalam, ap vietu, kur ierīces izsekotājs atrodas katra vaicājuma brīdī. Tiek piedāvāti tikai izsekotāji, kas pašlaik ziņo koordinātas: tādam, kas zina tikai mājās un prom, nav pozīcijas, ap kuru likt apli.

| Lauks | Apraksts |
|---|---|
| **Ierīces izsekotājs** | Izsekotājs, kam sekot. |
| **Rādiuss (metri)** | Cik platu apli ap to pārmeklēt, no 50 līdz 50 000 m. Noklusējums 1000. |

Viss pārējais ir apgabala veidlapa, lauks pa laukam. Ja izsekotājam nav pozīcijas, vaicājums neizdodas – entītijas rāda „nav pieejams”, nevis ziņo par apli ap nekurieni – un trīs neizdevušies vaicājumi pēc kārtas izraisa labojumu, kas nosauc iemeslu.
