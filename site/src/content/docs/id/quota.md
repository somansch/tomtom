---
title: "Kuota"
description: "Berapa biaya setiap pengambilan data, cara integrasi menghitung, kapan memberi peringatan, dan apa yang terjadi setelah kuota habis."
---

Paket gratis TomTom adalah sejumlah permintaan per API per bulan. Integrasi menghitung setiap permintaan yang dikirimnya, memberi peringatan sebelum permintaan sebulan habis, bisa membatasi pemakaian sehari, dan menjaga setiap entri tetap berjalan saat sebuah API tidak punya sisa lagi.

## Berapa biaya satu pengambilan data

| API | Dipakai untuk | Gratis per bulan |
|---|---|---|
| Traffic Incident Details | laporan sebuah area atau pelacak: satu permintaan per pengambilan data, satu lagi per 10.000 km² area pencarian. Pada rute, satu per lima laporan baru, ditanyakan sekali | **2.500** |
| Routing | rute langsung dan laporan di atasnya: satu permintaan per pengambilan data dalam jam-jamnya; di perencana kartu, satu untuk pratinjau dan satu saat disimpan (dua dengan rute pulang) | 20.000 |
| Search (Geocoding) | alamat yang dipakai menyiapkan rute; satu pencarian yang memeriksa kunci | 20.000 |
| Search API | saran selagi alamat diketik di perencana kartu: satu permintaan per jeda (mulai tiga huruf) | **2.500** |
| Traffic Flow raster tiles | arus di peta kartu: beberapa per tampilan, diambil lagi dengan setiap pengambilan data entri selama ada yang melihat | 200.000 |

