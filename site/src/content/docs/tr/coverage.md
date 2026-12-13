---
title: "Dünya genelinde"
description: "TomTom, blitzer.de ve Lufop'un nerede bildirim verdiği ve vermedikleri yerde ne beklenebileceği."
---

Entegrasyon ve kartı her yerde 30 dil konuşur. Listeyi neyin doldurduğu, alanın veya rotanın nerede bulunduğuna bağlıdır, çünkü her kaynak kendi ülkelerinde bildirim verir:

| Kaynak | Nerede bildirim verir |
|---|---|
| **TomTom** | 70'ten fazla ülkede sıkışıklıklar, kapalı yollar, yol çalışmaları ve kazalar - Avrupa'nın büyük bölümü, Amerika Birleşik Devletleri ve Kanada, Asya ve Orta Doğu'nun büyük kısmı, Avustralya ve Yeni Zelanda, Afrika ve Latin Amerika'nın bazı bölümleri; bkz. TomTom'un [pazar kapsamı](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Rotalar ve yolculuk süreleri TomTom'un haritası olan her yerde çalışır. Bu entegrasyonun kullandığı Traffic API'nin kapsamadıkları: Japonya ve Çin. Güney Kore'ye yalnızca entegrasyonun kullanmadığı ayrı bir Kore uç noktası üzerinden hizmet verilir. |
| **blitzer.de** | Hız kameraları ve denetimler; en güçlü olduğu yer Almanya ve Avrupa'nın geri kalanıdır, daha uzaklarda da kameralar vardır - örneğin Dubai. Japonya'da yoktur. |
| **Lufop** | Ülke listesindeki 24 ülke: Avrupa'nın büyük bölümü, Birleşik Krallık, Kanada, Avustralya, Yeni Zelanda, Fas ve Birleşik Arap Emirlikleri. Ücretsiz planı Fransa, Belçika ve İsviçre içindir; ücretli bir plan geri kalanını açar. |

Bu nedenle Japonya'daki bir rota yolculuk süresini ve uzunluğunu, bir de boş bir liste gösterir. Arapça ve İbranice, kart dahil, sağdan sola okunur.

![Sağdan sola okunan Arapça kart: Dubai'de yolculuk süresiyle bir rota, TomTom'dan bir sıkışıklık ve blitzer.de ile Lufop'tan kırmızı ışık ve hız kameraları](../../../assets/docs/tomtom-card-dubai.png)

![Japonca kart: Yokohama'dan Tokyo Station'a yolculuk süresi ve uzunluğuyla bir rota; TomTom'un Traffic API'si Japonya'yı kapsamadığı için bildirim yok](../../../assets/docs/tomtom-card-japan.png)

Bu üçünün boş bıraktığı bir ülke için herkese açık API'si olan bir kaynak biliyor musunuz? Önerileriniz [özellik isteği](https://github.com/somansch/tomtom/issues) olarak memnuniyetle karşılanır.
