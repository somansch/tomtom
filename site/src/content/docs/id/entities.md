---
title: "Entitas yang dibuat"
description: "Setiap sensor yang dibuat integrasi, perangkat TomTom Umum, dan setiap atribut sebuah laporan."
---

Setiap entri menghasilkan entitas berikut. Sensor dinamai dalam bahasa Home Assistant Anda:

| Entitas | Contoh ID | Deskripsi |
|---|---|---|
| Sensor jumlah: **Laporan** | `sensor.<entry>_reports` | Berapa laporan yang diberikan entri - yang terdekat, dibatasi pada **Jumlah laporan**; `in_range` mengatakan berapa jumlah semuanya. Atributnya merinci jumlah per jenis, membawa `last_update` dan `new` - dihitung atas laporan yang sama yang diberikan, sehingga cocok dengan lencana kartu - dan merupakan satu-satunya tempat pengaturan entri dan angka rute langsung bisa dibaca: `search_mode`, `new_minutes`, `distance_unit`, dan pada rute langsung `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km`, dan `route_changed`. `incident_details_ok` bernilai false selama entri berjalan tanpa Incident Details - habis di TomTom, atau batas harian tercapai - lihat [saat kuota habis](../quota/#saat-kuota-habis). |
| Satu entitas `geo_location` per laporan | `geo_location.<entry>_road_closed_a8` | Dibuat dan dihapus saat laporan muncul dan hilang. Tidak ada kumpulan entitas yang tetap. Dinamai menurut jenis dan jalannya, atau tempat ruasnya dimulai. |
| Angka: **Baru selama** | `number.<entry>_new_for` | Berapa menit sebuah laporan dianggap baru. Pengaturan yang sama seperti di formulir opsi, ditaruh di tempat sensor yang diaturnya dicantumkan. Mengubahnya adalah satu-satunya perubahan yang **tidak** membangun ulang entri. |
| Tombol: **Segarkan** | `button.<entry>_refresh` | Mengambil data entri saat itu juga, berapa pun intervalnya. Sama dengan aksi `tomtom.refresh`. |
| Sensor diagnostik: **Terakhir diperbarui** | `sensor.<entry>_last_updated` | Kapan entri terakhir kali mengambil laporannya. |
| Sensor jumlah: **Semua kamera kecepatan**, **Kamera kecepatan baru** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Berapa dari laporan yang diberikan berasal dari blitzer.de atau Lufop, dan berapa di antaranya yang dilaporkan dalam jendela "baru" milik entri - laporan yang sama yang dihitung **Laporan** dan ditampilkan kartu, sehingga jumlah baru itu adalah lencana kartu. Jumlah baru menua dengan sendirinya, sekali per menit, di antara pengambilan data. Jumlah per sumber (`blitzer`, `lufop`) dan per jenis sebagai atribut, `in_range` untuk jumlah di luar batas, dan `sources_ok`: false selama blitzer.de atau Lufop tidak menjawab, dan setelah tiga kali pengambilan data seperti itu laporannya hilang dari hitungan sampai sumber itu menjawab. Kamera yang dilaporkan kedua sumber dihitung sekali, di bawah keduanya. |
| Hanya rute langsung: **Waktu tempuh**, **Penundaan lalu lintas**, **Panjang rute** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Berapa lama rute saat ini, berapa di antaranya penundaan, dan berapa panjangnya - lihat [Rute (awal/tujuan)](../route/). |
| Sensor diagnostik: **Permintaan TomTom bulan ini** | `sensor.<entry>_tomtom_requests_this_month` | Setiap permintaan yang dikirim entri ini ke TomTom bulan kalender ini, dengan jumlah per API dan total bulan lalu sebagai atribut. Mulai dari nol setiap bulan. Satu sensor lagi per API di sampingnya, termasuk **blitzer.de bulan ini** setelah sumber itu aktif. |
| Sensor diagnostik: **Incident Details bulan ini**, **Routing bulan ini**, **Geocoding bulan ini**, **Ubin arus bulan ini** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Sama, satu per API yang dibebankan pada entri ini, masing-masing terhadap kuota gratisnya sendiri - ubin arus adalah yang diambil kartu selama menampilkan entri ini. |

## TomTom Umum

Entri **⚙ TomTom Pengaturan** ([Penyiapan](../setup/#tomtom-pengaturan)) membawa perangkat **TomTom Umum** dengan total instalasi: semua entri bersama-sama, ditambah yang bukan milik entri mana pun, pemeriksaan kunci dan ubin arus.

| Entitas | Contoh ID | Deskripsi |
|---|---|---|
| **Semua permintaan bulan ini** | `sensor.tomtom_general_all_requests_this_month` | Setiap permintaan bulan ini, dengan jumlah per API sebagai atribut. |
| Sensor biner **Kuota terancam** | `binary_sensor.tomtom_general_quota_at_risk` | Aktif selama kuota gratis sebuah API diperkirakan habis bulan ini, selama TomTom mengatakan ada yang habis, dan selama batas harian Incident Details tercapai - lihat [Kuota](../quota/). API mana yang terancam, dan perkiraan jumlah setiap API pada akhir bulan, sebagai atribut; `used_up` mencantumkan yang ditolak TomTom, dan `incident_details_day_limit` serta `incident_details_day_limit_reached` membawa batas harian dan apakah hari ini sudah mencapainya. |
| **Incident Details bulan ini**, **Routing bulan ini**, **Geocoding bulan ini**, **Reverse Geocoding bulan ini**, **Pencarian bulan ini**, **Ubin arus bulan ini**, dan dengan sumber yang aktif **blitzer.de bulan ini** dan **Lufop hari ini** | `sensor.tomtom_general_incident_details_this_month`, ... | Satu per API - keenam yang dicantumkan dasbor TomTom sendiri - masing-masing membawa kuota gratisnya sebagai `free_per_month`, dengan `remaining` dan `used_percent` di sampingnya. |

## Perangkat entri

Setiap entri mendapat **perangkat** sendiri, dinamai seperti entrinya. Kolom **model** perangkat mengatakan cara pencariannya: `Radius`, `Tracker`, atau `Route`. Semua entitas sebuah entri, termasuk penanda, berkumpul di bawah satu kartu perangkat itu.

Setiap `last_update` adalah saat entri terakhir *mengambil data*, bukan saat datanya terakhir berubah.

## Atribut sebuah laporan

Entitas `geo_location` setiap laporan membawa:

| Atribut | Deskripsi |
|---|---|
| `state` | Jarak dalam km (atau mil). Dari titik pusat area, dari pelacak, atau - pada rute - jalan sepanjang rute dari awalnya sampai tempat laporan dimulai, sehingga penanda terbaca seperti perjalanannya: yang ini di km 3, yang itu di km 23. |
| `source` | `tomtom_<entry>`, nama tampilan dalam huruf kecil dan bentuk slug. Memungkinkan kartu peta memilih satu entri. |
| `area` | Nama tampilan yang Anda berikan pada entri ini. |
| `type` | Jenisnya, sebagai kunci - lihat [Jenis laporan](../kinds/). |
| `type_name` | Hal yang sama dalam kata, dalam bahasa **server** di **Pengaturan → Sistem → Umum**: "Pekerjaan jalan" pada server berbahasa Indonesia. |
| `summary` | Seluruh laporan dalam satu baris yang mudah dibaca, sehingga kartu mencetak satu kolom alih-alih enam: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Jenisnya, panjang ruasnya, menit yang dimakannya, di mana letaknya, lalu kata-kata TomTom sendiri setelah tanda pisah. Hanya angka yang dikirim TomTom yang muncul. |
| `description` | Kata-kata TomTom sendiri tentang apa yang terjadi, dalam bahasa server bila tersedia: "Lajur ditutup; Lajur kiri ditutup; Badan jalan menyempit menjadi satu lajur; Pekerjaan jalan". |
| `events` | Hal yang sama sebagai daftar, masing-masing dengan `code` event dari TomTom, `description`, dan `category`-nya. |
| `id`, `short_id` | Id insiden dari TomTom, dan bagian akhirnya setelah tanda hubung terakhir - bentuk yang disebutkan bagian-bagian rute langsung, dan dasar pencatatan entitas: bagian sebelumnya menyebut sumber dari mana TomTom mengambil insiden itu dan berbeda antarwilayah. Laporan dari blitzer.de dicatat di bawah id blitzer.de setelah angka awalnya - `94657`, atau `98878-T1` untuk kamera kedua di satu titik - dan laporan dari Lufop di bawah id Lufop. Keduanya bisa dimasukkan ke daftar hitam. |
| `road`, `roads` | Nomor jalan, "A8 / E52", dan sebagai daftar. Kosong pada jalan kota. |
| `from`, `to`, `place` | Di mana ruasnya dimulai dan berakhir, seperti yang dinamai TomTom, dan keduanya dalam satu teks bersama jalannya. |
| `length` | Panjang ruas dalam meter. |
| `delay`, `delay_minutes` | Waktu yang dimakannya: detik seperti yang dikirim TomTom, dan dibulatkan ke atas menjadi menit penuh. Tidak ada bila TomTom tidak memberikannya - pada penutupan jalan, misalnya. Pada rute, penundaan yang diukur di rute saat ini. |
| `speed`, `speed_unit` | Pada laporan sebuah rute, seberapa cepat lalu lintas bergerak melalui ruas itu, dalam satuan kecepatan sistem: km/h, atau mph pada sistem imperial. |
| `magnitude`, `magnitude_name` | Seberapa parah: `minor`, `moderate`, `major`, `indefinite` (penutupan), atau `unknown`, dan kata untuknya. |
| `probability` | `certain`, `probable`, `risk_of`, atau `improbable`. |
| `created`, `created_at` | Kapan TomTom pertama kali melaporkannya - atau, untuk laporan rute yang detailnya belum diambil, kapan entri ini pertama kali melihatnya: `2026-10-16 21:25:30` dalam waktu setempat, dan hal yang sama sebagai ISO 8601. |
| `ends_at` | Kapan TomTom memperkirakan berakhirnya, ISO 8601, bila disebutkan. |
| `polyline` | Ruas jalannya, sebagai polyline berkode Google. [Kartu TomTom](../card/) menggambarnya sebagai pita di sepanjang jalan. |
| `end_latitude`, `end_longitude` | Ujung jauh ruas itu; `latitude` dan `longitude` adalah awalnya. |
| `reports`, `last_report_at` | Berapa pengemudi yang melaporkannya dan kapan yang terakhir, pada laporan komunitas. |
| `provider`, `providers` | Siapa pelapornya - `tomtom`, `blitzer`, atau `lufop` - dan setiap sumber yang mencantumkannya. |
| `speed_limit`, `confirmed_at`, `confirmations` | Pada kamera dari blitzer.de: batasnya dalam km/h, kapan komunitas terakhir mengonfirmasinya, dan seberapa sering. |
| `url` | Tautan ke laporan. Dari blitzer.de: peta blitzer.de dengan laporan terbuka - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Dari TomTom: perencana rute TomTom dipusatkan pada ruasnya dan diperbesar agar pas - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; perencana itu tidak punya halaman untuk satu laporan, jadi ini adalah titiknya, dan laporan tampil di sana saat info lalu lintas perencana aktif. Tidak ada bahasa di dalamnya: perencana memilih bahasa pembacanya. Tidak ada pada laporan dari Lufop. |
| `blitzer_key` | Pada laporan dari blitzer.de: id milik blitzer.de sendiri untuknya, yang disebut tautan petanya. |

`icon` entitas adalah milik jenisnya sendiri - `mdi:car-multiple` untuk kemacetan, `mdi:excavator` untuk pekerjaan jalan - dan itulah yang digambar kartu di penanda dan di awal entri daftar.
