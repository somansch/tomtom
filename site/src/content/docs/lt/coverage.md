---
title: "Visame pasaulyje"
description: "Kur praneša TomTom, blitzer.de ir Lufop ir ko tikėtis ten, kur jie nepraneša."
---

Integracija ir jos kortelė bet kur kalba 30 kalbų. Kas užpildo sąrašą, priklauso nuo to, kur yra sritis arba maršrutas, nes kiekvienas šaltinis praneša savo šalyse:

| Šaltinis | Kur praneša |
|---|---|
| **TomTom** | Spūstys, uždarymai, kelio darbai ir avarijos daugiau nei 70 šalių – didžiojoje Europos dalyje, Jungtinėse Valstijose ir Kanadoje, didelėje Azijos ir Artimųjų Rytų dalyje, Australijoje ir Naujojoje Zelandijoje, dalyje Afrikos ir Lotynų Amerikos; žr. TomTom [rinkų aprėptį](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Maršrutai ir kelionės laikai veikia visur, kur TomTom turi žemėlapius. Šios integracijos naudojama Traffic API neapima Japonijos ir Kinijos. Pietų Korėja aptarnaujama tik per atskirą Korėjos prieigos tašką, kurio integracija nenaudoja. |
| **blitzer.de** | Greičio matuokliai ir patikros, daugiausia Vokietijoje ir likusioje Europoje, bet greičio matuoklių yra ir toliau – pavyzdžiui, Dubajuje. Japonijoje – nė vieno. |
| **Lufop** | 24 jo šalių sąrašo šalys: didžioji Europos dalis, Jungtinė Karalystė, Kanada, Australija, Naujoji Zelandija, Marokas ir Jungtiniai Arabų Emyratai. Nemokamas planas skirtas Prancūzijai, Belgijai ir Šveicarijai; mokamas planas atveria kitas. |

Todėl maršrutas Japonijoje rodo kelionės laiką ir ilgį bei tuščią sąrašą. Arabų ir hebrajų kalbos skaitomos iš dešinės į kairę, taip pat ir kortelėje.

![Kortelė arabų kalba, skaitoma iš dešinės į kairę: maršrutas Dubajuje su kelionės laiku, spūstimi iš TomTom ir raudonos šviesos kameromis bei greičio matuokliais iš blitzer.de ir Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Kortelė japonų kalba: maršrutas iš Jokohamos į Tokijo stotį su kelionės laiku ir ilgiu, be pranešimų, nes TomTom Traffic API neapima Japonijos](../../../assets/docs/tomtom-card-japan.png)

Žinote šaltinį su vieša API šaliai, kurią šie trys palieka tuščią? Pasiūlymai laukiami kaip [funkcijos prašymas](https://github.com/somansch/tomtom/issues).
