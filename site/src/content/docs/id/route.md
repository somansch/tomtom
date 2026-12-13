---
title: "Rute"
description: "Rute yang dihitung TomTom lagi pada setiap pengambilan data, dengan lalu lintas saat itu: kolomnya, sensornya, dan biayanya."
---

Rute yang dihitung TomTom dari awal, tujuan, dan titik lewat opsional - dan dihitung lagi pada setiap pengambilan data, dengan lalu lintas saat itu: jalan yang tercepat saat ini, berapa lama, berapa di antaranya penundaan, dan laporan tepat di jalan itu. Setiap ujungnya berupa zona, titik di peta, atau alamat; alamat dicari lewat geocoder TomTom dan ditampilkan kembali sebelum dipakai.

## Kolom-kolomnya

| Kolom | Deskripsi |
|---|---|
| **Buat juga rute pulang** | Entri kedua, dari tujuan ke awal, dihitung ke arah itu - di jalan tol rute pulang adalah jalur lawan arah, dan kemacetan di satu sisi bukan kemacetan di sisi lain. **Nama rute pulang** menamainya; "Rumah" dan "Kantor", misalnya. Hanya ditawarkan saat rute sedang disiapkan. |
| **Hari rute terus diperbarui**, **Dari**, **Sampai** | Kapan rute mengambil data. Di luar jam-jam itu tidak ada yang diambil - baik rute maupun laporannya - sampai aksi `tomtom.refresh` memintanya. Setiap hari dan waktu yang sama di kedua ujung berarti selalu; rentang yang melewati tengah malam berlanjut ke hari berikutnya. Rute pulang punya jamnya sendiri di formulir yang sama, karena ditempuh pada waktu yang lain. |
| **Ambil detail laporan** | Apakah Incident Details ditanya untuk sisa informasi laporan baru: seluruh ruasnya, di mana mulai dan berakhirnya, nomor jalan, kata-kata TomTom, dan waktunya - satu permintaan per lima laporan baru. Aktif secara bawaan. Mati, rute tidak memakan permintaan Incident Details sama sekali, dan laporannya menampilkan apa yang disebutkan rute itu sendiri: jenis, tempat, dan penundaan. |
| **Menit antara pengambilan detail** | Seberapa sering detail diminta, terlepas dari seberapa sering rutenya diambil. Kosong - bawaannya - berarti pada setiap pengambilan data. Dengan 30, laporan baru langsung tampil seperti yang disebutkan rute dan detailnya menyusul dalam setengah jam: beberapa laporan dalam satu permintaan, dan tidak ada untuk kemacetan yang sementara itu sudah hilang lagi. |

Rute itu sendiri disederhanakan menjadi beberapa ratus titik dan disimpan bersama entri, dan digantikan oleh rute saat itu pada setiap pengambilan data. Saat jalan tercepat menjadi jalan yang lain, entri memicu event `tomtom_route_changed`.

## Apa yang ditambahkan rute

Rute langsung membawa lebih dari sekadar laporannya:

- Tiga sensor lagi: **Waktu tempuh**, **Penundaan lalu lintas**, dan **Panjang rute**, dalam menit dan kilometer, dengan waktu tanpa lalu lintas, waktu yang lazim untuk jam itu, dan saat perhitungannya sebagai atribut.
- **Penundaan** adalah waktu tempuh dikurangi waktu di jalan yang lancar - apa pun yang menghalangi di jalan. `trafficDelayInSeconds` milik TomTom sendiri hanya menghitung kemacetan, dan pekerjaan jalan yang dilalui merayap memakan menit yang tidak dihitungnya.
- Di [kartu](../card/): waktu tempuh besar di bawah judul, baris di bawahnya yang mengatakan berapa bagiannya yang merupakan lalu lintas dalam hijau, kuning, atau merah, dan ruas rute yang diperlambat lalu lintas, diwarnai di sepanjang garis.
- Laporannya sendiri datang bersama setiap rute, tanpa permintaan tambahan: Routing API menyebutkan apa yang dilalui rute - kemacetan, pekerjaan jalan, penutupan, kecelakaan - sebagai bagian-bagiannya, masing-masing dengan id dari TomTom. Untuk yang baru, Incident Details ditanya untuk sisanya - kata-kata TomTom, jalannya, di mana ruasnya mulai dan berakhir, sejak kapan dan sampai kapan - lima laporan dalam satu permintaan, dan jawabannya disimpan, sehingga kemacetan yang berlangsung satu jam diambil detailnya sekali dan bukan pada setiap pengambilan data. Sampai detailnya diambil, laporan menampilkan apa yang dikatakan bagian itu. Hanya laporan yang ditampilkan entri yang diambil detailnya - jenis yang dimatikan, kemacetan di bawah **Kemacetan mulai dari keterlambatan ini**, atau laporan di daftar hitam tidak memakan apa pun - dan **Ambil detail laporan** mematikan pengambilan detail atau merenggangkannya.

## Disarankan untuk perjalanan harian

Satu rute pergi dan rute pulang, masing-masing dengan jamnya sendiri - 06:00 sampai 09:00 pada hari kerja untuk perjalanan ke kantor, 15:00 sampai 19:00 untuk perjalanan pulang - diambil setiap 15 menit. Dalam jam-jam itu setiap pengambilan data adalah satu permintaan Routing, ditambah satu permintaan Incident Details per lima laporan yang baru; di luar itu tidak ada sama sekali.
