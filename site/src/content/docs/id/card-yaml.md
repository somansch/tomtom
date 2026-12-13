---
title: "YAML"
description: "Kartu dalam YAML: dua contoh yang berfungsi, dan opsi yang menentukan apa kartu itu."
---

Seluruh isi kartu yang berfungsi:

```yaml
type: custom:tomtom-card
```

Satu yang disematkan pada sebuah entri, minimal, dengan arus lalu lintas aktif di pop-up-nya:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Opsi-opsinya

Opsi yang menentukan *apa* kartu itu, bukan bagaimana kartu digambar:

| Opsi | Bawaan | Apa yang dilakukannya |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape`, atau `minimal`. |
| `areas` | *(semua)* | Id perangkat dari entri yang ditampilkan. Kosong berarti setiap entri yang dikonfigurasi. |
| `title` | *(bawaan yang diterjemahkan)* | Judul kartu itu sendiri. |
| `sort` | `distance` | `distance`, `newest`, atau `oldest`. |
| `reference_mode` / `reference` | `area` / - | Titik asal pengukuran jarak: `area`, `map`, atau `entity`, dan entitasnya. Pada rute, setiap jarak adalah jalan sepanjang rute dari awalnya, apa pun isi opsi ini. `map` adalah pusat peta milik kartu; format minimal tidak punya dan mengukur dari entri. |
| `only_new` | `false` | Hanya tampilkan yang masih baru. |
| `show_max` / `max` | `false` / `5` | Batasi berapa laporan yang dicantumkan. |
| `collapse_list` / `collapse_after` | `false` / `3` | Lipat daftar setelah sekian entri. Hanya potret. |
| `show_map` / `show_list` | `true` / `true` | Dua bagian kartu, dan pop-up pada format minimal. |
| `map_theme` | `auto` | Terang atau gelap, hanya untuk peta: `auto` mengikuti tema Home Assistant, `light` dan `dark` menetapkannya - untuk dasbor gelap dengan peta terang. Peta pop-up juga. |
| `map_aspect_ratio` | `16:9` | Bentuk peta. |
| `map_always` | `true` | Pertahankan peta saat tidak ada laporan, dipaskan ke lingkaran atau rute. |
| `map_scale` | `true` | Bilah skala di sudut kiri bawah peta. |
| `map_google` | `false` | Tombol di kanan atas peta yang membuka entri di Google Maps: rute dengan awal, perhentian, dan tujuannya di perencana rute, area atau pelacak di titik tengahnya. |
| `map_route` | `true` | Gambar rute dari entri rute di peta. `route_color` dan `route_width` mengatur tampilannya. Pada rute langsung warnanya adalah tepi garis; di dalamnya digambar arus lalu lintas - hijau di mana lalu lintas bergerak bebas, kuning, oranye, atau merah di mana TomTom menilai ada penundaan, abu-abu di mana ditutup. |
| `map_lines` | `true` | Gambar ruas jalan setiap laporan sebagai pita di peta. |
| `map_traffic` | `true` | Taruh arus lalu lintas TomTom di atas peta - lihat [Arus lalu lintas](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Pewarnaan arus - `relative0`, `relative`, `absolute`, atau `relative-delay` - dan seberapa pekat digambar, dalam persen. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Kumpulkan laporan berdekatan menjadi kelompok saat diperkecil, dan bagaimana kelompok digambar mulai Home Assistant 2026.10. |
| `center_on_click` | `true` | Klik pada entri memusatkan peta padanya. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Bilah di antara peta dan daftar - di bawah peta, atau di sampingnya pada format lanskap - dengan satu simbol per jenis laporan yang ada di peta, dan berapa banyak. Satu klik menyembunyikan jenis itu di peta dan daftar, klik kedua mengembalikannya. Yang disembunyikan diingat di browser ini untuk kartu ini, dan tidak ada yang disaring selama bilah mati. |
| `kind_<kind>_icon`, `kind_<kind>_color` | kosong | Simbol dan warna milik kartu sendiri untuk satu jenis - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - pada penanda di peta, pita di sepanjang jalan, daftar, dan bilah. Di editor di bawah **Tata letak → Umum → Jenis laporan**, untuk setiap jenis yang bisa dilaporkan TomTom dan sumber yang aktif. Kosong mempertahankan simbol integrasi dan warna kartu. |
| `map_open_link` | `false` | Klik pada simbol laporan membuka `url`-nya di tab baru - peta blitzer.de untuk laporan dari blitzer.de, perencana rute TomTom pada titiknya untuk laporan dari TomTom. Laporan Lufop tidak punya, jadi klik padanya melakukan hal yang sama seperti sebelumnya. Dengan opsi ini aktif dan Lufop tidak diaktifkan, setiap laporan punya halaman: editor lalu menampilkan **Klik peta menyorot entri** mati dan abu-abu, dan mempertahankan yang tersimpan untuknya. |
| `show_area_picker` | `true` | Dropdown entri. Tidak pada format minimal, yang tidak punya kepala kartu. |
| `show_planner` | `true` | **+ Rute baru** di ujung dropdown, dan perencana yang dibukanya. Tidak pada format minimal. |
| `follow_map` | `true` | Daftar mengikuti peta: daftar mencantumkan laporan di bagian peta yang terlihat, dan peta tetap menampilkan semuanya. Tidak pada format minimal, yang petanya milik pop-up. |
| `show_traffic_switch` | `true` | Tombol **Lalu lintas** di samping tombol segarkan - pada format minimal, di atas peta pop-up - yang menampilkan atau menyembunyikan arus untuk sementara. |
| `show_row_provider` | `false` | Logo pelapornya di bawah simbol entri - TomTom, blitzer.de, atau Lufop. |
| `show_travel_time` | `true` | Waktu tempuh rute langsung, besar di bawah judul - pada format minimal, di pop-up. |
| `mini_show_travel` | `true` | Format minimal: bagian keempat baris, waktu tempuh rute langsung. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Mulai berapa menit penundaan waktu tempuh menjadi kuning, dan merah. `delay_ok_color`, `delay_warn_color`, dan `delay_alert_color` menggantikan ketiga warnanya. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Bagian-bagian kepala kartu: judul, kedua lencana, baris info. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Bagian-bagian baris info: porsi lalu lintas (rute langsung), nama entri, cara pencarian atau panjang rute. Waktu pengambilan terakhir selalu ada - di tombol segarkan, atau sebagai bagian terakhir baris bila tanpa tombol. Pada format minimal baris ini ada di bawah waktu tempuh pop-up, dan porsi lalu lintas adalah satu-satunya bagiannya yang punya sakelar. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Bagian-bagian entri daftar: simbol jenisnya, jarak dan jenis, tempat, kata-kata TomTom. |
| `show_row_reported` / `show_row_until` | `true` | Chip: kapan dilaporkan, dan sampai kapan berlangsung. |
| `show_row_stars` | `true` | Bintang konfirmasi blitzer.de di samping chip - seberapa sering komunitas mengonfirmasi kamera bergerak atau razia, hingga tiga. Masing-masing dari ketiga sakelar chip hanya menyembunyikan bagiannya sendiri; yang ini hanya ditawarkan di editor selama blitzer.de menjadi salah satu sumber. |
| `show_refresh` | `true` | Tombol segarkan, dengan berapa lama sejak entri terakhir diambil - di samping waktu tempuh rute langsung, jika tidak di ujung baris info - atau sendiri di bawah judul selama baris itu mati. Pada format minimal, di samping waktu tempuh di pop-up. |
| `mini_tap_action` | *(membuka pop-up)* | Format minimal: apa yang dilakukan ketukan pada bagian mana pun dari baris. |

Kunci selebihnya menentukan bagaimana sebuah elemen digambar. Itulah yang ditulis panel **Tata letak**, dan hal yang sama dicakup oleh [variabel CSS](../card-editor/#variabel-css).
