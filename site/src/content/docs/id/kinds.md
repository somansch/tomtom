---
title: "Jenis laporan"
description: "Tiga belas jenis yang dipakai TomTom untuk mencatat laporan, dan delapan yang ditambahkan sumber lain."
---

TomTom mencatat setiap laporan di bawah satu kategori. Ketiga belas kategori yang dimilikinya, dan kunci masing-masing:

| Kunci | Nama |
|---|---|
| `jam` | Kemacetan |
| `lane_closed` | Lajur ditutup |
| `road_closed` | Jalan ditutup |
| `road_works` | Pekerjaan jalan |
| `accident` | Kecelakaan |
| `broken_down_vehicle` | Kendaraan mogok |
| `dangerous_conditions` | Kondisi berbahaya |
| `fog` | Kabut |
| `rain` | Hujan |
| `ice` | Jalan licin es |
| `wind` | Angin kencang |
| `flooding` | Banjir |
| `unknown` | Tidak diketahui |

Kunci inilah yang dibawa atribut `type`, dan yang dipakai blueprint serta event untuk menyaring. Di samping kategorinya, setiap laporan membawa kata-kata TomTom sendiri tentangnya - `description`, "Lajur ditutup; Lajur kiri ditutup; Pekerjaan jalan" - yang sering kali lebih lengkap daripada kategorinya.

Semua jenis milik TomTom berasal dari permintaan yang sama: mencentang lebih sedikit jenis tidak menghemat apa pun, hanya membuatnya tidak disertakan. Kedelapan jenis kamera, razia, dan laporan polisi berasal dari sumber lain - kedelapannya dari blitzer.de, empat di antaranya dari Lufop - dan tetap kosong sampai sebuah sumber diaktifkan; lihat [Sumber data](../data-sources/).

| Kunci | Nama |
|---|---|
| `camera_fixed` | Kamera kecepatan tetap - hanya dari [blitzer.de dan Lufop](../data-sources/), sebagai bagian tersendiri di bawah daftar dengan satu sakelar per sumber |
| `camera_mobile` | Kamera kecepatan bergerak - hanya dari [blitzer.de dan Lufop](../data-sources/), sebagai bagian tersendiri di bawah daftar dengan satu sakelar per sumber |
| `camera_trailer` | Trailer kamera kecepatan - hanya dari [blitzer.de](../data-sources/) |
| `camera_redlight` | Kamera lampu merah - hanya dari [blitzer.de dan Lufop](../data-sources/), sebagai bagian tersendiri di bawah daftar dengan satu sakelar per sumber |
| `camera_section` | Kontrol kecepatan ruas - hanya dari [blitzer.de dan Lufop](../data-sources/), sebagai bagian tersendiri di bawah daftar dengan satu sakelar per sumber |
| `check_distance` | Pemeriksaan jarak - hanya dari [blitzer.de](../data-sources/) |
| `check_police` | Razia polisi - hanya dari [blitzer.de](../data-sources/) |
| `police_report` | Laporan polisi - buletin pusat kendali lalu lintas, hanya dari [blitzer.de](../data-sources/) |
