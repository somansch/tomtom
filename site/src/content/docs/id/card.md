---
title: "Kartu TomTom"
description: "Kartu yang disertakan dengan integrasi: menambahkannya, ketiga formatnya, dan apa yang bisa dilakukannya."
---

Kartu milik integrasi itu sendiri. Satu daftar yang menjawab "apa yang ada di jalan saya saat ini", per entri: setiap laporan yang dimiliki TomTom untuknya, terdekat dulu, dengan peta di atasnya yang bisa mencerminkan daftar atau mengendalikannya - dan, pada rute langsung, berapa lama perjalanannya saat ini.

Kartu disertakan dengan integrasi. Tidak ada yang harus diunduh, tidak ada yang harus disalin ke `www`, dan tidak ada yang harus didaftarkan sebagai sumber daya dasbor: kartunya sudah ada, dengan nama **TomTom** di pemilih kartu. Sumber daya yang muncul di **Pengaturan → Dasbor → Sumber Daya** adalah milik integrasi sendiri.

Semua yang digambarnya sudah ada di status milik frontend sendiri: laporan adalah entitas `geo_location`, nama entri dan mode pencariannya berasal dari registri perangkat, waktu "terakhir diperbarui" dan waktu tempuh dari sensor **Laporan** milik entri, dan apa yang masih dianggap baru dari jendela waktu milik entri sendiri. Jarak ditampilkan dalam km atau mil, sesuai [TomTom Pengaturan](../setup/#tomtom-pengaturan) atau sistem satuan Home Assistant Anda, dan angka, waktu, serta tanggal ditulis seperti yang ditentukan profil Anda - format angka, waktu, dan tanggalnya, serta zona waktunya.

Anda bisa mencoba kartu ini, dengan editornya, di [halaman awal](../../#playground) situs ini.

## Menambahkannya

- **Tambahkan kartu → TomTom.** Tanpa entri yang dipilih, kartu menawarkan setiap entri yang dikonfigurasi di dropdown miliknya sendiri.
- **Tab "Berdasarkan entitas" di pemilih kartu.** Pilih laporan, jumlah, atau jendela waktu mana pun dan kartu ditawarkan untuknya, sudah disematkan pada entri pemilik entitas itu.

## Format

`layout`, pengaturan pertama di editor. Gambar ini menunjukkan ketiganya, pada sebuah rute di Atlanta:

![Kartu TomTom dalam ketiga formatnya pada rute dari Marietta ke Downtown Atlanta: potret dan lanskap dengan waktu tempuh, penundaan lalu lintas, arus lalu lintas di peta dan di sepanjang rute, kecelakaan dan kemacetan di perjalanan, bilah jenis dan tombol Google Maps, serta format minimal satu baris](../../../assets/docs/tomtom-card-overview.png)

| Nilai | Apa itu |
|---|---|
| `portrait` | Peta di atas, daftar di bawah. Bawaannya. |
| `landscape` | Peta dan daftar berdampingan. |
| `minimal` | Satu baris berisi hingga empat bagian - semua yang dilaporkan entri, apa yang masih baru di antaranya, berapa waktu yang dimakan kemacetan di antaranya, dan pada rute langsung berapa lama perjalanannya saat ini, diwarnai menurut penundaannya - masing-masing membuka pop-up pada apa yang dihitungnya. |

## Apa yang bisa dilakukannya

- **Memilih entri di kartu**, atau menyematkannya pada satu entri.
- **Menampilkan berapa lama rute langsung saat ini.** Waktu tempuh tampil besar di bawah judul, dan baris di bawahnya mengatakan berapa bagiannya yang merupakan lalu lintas, dalam hijau, kuning, atau merah menurut ambang pilihan Anda.
- **Peta yang menjawab daftar.** Klik pada entri bisa memusatkan peta pada laporan itu.
- **Menggambar rute di peta**, di bawah laporan, dipaskan ke tampilan saat kartu pertama kali menggambarnya; pada entri rute setiap jarak adalah jalan sepanjang rute dari awalnya, sehingga daftar terbaca menurut urutan berkendara.
- **Menggambar ruas jalan yang dicakup setiap laporan**, sebagai pita di bawah simbolnya dalam warna jenisnya: merah tua untuk jalan yang ditutup, bergaris putih di tengahnya; oranye untuk pekerjaan jalan dan lajur yang ditutup; merah untuk kemacetan; amber untuk yang lainnya. Simbol di peta dan simbol di awal baris laporan memakai warna itu juga, sehingga daftar terbaca seperti peta.
- **Simbol dan warna Anda sendiri per jenis laporan**, di bawah **Tata letak → Umum → Jenis laporan** - pada penanda di peta, pita di sepanjang jalan, daftar, dan bilah. Kosong mempertahankan simbol integrasi dan warna di atas.
- **Bilah jenis yang ada di peta**, di antara peta dan daftar, satu simbol per jenis yang ada di peta dengan jumlahnya; satu klik menyembunyikan jenis itu di peta dan daftar, klik kedua mengembalikannya - diingat di browser ini untuk kartu ini.
- **Klik pada laporan membuka halamannya.** **Klik pada peta membuka laporan**, di bawah pengaturan peta, membuat klik pada simbol membuka laporan blitzer.de di peta blitzer.de dan laporan TomTom di perencana rute TomTom, diperbesar ke ruasnya. Lufop tidak punya halaman untuk sebuah radar.
- **Mempertahankan peta saat tidak ada laporan**, dipaskan ke lingkaran yang dicari entri atau ke rutenya.
- **Tema tersendiri untuk peta.** **Tema peta** di bawah **Tata letak → Peta** menggambar peta terang atau gelap apa pun tema dasbornya - misalnya peta terang di dasbor gelap; **Otomatis** mengikuti tema Home Assistant.
- **Membuka entri di Google Maps.** **Tampilkan tombol Google Maps** di bawah **Pengaturan → Umum** menaruh pin Google di kanan atas peta, dan di peta pop-up format minimal. Klik membuka rute dengan awal, perhentian, dan tujuannya di perencana rute Google, dan area atau pelacak di titik tengahnya, di tab baru. Mati secara bawaan.
- **Menampilkan arus lalu lintas.** Pewarnaan jalan milik TomTom sendiri, ditaruh di atas peta selama kartu terlihat. Lihat [Arus lalu lintas](../card-traffic/).
- **Daftar mengikuti peta.** Peta menampilkan setiap laporan entri; daftar, yang berada di bagian peta yang terlihat - geser atau perbesar, dan daftar mengikuti. **Daftar mengikuti peta** di bawah **Konten** mematikannya, dan daftar menampilkan semuanya. Simbol setiap laporan berada tepat di titiknya, begitu juga gelembung kelompok - bukan pada ekor di bawahnya - sehingga letak laporan bisa dibaca dari peta.
- **Merencanakan rute di kartu**, dengan awal, perhentian, dan tujuan, dan menyimpannya sebagai entri. Lihat [Merencanakan rute](../card-planner/).
- **Mengurutkan menurut jarak, terbaru, atau terlama.** **Mengukur jarak dari pusat entri, dari peta, atau dari orang atau zona.**
- **Menandai yang baru**, menurut jendela waktu milik entri sendiri, dengan lencana yang mempersempit kartu ke laporan baru.
- **Mengatakan berapa waktu yang dimakan kemacetan**: lencana merah di samping lencana BARU menjumlahkan penundaan setiap laporan yang memilikinya, dan mempersempit kartu ke laporan itu saat diklik.
- **Melipat daftar yang panjang**, **menyegarkan sesuai permintaan** dengan tombol yang juga mengatakan berapa lama sejak entri terakhir diambil, dan **aksi ketuk pada format minimal**.
- **Mengatakan saat ada yang kurang.** Sebuah baris di atas daftar, dan di atas daftar pop-up, selama pembaruan terakhir entri gagal dan yang ditampilkan adalah keadaan sebelumnya, selama area atau pelacak tanpa laporan TomTom karena permintaan Incident Details habis, dan selama laporan baru sebuah rute datang tanpa detailnya.

![Tombol Google Maps di kanan atas peta sebuah rute dari Elizabeth melewati Newark dan Clifton ke Paterson, New Jersey, dengan tooltip bertuliskan Buka di Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