2.500 milik Incident Details adalah yang perlu direncanakan: itu sekitar tiga kali pengambilan data per jam untuk semua entri instalasi. Dengan satu jam bawaan, sebuah area memakai sekitar 720 per bulan; rute langsung hanya sebanyak biaya laporan barunya, karena laporannya sendiri datang bersama permintaan Routing. Setiap formulir mengatakan berapa biaya entrinya. Apa yang ditagih TomTom di luar paket gratis ada di [halaman harga](https://developer.tomtom.com/pricing) miliknya.

Yang menjaga hitungan tetap rendah:

- **Interval pembaruan yang lebih panjang** pada area atau pelacak: setiap pengambilan data adalah satu permintaan Incident Details. Dengan **0** entri hanya diambil saat aksi `tomtom.refresh` memintanya.
- **Hari dan jam pada rute**: di luar itu tidak ada yang diambil.
- **Ambil detail laporan** mati pada rute, atau **Menit antara pengambilan detail** di bawahnya - lihat [Rute (awal/tujuan)](../route/).
- **Arus lalu lintas di lebih sedikit kartu**: ubinnya punya kuota sendiri.

## Menghitung pemakaian

Setiap entri membawa sensor **Permintaan TomTom bulan ini**, dengan jumlah per API sebagai atribut, dan satu sensor per API di sampingnya. Perangkat **TomTom Umum** punya hal yang sama untuk semua entri bersama-sama, sehingga pemakaian bulan ini ada di halaman perangkat dan di riwayat - lihat [Entitas yang dibuat](../entities/). Yang dihitung adalah apa yang diminta integrasi ini: kunci yang juga dipakai di tempat lain punya angka lebih tinggi di TomTom.

![Sensor diagnostik TomTom Umum: semua permintaan bulan ini, satu penghitung per API dengan blitzer.de dan ubin arus, Lufop hari ini, dan Kuota terancam yang bertuliskan OK](../../../assets/docs/tomtom-quota-check.png)

## Peringatan sebelum kuota bulanan habis

Mulai hari kedelapan setiap bulan, jumlah setiap API diproyeksikan ke akhir bulan dengan laju sejauh ini, dengan panjang bulan itu sendiri. Peringatan datang dalam dua tahap, masing-masing sebagai perbaikan di **Pengaturan → Sistem → Perbaikan** yang menyebutkan API dan angkanya - "14200 dari 20000 permintaan Routing gratis setelah 18 hari; dengan laju ini sekitar 24500 pada akhir bulan":

| Tahap | Kapan | Perbaikan |
|---|---|---|
| Pertama | Proyeksi mencapai suatu porsi dari kuota gratis - 80 % kecuali diatur lain. | **Permintaan Routing bulan ini menipis** |
| Kedua | Proyeksi mencapai seluruh kuota gratis. | **Kuota Routing tidak akan cukup untuk bulan ini** |

Keduanya hilang dengan sendirinya begitu lajunya turun, dan dengan bulan yang baru. Sensor **Kuota terancam** pada TomTom Umum aktif selama keduanya, untuk otomasi yang meneruskannya, dan proyeksinya ada di setiap sensor per API sebagai `projected_month`.

## Batas harian Incident Details

Peringatan tidak menghentikan apa pun; batas harian melakukannya. **Permintaan Incident Details per hari, paling banyak** menghitung semua entri bersama-sama dari tengah malam sampai tengah malam UTC. Begitu tercapai, tidak ada permintaan Incident Details yang dikirim sampai hari berikutnya - dengan akibat yang sama seperti [kuota yang habis](#saat-kuota-habis) - dan perbaikan **Permintaan Incident Details hari ini sudah terpakai** menyebutkan jumlahnya, batasnya, dan waktu berakhirnya dalam zona waktu Anda. **Kuota terancam** aktif selama itu.

**80** kecuali diatur lain, yang membuat 2.500 cukup untuk sebulan; **0** berarti tanpa batas. Satu area yang diambil setiap 15 menit berarti 96 per hari: perpanjang intervalnya, atau naikkan angkanya.

## Saat kuota habis

TomTom menghitung per API, dan menjawab API yang tidak punya permintaan lagi dengan *insufficient funds* sementara yang lain tetap menjawab. Itu bukan kunci yang ditolak: integrasi memunculkan perbaikan **Permintaan Incident Details di TomTom sudah habis**, dengan API dan jumlah bulan ini, dan setiap entri tetap berjalan dengan apa yang masih didapatnya.

| Entri | Tanpa Incident Details |
|---|---|
| Area, pelacak | Tidak ada laporan TomTom. Kamera kecepatan dari sumber lain dan arus lalu lintas tetap ada. |
| Rute | Rute, waktu tempuh, dan laporannya tetap ada. Laporan baru datang seperti yang disebutkan rute itu sendiri - jenis, tempat, dan penundaan - tanpa seluruh ruasnya, nomor jalan, kata-kata TomTom, dan waktunya. |

- Sensor **Laporan** milik entri berisi `incident_details_ok: false` selama itu, dan [kartu](../card/) mengatakannya di atas daftarnya.
- API ditanya lagi dengan permintaan berikutnya yang ada untuknya, paling cepat satu jam setelah penolakan. Perbaikan hilang dengan jawaban pertama, dan laporan yang kembali bersamanya tidak diumumkan sebagai baru.
- Tanpa Routing sebuah rute tidak bisa dihitung: pengambilan datanya gagal - lihat [saat permintaan gagal](#saat-permintaan-gagal).

![Kartu pada rute dari Marietta ke Downtown Atlanta dengan waktu tempuhnya, petanya, dan laporan pekerjaan jalan, dan di atas daftar ada baris: Laporan baru datang tanpa detail: permintaan Incident Details habis untuk saat ini](../../../assets/docs/tomtom-card-quota-reached.png)

## Pengaturan kuota

**TomTom Pengaturan → Konfigurasikan → Peringatan kuota** punya dua bagian, keduanya terlipat sampai dibuka:

| Bagian | Kolom | Bawaan | Apa yang dilakukannya |
|---|---|---|---|
| **TomTom** | **Peringatkan saat permintaan bulan ini menipis atau tidak akan cukup** | aktif | Kedua tahap [peringatan bulanan](#peringatan-sebelum-kuota-bulanan-habis). |
| **TomTom** | **Peringatkan mulai dari bagian permintaan bulan ini** | 80 % | Di mana tahap pertama dimulai; pada 100 % kedua tahap menjadi satu. Instalasi dari sebelum 1.1.0 mempertahankan 100 % yang dimilikinya. |
| **TomTom** | **Permintaan Incident Details per hari, paling banyak** | 80 | [Batas harian](#batas-harian-incident-details); 0 berarti tanpa batas. |
| **Lufop** | **Peringatkan saat permintaan hari ini menipis atau habis** | aktif | Hal yang sama untuk hari Lufop - lihat [Sumber data](../data-sources/). |
| **Lufop** | **Peringatkan mulai porsi ini dari permintaan harian** | 80 % | Di mana tahap pertama Lufop dimulai; yang kedua datang saat permintaan hari itu terpakai semua. |

Sakelar itu untuk peringatannya. Kuota yang disebut TomTom habis dan batas harian yang tercapai dilaporkan apa pun posisi sakelarnya.

## Saat permintaan gagal

Permintaan yang ditolak TomTom menggagalkan pengambilan data bila entri tidak bisa berjalan tanpanya - kunci yang berhenti berfungsi, atau rute tanpa sisa permintaan Routing. Tiga kali pengambilan data yang gagal berturut-turut memunculkan perbaikan di **Pengaturan → Sistem → Perbaikan** yang menyebutkan alasannya.

TomTom juga membatasi kunci gratis pada lima permintaan per detik, untuk semua API. Integrasi menahan setiap permintaan instalasi di belakang satu gerbang, empat per detik dan paling banyak empat berjalan sekaligus, sehingga mulai ulang yang menjalankan semua entri bersamaan tetap berada dalam batas itu.
