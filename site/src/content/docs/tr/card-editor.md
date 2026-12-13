---
title: "Görsel düzenleyici"
description: "Kartın görsel düzenleyicisi ve bir temanın kartı biçimlendirebileceği CSS değişkenleri."
---

Düzenleyici, [Annuals kartının](https://github.com/somansch/annuals#custom-dashboard-card) sahip olduğu düzenleyicidir, aynı özgürlükle: kartın ne gösterdiği ve her öğesinin nasıl çizildiği - renk, yazı tipi, boyut, simge, arka plan - görsel düzenleyicide ayarlanır; YAML ve card-mod gerekmez. Her birinde üç grup bulunan iki panel:

- **Ayarlar** - *Genel, İçerik, Liste*: kartın ne gösterdiği.
- **Düzen** - *Genel, Harita, Liste*: nasıl çizildiği. Öğe başına katlanabilir bir blok - başlık, rozetler, bir girdinin her satırı, açılır listeler, girdiler arasındaki çizgi - renk, yazı tipi, boyut ve öğede varsa simgesiyle.

Her kutunun onu açıklayan bir **i** simgesi vardır; yani yaklaşık 200 ayarının başvuru kaynağı düzenleyicinin kendisidir. Düzenleyici yalnızca varsayılandan farklı olanı yazar; böylece tümüyle arayüzde yapılandırılmış bir kart YAML'de kısa kalır.

![Kart düzenleyicisi: Ayarlar ve Düzen panelleri; Düzen'in Liste sekmesi, bir girdinin bölümü başına bir blokla açık](../../../assets/docs/tomtom-card-editor.png)

## CSS değişkenleri

**Düzen** panelinin yaptığı her ayar aynı zamanda özel bir CSS özelliğidir - kartın haritaya çizdiği rota çizgisi ve şeritler hariç - böylece bir tema, kimse düzenleyiciyi açmadan kartı biçimlendirebilir. Adlar baştan sona tek bir şemayı izler:

```
--tomtom-<element>-<css-property>
```

`<element>`, düzenleyicinin onu çizdiği bloktur ve `<css-property>` CSS'in yazdığı gibi yazılır. `--tomtom-row-line2-font-size`, bir girdinin ikinci satırının yazı boyutudur. Kartın düzenleyicisinde yapılan bir ayar değişkene, değişken de kartın kendi varsayılanına üstün gelir.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Öğeler ve her birinin aldığı son ekler - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Değişken ön eki | Öğe | Renk | Metin | Arka plan | Simge | Boyut |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Kart başlığı | ✓ | ✓ | | | |
| `--tomtom-sub-` | Bilgi satırı | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Yeni işareti | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | Gecikme rozeti | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Bildirim yokken gösterilen metin | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | Canlı bir rotanın yolculuk süresi | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Girdi açılır listesi | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | Trafik düğmesi | ✓ | ✓ | | | |
| `--tomtom-planner-` | Planlayıcının paneli | | | ✓ | | |
| `--tomtom-plan-title-` | Planlayıcının başlığı | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Planlayıcının etiketleri | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Planlayıcının düğmeleri | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | Planlanan rotanın süresi | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Yanındaki bilgiler | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Yenile düğmesi | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | Bir girdinin simgesi | | | | | ✓ |
| `--tomtom-row-line1-` | Mesafe ve tür | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Yer | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Açıklama | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Çipler | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Minimal biçim: toplam | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Minimal biçim: yeni olanlar | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Minimal biçim: sıkışıklıkların kaybettirdiği süre | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Açılır pencerenin listesindeki bir girdide yeni işareti | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Haritada gruplanmış bildirimler | ✓ | ✓ | ✓ | | |

Tek başına duranlar: kartın arka planı için `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` ve `-opacity`; girdiler arasındaki çizgi için `--tomtom-divider-color`, `-width` ve `-style`; bildirimine haritada tıklanan girdi için `--tomtom-highlight-background`; ve minimal satırın bölümlerinin arkasındaki dolgular için `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity`.
