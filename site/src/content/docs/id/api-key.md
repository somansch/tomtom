---
title: "Kunci API"
description: "Cara mendapatkan kunci API TomTom gratis, di mana kunci itu disimpan, dan apa yang dilihat TomTom."
---

Semua di sini berasal dari TomTom, yang membutuhkan kunci API. Kuncinya gratis, dan tidak ada metode pembayaran yang harus dimasukkan:

1. Daftar di [developer.tomtom.com](https://developer.tomtom.com/).
2. Segera setelah itu, **API & SDK Keys** di dasbor sudah mencantumkan sebuah kunci, *My First API key*, dengan semua API aktif. Salin kunci itu.
3. Tempelkan di penyiapan entri pertama. Kunci disimpan di penyimpanan privat Home Assistant sendiri, tidak pernah di dalam entri, dan melayani setiap entri instalasi ini. **Konfigurasikan** pada entri **TomTom Pengaturan** menggantinya untuk semuanya.

## Apa yang dilihat TomTom

Hanya hal yang menjadi isi sebuah entri dan tidak ada yang lain: kotak yang dicari area atau pelacak, awal, tujuan, dan titik lewat sebuah rute, serta alamat seperti yang Anda ketik. Posisi rumah Home Assistant Anda tidak pernah dikirim - pemeriksaan kunci menanyakan sebuah titik tetap di Amsterdam, dan alamat dicari tanpa mengutamakan sekitar rumah Anda, jadi untuk jalan yang ada di dua kota, nama kotanya perlu diketik.
