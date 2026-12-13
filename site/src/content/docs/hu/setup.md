---
title: "Beállítás"
description: "Az integráció hozzáadása, az első bejegyzése, a három keresési mód és a TomTom Beállítások bejegyzés."
---

Menj a **Beállítások → Eszközök és szolgáltatások** menüpontra. Használd a jobb alsó sarokban az **Integráció hozzáadása** gombot, és keress rá: „TomTom”. Első alkalommal ez maga a beállítás: az [API-kulcs](../api-key/), majd az [új útvonalak alapértelmezései](#tomtom-beállítások) - a napok és órák, a visszaút, a jelentésfajták és a választható beállítások, amelyekkel minden útvonal indul, később mind módosítható a **TomTom Beállítások → Konfigurálás** alatt -, végül a választás: **Beállítás befejezése**, vagy **Az első terület, nyomkövető vagy útvonal hozzáadása most**.

Az integrációt csak egyszer kell hozzáadni. Helyek figyeléséhez - például „Otthon” és „Ingázás” is - nyisd meg a „TomTom” csempét, és használd a saját **Bejegyzés hozzáadása** gombját. Területenként vagy útvonalanként egy bejegyzés, mindegyik a saját entitásaival.

## A keresési módok

A bejegyzés elnevezése után válassz keresési módot:

- **Terület (sugár)** - a klasszikus mód: egy középpont és egy sugár köre - lásd: [Terület és eszközkövető](../area/).
- **Eszközkövető (sugár)** - ugyanaz a kör, rögzített pont helyett egy nyomkövető körül - lásd: [Eszközkövető](../area/#eszközkövető-sugár).
- **Útvonal (indulás/cél, élőben a forgalommal)** - az útvonal, amelyet a TomTom egy indulásból, egy célból és választható köztes pontokból számít ki, minden lekérdezéskor újra - lásd: [Útvonal](../route/).

A kulcsot a beállítás során adtad meg, ezért egy bejegyzés sem kéri; a **TomTom Beállítások** bejegyzés **Konfigurálás** gombja cseréli le.

## Egy bejegyzés módosítása

Minden mező módosítható később. Nyisd meg a **Beállítások → Eszközök és szolgáltatások** menüpontot, keresd meg a bejegyzést, és kattints a **Konfigurálás** gombra. A kulcs minden bejegyzéshez egyetlen helyen módosítható: az integráció által magának létrehozott **TomTom Beállítások** bejegyzés **Konfigurálás** gombjával.

## TomTom Beállítások

A **⚙ TomTom Beállítások** egy bejegyzés, amelyet a beállítás magától hoz létre, minden terület és útvonal előtt. A **Konfigurálás** gombja öt dolgot tartalmaz:

- **Az API-kulcs**, minden bejegyzéshez - lásd: [Az API-kulcs](../api-key/).
- **Alapértelmezések az új útvonalakhoz** - a napok és órák, amelyeken egy útvonal naprakészen marad, hogy a visszaút is létrejöjjön-e vele, a jelentésfajták és a választható beállítások, amelyekkel minden új útvonal indul, és az entitás, amelytől a kártyán tervezett útvonal indul.
- **Kvótafigyelmeztetés** - lásd: [Kvóta](../quota/).
- **Adatforrások** - lásd: [Adatforrások](../data-sources/).
- **Távolság mértékegysége** - kilométer vagy mérföld minden bejegyzésre egyszerre, bármiben mér is a Home Assistant többi része: a jelentések távolságai, a `summary`, az események és minden a kártyán. Az alapértelmezés: **A Home Assistant mértékegysége**. A(z) **Útvonal hossza** szenzornak saját mértékegysége van, amely az entitás beállításaiban módosítható.

![Konfigurálás a TomTom Beállítások bejegyzésen: az API-kulcs módosítása, az új útvonalak alapértelmezései, a kvótafigyelmeztetés és az adatforrások](../../../assets/docs/tomtom-config.png)
