---
title: "Kota"
description: "Her sorgunun maliyeti, entegrasyonun nasıl saydığı, ne zaman uyardığı ve bir kota tükendiğinde ne olduğu."
---

TomTom'un ücretsiz kotası, API başına ayda belirli bir istek sayısıdır. Entegrasyon gönderdiği her isteği sayar, ayın istekleri tükenmeden uyarır, bir günün harcadığını sınırlayabilir ve bir API'nin isteği kalmadığında her girdiyi çalışır tutar.

## Bir sorgunun maliyeti

| API | Ne için kullanılır | Ayda ücretsiz |
|---|---|---|
| Traffic Incident Details | bir alanın veya takipçinin bildirimleri: sorgu başına bir istek, aramanın her 10.000 km²'si için bir tane daha. Bir rotada her beş yeni bildirim için bir tane, bir kez sorulur | **2.500** |
| Routing | canlı bir rota ve üzerindeki bildirimler: saatleri içinde sorgu başına bir istek; kartın planlayıcısında önizleme için bir tane ve kaydedildiğinde bir tane (dönüş yoluyla iki) | 20.000 |
| Search (Geocoding) | bir rotanın kurulduğu adresler; anahtarı denetleyen tek arama | 20.000 |
| Search API | kartın planlayıcısında bir adres yazılırken gelen öneriler: duraklama başına bir istek (üç harften itibaren) | **2.500** |
| Traffic Flow raster karoları | kartın haritasındaki akış: görünüm başına birkaç tane, birisi bakarken girdinin her sorgusunda yeniden getirilir | 200.000 |

Plan yaparken esas alınacak olan Incident Details'in 2.500'üdür: kurulumun her girdisi birlikte saatte yaklaşık üç sorgu demektir. Varsayılan saatlik aralıkta bir alan ayda yaklaşık 720 harcar; canlı bir rota yalnızca yeni bildirimlerinin maliyetini, çünkü bildirimlerin kendisi Routing isteğiyle gelir. Her form, girdisinin maliyetini söyler. TomTom'un ücretsiz kotanın ötesi için aldığı ücret [fiyat sayfasındadır](https://developer.tomtom.com/pricing).

Sayıyı düşük tutanlar:

- Bir alanda veya takipçide **daha uzun bir güncelleme aralığı**: her sorgu bir Incident Details isteğidir. **0** ile girdi yalnızca `tomtom.refresh` eylemi istediğinde getirilir.
- **Bir rotada günler ve saatler**: bunların dışında hiçbir şey getirilmez.
- Bir rotada **Bildirimlerin ayrıntılarını getir** kapalı ya da altındaki **Ayrıntıların getirilmesi arasındaki dakika** - bkz. [Rota (başlangıç/varış)](../route/).
- **Daha az kartta trafik akışı**: karolarının kendi kotası vardır.

## Sayım

Her girdi, öznitelik olarak API başına sayıyla bir **Bu ayki TomTom istekleri** sensörü ve yanında API başına bir sensör taşır. **TomTom Genel** cihazında aynısı tüm girdiler için birlikte bulunur; böylece ayın harcaması cihaz sayfasında ve geçmiştedir - bkz. [Oluşturulan varlıklar](../entities/). Bu entegrasyonun istediklerini sayarlar: başka yerde de kullanılan bir anahtar TomTom'da daha yüksekte durur.

