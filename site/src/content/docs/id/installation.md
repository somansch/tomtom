---
title: "Instalasi"
description: "Menginstal integrasi TomTom lewat Marketplace (HACS) atau secara manual."
---

Membutuhkan Home Assistant **2024.12** atau lebih baru, dan [kunci API TomTom](../api-key/) gratis.

## Apa yang Anda dapatkan

Tiga hal, dalam satu unduhan:

- **Integrasi** itu sendiri.
- **[Kartu TomTom](../card/)**. Disajikan oleh integrasi dan diberikan ke setiap dasbor, jadi tidak ada file yang harus disalin ke `www` dan tidak ada sumber daya yang harus didaftarkan.
  Setelah instalasi pertama, muat ulang halaman dasbor sekali - halaman yang sudah terbuka belum punya kartu itu. Sejak saat itu pembaruan sampai ke setiap halaman yang terbuka dengan sendirinya: setelah Home Assistant dimulai ulang, kartu memeriksa versi mana yang disajikan dan langsung mengambil alih yang baru di tempat, tanpa muat ulang dan tanpa cache yang harus dikosongkan.
- **[Blueprint Report Alerts](../blueprint/)**, ditaruh ke `config/blueprints/automation/tomtom/` saat dimulai.

## Marketplace (HACS)

Cara yang disarankan. TomTom ada di daftar bawaan Marketplace - toko yang disertakan Home Assistant 2026.11, HACS pada versi sebelumnya - jadi tidak ada repositori yang harus ditambahkan:

[![Buka repositori Marketplace di My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Klik tombol di atas, atau buka Marketplace (HACS) di Home Assistant dan cari "TomTom"
2. Klik **Unduh**

## Manual

Unduh `tomtom.zip` dari [rilis terbaru](https://github.com/somansch/tomtom/releases/latest) dan ekstrak ke `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
