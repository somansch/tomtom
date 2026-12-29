---
title: "Sumber data"
description: "blitzer.de dan Lufop sebagai sumber lain di samping TomTom: apa yang ditambahkannya, seberapa sering ditanya, dan batasnya."
---

TomTom adalah satu-satunya sumber yang dimiliki setiap entri. Sumber lain diaktifkan untuk semua entri sekaligus di **⚙ TomTom Pengaturan → Konfigurasikan → Sumber data**, dan setiap entri tetap memilih jenisnya sendiri. Sebuah sumber hanya menambahkan apa yang tidak dimiliki TomTom, dengan jenisnya sendiri: tidak ada yang diambil darinya yang juga dilaporkan TomTom, sehingga tidak ada laporan yang muncul dua kali di daftar.

## blitzer.de

Kamera kecepatan dan razia lalu lintas, tetap dan bergerak, di Jerman dan negara tetangganya. Tanpa kunci, tanpa akun. Semuanya datang dalam tujuh jenis menurut apa yang diukur - kamera kecepatan tetap, yang bergerak, trailer, kamera lampu merah, kontrol kecepatan ruas, pemeriksaan jarak, razia polisi - masing-masing dengan simbolnya sendiri, semuanya digambar merah.

Jenis kedelapan membawa laporan lalu lintas polisi, yang diteruskan blitzer.de: buletin tertulis dalam bahasa Jerman pada satu titik - "A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn" - di `description`, dengan jalan dan kota sebagai tempatnya, di bawah megafon dengan merah yang sama.

Sebuah laporan dinamai menurut apa tepatnya laporan itu (kamera lampu merah dan kecepatan, kamera di terowongan, pemeriksaan alkohol) dengan batasnya sesudahnya - `speed_limit` sebagai atribut - lalu jalan dan kota, lalu catatan blitzer.de sendiri tentangnya di `description` bila ada. Kamera bergerak atau razia membawa konfirmasi komunitas: kapan yang terakhir, `confirmed_at`, dan berapa banyak, `confirmations` - kartu menampilkan keduanya, jumlahnya sebagai hingga tiga bintang. Pemeriksaan berat dan tinggi tidak ditanyakan.

Setiap laporan mengatakan siapa pelapornya di `provider` - `tomtom`, `blitzer`, atau `lufop` - dan kartu bisa menampilkan logo sumbernya di bawah simbolnya: **Logo penyedia** di bawah **Pengaturan → Daftar**.

### Seberapa sering ditanya

Pada area, sumber ini ditanya sekali per pengambilan data - dan di mana jawabannya datang berkelompok, yang terjadi di kota dengan lebih dari beberapa ratus penanda, setiap kelompok ditanyakan lagi dalam kotak yang lebih kecil: lingkaran 10 km di atas München menghasilkan sekitar 30 permintaan per pengambilan data. Di sepanjang rute langsung, sumber ini ditanya kotak demi kotak, berjarak 6 km, paling banyak 40 kotak per pengambilan data, dan hanya yang berada dalam 60 m dari garis rute yang dipertahankan - jalan dan tepinya, toleransi yang sama yang dipakai integrasi Blitzer untuk rute yang dihitung TomTom.

blitzer.de diketahui pernah memblokir alamat yang terlalu sering menanyainya, jadi satu jam antara pengambilan data adalah laju yang wajar untuk entri dengan sumber ini aktif. Setiap permintaan dihitung di sensor **blitzer.de bulan ini** milik entri dan total instalasi; tidak ada kuota gratis sebagai pembandingnya. Pengambilan data blitzer.de yang gagal tidak merugikan pengambilan data TomTom: laporan yang terakhir dibawanya tetap ada sampai sumber itu menjawab lagi, dan log mengatakannya sekali.

Sepatah kata tentang asalnya: blitzer.de belum menerbitkan API. Integrasi membaca apa yang dibaca peta situs itu sendiri, seperti yang dilakukan integrasi Blitzer selama bertahun-tahun - yang bisa berubah atau ditutup sesuai kebijakan blitzer.de, dan itulah sebabnya sumber ini mati sampai Anda mengaktifkannya.

## Lufop

Kamera kecepatan, tetap, bergerak (termasuk unit di pekerjaan jalan), dan lampu merah, serta kontrol kecepatan ruas, dari basis data radar di [lufop.net](https://lufop.net): API terdokumentasi dengan kunci pribadi gratis dari [api.lufop.net](https://api.lufop.net/), dimasukkan di **Sumber data** bersama satu negara yang ditanyakan setiap entri - sebuah permintaan terbatas pada satu negara, dan paket gratis menjawab untuk Prancis, Belgia, dan Swiss, 200 permintaan per hari, 10 per menit, dan 200 radar per permintaan. Dengan kunci yang tersimpan, daftar menawarkan negara yang diizinkan paketnya.

Integrasi menjaga setiap permintaan instalasi setidaknya 6,5 s dari yang terakhir dan menanyakan rute dalam lingkaran 5 km setiap 8 km, paling banyak 12 per pengambilan data, jadi rute yang panjang dan interval yang pendek adalah hal yang perlu diperhatikan terhadap 200 permintaan per hari.

Radar datang dalam empat jenis yang bisa dibedakan Lufop; `provider` berisi `lufop`. Kamera yang dicantumkan blitzer.de maupun Lufop - jenis yang sama dalam jarak 40 m - menjadi satu laporan, milik blitzer.de dengan catatan dan konfirmasinya, dan `providers` menyebut keduanya.

### Hari Lufop

Paket Lufop menghitung per hari, dari tengah malam sampai tengah malam UTC, jadi permintaannya dihitung menurut hari yang sama juga: **Lufop hari ini** per entri dan untuk instalasi, dengan 200 milik paket dan sisanya sebagai atribut, dan peringatan kuota mengatakannya - sebagai perbaikan dan pada sensor **Kuota terancam** - begitu hitungan hari ini mencapai porsi yang diatur di bagian **Lufop** pada peringatan kuota - 80 % kecuali diubah, dengan sakelarnya sendiri.

Yang berlaku di sana adalah angka Lufop sendiri: setiap seperempat jam integrasi menanyakan dokumen kunci Lufop (panggilan yang tidak memakan kuota) berapa permintaan yang sudah dipakai kunci hari ini dan berapa yang diizinkan paketnya - Lufop juga menghitung apa pun lainnya yang memakai kunci itu, dan batas paket berbayar menggantikan 200 yang gratis. Sensor membawa sisanya sebagai `lufop_remaining_today` dan paketnya sebagai `lufop_plan`.

Begitu jatah hari itu habis, perbaikan mengatakannya dengan kata-katanya sendiri: Lufop menolak setiap permintaan sampai tengah malam UTC, dan perbaikan memberikan waktu itu dalam waktu setempat.

![Kartu dalam bahasa Jerman pada rute menuju Berlin: rute dengan arus lalu lintasnya, bilah jenis di samping peta, penutupan lajur dari TomTom dengan deskripsinya, dan kamera kecepatan bergerak dari blitzer.de yang dikonfirmasi komunitas dengan tiga bintang](../../../assets/docs/tomtom-card-berlin.png)
