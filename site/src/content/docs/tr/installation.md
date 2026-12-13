---
title: "Kurulum"
description: "TomTom entegrasyonunu Marketplace (HACS) üzerinden veya elle kurma."
---

Home Assistant **2024.12** veya daha yenisi ve ücretsiz bir [TomTom API anahtarı](../api-key/) gerekir.

## Ne elde edersiniz

Tek indirmede üç şey:

- **Entegrasyonun** kendisi.
- **[TomTom kartı](../card/)**. Entegrasyon tarafından sunulur ve her kontrol paneline verilir; bu yüzden `www` içine kopyalanacak bir dosya ve kaydedilecek bir kaynak yoktur.
  İlk kurulumdan sonra kontrol paneli sayfasını bir kez yükleyin - zaten açık olan bir sayfada henüz karttan hiçbir şey yoktur. Bundan sonra bir güncelleme her açık sayfaya kendiliğinden ulaşır: Home Assistant yeniden başladıktan sonra kart hangi sürümün sunulduğunu denetler ve yenisini yerinde devralır; yeniden yükleme ve temizlenecek önbellek yoktur.
- **[Report Alerts taslağı](../blueprint/)**, başlangıçta `config/blueprints/automation/tomtom/` içine konur.

## Marketplace (HACS)

Önerilen yol. TomTom, Marketplace'in varsayılan listesindedir - Home Assistant 2026.11'in birlikte getirdiği mağaza, önceki sürümlerde HACS - bu yüzden eklenecek bir depo yoktur:

[![My Home Assistant üzerinde Marketplace deposunu aç](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Yukarıdaki düğmeye tıklayın ya da Home Assistant'ta Marketplace'i (HACS) açıp "TomTom" arayın
2. **İndir** düğmesine tıklayın

## Elle kurulum

[En son sürümden](https://github.com/somansch/tomtom/releases/latest) `tomtom.zip` dosyasını indirin ve `config/custom_components/tomtom` içine açın:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
