---
title: "Alan ve cihaz takipçisi"
description: "Bir alanın ve bir cihaz takipçisinin kutuları: merkez, yarıçap, bildirim türleri, sınırlar ve güncelleme aralığı."
---

Alan, bir merkez noktası ile bir yarıçaptır; takipçi, bir cihazın bulunduğu yerin çevresindeki aynı dairedir. İkisi de aynı şekilde kurulur.

## Alan (yarıçap)

| Kutu | Açıklama |
|---|---|
| **Görünen ad** | Bu girdi için serbestçe seçilen ad. Girdinin cihazını ve onun üzerinden her varlık kimliğini adlandırır (`sensor.home_reports`). Ayrıca her varlıktaki `area` özniteliğidir. Sonradan yeniden adlandırmak güvenlidir: varlıklar adıyla değil, girdiyle tanınır. |
| **Alan** | Haritayı istediğiniz merkez noktasına sürükleyin, ardından yarıçap dairesini ayarlayın. İçindeki her şey, **Bildirimler** altındaki anahtarlara bağlı olarak bildirilir. En fazla **50 km** - TomTom'un tek istekte yanıtladığı en büyük kutu 10.000 km²'dir; bu, kenarı 100 km olan bir karedir. |
| **Bildirimler** | Tür başına bir tane olmak üzere on üç maddelik bir liste - bkz. [Bildirim türleri](../kinds/). Varsayılan olarak hepsi işaretlidir. |
| **Yalnızca TomTom'un emin olduğu bildirimler** | TomTom her bildirimi `certain`, `probable`, `risk_of` veya `improbable` olarak derecelendirir: hareket eden araçlardan ölçülen bir sıkışıklık kesin, bir yol idaresinden gelen yol çalışması olası, bir sürücünün tek başına bildirimi ise bir risktir. Açıkken - varsayılan - ilk ikisi tutulur. Kapalıyken belirsiz olanlar da gelir. |
| **Şu gecikmeden itibaren trafik sıkışıklığı** | Bir sıkışıklık, TomTom'un onun için ölçtüğü gecikme bu kadar dakikaya ulaşınca bildirilir. Varsayılan **0**: her sıkışıklık, birkaç saniyelik olanı bile; 5 sapmaya değenleri tutar. TomTom'un gecikme göndermediği bir sıkışıklık gecikmesiz sayılır. |
| **Bildirim sayısı** | Aynı anda varlık olarak izlenen bildirim sayısının üst sınırı, en yakını başta. Varsayılan 20. Bir şehir merkezinde yüzlerce küçük kapalı yol vardır; sınır varlık listesini okunur tutar. |
| **Güncelleme aralığı** | Sorgular arasındaki dakika. Varsayılan **60** ve dikkat edilecek sayı budur: her sorgu, ayda 2.500 ücretsiz isteği olan TomTom Incident Details'e bir istektir - bkz. [bir sorgunun maliyeti](../quota/#bir-sorgunun-maliyeti). **0** otomatik sorgulamayı kapatır; girdi o zaman yalnızca `tomtom.refresh` eylemiyle yenilenir. Ne ayarlanırsa ayarlansın, yeni bir girdi hemen bir kez veri getirir; her girdi de yeniden başlatmadan sonra aynısını yapar. |
| **Yeni sayılma süresi** | Bir bildirimin kaç dakika yeni sayıldığı; sayı sensöründeki `new` özniteliği ve karttaki YENİ rozeti için. Varsayılan 60. **0** işaretlemeyi kapatır. Girdinin cihaz sayfasında sayı varlığı olarak da bulunur. |
| **Yalnızca bu yollar** | Virgülle ayrılmış yol numaraları, `A8, A99, B2`. Yalnızca TomTom'un bunlardan birinin altına kaydettiği bildirimler tutulur - örneğin bir işe gidiş yolunun otoyolları, yanındaki her ara sokak olmadan. Büyük/küçük harf ve boşluklar önemsizdir. Boş bırakılırsa her yol kalır. |
| **Kara liste** | Dışarıda bırakılacak olayların virgülle ayrılmış kimlikleri. TomTom'un kendi uygulamaları kimliği asla göstermez; bu, bildirimin varlığının ayrıntılarındaki `id` özniteliğidir - ya da `short_id`, yani son tireden sonraki bölümü. |

## Cihaz takipçisi (yarıçap)

Bir alanınkiyle aynı daire, her sorgu anında cihaz takipçisinin bulunduğu yerin çevresinde. Yalnızca şu anda koordinat bildiren takipçiler sunulur: evde ve dışarıda dışında bir şey bilmeyen birinin çevresine daire çizilecek konumu yoktur.

| Kutu | Açıklama |
|---|---|
| **Cihaz takipçisi** | İzlenecek takipçi. |
| **Yarıçap (metre)** | Çevresinde ne genişlikte bir daire aranacağı, 50 ile 50.000 m arası. Varsayılan 1000. |

Geri kalan her şey, kutu kutu, alan formunun aynısıdır. Konumu olmayan bir takipçide sorgu başarısız olur - varlıklar hiçliğin çevresindeki bir daireyi bildirmek yerine kullanılamıyor görünür - ve art arda üç başarısız sorgu, nedenini söyleyen bir onarım oluşturur.
