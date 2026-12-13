---
title: "Sablon-automatizmus: Report Alerts"
description: "A mellékelt sablon-automatizmus: élő riasztások az új jelentésekről és összefoglaló mindenről, ami jelentve van, YAML nélkül."
---

Egy használatra kész [sablon-automatizmus](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) lefedi mindkét dolgot, amit az emberek valóban szeretnének, egyetlen sor YAML megírása nélkül. A mezői angolul vannak: a Home Assistant nem fordítja le a sablon-automatizmusokat.

**Az integrációval együtt érkezik.** Amint az integráció be van állítva, ott vár a **Beállítások → Automatizmusok és jelenetek → Sablon-automatizmusok** alatt, és már csak az **Automatizmus létrehozása** van hátra. Az a kiadás, amely módosítja a sablon-automatizmust, az új verziót is magával hozza, feltéve, hogy a te példányod változatlan. A szerkesztett példányhoz nem nyúl; az új verzióhoz töröld, és indítsd újra a rendszert.

## Mit csinál

- **Élő riasztások (Live alerts)** - csak az, ami új. Újonnan jelentett incidensenként egy értesítés, abban a pillanatban, amikor megjelenik. Soha nem olyanról, amely már ismert, és soha nem közvetlenül újraindítás után. Egy időablak éjszakára elnémítja.
- **Összefoglaló (Digest)** - minden, ami jelenleg jelentve van. Egyetlen üzenet, amely felsorolja, mi áll fenn éppen most, a legközelebbivel kezdve, az általad választott hosszra korlátozva. Indítható egy adott időpontban, amikor valaki elhagy egy zónát, bármely entitás állapotváltozására, vagy igény szerint az `automation.trigger` segítségével.
- **Egyetlen szűrőkészlet mindkettőhöz.** Mely bejegyzések, mely jelentésfajták, és egy minimális késés, hogy egy egyperces dugó csendben maradjon.
- **Közelség (Proximity).** Mérj egy zónához, személyhez vagy eszközkövetőhöz képest, csak azt jelentsd, ami adott sugáron belül van tőle, és e távolság szerint rendezd az összefoglalót.
- **Értesítés bárhová**: push a Companion Appon keresztül, az értesítési csengő és egy irányítópult-segéd, szövegfelolvasás, és bármi más a szokásos műveletszerkesztővel.
- **Testre szabható szöveg.** A `{{ summary }}` a kész, egysoros leírást adja; az összefoglaló maga megy végig a `reports` listán.

![A Report Alerts sablon-automatizmus: szakaszok arról, mit jelentsen, az élő riasztásokról, az összefoglalóról, a közelségről, az értesítés szövegéről, a mobil push üzenetekről, az értesítésekről, a szövegfelolvasásról és az egyéni műveletekről](../../../assets/docs/tomtom-blueprint.png)

## Importálás kézzel

[![Nyisd meg a Home Assistant-példányodat, és jelenítsd meg a sablon-automatizmus importálási párbeszédablakát egy előre kitöltött sablon-automatizmussal.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

A gomb ehelyett közvetlenül a GitHubról importálja a sablon-automatizmust. Ha az integráció telepítve van, nincs rá szükséged: a példánya a `config/blueprints/automation/somansch/` mappába kerül, másodszor is megjelenik a listában, és az integráció nem tartja naprakészen.
