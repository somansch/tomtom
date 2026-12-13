---
title: "TomTom kartı"
description: "Entegrasyonla birlikte gelen kart: ekleme, üç biçimi ve yapabildikleri."
---

Entegrasyonun kendi kartı. Girdi başına "şu anda yolumda ne var" sorusunu yanıtlayan tek bir liste: TomTom'un onun için sahip olduğu her bildirim, en yakını başta, üstlerinde listeyi yansıtabilen veya yönetebilen bir haritayla - ve canlı bir rotada yolun şu anda ne kadar sürdüğü.

Entegrasyonla birlikte gelir. İndirilecek, `www` içine kopyalanacak veya kontrol paneli kaynağı olarak kaydedilecek bir şey yoktur: kart orada, kart seçicide **TomTom** altındadır. **Ayarlar → Kontrol panelleri → Kaynaklar** altında görünen kaynak entegrasyonun kendisininkidir.

Çizdiği her şey zaten arayüzün kendi durumundadır: bildirimler `geo_location` varlıklarıdır, girdi adları ve arama modları cihaz kaydından, "son güncelleme" anı ve yolculuk süresi girdinin **Bildirimler** sensöründen, hâlâ yeni sayılanlar ise girdinin kendi süresinden gelir. Mesafeler [TomTom Ayarlar](../setup/#tomtom-ayarlar) altında ayarlandığı gibi ya da Home Assistant'ınızın birim sistemine göre km veya mil olarak gelir; sayılar, saatler ve tarihler profilinizin söylediği gibi yazılır - onun sayı, saat ve tarih biçimi ve saat dilimiyle.

Kartı, düzenleyicisiyle birlikte, bu sitenin [başlangıç sayfasında](../../#playground) deneyebilirsiniz.

## Ekleme

- **Kart Ekle → TomTom.** Girdi seçilmemişse kart, yapılandırılmış her girdiyi kendi açılır listesinde sunar.
- **Kart seçicinin "Varlığa göre" sekmesi.** Herhangi bir bildirimi, sayıyı veya süreyi seçin; kart onun için, varlığın ait olduğu girdiye zaten sabitlenmiş olarak sunulur.

## Biçimler

`layout`, düzenleyicideki ilk ayar. Resim üçünü de Atlanta'daki bir rotada gösterir:

![Marietta'dan Downtown Atlanta'ya giden bir rotada üç biçimiyle TomTom kartı: yolculuk süresi, trafik gecikmesi, haritada ve rota boyunca trafik akışı, yoldaki kaza ve sıkışıklıklar, tür çubuğu ve Google Maps düğmesiyle dikey ve yatay biçim ile tek satırlık minimal biçim](../../../assets/docs/tomtom-card-overview.png)

| Değer | Ne olduğu |
|---|---|
| `portrait` | Üstte harita, altta liste. Varsayılan. |
| `landscape` | Harita ve liste yan yana. |
| `minimal` | En fazla dört bölüm taşıyan tek satır - girdinin bildirdiği her şey, bunlardan hâlâ yeni olanlar, aralarındaki sıkışıklıkların kaybettirdiği süre ve canlı bir rotada şu anda ne kadar sürdüğü, gecikmesine göre renklendirilmiş - her biri açılır pencereyi saydığı şeyle açar. |

## Yapabildikleri

- **Girdiyi kartta seçin** veya kartı birine sabitleyin.
- **Canlı bir rotanın şu anda ne kadar sürdüğünü gösterin.** Yolculuk süresi başlığın altında büyük durur; altındaki satır bunun ne kadarının trafik olduğunu, seçtiğiniz eşiklere göre yeşil, sarı veya kırmızıyla söyler.
- **Listeye yanıt veren bir harita.** Bir girdiye tıklamak haritayı o bildirime ortalayabilir.
- **Haritada bir rota çizin**, bildirimlerin altında, kart onu ilk çizdiğinde görünüme sığdırılmış; bir rota girdisinde her mesafe, başlangıcından itibaren rota boyunca yoldur, böylece liste sürüş sırasıyla okunur.
- **Her bildirimin kapsadığı yol kesimini çizin**, simgesinin altında türünün renginde bir şerit olarak: kapalı bir yol için ortası boyunca beyaz çizgili koyu kırmızı; yol çalışması ve kapalı şerit için turuncu; sıkışıklık için kırmızı; geri kalan her şey için kehribar. Haritadaki simge ve bildirimin satırının başındaki simge de bu rengi taşır; böylece liste harita gibi okunur.
- **Bildirim türü başına kendi simgeniz ve renginiz**, **Düzen → Genel → Bildirim türleri** altında - haritadaki işaretçide, yol boyunca şeritte, listede ve çubukta. Boş bırakılırsa entegrasyonun simgesi ve yukarıdaki renkler kalır.
- **Haritadaki türlerin çubuğu**, harita ile liste arasında, haritadaki her tür için bir simge ve kaç tane olduğu; bir tıklama o türü haritada ve listede gizler, ikincisi geri getirir - bu tarayıcıda bu kart için hatırlanır.
- **Bir bildirime tıklamak sayfasını açar.** Haritanın ayarlarındaki **Haritaya tıklama bildirimi açar**, bir simgeye tıklandığında blitzer.de bildirimini blitzer.de'nin haritasında, TomTom bildirimini ise TomTom'un rota planlayıcısında, kesimine yakınlaştırılmış olarak açar. Lufop'un bir radar için sayfası yoktur.
- **Hiçbir şey bildirilmezken haritayı koruyun**, girdinin aradığı daireye veya rotasına sığdırılmış olarak.
- **Kendine ait bir harita teması.** **Düzen → Harita** altındaki **Harita teması**, kontrol panelinin teması ne olursa olsun haritayı açık veya koyu çizer - örneğin koyu bir kontrol panelinde açık bir harita; **Otomatik**, Home Assistant'ın temasını izler.
- **Girdiyi Google Maps'te açın.** **Ayarlar → Genel** altındaki **Google Maps düğmesini göster**, haritanın sağ üstüne ve minimal biçimin açılır penceresindeki haritaya Google'ın iğnesini koyar. Bir tıklama, rotayı başlangıcı, durakları ve varışıyla Google'ın rota planlayıcısında, bir alanı veya takipçiyi ise merkezinde, yeni bir sekmede açar. Varsayılan olarak kapalıdır.
- **Trafik akışını gösterin.** TomTom'un yollar için kendi renklendirmesi, kart görünürken haritanın üzerine serilir. Bkz. [Trafik akışı](../card-traffic/).
- **Liste haritayı izler.** Harita girdinin her bildirimini gösterir; liste ise görünen bölümünün içindekileri - kaydırın veya yakınlaştırın, liste izler. **İçerik** altındaki **Liste haritayı izler** bunu kapatır ve liste hepsini gösterir. Her bildirimin simgesi kendi noktasının üzerinde durur, bir grubun balonu da öyle - altındaki bir kuyrukta değil - böylece bir bildirimin nerede olduğu haritadan okunabilir.
- **Kartta bir rota planlayın**, başlangıç, duraklar ve varışla, ve onu girdi olarak kaydedin. Bkz. [Rota planlama](../card-planner/).
- **Mesafeye, en yeniye veya en eskiye göre sıralayın.** **Mesafeyi girdinin merkezinden, haritadan ya da bir kişi veya bölgeden ölçün.**
- **Yeni olanı işaretleyin**, girdinin kendi sürelerine göre, kartı yeni bildirimlere daraltan bir rozetle.
- **Sıkışıklıkların kaybettirdiği süreyi söyleyin**: YENİ rozetinin yanındaki kırmızı rozet, gecikme taşıyan her bildirimin gecikmesini toplar ve tıklandığında kartı bu bildirimlere daraltır.
- **Uzun bir listeyi katlayın**, girdinin en son ne kadar önce getirildiğini de söyleyen bir düğmeyle **istek üzerine yenileyin** ve **minimal biçimde bir dokunma eylemi** kullanın.
- **Bir şey eksik olduğunda söyleyin.** Listenin ve açılır penceredeki listenin üstünde bir satır: girdinin son güncellemesi başarısız olduğunda ve gösterilen önceki durumken, Incident Details isteği kalmadığı için bir alan veya takipçi TomTom bildirimleri olmadan çalışırken ve bir rotanın yeni bildirimleri ayrıntısız gelirken.

![Elizabeth'ten Newark ve Clifton'ı geçerek Paterson, New Jersey'ye giden bir rotanın haritasında sağ üstteki Google Maps düğmesi; ipucunda Google Maps'te aç yazıyor](../../../assets/docs/tomtom-card-google-maps.png)
