---
title: "Blueprint: Report Alerts"
description: "Blueprint yang disertakan: pemberitahuan langsung untuk laporan baru dan ringkasan semua yang dilaporkan, tanpa YAML."
---

Sebuah [blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) otomasi siap pakai mencakup kedua hal yang sebenarnya diinginkan orang, tanpa menulis YAML sama sekali. Kolom-kolomnya berbahasa Inggris: Home Assistant tidak menerjemahkan blueprint.

**Blueprint ini disertakan dengan integrasi.** Setelah integrasi disiapkan, blueprint sudah menunggu di **Pengaturan → Otomasi & skenario → Blueprint**, dan **Buat otomasi** adalah satu-satunya yang masih perlu dilakukan. Rilis yang mengubah blueprint membawa versi barunya, selama salinan Anda belum diubah. Salinan yang Anda edit dibiarkan; hapus salinan itu dan mulai ulang untuk mendapatkan yang baru.

## Apa yang dilakukannya

- **Pemberitahuan langsung (Live alerts)** - hanya yang baru. Satu notifikasi per insiden yang baru dilaporkan, begitu insiden itu muncul. Tidak pernah untuk yang sudah dikenal, dan tidak pernah tepat setelah mulai ulang. Jendela waktu membuatnya diam di malam hari.
- **Ringkasan (Digest)** - semua yang saat ini dilaporkan. Satu pesan yang mencantumkan apa yang ada saat ini, terdekat dulu, dibatasi pada panjang yang Anda pilih. Picu pada jam tertentu, saat seseorang meninggalkan zona, dari perubahan status entitas mana pun, atau sesuai permintaan lewat `automation.trigger`.
- **Satu set filter untuk keduanya.** Entri mana, jenis laporan mana, dan penundaan minimum sehingga kemacetan satu menit tidak dikabarkan.
- **Kedekatan (Proximity).** Ukur terhadap zona, orang, atau pelacak perangkat, laporkan hanya yang berada dalam radius di sekelilingnya, dan urutkan ringkasan menurut jarak itu.
- **Notifikasi ke mana saja**: push lewat Companion App, lonceng notifikasi dan helper dasbor, text-to-speech, dan apa pun lainnya dengan editor aksi yang biasa.
- **Teks yang bisa disesuaikan.** `{{ summary }}` memberikan deskripsi satu baris yang sudah jadi; ringkasan melakukan perulangan atas `reports` sendiri.

![Blueprint Report Alerts: bagian untuk apa yang dilaporkan, pemberitahuan langsung, ringkasan, kedekatan, teks notifikasi, push seluler, notifikasi, text-to-speech, dan aksi kustom](../../../assets/docs/tomtom-blueprint.png)

## Mengimpornya secara manual

[![Buka instans Home Assistant Anda dan tampilkan dialog impor blueprint dengan blueprint tertentu yang sudah terisi.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Tombol ini mengimpor blueprint langsung dari GitHub. Dengan integrasi terinstal Anda tidak membutuhkannya: salinannya masuk ke `config/blueprints/automation/somansch/`, muncul untuk kedua kalinya di daftar, dan tidak diperbarui oleh integrasi.
