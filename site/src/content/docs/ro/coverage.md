---
title: "În întreaga lume"
description: "Unde raportează TomTom, blitzer.de și Lufop și la ce să te aștepți acolo unde nu o fac."
---

Integrarea și cardul ei vorbesc 30 de limbi oriunde. Ce umple lista depinde de locul în care se află zona sau ruta, fiindcă fiecare sursă raportează în propriile țări:

| Sursă | Unde raportează |
|---|---|
| **TomTom** | Ambuteiaje, închideri, lucrări și accidente în peste 70 de țări - cea mai mare parte a Europei, Statele Unite și Canada, o mare parte din Asia și Orientul Mijlociu, Australia și Noua Zeelandă, părți din Africa și America Latină; vezi [acoperirea pe piețe](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) a TomTom. Rutele și timpii de călătorie funcționează oriunde TomTom are hărți. Neacoperite de Traffic API, pe care îl folosește această integrare: Japonia și China. Coreea de Sud este deservită doar printr-un punct de acces coreean separat, pe care integrarea nu îl folosește. |
| **blitzer.de** | Radare și controale, cel mai bine în Germania și în restul Europei, cu radare și mai departe - de exemplu în Dubai. Niciunul în Japonia. |
| **Lufop** | Cele 24 de țări din lista lui: cea mai mare parte a Europei, Regatul Unit, Canada, Australia, Noua Zeelandă, Maroc și Emiratele Arabe Unite. Planul gratuit este destinat Franței, Belgiei și Elveției; un plan plătit le deschide pe celelalte. |

O rută din Japonia își arată deci timpul de călătorie și lungimea, și o listă goală. Araba și ebraica se citesc de la dreapta la stânga, inclusiv pe card.

![Cardul în arabă, citit de la dreapta la stânga: o rută în Dubai cu timpul ei de călătorie, un ambuteiaj de la TomTom, camere de semafor și radare de la blitzer.de și Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Cardul în japoneză: o rută de la Yokohama la gara Tokyo, cu timpul de călătorie și lungimea ei și fără rapoarte, fiindcă Traffic API de la TomTom nu acoperă Japonia](../../../assets/docs/tomtom-card-japan.png)

Cunoști o sursă cu API public pentru o țară pe care acestea trei o lasă goală? Sugestiile sunt binevenite ca [cerere de funcționalitate](https://github.com/somansch/tomtom/issues).
