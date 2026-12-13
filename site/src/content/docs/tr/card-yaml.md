---
title: "YAML"
description: "YAML'de kart: çalışan iki örnek ve kartın ne olduğunu belirleyen seçenekler."
---

Çalışan bir kartın tamamı:

```yaml
type: custom:tomtom-card
```

Bir girdiye sabitlenmiş, minimal, açılır penceresinde trafik akışı açık bir kart:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## Seçenekler

Kartın nasıl çizildiğini değil, ne *olduğunu* belirleyen seçenekler:

| Seçenek | Varsayılan | Ne yapar |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` veya `minimal`. |
| `areas` | *(tümü)* | Gösterilecek girdilerin cihaz kimlikleri. Boş, yapılandırılmış her girdi demektir. |
| `title` | *(çevrilmiş varsayılan)* | Kartın kendi başlığı. |
| `sort` | `distance` | `distance`, `newest` veya `oldest`. |
| `reference_mode` / `reference` | `area` / - | Mesafelerin nereden ölçüldüğü: `area`, `map` veya `entity` ve varlık. Bir rotada, bu ne derse desin, her mesafe başlangıcından itibaren rota boyunca yoldur. `map`, kartın kendi haritasının merkezidir; minimal biçimde harita yoktur ve girdiden ölçülür. |
| `only_new` | `false` | Yalnızca hâlâ yeni olanları göster. |
| `show_max` / `max` | `false` / `5` | Listelenen bildirim sayısını sınırla. |
| `collapse_list` / `collapse_after` | `false` / `3` | Listeyi bu kadar girdiden sonra katla. Yalnızca dikey biçimde. |
| `show_map` / `show_list` | `true` / `true` | Kartın ve minimal biçimde açılır pencerenin iki yarısı. |
| `map_theme` | `auto` | Yalnızca harita için açık veya koyu: `auto` Home Assistant'ın temasını izler, `light` ve `dark` onu sabitler - açık haritalı koyu bir kontrol paneli için. Açılır pencerenin haritası için de geçerlidir. |
| `map_aspect_ratio` | `16:9` | Haritanın şekli. |
| `map_always` | `true` | Hiçbir şey bildirilmezken haritayı, daireye veya rotaya sığdırılmış olarak koru. |
| `map_scale` | `true` | Haritanın sol alt köşesinde bir ölçek çubuğu. |
| `map_google` | `false` | Haritanın sağ üstünde girdiyi Google Maps'te açan bir düğme: bir rotayı başlangıcı, durakları ve varışıyla rota planlayıcısında, bir alanı veya takipçiyi merkezinde. |
| `map_route` | `true` | Bir rota girdisinin rotasını haritada çiz. `route_color` ve `route_width` onu biçimlendirir. Canlı bir rotada renk, çizginin kenarıdır; içinde trafik akışı çizilir - trafiğin serbest aktığı yerde yeşil, TomTom'un gecikme saptadığı yerde sarı, turuncu veya kırmızı, kapalı yerde gri. |
| `map_lines` | `true` | Her bildirimin yol kesimini haritada bir şerit olarak çiz. |
| `map_traffic` | `true` | TomTom'un trafik akışını haritanın üzerine ser - bkz. [Trafik akışı](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | Akışın renklendirmesi - `relative0`, `relative`, `absolute` veya `relative-delay` - ve yüzde olarak ne kadar yoğun çizildiği. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Uzaklaştırıldığında yakın bildirimleri gruplarda topla ve Home Assistant 2026.10'dan itibaren bir grubun nasıl çizildiği. |
| `center_on_click` | `true` | Bir girdiye tıklamak haritayı ona ortalar. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Harita ile liste arasında - haritanın altında veya yatay biçimde yanında - haritadaki her bildirim türü için bir simge ve sayısıyla bir çubuk. Bir tıklama o türü haritada ve listede gizler, ikincisi geri getirir. Gizlenenler bu tarayıcıda bu kart için hatırlanır ve çubuk kapalıyken hiçbir şey süzülmez. |
| `kind_<kind>_icon`, `kind_<kind>_color` | boş | Tek bir tür için kartın kendi simgesi ve rengi - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - haritadaki işaretçide, yol boyunca şeritte, listede ve çubukta. Düzenleyicide **Düzen → Genel → Bildirim türleri** altında, TomTom'un ve açık kaynakların bildirebildiği her tür için. Boş, entegrasyonun simgesini ve kartın rengini korur. |
| `map_open_link` | `false` | Bir bildirimin simgesine tıklamak onun `url` adresini yeni bir sekmede açar - blitzer.de'den gelen bildirim için blitzer.de'nin haritası, TomTom'dan gelen için o noktada TomTom'un rota planlayıcısı. Lufop'un bildirimlerinde yoktur, bu yüzden birine tıklamak önceden ne yapıyorsa onu yapar. Bu açık ve Lufop kapalıyken her bildirimin bir sayfası vardır: düzenleyici o zaman **Harita tıklaması girdiyi vurgular** ayarını kapalı ve soluk gösterir ve onun için kaydedileni korur. |
| `show_area_picker` | `true` | Girdi açılır listesi. Başlık bölümü olmayan minimal biçimde yoktur. |
| `show_planner` | `true` | Açılır listenin sonundaki **+ Yeni rota** ve açtığı planlayıcı. Minimal biçimde yoktur. |
| `follow_map` | `true` | Liste haritayı izler: haritanın görünen bölümünün içindeki bildirimleri listeler, harita ise hepsini göstermeyi sürdürür. Haritanın açılır pencereye ait olduğu minimal biçimde yoktur. |
| `show_traffic_switch` | `true` | Yenile düğmesinin yanındaki - minimal biçimde açılır pencerenin haritasının üstündeki - akışı o an için gösteren veya gizleyen **Trafik** düğmesi. |
| `show_row_provider` | `false` | Bir girdinin simgesinin altında bildirenin logosu - TomTom, blitzer.de veya Lufop. |
| `show_travel_time` | `true` | Canlı bir rotanın yolculuk süresi, başlığın altında büyük - minimal biçimde açılır pencerede. |
| `mini_show_travel` | `true` | Minimal biçim: satırın dördüncü bölümü, canlı rotanın yolculuk süresi. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | Yolculuk süresinin kaç dakikalık gecikmeden itibaren sarıya ve kırmızıya döndüğü. `delay_ok_color`, `delay_warn_color` ve `delay_alert_color` üç rengin yerini alır. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | Başlık bölümünün parçaları: başlık, iki rozet, bilgi satırı. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | Bilgi satırının parçaları: trafiğin payı (canlı bir rota), girdinin adı, nasıl aradığı veya rotanın uzunluğu. Son getirme anı her zaman oradadır - yenile düğmesinde ya da düğme yoksa satırın son parçası olarak. Minimal biçimde satır, açılır penceredeki yolculuk süresinin altında durur ve trafiğin payı, anahtarı olan tek parçasıdır. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | Bir liste girdisinin parçaları: türün simgesi, mesafe ve tür, yer, TomTom'un ifadesi. |
| `show_row_reported` / `show_row_until` | `true` | Çipler: ne zaman bildirildiği ve ne zamana kadar sürdüğü. |
| `show_row_stars` | `true` | Çiplerin yanındaki blitzer.de onay yıldızları - topluluğun mobil bir kamerayı veya denetimi kaç kez onayladığı, en fazla üç. Üç çip anahtarının her biri yalnızca kendi parçasını gizler; bu anahtar düzenleyicide yalnızca blitzer.de kaynaklardan biriyken sunulur. |
| `show_refresh` | `true` | Girdinin en son ne kadar önce getirildiğini gösteren yenile düğmesi - canlı bir rotanın yolculuk süresinin yanında, aksi halde bilgi satırının sonunda - ya da satır kapalıyken başlığın altında tek başına. Minimal biçimde açılır pencerede yolculuk süresinin yanında. |
| `mini_tap_action` | *(açılır pencereyi açar)* | Minimal biçim: satırın herhangi bir bölümüne dokunmanın ne yaptığı. |

Geri kalan anahtarlar belirli bir öğenin nasıl çizildiğini söyler. Bunları **Düzen** paneli yazar; aynı alanı [CSS değişkenleri](../card-editor/#css-değişkenleri) de kapsar.
