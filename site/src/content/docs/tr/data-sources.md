---
title: "Veri kaynakları"
description: "TomTom'un yanında ek kaynak olarak blitzer.de ve Lufop: ne kattıkları, ne sıklıkta soruldukları ve sınırları."
---

TomTom, her girdinin sahip olduğu tek kaynaktır. Ek kaynaklar **⚙ TomTom Ayarlar → Yapılandır → Veri kaynakları** altında tüm girdiler için aynı anda açılır ve her girdi türlerini yine kendisi seçer. Bir kaynak yalnızca TomTom'da olmayanı, kendi türleri altında ekler: TomTom'un da bildirdiği hiçbir şey ondan alınmaz, böylece hiçbir bildirim listede iki kez durmaz.

## blitzer.de

Almanya ve komşularında sabit ve mobil hız kameraları ve trafik denetimleri. Anahtar yok, hesap yok. Neyin ölçüldüğüne göre yedi tür altında gelirler - sabit hız kamerası, mobil hız kamerası, römork, kırmızı ışık kamerası, ortalama hız denetimi, takip mesafesi denetimi, polis denetimi - her biri kendi simgesiyle, hepsi kırmızı çizilir.

Sekizinci tür, blitzer.de'nin aktardığı polis trafik duyurularını getirir: tek bir noktada Almanca yazılmış bir duyuru metni - "A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn" - `description` içinde, yer olarak yol ve şehirle, aynı kırmızıda bir megafonun altında.

Bir bildirim tam olarak ne olduğuyla adlandırılır (kırmızı ışık ve hız kamerası, tüneldeki bir kamera, alkol denetimi), ardından hız sınırı - öznitelik olarak `speed_limit` - sonra sokak ve şehir, sonra varsa `description` içinde blitzer.de'nin kendi notu gelir. Mobil bir kamera veya denetim topluluğun onayını taşır: sonuncusunun zamanı, `confirmed_at`, ve kaç tane olduğu, `confirmations` - kart ikisini de gösterir, sayıyı en fazla üç yıldız olarak. Ağırlık ve yükseklik denetimleri istenmez.

Her bildirim, kimin bildirdiğini `provider` içinde söyler - `tomtom`, `blitzer` veya `lufop` - ve kart kaynağın logosunu simgesinin altında gösterebilir: **Ayarlar → Liste** altında **Sağlayıcı logosu**.

### Ne sıklıkta sorulur

Bir alanda kaynak sorgu başına bir kez sorulur - yanıt gruplanmış olarak gelirse, ki birkaç yüz işaretçinin üzerindeki bir şehirde böyle olur, her grup daha küçük bir kutuda yeniden sorulur: Münih üzerindeki 10 km'lik bir daire sorgu başına yaklaşık 30 istek tuttu. Canlı bir rota boyunca kutu kutu, 6 km aralıklarla, sorgu başına en fazla 40 kutu sorulur ve yalnızca rota çizgisinin 60 m yakınında duranlar tutulur - yol ve kenarları, Blitzer entegrasyonunun TomTom'un hesapladığı bir rota için uyguladığı toleransın aynısı.

blitzer.de'nin çok sık sorgulayan bir adresi engellediği görülmüştür; bu yüzden bu kaynağın açık olduğu bir girdi için sorgular arasında bir saat makul hızdır. Her istek girdinin **Bu ayki blitzer.de** sensöründe ve kurulumun toplamında sayılır; karşılaştırılacak bir ücretsiz kota yoktur. Başarısız olan bir blitzer.de sorgusu TomTom'unkini etkilemez: en son getirdiği bildirimler yeniden yanıt verene kadar kalır ve günlük bunu bir kez yazar.

Nereden geldiğine dair bir söz: blitzer.de bir API yayımlamamıştır. Entegrasyon, sitenin kendi haritasının okuduğunu okur; Blitzer entegrasyonu bunu yıllardır yapmaktadır - bu, blitzer.de'nin takdirine göre değişebilir veya kapanabilir ve kaynağın siz açana kadar kapalı olmasının nedeni de budur.

## Lufop

[lufop.net](https://lufop.net) radar veritabanından sabit, mobil (yol çalışmalarındaki birimler dahil) ve kırmızı ışık kameraları ile ortalama hız denetimleri: [api.lufop.net](https://api.lufop.net/) adresinden alınan ücretsiz kişisel anahtarlı, belgelenmiş bir API. Anahtar, her girdinin sorduğu tek ülkeyle birlikte **Veri kaynakları** altında girilir - bir istek tek bir ülkeyle sınırlıdır ve ücretsiz plan Fransa, Belçika ve İsviçre için yanıt verir: günde 200 istek, dakikada 10 ve istek başına 200 radar. Kayıtlı bir anahtarla liste, planının izin verdiği ülkeleri sunar.

Entegrasyon, kurulumun her isteğini bir öncekinden en az 6,5 sn ayrı tutar ve bir rotayı her 8 km'de 5 km'lik dairelerle, sorgu başına en fazla 12 olmak üzere sorar; bu yüzden günün 200 isteği karşısında dikkat edilecek olan uzun bir rota ile kısa bir aralıktır.

Radarlar Lufop'un ayırt edebildiği dört tür altında gelir; `provider` `lufop` der. Hem blitzer.de'nin hem Lufop'un listelediği bir kamera - 40 m içinde aynı tür - tek bir bildirimdir: notu ve onaylarıyla blitzer.de'ninki; `providers` ikisini de adlandırır.

### Lufop'un günü

Lufop'un planı, UTC gece yarısından gece yarısına, gün gün sayar; bu yüzden istekleri de aynı güne göre sayılır: girdi başına ve kurulum için **Bugünkü Lufop**, öznitelik olarak planın 200'ü ve kalanla. Bugünkü sayı, kota uyarısının **Lufop** bölümünde ayarlanan paya - değiştirilmedikçe %80, kendi anahtarıyla - ulaştığında kota uyarısı bunu bir onarım olarak ve **Kota risk altında** sensöründe bildirir.

Orada Lufop'un kendi rakamları geçerlidir: entegrasyon her çeyrek saatte bir Lufop'un anahtar belgesine (kota harcamayan bir çağrı) anahtarın bugün kaç istek kullandığını ve planının kaçına izin verdiğini sorar - Lufop, anahtarı kullanan başka her şeyi de sayar ve ücretli bir planın sınırı ücretsiz 200'ün yerini alır. Sensör kalanı `lufop_remaining_today`, planı `lufop_plan` olarak taşır.

Gün tükendiğinde onarım bunu kendi sözleriyle söyler: Lufop, UTC gece yarısına kadar her isteği reddeder ve onarım bu saati yerel saatle verir.

![Berlin'e giden bir rotada Almanca kart: trafik akışıyla rota, haritanın yanında tür çubuğu, TomTom'dan açıklamasıyla bir şerit kapanması ve blitzer.de'den, topluluğun üç yıldızla onayladığı bir mobil hız kamerası](../../../assets/docs/tomtom-card-berlin.png)
