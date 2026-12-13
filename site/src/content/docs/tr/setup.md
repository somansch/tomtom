---
title: "Yapılandırma"
description: "Entegrasyonu ve ilk girdisini ekleme, üç arama modu ve TomTom Ayarlar girdisi."
---

**Ayarlar → Cihazlar ve hizmetler** yolunu izleyin. Sağ alttaki **Entegrasyon ekle** düğmesini kullanın ve "TomTom" arayın. İlk seferinde bu, kurulumun kendisidir: [API anahtarı](../api-key/), ardından [yeni rotalar için varsayılanlar](#tomtom-ayarlar) - günler ve saatler, dönüş yolu, bildirim türleri ve her rotanın başladığı isteğe bağlı ayarlar, hepsi sonradan **TomTom Ayarlar → Yapılandır** altında değiştirilebilir - ve sonra seçim: **Kurulumu bitir** veya **İlk alanı, takipçiyi veya rotayı şimdi ekle**.

Entegrasyon yalnızca bir kez eklenir. Yerleri izlemek için - örneğin hem "Ev" hem "İşe gidiş" - "TomTom" kutucuğunu açın ve onun kendi **Giriş ekle** düğmesini kullanın. Alan veya rota başına bir girdi, her birinin kendi varlıklarıyla.

## Arama modları

Girdiye ad verdikten sonra bir arama modu seçin:

- **Alan (yarıçap)** - klasik mod: bir merkez noktası ile bir yarıçap dairesi - bkz. [Alan ve cihaz takipçisi](../area/).
- **Cihaz takipçisi (yarıçap)** - aynı daire, sabit bir nokta yerine bir takipçinin çevresinde - bkz. [Cihaz takipçisi](../area/#cihaz-takipçisi-yarıçap).
- **Rota (başlangıç/varış, canlı trafikle)** - TomTom'un bir başlangıç, bir varış ve isteğe bağlı ara noktalardan, her sorguda yeniden hesapladığı rota - bkz. [Rota](../route/).

Anahtar kurulum sırasında verildi, bu yüzden hiçbir girdi onu sormaz; **TomTom Ayarlar** girdisindeki **Yapılandır** onu değiştirir.

## Bir girdiyi değiştirme

Her alan sonradan değiştirilebilir. **Ayarlar → Cihazlar ve hizmetler** sayfasını açın, girdiyi bulun ve **Yapılandır** düğmesine tıklayın. Anahtar, her girdi için tek bir yerde değiştirilir: entegrasyonun kendisi için oluşturduğu **TomTom Ayarlar** girdisindeki **Yapılandır**.

## TomTom Ayarlar

**⚙ TomTom Ayarlar**, kurulumun herhangi bir alan veya rotadan önce kendiliğinden oluşturduğu bir girdidir. Onun **Yapılandır** seçeneğinde beş şey vardır:

- **API anahtarı**, her girdi için - bkz. [API anahtarı](../api-key/).
- **Yeni rotalar için varsayılanlar** - bir rotanın güncel tutulduğu günler ve saatler, dönüş yolunun onunla birlikte oluşturulup oluşturulmayacağı, bildirim türleri ve her yeni rotanın başladığı isteğe bağlı ayarlar ile kartta planlanan bir rotanın başladığı varlık.
- **Kota uyarısı** - bkz. [Kota](../quota/).
- **Veri kaynakları** - bkz. [Veri kaynakları](../data-sources/).
- **Mesafe birimi** - Home Assistant'ın geri kalanı neyle ölçerse ölçsün, tüm girdiler için bir kerede kilometre veya mil: bildirimlerin mesafeleri, `summary` değerleri, olaylar ve karttaki her şey. Varsayılan: **Home Assistant'ın birimi**. **Rota uzunluğu** sensörünün kendi birimi vardır; varlığın ayarlarından değiştirilir.

![TomTom Ayarlar girdisindeki Yapılandır: API anahtarını değiştirme, yeni rotalar için varsayılanlar, kota uyarısı ve veri kaynakları](../../../assets/docs/tomtom-config.png)
