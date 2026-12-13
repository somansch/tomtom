---
title: "Area dan pelacak perangkat"
description: "Kolom-kolom area dan pelacak perangkat: pusat, radius, jenis laporan, batas, dan interval pembaruan."
---

Area adalah titik pusat ditambah radius; pelacak adalah lingkaran yang sama di sekeliling tempat sebuah perangkat berada. Keduanya disiapkan dengan cara yang sama.

## Area (radius)

| Kolom | Deskripsi |
|---|---|
| **Nama tampilan** | Nama yang dipilih bebas untuk entri ini. Nama ini menjadi nama perangkat entri, dan lewat itu setiap id entitas (`sensor.home_reports`). Nama ini juga menjadi atribut `area` pada setiap entitas. Mengganti namanya nanti aman: entitas dikenali dari entrinya, bukan dari namanya. |
| **Area** | Geser peta ke titik pusat yang Anda inginkan, lalu sesuaikan lingkaran radiusnya. Semua yang ada di dalamnya dilaporkan, sesuai sakelar di bawah **Laporan**. Hingga **50 km** - kotak terbesar yang dijawab TomTom dalam satu permintaan adalah 10.000 km², yaitu persegi dengan sisi 100 km. |
| **Laporan** | Daftar berisi tiga belas, satu per jenis - lihat [Jenis laporan](../kinds/). Semuanya dicentang secara bawaan. |
| **Hanya laporan yang diyakini TomTom** | TomTom menilai setiap laporan `certain`, `probable`, `risk_of`, atau `improbable`: kemacetan yang diukur dari mobil yang bergerak adalah certain, pekerjaan jalan dari dinas jalan probable, laporan tunggal seorang pengemudi risk. Aktif - bawaannya - dua yang pertama dipertahankan. Mati, yang tidak pasti ikut juga. |
| **Kemacetan mulai dari keterlambatan ini** | Kemacetan dilaporkan begitu keterlambatan yang diukur TomTom untuknya mencapai sekian menit. Bawaan **0**: setiap kemacetan, termasuk yang hanya beberapa detik; 5 mempertahankan yang layak dihindari lewat jalan memutar. Kemacetan yang tidak diberi keterlambatan oleh TomTom dihitung tanpa keterlambatan. |
| **Jumlah laporan** | Batas atas jumlah laporan yang dilacak sebagai entitas sekaligus, terdekat dulu. Bawaan 20. Pusat kota punya ratusan penutupan kecil; batas ini menjaga daftar entitas tetap mudah dibaca. |
| **Interval pembaruan** | Menit antara pengambilan data. Bawaan **60**, dan inilah angka yang perlu diperhatikan: setiap pengambilan data adalah satu permintaan ke Incident Details TomTom, yang memberi 2.500 gratis per bulan - lihat [berapa biaya satu pengambilan data](../quota/#berapa-biaya-satu-pengambilan-data). **0** mematikan pengambilan data otomatis; entri lalu hanya disegarkan lewat aksi `tomtom.refresh`. Berapa pun nilainya, entri baru langsung mengambil data sekali, begitu juga setiap entri setelah mulai ulang. |
| **Dianggap baru selama** | Berapa menit sebuah laporan dianggap baru, untuk atribut `new` pada sensor jumlah dan lencana BARU di kartu. Bawaan 60. **0** mematikan penandaan. Juga ada di halaman perangkat entri, sebagai entitas angka. |
| **Hanya jalan ini** | Nomor jalan dipisah koma, `A8, A99, B2`. Hanya laporan yang dicatat TomTom di bawah salah satunya yang dipertahankan - misalnya jalan tol rute harian, tanpa setiap jalan kecil di sepanjangnya. Dibandingkan tanpa melihat huruf besar-kecil atau spasi. Kosong mempertahankan setiap jalan. |
| **Daftar hitam** | Id insiden dipisah koma yang dikecualikan. Aplikasi TomTom sendiri tidak pernah menampilkan id; id itu adalah atribut `id` dari entitas laporan - atau `short_id`, bagian akhirnya setelah tanda hubung terakhir - di detail entitas. |

## Pelacak perangkat (radius)

Lingkaran yang sama seperti pada area, di sekeliling tempat pelacak perangkat berada saat setiap pengambilan data. Hanya pelacak yang saat ini melaporkan koordinat yang ditawarkan: pelacak yang hanya tahu di rumah dan pergi tidak punya posisi untuk dilingkari.

| Kolom | Deskripsi |
|---|---|
| **Pelacak perangkat** | Pelacak yang diikuti. |
| **Radius (meter)** | Seberapa lebar lingkaran pencarian di sekelilingnya, 50 sampai 50.000 m. Bawaan 1000. |

Selebihnya sama dengan formulir area, kolom demi kolom. Pelacak tanpa posisi menggagalkan pengambilan data - entitasnya menjadi tidak tersedia, bukan melaporkan lingkaran di sekeliling tempat yang tidak ada - dan tiga kali pengambilan data yang gagal berturut-turut memunculkan perbaikan yang menyebutkan alasannya.
