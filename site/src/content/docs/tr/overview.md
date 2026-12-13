---
title: "Genel bakış"
description: "TomTom entegrasyonunun Home Assistant için ne yaptığı, kimin için olduğu ve hızlı başlangıç."
---

Yolda sizi neyin beklediğini bilmek genellikle bir telefon uygulaması açmak demektir. Bu entegrasyon TomTom'un trafik bildirimlerini Home Assistant'a getirir: sıkışıklıklar, kapalı yollar ve şeritler, yol çalışmaları, kazalar, arızalı araçlar ve yoldaki hava durumu - işe gidiş yolu için ayrıca yolun şu anda ne kadar sürdüğü. Bunlar kontrol panelinizde durabilir, zaten kullandığınız uyarıları besleyebilir ve siz bakmadan "şu anda yolda ne var" sorusunu yanıtlayabilir.

Bir alan veya bir rota yapılandırırsınız. Alan, bir merkez noktası ile bir yarıçaptır. Rota, TomTom tarafından bir başlangıç ve bir varıştan hesaplanır - her sorguda yeniden, anlık trafikle. TomTom'un orada bildirdikleri `geo_location` varlıkları olarak gelir. Bunlar Home Assistant'ın [harita kartında](https://www.home-assistant.io/dashboards/map/) doğrudan çalışır; her biri mesafesini, yolunu, kapsadığı kesimi ve gerçekte ne olduğunu taşır.

Her şey tek bir ücretsiz anahtarla TomTom'un kendi API'lerinden gelir: bir alanın bildirimleri için Traffic Incident Details, canlı bir rota ve üzerindeki bildirimler için Routing API, bir rotanın kurulduğu adresler için Search API ve kartın haritasının üzerine serdiği Traffic Flow karoları.

![Marietta'dan Downtown Atlanta'ya giden bir rotada üç biçimiyle TomTom kartı: yolculuk süresi, trafik gecikmesi, haritada ve rota boyunca trafik akışı, yoldaki kaza ve sıkışıklıklar, tür çubuğu ve Google Maps düğmesiyle dikey ve yatay biçim ile tek satırlık minimal biçim](../../../assets/docs/tomtom-card-overview.png)

Kullanmak için tipik nedenler:

- **Yeni bir şey çıktığı anda haberiniz olsun.** Bir anlık bildirim, sesli bir duyuru ya da zaten ne kullanıyorsanız. Birlikte gelen [taslak](blueprint/) bunu hiç YAML olmadan kurar.
- **Yola çıkmadan önce yolda ne olduğunu sorun.** Şu anda bildirilen her şeyi listeleyen tek bir ileti - belirli bir saatte, evden çıktığınızda veya istek üzerine.
- **Yolun şu anda ne kadar sürdüğünü bilin.** Başlangıçtan varışa bir rota her sorguda anlık trafikle hesaplanır: şu anda en hızlı olan yol, kaç dakika sürdüğü ve bunun kaçının gecikme olduğu, sensör olarak ve kartta - ve tam o yoldaki bildirimler. Bkz. [Rota](route/).
- **Bir kontrol paneline koyun.** [TomTom kartı](card/) entegrasyonla birlikte gelir: girdinin bildirimleri en yakını başta olmak üzere liste halinde, üstlerinde bir harita, her bildirimin kapsadığı yol kesimi simgesinin altına çizilmiş ve yolculuk süresi başlığın altında büyük olarak. İndirilecek bir şey ve kaydedilecek bir kaynak yoktur.
- **Trafiğin nasıl aktığını görün.** Kartın haritası TomTom'un trafik akışını yolların üzerine serer; siz bakarken ekrandaki görünüm için getirilir - böylece izlenen bir işe gidiş yolu, sıkışıklığın oluştuğunu daha bildirilmeden gösterir. Bkz. [Trafik akışı](card-traffic/).
- **Haritada görün**, her bildirim türü için bir simgeyle, girdi başına bir harita kaynağında.
- **Bir daire yerine işe gidiş yolunu izleyin.** Rotayı TomTom hesaplasın, arama onun boyunca yapılsın.
- **Bir bildirimi tek satırda yazdırın.** Her varlık hazır bir `summary` taşır; böylece bir kart veya ileti altı alan yerine tek alan kullanır.

TomTom her bildirimi on üç türden birinin altına koyar: trafik sıkışıklığı, kapalı şerit, kapalı yol, yol çalışması, kaza, arızalı araç, tehlikeli koşullar, sis, yağmur, buzlanma, rüzgar, su baskını - ve adlandıramadığı her şey. Her biri girdide bir anahtardır; böylece bir girdi yalnızca kapalı yolları ve kazaları bildirirken bir diğeri her şeyi alabilir; bkz. [Bildirim türleri](kinds/).

Bir şey daha yalnızca kartta yaşar, bir varlıkta değil: [trafik akışı](card-traffic/), yani trafiğin üzerlerinde nasıl aktığına göre renklendirilmiş yollar; haritanın ekrandaki bölümü için ve yalnızca birisi ona bakarken getirilir.

## Hızlı başlangıç

1. [Marketplace (HACS)](installation/#marketplace-hacs) üzerinden veya [elle](installation/#elle-kurulum) **kurun**.
2. Ücretsiz bir TomTom API anahtarı alın - ilk girdinin kurulumu nasıl yapılacağını anlatır ve bir dakika sürer: [developer.tomtom.com](https://developer.tomtom.com/) adresinde kaydolun, anahtar panoda hazır bekler. Ödeme yöntemi yok.
3. **Ayarlar → Cihazlar ve hizmetler → Entegrasyon ekle** yolunu izleyin ve "TomTom" arayın. Anahtarı yapıştırın, her yeni rotanın başlayacağı varsayılanları ayarlayın - ya da olduğu gibi bırakın - ve ya bitirin ya da doğrudan ilk girdinize geçin: ad verin ve bir arama modu seçin ([Alan, takipçi veya rota ekleme](setup/)).
4. Neyin bildirileceğini seçin: on üç [bildirim türü](kinds/). Varsayılan olarak hepsi açıktır.
5. Bir kontrol paneline koyun. **Kart Ekle → TomTom** size [entegrasyonla birlikte gelen kartı](card/) verir. Ya da girdinin `tomtom_<entry>` kaynağını [harita kartına](map-card/) ekleyin.
6. Kendiniz bakmak yerine haberdar edilmek mi istiyorsunuz? Entegrasyonla birlikte kurulan [Report Alerts taslağından](blueprint/) bir otomasyon oluşturun. YAML gerekmez.

Entegrasyonun kendisini yalnızca bir kez ekleyin. Sonraki her girdi "TomTom" kutucuğunun kendi **Giriş ekle** düğmesiyle eklenir - alan veya rota başına bir tane, her birinin kendi varlıklarıyla. Anahtar bir kez sorulur ve hepsine hizmet eder.

Kurulumun tamamı budur. Diğer sayfalar tek tek seçenekleri daha ayrıntılı ele alır.
