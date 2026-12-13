---
title: "Taslak: Report Alerts"
description: "Birlikte gelen taslak: yeni bildirimler için canlı uyarılar ve bildirilen her şeyin özeti, YAML olmadan."
---

Kullanıma hazır bir otomasyon [taslağı](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml), insanların gerçekten istediği iki şeyi de hiç YAML yazmadan karşılar. Alanları İngilizcedir: Home Assistant taslakları çevirmez.

**Entegrasyonla birlikte gelir.** Entegrasyon kurulduktan sonra **Ayarlar → Otomasyonlar ve sahneler → Taslaklar** altında hazır bekler ve geriye yalnızca **Otomasyon oluşturun** kalır. Taslağı değiştiren bir sürüm, kopyanız değiştirilmemiş olduğu sürece yeni sürümünü de getirir. Düzenlediğiniz bir kopyaya dokunulmaz; yenisini almak için onu silin ve yeniden başlatın.

## Ne yapar

- **Canlı uyarılar (Live alerts)** - yalnızca yeni olanlar. Yeni bildirilen olay başına bir ileti, ortaya çıktığı anda. Zaten bilinen biri için asla, yeniden başlatmadan hemen sonra da asla. Bir zaman aralığı geceleri sessiz tutar.
- **Özet (Digest)** - şu anda bildirilen her şey. Şu anda yolda olanları en yakını başta listeleyen, seçtiğiniz uzunlukla sınırlı tek bir ileti. Günün belirli bir saatinde, biri bir bölgeden ayrıldığında, durumu değişen herhangi bir varlıkla veya istek üzerine `automation.trigger` ile tetikleyin.
- **İkisi için tek filtre takımı.** Hangi girdiler, hangi bildirim türleri ve bir dakikalık bir sıkışıklığın sessiz kalması için en düşük gecikme.
- **Yakınlık (Proximity).** Bir bölgeye, kişiye veya cihaz takipçisine göre ölçün, yalnızca onun belirli bir yarıçapı içindekileri bildirin ve özeti bu mesafeye göre sıralayın.
- **Her yere haber verin**: Companion App ile anlık bildirim, bildirim zili ve bir kontrol paneli yardımcısı, metinden sese ve normal eylem düzenleyicisiyle başka her şey.
- **Özelleştirilebilir metin.** `{{ summary }}` hazır tek satırlık açıklamayı verir; özet `reports` üzerinde kendisi döner.

![Report Alerts taslağı: neyin bildirileceği, canlı uyarılar, özet, yakınlık, ileti metni, mobil anlık bildirim, bildirimler, metinden sese ve özel eylemler için bölümler](../../../assets/docs/tomtom-blueprint.png)

## Elle içe aktarma

[![Home Assistant örneğinizi açın ve belirli bir taslak önceden doldurulmuş olarak taslak içe aktarma penceresini gösterin.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Bu düğme, taslağı bunun yerine doğrudan GitHub'dan içe aktarır. Entegrasyon kuruluyken buna ihtiyacınız yoktur: kopyası `config/blueprints/automation/somansch/` içine düşer, listede ikinci kez görünür ve entegrasyon tarafından güncel tutulmaz.
