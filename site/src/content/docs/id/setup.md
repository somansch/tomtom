---
title: "Penyiapan"
description: "Menambahkan integrasi, entri pertamanya, ketiga mode pencarian, dan entri TomTom Pengaturan."
---

Buka **Pengaturan → Perangkat & layanan**. Gunakan **Tambahkan integrasi** di kanan bawah dan cari "TomTom". Pada kali pertama, itulah penyiapannya sendiri: [kunci API](../api-key/), lalu [bawaan untuk rute baru](#tomtom-pengaturan) - hari dan jam, rute pulang, jenis laporan, dan pengaturan opsional yang menjadi titik awal setiap rute, semuanya bisa diubah nanti di **TomTom Pengaturan → Konfigurasikan** - lalu pilihannya: **Selesaikan penyiapan**, atau **Tambahkan area, pelacak atau rute pertama sekarang**.

Integrasi hanya ditambahkan sekali. Untuk memantau beberapa tempat - misalnya "Rumah" dan "Kantor" - buka petak "TomTom" dan gunakan **Tambahkan entri** miliknya. Satu entri per area atau rute, masing-masing dengan entitasnya sendiri.

## Mode pencarian

Setelah memberi nama entri, pilih mode pencarian:

- **Area (radius)** - mode klasik: satu titik pusat ditambah lingkaran radius - lihat [Area dan pelacak perangkat](../area/).
- **Pelacak perangkat (radius)** - lingkaran yang sama, di sekeliling pelacak alih-alih titik tetap - lihat [Pelacak perangkat](../area/#pelacak-perangkat-radius).
- **Rute (awal/tujuan, langsung mengikuti lalu lintas)** - rute yang dihitung TomTom dari awal, tujuan, dan titik lewat opsional, lagi pada setiap pengambilan data - lihat [Rute](../route/).

Kunci sudah diberikan saat penyiapan, jadi tidak ada entri yang memintanya; **Konfigurasikan** pada entri **TomTom Pengaturan** menggantinya.

## Mengubah entri

Setiap kolom bisa diubah nanti. Buka **Pengaturan → Perangkat & layanan**, temukan entrinya, dan klik **Konfigurasikan**. Kunci diubah di satu tempat untuk semua entri: **Konfigurasikan** pada entri **TomTom Pengaturan** yang dibuat integrasi untuk dirinya sendiri.

## TomTom Pengaturan

**⚙ TomTom Pengaturan** adalah entri yang dibuat penyiapan dengan sendirinya, sebelum area atau rute mana pun. **Konfigurasikan** miliknya berisi lima hal:

- **Kunci API**, untuk semua entri - lihat [Kunci API](../api-key/).
- **Bawaan untuk rute baru** - hari dan jam saat rute terus diperbarui, apakah rute pulang dibuat bersamanya, jenis laporan dan pengaturan opsional yang menjadi titik awal setiap rute baru, dan entitas tempat rute yang direncanakan di kartu dimulai.
- **Peringatan kuota** - lihat [Kuota](../quota/).
- **Sumber data** - lihat [Sumber data](../data-sources/).
- **Satuan jarak** - kilometer atau mil untuk semua entri sekaligus, apa pun satuan yang dipakai bagian lain Home Assistant: jarak laporan, `summary`-nya, peristiwa, dan semua yang ada di kartu. **Satuan Home Assistant** adalah bawaannya. Sensor **Panjang rute** punya satuannya sendiri, yang diubah di pengaturan entitas.

![Konfigurasikan pada entri TomTom Pengaturan: ubah kunci API, bawaan untuk rute baru, peringatan kuota, dan sumber data](../../../assets/docs/tomtom-config.png)
