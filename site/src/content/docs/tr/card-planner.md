---
title: "Rota planlama"
description: "Karttaki planlayıcı: yerleri seçme, rotayı trafiğiyle hesaplama ve girdi olarak kaydetme."
---

Kart bir rotayı anında hesaplar: yerleri seçin, yolu trafiği ve bildirimleriyle görün ve saklamaya değerse girdi olarak tutun.

## Yerler

Girdi açılır listesinin sonundaki **+ Yeni rota**, altında bir planlayıcı açar: başlangıç, istediğiniz kadar durak ve varış. Her biri bir varlığın konumu, bir bölge, haritanın merkezi veya siz yazarken önerilerle gelen bir adrestir - yalnızca kendi ülkenizden değil, her yerden, ve asla evinizin konumuna öncelik verilmeden. Uçları değiştirin, durak ekleyin veya kaldırın.

![Planlayıcının yer seçicisi: bir varlığın konumu, bir bölge, haritanın merkezi veya bir adres](../../../assets/docs/tomtom-card-new-route.png)

## Hesapla

**Hesapla**, TomTom'un o anki rotasını trafik akışıyla çizer - trafiğin serbest aktığı yerde yeşil, TomTom'un gecikme saptadığı yerde sarı, turuncu veya kırmızı, kapalı yerde gri - turuncu bir kenar içinde, yolculuk süresi ve gecikmesiyle. Üzerindeki bildirimler girdinin kendisininkilerin yerini alır: haritada rota boyunca simgeler olarak ve listede, başlangıçtan itibaren rota boyunca mesafeleriyle. blitzer.de veya Lufop açıksa rota boyunca kameraları ve denetimleri de aralarındadır; yeni rotalar için varsayılanların her kaynak için açtığı türlerle sorulur.

**Vazgeç** veya planlayıcıyı kapatmak, girdinin kendi rotasını veya dairesini ve bildirimlerini geri getirir.

![Sweetwater'dan Port of Miami, Florida'ya planlanmış bir rota; turuncu bir kenar içinde trafik akışıyla çizilmiş, yolculuk süresi, gecikmesi, uzunluğu ve iki bildirimiyle, bir sıkışıklık ve yol çalışması, rota girdisi olarak kaydedilmeye hazır](../../../assets/docs/tomtom-card-new-route-FL.png)

## Rota olarak kaydet

**Rota olarak kaydet**, [TomTom Ayarlar](../setup/#tomtom-ayarlar) altındaki varsayılanlarla ondan bir rota girdisi oluşturur ve kart, ilk sorgusu gelir gelmez ona geçer. Düğme yöneticiler içindir; Home Assistant yalnızca onların girdi oluşturmasına izin verir. Diğer herkes rotayı ve rakamlarını düğme olmadan görür.

Yatay biçimde planlayıcı haritanın yanında, listenin üstünde durur. Minimal biçimde yoktur. Bir önizlemenin ve kaydedilen bir rotanın maliyeti [bir sorgunun maliyeti](../quota/#bir-sorgunun-maliyeti) altında listelenir.
