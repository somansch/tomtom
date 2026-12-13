---
title: "Editor visual"
description: "Editor visual kartu dan variabel CSS yang bisa dipakai tema untuk mendandani kartu."
---

Editornya sama dengan yang dimiliki [kartu Annuals](https://github.com/somansch/annuals#custom-dashboard-card), dengan kebebasan yang sama: apa yang ditampilkan kartu dan bagaimana setiap elemennya digambar - warna, fon, ukuran, simbol, latar - diatur di editor visual, tanpa YAML dan tanpa card-mod. Dua panel, masing-masing dengan tiga kelompok:

- **Pengaturan** - *Umum, Konten, Daftar*: apa yang ditampilkan kartu.
- **Tata letak** - *Umum, Peta, Daftar*: bagaimana kartu digambar. Satu blok yang bisa dilipat per elemen - judul, lencana, setiap baris entri, dropdown, garis antar entri - dengan warna, jenis huruf, ukuran, dan, bila elemennya punya, simbolnya.

Setiap kolom punya **i** yang menjelaskannya, jadi referensi untuk sekitar 200 pengaturannya adalah editor itu sendiri. Editor hanya menulis yang berbeda dari bawaan, sehingga kartu yang dikonfigurasi sepenuhnya di antarmuka tetap pendek dalam YAML.

![Editor kartu: panel Pengaturan dan Tata letak, dengan tab Daftar dari Tata letak terbuka pada satu blok per bagian entri](../../../assets/docs/tomtom-card-editor.png)

## Variabel CSS

Setiap pengaturan yang dibuat panel **Tata letak** juga merupakan properti kustom - kecuali garis rute dan pita, yang digambar kartu ke dalam peta - sehingga tema bisa mendandani kartu tanpa ada yang membuka editor. Nama-namanya mengikuti satu pola di semua tempat:

```
--tomtom-<element>-<css-property>
```

`<element>` adalah blok tempat editor menggambarnya, dan `<css-property>` dieja seperti CSS mengejanya. `--tomtom-row-line2-font-size` adalah ukuran fon baris kedua sebuah entri. Pengaturan yang dibuat di editor kartu mengalahkan variabel, dan variabel mengalahkan bawaan kartu sendiri.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Elemen-elemennya, dan akhiran yang diterima masing-masing - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Awalan variabel | Elemen | Warna | Teks | Latar | Simbol | Ukuran |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Judul kartu | ✓ | ✓ | | | |
| `--tomtom-sub-` | Baris info | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Penanda baru | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Lencana penundaan | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Teks tanpa laporan | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Waktu tempuh rute langsung | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Dropdown entri | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Tombol Lalu lintas | ✓ | ✓ | | | |
| `--tomtom-planner-` | Panel perencana | | | ✓ | | |
| `--tomtom-plan-title-` | Judul perencana | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Label perencana | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Tombol perencana | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Waktu rute yang direncanakan | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Keterangan di sampingnya | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Tombol segarkan | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Simbol entri | | | | | ✓ |
| `--tomtom-row-line1-` | Jarak dan jenis | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Tempat | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Deskripsi | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Chip | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Format minimal: total | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Format minimal: yang baru | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Format minimal: waktu yang dimakan kemacetan | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Penanda baru pada entri di daftar pop-up | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Laporan yang dikelompokkan di peta | ✓ | ✓ | ✓ | | |

Yang berdiri sendiri: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat`, dan `-opacity` untuk latar kartu; `--tomtom-divider-color`, `-width`, dan `-style` untuk garis antar entri; `--tomtom-highlight-background` untuk entri yang laporannya diklik di peta; serta `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` untuk isian di belakang bagian-bagian baris minimal.
