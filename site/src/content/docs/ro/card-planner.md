---
title: "Planificarea unei rute"
description: "Planificatorul de pe card: alegerea locurilor, calcularea rutei cu traficul ei și salvarea ei ca intrare."
---

Cardul calculează o rută pe loc: alege locurile, vezi drumul cu traficul și rapoartele lui și păstrează-l ca intrare dacă merită păstrat.

## Locurile

**+ Rută nouă** de la sfârșitul listei derulante a intrărilor deschide sub ea un planificator: start, câte opriri vrei și destinația. Fiecare este poziția unei entități, o zonă, centrul hărții sau o adresă cu sugestii pe măsură ce scrii - de oriunde, nu doar din țara ta, și niciodată influențate de poziția casei tale. Schimbă capetele între ele, adaugă sau elimină opriri.

![Selectorul de locuri al planificatorului: poziția unei entități, o zonă, centrul hărții sau o adresă](../../../assets/docs/tomtom-card-new-route.png)

## Calculează

**Calculează** desenează ruta momentului de la TomTom cu fluxul ei de trafic - verde unde traficul se mișcă liber, galben, portocaliu sau roșu unde TomTom constată o întârziere, gri unde este închis - într-un contur portocaliu, cu timpul ei de călătorie și întârzierea. Rapoartele de pe ea iau locul celor ale intrării: pe hartă, ca simboluri de-a lungul rutei, și în listă, cu distanța lor de-a lungul ei de la start. Cu blitzer.de sau Lufop pornite, radarele și controalele lor de pe rută se află printre ele, cerute cu tipurile pe care valorile implicite pentru rutele noi le pornesc pentru fiecare sursă.

**Renunță**, sau închiderea planificatorului, aduce înapoi ruta sau cercul intrării și rapoartele ei.

![O rută planificată din Sweetwater până în portul Miami, Florida, desenată cu fluxul ei de trafic într-un contur portocaliu, cu timpul de călătorie, întârzierea, lungimea și două rapoarte, un ambuteiaj și lucrări, gata de salvat ca intrare de tip rută](../../../assets/docs/tomtom-card-new-route-FL.png)

## Salvează ca rută

**Salvează ca rută** face din ea o intrare de tip rută, cu valorile implicite din [TomTom Setări](../setup/#tomtom-setări), iar cardul trece la ea de îndată ce sosește prima ei interogare. Butonul este acolo pentru administratori, cei cărora Home Assistant le permite să creeze o intrare; toți ceilalți primesc ruta și cifrele ei fără el.

În formatul peisaj, planificatorul stă lângă hartă, deasupra listei. Formatul minimal nu are niciunul. Cât costă o previzualizare și o rută salvată este listat la [cât costă o interogare](../quota/#cât-costă-o-interogare).
