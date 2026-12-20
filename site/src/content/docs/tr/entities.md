---
title: "Oluşturulan varlıklar"
description: "Entegrasyonun oluşturduğu her sensör, TomTom Genel cihazı ve bir bildirimin her özniteliği."
---

Her girdi şu varlıkları üretir. Sensörler Home Assistant'ınızın dilinde adlandırılır:

| Varlık | Örnek kimlik | Açıklama |
|---|---|---|
| Sayı sensörü: **Bildirimler** | `sensor.<entry>_reports` | Girdinin kaç bildirim verdiği - en yakınlar, **Bildirim sayısı** ile sınırlı; `in_range` toplamda kaç tane olduğunu söyler. Öznitelikleri sayıyı türlere göre böler, `last_update` ve `new` değerlerini taşır - verilen aynı bildirimler üzerinden sayılır, böylece kartın rozetiyle uyuşur - ve girdinin ayarları ile canlı bir rotanın rakamlarının okunabildiği tek yerdir: `search_mode`, `new_minutes`, `distance_unit` ve canlı bir rotada `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` ve `route_changed`. Girdi Incident Details olmadan çalıştığı sürece `incident_details_ok` false olur - TomTom'da istek kalmamıştır ya da günün sınırına ulaşılmıştır - bkz. [bir kota tükendiğinde](../quota/#bir-kota-tükendiğinde). |
| Bildirim başına bir `geo_location` varlığı | `geo_location.<entry>_road_closed_a8` | Bildirimler ortaya çıkıp kayboldukça oluşturulur ve kaldırılır. Sabit bir varlık havuzu yoktur. Türe ve yola ya da kesimin başladığı yere göre adlandırılır. |
| Sayı: **Yeni sayılma süresi** | `number.<entry>_new_for` | Bir bildirimin kaç dakika yeni sayıldığı. Seçenekler formundaki ayarın aynısı, yönettiği sensörün listelendiği yere konmuştur. Girdiyi yeniden **kurmayan** tek değişiklik bunu değiştirmektir. |
| Düğme: **Yenile** | `button.<entry>_refresh` | Aralığı ne olursa olsun girdiyi hemen sorgular. `tomtom.refresh` eylemiyle aynıdır. |
| Tanılama sensörü: **Son güncelleme** | `sensor.<entry>_last_updated` | Girdinin bildirimlerini en son ne zaman sorguladığı. |
| Sayı sensörleri: **Tüm hız kameraları**, **Yeni hız kameraları** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Verilen bildirimlerden kaçının blitzer.de veya Lufop'tan geldiği ve bunlardan kaçının girdinin "yeni" süresi içinde bildirildiği - **Bildirimler** sensörünün saydığı ve kartın gösterdiği aynı bildirimler; böylece yeni sayısı kartın rozetidir. Yeni sayısı sorgular arasında dakikada bir kendiliğinden eskir. Öznitelik olarak kaynak başına (`blitzer`, `lufop`) ve tür başına sayı, sınırın ötesindeki sayı için `in_range` ve `sources_ok`: blitzer.de veya Lufop yanıt vermediği sürece false; böyle üç sorgudan sonra yeniden yanıt verene kadar bildirimleri sayıdan düşer. İki kaynağın da bildirdiği bir kamera, ikisinin altında, bir kez sayılır. |
| Yalnızca canlı rota: **Yolculuk süresi**, **Trafik gecikmesi**, **Rota uzunluğu** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Rotanın şu anda ne kadar sürdüğü, bunun ne kadarının gecikme olduğu ve ne kadar uzun olduğu - bkz. [Rota (başlangıç/varış)](../route/). |
| Tanılama sensörü: **Bu ayki TomTom istekleri** | `sensor.<entry>_tomtom_requests_this_month` | Bu girdinin bu takvim ayında TomTom'a gönderdiği her istek; öznitelik olarak API başına sayı ve geçen ayın toplamı. Ayla birlikte sıfırdan başlar. Yanında API başına bir sensör daha; o kaynak açıldığında **Bu ayki blitzer.de** de bunların arasındadır. |
| Tanılama sensörleri: **Bu ayki Incident Details**, **Bu ayki Routing**, **Bu ayki Geocoding**, **Bu ayki akış karoları** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Aynısı, bu girdiye yazılan her API için bir tane, her biri kendi ücretsiz kotasına karşı - akış karoları, bir kartın bu girdiyi gösterirken getirdikleridir. |

