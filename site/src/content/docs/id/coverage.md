---
title: "Di seluruh dunia"
description: "Di mana TomTom, blitzer.de, dan Lufop melapor, dan apa yang bisa diharapkan di tempat mereka tidak melapor."
---

Integrasi dan kartunya berbicara dalam 30 bahasa di mana saja. Apa yang mengisi daftar bergantung pada letak area atau rute, karena setiap sumber melapor di negara-negaranya sendiri:

| Sumber | Di mana melapor |
|---|---|
| **TomTom** | Kemacetan, penutupan, pekerjaan jalan, dan kecelakaan di lebih dari 70 negara - sebagian besar Eropa, Amerika Serikat dan Kanada, sebagian besar Asia dan Timur Tengah, Australia dan Selandia Baru, sebagian Afrika dan Amerika Latin; lihat [cakupan pasar](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) TomTom. Rute dan waktu tempuh berfungsi di mana pun TomTom punya peta. Tidak tercakup oleh Traffic API yang dipakai integrasi ini: Jepang dan Tiongkok. Korea Selatan hanya dilayani lewat endpoint Korea terpisah yang tidak dipakai integrasi ini. |
| **blitzer.de** | Kamera kecepatan dan razia, paling kuat di Jerman dan bagian lain Eropa, dengan kamera di tempat yang lebih jauh juga - Dubai, misalnya. Tidak ada di Jepang. |
| **Lufop** | 24 negara dalam daftar negaranya: sebagian besar Eropa, Britania Raya, Kanada, Australia, Selandia Baru, Maroko, dan Uni Emirat Arab. Paket gratisnya ditujukan untuk Prancis, Belgia, dan Swiss; paket berbayar membuka sisanya. |

Karena itu rute di Jepang menampilkan waktu tempuh dan panjangnya, dan daftar yang kosong. Bahasa Arab dan Ibrani dibaca dari kanan ke kiri, termasuk di kartu.

![Kartu dalam bahasa Arab, dibaca dari kanan ke kiri: rute di Dubai dengan waktu tempuhnya, kemacetan dari TomTom, serta kamera lampu merah dan kamera kecepatan dari blitzer.de dan Lufop](../../../assets/docs/tomtom-card-dubai.png)

![Kartu dalam bahasa Jepang: rute dari Yokohama ke Stasiun Tokyo dengan waktu tempuh dan panjangnya, dan tanpa laporan, karena Traffic API TomTom tidak mencakup Jepang](../../../assets/docs/tomtom-card-japan.png)

Tahu sumber dengan API publik untuk negara yang dibiarkan kosong oleh ketiganya? Saran diterima dengan senang hati sebagai [permintaan fitur](https://github.com/somansch/tomtom/issues).
