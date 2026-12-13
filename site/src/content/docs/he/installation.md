---
title: "התקנה"
description: "התקנת השילוב TomTom דרך ה-Marketplace (HACS) או ידנית."
---

דורש Home Assistant **2024.12** ומעלה, ו[מפתח API של TomTom](../api-key/) חינמי.

## מה מקבלים

שלושה דברים, בהורדה אחת:

- **השילוב** עצמו.
- **[הכרטיס TomTom](../card/)**. השילוב מגיש אותו ומעביר אותו לכל לוח מחוונים, כך שאין קובץ להעתיק אל `www` ואין משאב לרשום.
  אחרי ההתקנה הראשונה, טען פעם אחת את הדף של לוח המחוונים - בדף שכבר פתוח עדיין אין שום דבר מהכרטיס. מכאן ואילך עדכון מגיע לכל דף פתוח מעצמו: אחרי ש-Home Assistant מופעל מחדש, הכרטיס בודק איזו גרסה מוגשת ומחליף לחדשה במקום, בלי טעינה מחדש ובלי מטמון לנקות.
- **[השרטוט Report Alerts](../blueprint/)**, שמונח בהפעלה אל `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

הדרך המומלצת. TomTom נמצא ברשימת ברירת המחדל של ה-Marketplace - החנות ש-Home Assistant 2026.11 מגיע איתה, HACS בגרסאות קודמות - ולכן אין מאגר להוסיף:

[![פתח את מאגר ה-Marketplace ב-My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. לחץ על הכפתור שלמעלה, או פתח את Marketplace (HACS) ב-Home Assistant וחפש "TomTom"
2. לחץ על **הורדה**

## ידנית

הורד את `tomtom.zip` מ[הגרסה האחרונה](https://github.com/somansch/tomtom/releases/latest) וחלץ אותו אל `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