![TomTom Genel'in tanılama sensörleri: bu ayki tüm istekler, blitzer.de ve akış karoları dahil API başına bir sayaç, bugünkü Lufop ve sorun olmadığını gösteren Kota risk altında](../../../assets/docs/tomtom-quota-check.png)

## Ay bitmeden gelen uyarı

Ayın sekizinci gününden itibaren her API'nin sayısı, o ana kadarki hızla ve ayın kendi uzunluğuyla ay sonuna yansıtılır. Uyarı iki aşamada gelir; her biri **Ayarlar → Sistem → Onarımlar** altında API'yi ve sayıları belirten bir onarımdır - "18 gün sonra 20000 ücretsiz Routing isteğinden 14200 tanesi kullanıldı; bu hızla ay sonuna kadar yaklaşık 24500":

| Aşama | Ne zaman | Onarım |
|---|---|---|
| Birinci | Tahmin ücretsiz kotanın bir payına ulaşır - başka türlü ayarlanmadıkça %80. | **Ayın Routing istekleri azalıyor** |
| İkinci | Tahmin kotanın tamamına ulaşır. | **Routing kotası ayı çıkarmayacak** |

İkisi de hız düşünce ve yeni ayla birlikte kendiliğinden kalkar. TomTom Genel'deki **Kota risk altında** sensörü, bunu iletecek bir otomasyon için iki aşama boyunca da açıktır ve tahmin, API başına her sensörde `projected_month` olarak bulunur.

## Incident Details için günlük sınır

Bir uyarı hiçbir şeyi durdurmaz; günün sınırı durdurur. **Günde en çok Incident Details isteği**, tüm girdileri birlikte, UTC gece yarısından gece yarısına sayar. Sınıra ulaşılınca ertesi güne kadar Incident Details isteği gönderilmez - [tükenmiş bir kotanın](#bir-kota-tükendiğinde) etkisiyle - ve **Günün Incident Details istekleri kullanıldı** onarımı sayıyı, sınırı ve bittiği saati sizin saat diliminizde belirtir. Bu sırada **Kota risk altında** açıktır.

Başka türlü ayarlanmadıkça **80**; bu, 2.500'ün ay boyunca yetmesini sağlar; **0** sınır yok demektir. 15 dakikada bir sorgulanan tek bir alan günde 96 eder: aralığını uzatın ya da sayıyı yükseltin.

## Bir kota tükendiğinde

TomTom API başına sayar ve isteği kalmayana *insufficient funds* yanıtını verirken diğerleri yanıt vermeyi sürdürür. Bu, reddedilmiş bir anahtar değildir: entegrasyon, API ve ayın sayısıyla **TomTom'da Incident Details isteği kalmadı** onarımını oluşturur ve her girdi hâlâ alabildikleriyle çalışmayı sürdürür.

| Girdi | Incident Details olmadan |
|---|---|
| Alan, takipçi | TomTom bildirimi yok. Ek kaynakların hız kameraları ve trafik akışı kalır. |
| Rota | Rota, yolculuk süresi ve bildirimleri kalır. Yeni bildirimler rotanın kendisinin bildirdiği gibi gelir - tür, yer ve gecikme - kesimin tamamı, yol numaraları, TomTom'un ifadesi ve saatleri olmadan. |

- Girdinin **Bildirimler** sensörü bu süre boyunca `incident_details_ok: false` gösterir ve [kart](../card/) bunu listesinin üstünde belirtir.
- API, ona yönelik bir sonraki istekle yeniden sorulur, retten en erken bir saat sonra. Onarım ilk yanıtla kalkar ve onunla geri dönen bildirimler yeni olarak duyurulmaz.
- Routing olmadan bir rota hesaplanamaz: sorgusu başarısız olur - bkz. [bir istek başarısız olduğunda](#bir-istek-başarısız-olduğunda).

![Marietta'dan Downtown Atlanta'ya giden bir rotada kart; yolculuk süresi, haritası ve bir yol çalışması bildirimiyle, listenin üstünde ise şu satır: Yeni bildirimler ayrıntısız geliyor: Incident Details istekleri şimdilik tükendi](../../../assets/docs/tomtom-card-quota-reached.png)

## Kota ayarları

**TomTom Ayarlar → Yapılandır → Kota uyarısı** iki bölümden oluşur; ikisi de açılana kadar katlıdır:

| Bölüm | Kutu | Varsayılan | Ne yapar |
|---|---|---|---|
| **TomTom** | **Ayın istekleri azalınca ya da yetmeyecekse uyar** | açık | [Ayın uyarısının](#ay-bitmeden-gelen-uyarı) iki aşaması. |
| **TomTom** | **Ayın isteklerinin şu payından itibaren uyar** | %80 | İlk aşamanın başladığı yer; %100'de iki aşama birdir. 1.1.0 öncesinden kalan bir kurulum sahip olduğu %100'ü korur. |
| **TomTom** | **Günde en çok Incident Details isteği** | 80 | [Günün sınırı](#incident-details-için-günlük-sınır); 0 sınır yok demektir. |
| **Lufop** | **Günün istekleri azaldığında veya bittiğinde uyar** | açık | Aynısı Lufop'un günü için - bkz. [Veri kaynakları](../data-sources/). |
| **Lufop** | **Günün isteklerinin bu payından itibaren uyar** | %80 | Lufop'un ilk aşamasının başladığı yer; ikincisi günün tüm istekleri kullanıldığında gelir. |

Anahtarlar uyarılar içindir. TomTom'un tükendiğini söylediği bir kota ve ulaşılan bir günlük sınır, anahtarlar ne derse desin bildirilir.

## Bir istek başarısız olduğunda

TomTom'un reddettiği bir istek, girdinin onsuz yapamadığı yerde sorguyu başarısız kılar - çalışmayı bırakan bir anahtar ya da Routing isteği kalmamış bir rota. Art arda üç başarısız sorgu, **Ayarlar → Sistem → Onarımlar** altında nedenini belirten bir onarım oluşturur.

TomTom ayrıca ücretsiz bir anahtarı tüm API'ler genelinde saniyede beş istekle sınırlar. Entegrasyon, kurulumun her isteğini tek bir kapının arkasında tutar: saniyede dört ve aynı anda en fazla dört; böylece her girdiyi aynı anda başlatan bir yeniden başlatma bu sınırın içinde kalır.
