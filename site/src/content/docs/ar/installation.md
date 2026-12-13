---
title: "التثبيت"
description: "تثبيت تكامل TomTom عبر Marketplace (HACS) أو يدويًا."
---

يحتاج Home Assistant **2024.12** أو أحدث، و[مفتاح TomTom API](../api-key/) مجانيًا.

## ما الذي تحصل عليه

ثلاثة أشياء في تنزيل واحد:

- **التكامل** نفسه.
- **[بطاقة TomTom](../card/)**. يقدّمها التكامل ويسلّمها إلى كل لوحة تحكم، فلا ملف يُنسخ إلى `www` ولا مورد يُسجَّل.
  بعد التثبيت الأول، حمّل صفحة لوحة التحكم مرة واحدة - فالصفحة المفتوحة أصلًا لا تحوي شيئًا من البطاقة بعد. ومن ذلك الحين يصل التحديث إلى كل صفحة مفتوحة من تلقاء نفسه: بعد إعادة تشغيل Home Assistant تتحقق البطاقة من الإصدار المقدَّم وتأخذ الجديد في مكانها، بلا إعادة تحميل وبلا ذاكرة مؤقتة تُمسح.
- **[مخطط تنبيهات البلاغات (Report Alerts)](../blueprint/)**، ويوضع في `config/blueprints/automation/tomtom/` عند البدء.

## Marketplace (HACS)

الطريقة الموصى بها. TomTom موجود في القائمة الافتراضية لـ Marketplace - المتجر الذي يأتي مع Home Assistant 2026.11، وHACS في الإصدارات الأقدم - فلا مستودع يُضاف:

[![فتح مستودع Marketplace على My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. انقر الزر أعلاه، أو افتح Marketplace (HACS) في Home Assistant وابحث عن «TomTom»
2. انقر **تحميل**

## التثبيت اليدوي

نزّل `tomtom.zip` من [أحدث إصدار](https://github.com/somansch/tomtom/releases/latest) وفكّ ضغطه إلى `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