## TomTom Genel

**⚙ TomTom Ayarlar** girdisi ([Yapılandırma](../setup/#tomtom-ayarlar)) kurulumun toplamlarıyla **TomTom Genel** cihazını taşır: her girdi birlikte, artı hiçbirine ait olmayanlar, yani anahtar denetimi ve akış karoları.

| Varlık | Örnek kimlik | Açıklama |
|---|---|---|
| **Bu ayki tüm istekler** | `sensor.tomtom_general_all_requests_this_month` | Ayın her isteği, öznitelik olarak API başına sayıyla. |
| İkili sensör **Kota risk altında** | `binary_sensor.tomtom_general_quota_at_risk` | Bir API'nin ücretsiz kotasının bu ay tükenmesi beklendiği sürece, TomTom birinin tükendiğini söylediği sürece ve günün Incident Details sınırına ulaşıldığı sürece açıktır - bkz. [Kota](../quota/). Hangi API'lerin risk altında olduğu ve her API'nin ay sonuna kadar beklenen sayısı öznitelik olarak; `used_up` TomTom'un reddettiklerini listeler, `incident_details_day_limit` ve `incident_details_day_limit_reached` günün sınırını ve bugün ona ulaşılıp ulaşılmadığını taşır. |
| **Bu ayki Incident Details**, **Bu ayki Routing**, **Bu ayki Geocoding**, **Bu ayki Reverse Geocoding**, **Bu ayki Search**, **Bu ayki akış karoları** ve bir kaynak açıkken **Bu ayki blitzer.de** ve **Bugünkü Lufop** | `sensor.tomtom_general_incident_details_this_month`, ... | API başına bir tane - TomTom'un kendi panosunun listelediği altısı - her biri ücretsiz kotasını `free_per_month` olarak, yanında `remaining` ve `used_percent` ile taşır. |

## Girdinin cihazı

Her girdi, adını girdiden alan kendi **cihazına** sahip olur. Cihazın **model** alanı nasıl aradığını söyler: `Radius`, `Tracker` veya `Route`. Bir girdinin tüm varlıkları, işaretçiler dahil, bu tek cihaz kartının altında toplanır.

Her `last_update`, girdinin verilerinin en son değiştiği an değil, en son *veri getirdiği* andır.

## Bir bildirimin öznitelikleri

Her bildirimin `geo_location` varlığı şunları taşır:

| Öznitelik | Açıklama |
|---|---|
| `state` | Km (veya mil) olarak mesafe. Alanın merkez noktasından, takipçiden ya da - bir rotada - rotanın başlangıcından bildirimin başladığı yere kadar rota boyunca yol; böylece işaretçiler yolculuk gibi okunur: bu 3. km'de, şu 23. km'de. |
| `source` | `tomtom_<entry>`, görünen adın küçük harfli ve slug biçimine getirilmiş hali. Bir harita kartının tek bir girdiyi seçmesini sağlar. |
| `area` | Bu girdiye verdiğiniz görünen ad. |
| `type` | Anahtar olarak tür - bkz. [Bildirim türleri](../kinds/). |
| `type_name` | Aynısı sözcüklerle, **Ayarlar → Sistem → Genel** altındaki **sunucu** dilinde: Türkçe bir sunucuda "Yol çalışması". |
| `summary` | Bildirimin tamamı tek bir okunur satırda; böylece bir kart altı alan yerine tek alan yazdırır: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Tür, kesimin uzunluğu, mal olduğu dakikalar, nerede olduğu, ardından tireden sonra TomTom'un kendi ifadesi. Yalnızca TomTom'un gönderdiği rakamlar görünür. |
| `description` | TomTom'un neler olduğuna dair kendi ifadesi, varsa sunucu dilinde: "Şerit kapalı; Sol şerit kapalı; Yol tek şeride düşürüldü; Yol çalışması". |
| `events` | Aynısı liste olarak, her biri TomTom'un olay `code` değeri, `description` ve `category` ile. |
| `id`, `short_id` | TomTom'un olay kimliği ve son tireden sonraki bölümü - canlı bir rotanın bölümlerinin kullandığı ve varlığın altına kaydedildiği biçim: önündeki bölüm TomTom'un olayı aldığı kaynağı adlandırır ve bölgeler arasında farklıdır. blitzer.de'den gelen bir bildirim, baştaki rakamından sonraki blitzer.de kimliğiyle kaydedilir - `94657` ya da aynı noktadaki ikinci bir kamera için `98878-T1` - Lufop'tan gelen ise Lufop'un kimliğiyle. Her ikisi de kara listeye yazılabilir. |
| `road`, `roads` | Yol numaraları, "A8 / E52", ve liste olarak. Bir sokakta boştur. |
| `from`, `to`, `place` | TomTom'un adlandırdığı haliyle kesimin nerede başlayıp bittiği ve yolla birlikte ikisi tek parça halinde. |
| `length` | Metre olarak kesim. |
| `delay`, `delay_minutes` | Neye mal olduğu: TomTom'un gönderdiği gibi saniye ve tam dakikaya yukarı yuvarlanmış olarak. TomTom'un vermediği yerde yoktur - örneğin kapalı bir yolda. Bir rotada, şu anda rotada ölçülen gecikme. |
| `speed`, `speed_unit` | Bir rotanın bildiriminde, trafiğin kesimde ne kadar hızlı aktığı, sistemin hız biriminde: km/h ya da imperial bir sistemde mph. |
| `magnitude`, `magnitude_name` | Ne kadar kötü: `minor`, `moderate`, `major`, `indefinite` (kapalı yol) veya `unknown` ve bunun sözcük karşılığı. |
| `probability` | `certain`, `probable`, `risk_of` veya `improbable`. |
| `created`, `created_at` | TomTom'un ilk bildirdiği zaman - ya da bir rotanın araması henüz sırası gelmemiş bildirimi için bu girdinin onu ilk gördüğü zaman: yerel saatle `2026-10-16 21:25:30` ve aynısı ISO 8601 olarak. |
| `ends_at` | TomTom'un bitmesini beklediği zaman, ISO 8601, belirttiği yerde. |
| `polyline` | Google ile kodlanmış çizgi olarak yol kesimi. [TomTom kartı](../card/) onu yol boyunca bir şerit olarak çizer. |
| `end_latitude`, `end_longitude` | Bu kesimin uzak ucu; `latitude` ve `longitude` başlangıcıdır. |
| `reports`, `last_report_at` | Bir topluluk bildiriminde, kaç sürücünün bildirdiği ve sonuncusunun ne zaman bildirdiği. |
| `provider`, `providers` | Kimin bildirdiği - `tomtom`, `blitzer` veya `lufop` - ve onu listeleyen her kaynak. |
| `speed_limit`, `confirmed_at`, `confirmations` | blitzer.de'den gelen bir kamerada: km/h olarak hız sınırı, topluluğun onu en son ne zaman ve kaç kez onayladığı. |
| `url` | Bildirime bir bağlantı. blitzer.de'den: bildirimin açık olduğu blitzer.de haritası - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. TomTom'dan: kesime ortalanmış ve ona sığacak şekilde yakınlaştırılmış TomTom rota planlayıcısı - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; planlayıcının tek bir bildirim için sayfası yoktur, bu yüzden bu onun yeridir ve planlayıcının trafik bilgisi açıkken bildirim orada görünür. İçinde dil yoktur: planlayıcı okuyanınkini seçer. Lufop'tan gelen bir bildirimde yoktur. |
| `blitzer_key` | blitzer.de'den gelen bir bildirimde: blitzer.de'nin kendi kimliği, harita bağlantılarının kullandığı. |

Varlığın `icon` değeri türün kendisininkidir - sıkışıklık için `mdi:car-multiple`, yol çalışması için `mdi:excavator` - ve kartın işaretçide ve bir liste girdisinin başında çizdiği de budur.
