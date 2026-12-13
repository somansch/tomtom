---
title: "Visā pasaulē"
description: "Kur ziņo TomTom, blitzer.de un Lufop un ko gaidīt tur, kur tie neziņo."
---

Integrācija un tās kartīte jebkur runā 30 valodās. Tas, kas piepilda sarakstu, ir atkarīgs no tā, kur atrodas apgabals vai maršruts, jo katrs avots ziņo savās valstīs:

| Avots | Kur tas ziņo |
|---|---|
| **TomTom** | Sastrēgumi, slēgti ceļi, ceļa darbi un avārijas vairāk nekā 70 valstīs – lielākajā daļā Eiropas, Amerikas Savienotajās Valstīs un Kanādā, lielā daļā Āzijas un Tuvo Austrumu, Austrālijā un Jaunzēlandē, daļā Āfrikas un Latīņamerikas; skat. TomTom [tirgus pārklājumu](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Maršruti un brauciena laiki darbojas visur, kur TomTom ir kartes. Traffic API, ko izmanto šī integrācija, neaptver Japānu un Ķīnu. Dienvidkoreja tiek apkalpota tikai ar atsevišķu Korejas galapunktu, ko integrācija neizmanto. |
| **blitzer.de** | Ātruma radari un pārbaudes, visvairāk Vācijā un pārējā Eiropā, bet ar radariem arī tālāk – piemēram, Dubaijā. Japānā neviena. |
| **Lufop** | 24 valstis no tā valstu saraksta: lielākā daļa Eiropas, Apvienotā Karaliste, Kanāda, Austrālija, Jaunzēlande, Maroka un Apvienotie Arābu Emirāti. Tā bezmaksas plāns ir domāts Francijai, Beļģijai un Šveicei; maksas plāns atver pārējās. |

Tāpēc maršruts Japānā rāda savu brauciena laiku un garumu un tukšu sarakstu. Arābu valoda un ivrits tiek lasīti no labās uz kreiso, arī kartītē.

![Kartīte arābu valodā, lasāma no labās uz kreiso: maršruts Dubaijā ar brauciena laiku, sastrēgums no TomTom un sarkanās gaismas kameras un ātruma radari no blitzer.de un Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Kartīte japāņu valodā: maršruts no Jokohamas uz Tokijas staciju ar brauciena laiku un garumu, bez ziņojumiem, jo TomTom Traffic API neaptver Japānu](../../../assets/docs/tomtom-card-japan.png)

Zini avotu ar publisku API valstij, ko šie trīs atstāj tukšu? Ieteikumi ir gaidīti kā [funkcijas pieprasījums](https://github.com/somansch/tomtom/issues).
