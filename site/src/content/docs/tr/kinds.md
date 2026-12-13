---
title: "Bildirim türleri"
description: "TomTom'un bir bildirimi altına koyduğu on üç tür ve ek kaynakların eklediği sekiz tür."
---

TomTom her bildirimi tek bir kategorinin altına koyar. Sahip olduğu on üç tür ve her birinin anahtarı:

| Anahtar | Ad |
|---|---|
| `jam` | Trafik sıkışıklığı |
| `lane_closed` | Şerit kapalı |
| `road_closed` | Yol kapalı |
| `road_works` | Yol çalışması |
| `accident` | Kaza |
| `broken_down_vehicle` | Arızalı araç |
| `dangerous_conditions` | Tehlikeli koşullar |
| `fog` | Sis |
| `rain` | Yağmur |
| `ice` | Buzlanma |
| `wind` | Rüzgar |
| `flooding` | Su baskını |
| `unknown` | Bilinmiyor |

Anahtar, `type` özniteliğinin taşıdığı ve taslağın ve olayların süzmek için kullandığı değerdir. Kategorinin yanında her bildirim TomTom'un kendi ifadesini de taşır - `description`, "Şerit kapalı; Sol şerit kapalı; Yol çalışması" - ve bu çoğu zaman kategorinin söylediğinden fazlasıdır.

TomTom'unkilerin hepsi aynı isteklerden gelir: daha az tür işaretlemek bir tasarruf sağlamaz, yalnızca onları dışarıda bırakır. Sekiz kamera, denetim ve polis duyurusu türü ek kaynaklardan gelir - sekizi de blitzer.de'den, dördü Lufop'tan - ve bir kaynak açılana kadar boş kalır; bkz. [Veri kaynakları](../data-sources/).

| Anahtar | Ad |
|---|---|
| `camera_fixed` | Sabit hız kamerası - yalnızca [blitzer.de ve Lufop](../data-sources/) kaynaklarından, listenin altında kaynak başına bir anahtarla kendi bölümü olarak |
| `camera_mobile` | Mobil hız kamerası - yalnızca [blitzer.de ve Lufop](../data-sources/) kaynaklarından, listenin altında kaynak başına bir anahtarla kendi bölümü olarak |
| `camera_trailer` | Römork hız kamerası - yalnızca [blitzer.de](../data-sources/) kaynağından |
| `camera_redlight` | Kırmızı ışık kamerası - yalnızca [blitzer.de ve Lufop](../data-sources/) kaynaklarından, listenin altında kaynak başına bir anahtarla kendi bölümü olarak |
| `camera_section` | Ortalama hız denetimi - yalnızca [blitzer.de ve Lufop](../data-sources/) kaynaklarından, listenin altında kaynak başına bir anahtarla kendi bölümü olarak |
| `check_distance` | Takip mesafesi denetimi - yalnızca [blitzer.de](../data-sources/) kaynağından |
| `check_police` | Polis denetimi - yalnızca [blitzer.de](../data-sources/) kaynağından |
| `police_report` | Polis duyurusu - bir trafik kontrol merkezinin duyurusu, yalnızca [blitzer.de](../data-sources/) kaynağından |
