---
title: "Ikhtisar"
description: "Apa yang dilakukan integrasi TomTom untuk Home Assistant, untuk siapa, dan mulai cepat."
---

Mengetahui apa yang ada di jalan di depan biasanya berarti membuka aplikasi ponsel. Integrasi ini membawa laporan lalu lintas TomTom ke Home Assistant: kemacetan, jalan dan lajur yang ditutup, pekerjaan jalan, kecelakaan, kendaraan mogok, dan cuaca di jalan - dan, untuk perjalanan harian, berapa lama perjalanannya saat ini. Semuanya bisa berada di dasbor Anda, mengisi notifikasi yang sudah Anda pakai, dan menjawab "apa yang ada di luar sana saat ini" tanpa Anda mencarinya.

Anda mengonfigurasi area atau rute. Area adalah titik pusat ditambah radius. Rute dihitung TomTom dari awal dan tujuan - lagi pada setiap pengambilan data, dengan lalu lintas saat itu. Apa yang dilaporkan TomTom di sana datang sebagai entitas `geo_location`. Entitas itu langsung berfungsi di [kartu peta](https://www.home-assistant.io/dashboards/map/) Home Assistant, masing-masing membawa jaraknya, jalannya, ruas yang dicakupnya, dan apa sebenarnya laporan itu.

Semuanya berasal dari API TomTom sendiri, dengan satu kunci gratis: Traffic Incident Details untuk laporan sebuah area, Routing API untuk rute langsung dan laporan di atasnya, Search API untuk alamat yang dipakai menyiapkan rute, dan ubin Traffic Flow yang ditaruh kartu di atas petanya.

![Kartu TomTom dalam ketiga formatnya pada rute dari Marietta ke Downtown Atlanta: potret dan lanskap dengan waktu tempuh, penundaan lalu lintas, arus lalu lintas di peta dan di sepanjang rute, kecelakaan dan kemacetan di perjalanan, bilah jenis dan tombol Google Maps, serta format minimal satu baris](../../../assets/docs/tomtom-card-overview.png)

Alasan umum memakainya:

- **Diberi tahu begitu sesuatu yang baru muncul.** Notifikasi push, pengumuman suara, atau apa pun yang sudah Anda pakai. [Blueprint](blueprint/) yang disertakan menyiapkannya tanpa YAML sama sekali.
- **Bertanya apa yang ada di luar sana sebelum berangkat.** Satu pesan yang mencantumkan semua yang saat ini dilaporkan - pada jam tertentu, saat Anda meninggalkan rumah, atau sesuai permintaan.
- **Tahu berapa lama perjalanan saat ini.** Rute dari awal ke tujuan dihitung pada setiap pengambilan data dengan lalu lintas saat itu: jalan yang tercepat saat ini, berapa menit lamanya, dan berapa di antaranya penundaan, sebagai sensor dan di kartu - dan laporan tepat di jalan itu. Lihat [Rute](route/).
- **Menaruhnya di dasbor.** [Kartu TomTom](card/) disertakan dengan integrasi: laporan entri sebagai daftar, terdekat dulu, dengan peta di atasnya, ruas jalan yang dicakup setiap laporan digambar di bawah simbolnya, dan waktu tempuh besar di bawah judul. Tidak ada yang harus diunduh dan tidak ada sumber daya yang harus didaftarkan.
- **Melihat bagaimana lalu lintas mengalir.** Peta kartu menaruh arus lalu lintas TomTom di atas jalan, diambil untuk tampilan di layar selama Anda melihatnya - sehingga perjalanan yang dipantau menunjukkan kemacetan yang terbentuk sebelum dilaporkan. Lihat [Arus lalu lintas](card-traffic/).
- **Melihatnya di peta**, dengan satu simbol per jenis laporan, pada satu sumber peta per entri.
- **Memantau perjalanan alih-alih lingkaran.** Biarkan TomTom menghitung rutenya, dan pencarian berjalan di sepanjangnya.
- **Mencetak laporan dalam satu baris.** Setiap entitas membawa `summary` yang sudah jadi, sehingga kartu atau notifikasi memakai satu kolom alih-alih enam.

TomTom mencatat setiap laporan di bawah salah satu dari tiga belas jenis: kemacetan, lajur ditutup, jalan ditutup, pekerjaan jalan, kecelakaan, kendaraan mogok, kondisi berbahaya, kabut, hujan, jalan licin es, angin kencang, banjir - dan apa pun yang tidak bisa dinamainya. Masing-masing adalah sakelar pada entri, sehingga satu entri bisa melaporkan hanya penutupan dan kecelakaan sementara entri lain mengambil semuanya; lihat [Jenis laporan](kinds/).

Satu hal lagi hanya ada di kartu, bukan di entitas: [arus lalu lintas](card-traffic/), jalan-jalan yang diwarnai menurut gerak lalu lintas di atasnya, diambil untuk bagian peta di layar hanya selama ada yang melihatnya.

## Mulai cepat

1. **Instal** lewat [Marketplace (HACS)](installation/#marketplace-hacs) atau [secara manual](installation/#manual).
2. Dapatkan kunci API TomTom gratis - penyiapan entri pertama memberi tahu caranya, dan hanya butuh satu menit: daftar di [developer.tomtom.com](https://developer.tomtom.com/), dan kuncinya sudah menunggu di dasbor. Tanpa metode pembayaran.
3. Buka **Pengaturan → Perangkat & layanan → Tambahkan integrasi** dan cari "TomTom". Tempel kuncinya, atur bawaan yang menjadi titik awal setiap rute baru - atau biarkan apa adanya - lalu selesaikan atau langsung lanjutkan ke entri pertama Anda: beri nama dan pilih mode pencarian ([Menambahkan area, pelacak, atau rute](setup/)).
4. Pilih apa yang dilaporkan: ketiga belas [jenis laporan](kinds/). Semuanya aktif secara bawaan.
5. Taruh di dasbor. **Tambahkan kartu → TomTom** memberi Anda [kartu yang disertakan dengan integrasi](card/). Atau masukkan sumber `tomtom_<entry>` milik entri ke [kartu peta](map-card/).
6. Lebih suka diberi tahu daripada mencari sendiri? Buat otomasi dari [blueprint Report Alerts](blueprint/), yang terinstal bersama integrasi. Tanpa YAML.

Tambahkan integrasinya sendiri hanya sekali. Setiap entri berikutnya ditambahkan dari **Tambahkan entri** milik petak "TomTom" - satu per area atau rute, masing-masing dengan entitasnya sendiri. Kunci diminta sekali dan melayani semuanya.

Itulah seluruh penyiapannya. Halaman-halaman lain membahas setiap opsi lebih mendalam.
