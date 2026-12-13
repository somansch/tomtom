---
title: "Rota"
description: "TomTom'un her sorguda anlık trafikle yeniden hesapladığı bir rota: kutuları, sensörleri ve maliyeti."
---

TomTom'un bir başlangıç, bir varış ve isteğe bağlı ara noktalardan hesapladığı - ve her sorguda anlık trafikle yeniden hesapladığı - bir rota: şu anda en hızlı olan yol, ne kadar sürdüğü, bunun ne kadarının gecikme olduğu ve tam o yoldaki bildirimler. Her uç bir bölge, haritada bir nokta veya bir adrestir; adres TomTom'un Geocoding hizmetiyle aranır ve kabul edilmeden önce size gösterilir.

## Kutular

| Kutu | Açıklama |
|---|---|
| **Dönüş yolunu da oluştur** | Varıştan başlangıca, o yönde hesaplanan ikinci bir girdi - otoyolda dönüş yolu karşı şerittir ve birindeki sıkışıklık diğerinde yoktur. **Dönüş yolunun adı** ona ad verir; örneğin "Ev" ve "İş". Yalnızca bir rota kurulurken sunulur. |
| **Rotanın güncel tutulduğu günler**, **Başlangıç saati**, **Bitiş saati** | Rotanın ne zaman sorgulandığı. Bu saatlerin dışında - `tomtom.refresh` eylemi isteyene kadar - ne rota ne bildirimler, hiçbir şey getirilmez. Her gün ve iki uçta aynı saat, her zaman demektir; gece yarısını aşan bir aralık ertesi güne sarkar. Günün başka bir saatinde sürüldüğü için dönüş yolunun aynı formda kendi saatleri vardır. |
| **Bildirimlerin ayrıntılarını getir** | Yeni bir bildirimin geri kalanının Incident Details'e sorulup sorulmayacağı: kesimin tamamı, nerede başlayıp nerede bittiği, yol numaraları, TomTom'un ifadesi ve saatleri - her beş yeni bildirim için bir istek. Varsayılan olarak açıktır. Kapalıyken rota hiç Incident Details isteği harcamaz ve bildirimleri rotanın kendisinin bildirdiğini gösterir: tür, yer ve gecikme. |
| **Ayrıntıların getirilmesi arasındaki dakika** | Ayrıntıların ne sıklıkta istendiği; rotanın ne sıklıkta sorgulandığından bağımsızdır. Boş - varsayılan - her sorguda demektir. 30 ile yeni bir bildirim, rotanın bildirdiği haliyle hemen görünür ve ayrıntıları yarım saat içinde gelir: birkaç bildirim tek istekte, bu arada yeniden çözülmüş bir sıkışıklık için ise hiç istek yok. |

Rotanın kendisi birkaç yüz noktaya seyreltilip girdiyle birlikte saklanır ve her sorguda o anın rotasıyla değiştirilir. En hızlı yol başka bir yol olduğunda girdi bir `tomtom_route_changed` olayı tetikler.

## Bir rotanın kattıkları

Canlı bir rota, bildirimlerinden fazlasını getirir:

- Üç sensör daha: dakika ve kilometre olarak **Yolculuk süresi**, **Trafik gecikmesi** ve **Rota uzunluğu**; öznitelik olarak trafiksiz süre, o saat için tipik süre ve hesaplandıkları an.
- **Gecikme**, yolculuk süresinden boş yoldaki sürenin çıkarılmış halidir - yolda ne durursa dursun. TomTom'un kendi `trafficDelayInSeconds` değeri yalnızca sıkışıklıkları sayar; ağır ilerlenen bir yol çalışması ise onun saymadığı dakikalara mal olur.
- [Kartta](../card/): başlığın altında büyük yolculuk süresi, altında ne kadarının trafik olduğunu yeşil, sarı veya kırmızıyla söyleyen satır ve rotanın trafiğin yavaşlattığı kesimleri, çizgi boyunca renklendirilmiş.
- Bildirimlerin kendisi ek istek olmadan her rotayla gelir: Routing API, rotanın içinden geçtiklerini - bir sıkışıklık, yol çalışması, kapalı yol, kaza - her biri TomTom'un kimliğiyle rotanın bölümleri olarak bildirir. Yeni olanlar için geri kalanı Incident Details'e sorulur - TomTom'un ifadesi, yol, kesimin nerede başlayıp bittiği, ne zamandan beri ve ne zamana kadar - istek başına beş bildirim; yanıt saklanır, böylece bir saat süren bir sıkışıklık her sorguda değil, bir kez aranır. Sırası gelene kadar bir bildirim, bölümün söylediğini gösterir. Yalnızca girdinin gösterdiği bildirimler aranır - kapatılmış bir tür, **Şu gecikmeden itibaren trafik sıkışıklığı** altındaki bir sıkışıklık veya kara listedeki bir bildirim istek harcamaz - ve **Bildirimlerin ayrıntılarını getir** aramaları kapatır veya seyrekleştirir.

## İşe gidiş yolu için önerilen

Bir gidiş rotası ve dönüş yolu, her biri kendi saatleriyle - işe gidiş için hafta içi 06:00 - 09:00, eve dönüş için 15:00 - 19:00 - ve 15 dakikada bir sorgu. Bu saatler içinde her sorgu bir Routing isteği, ayrıca her beş yeni bildirim için bir Incident Details isteğidir; dışında hiç istek yoktur.
