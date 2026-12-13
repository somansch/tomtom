---
title: "API anahtarı"
description: "Ücretsiz bir TomTom API anahtarının nasıl alınacağı, nerede saklandığı ve TomTom'un neyi gördüğü."
---

Buradaki her şey TomTom'dan gelir ve bunun için bir API anahtarı gerekir. Ücretsizdir ve girilecek bir ödeme yöntemi yoktur:

1. [developer.tomtom.com](https://developer.tomtom.com/) adresinde kaydolun.
2. Hemen ardından panodaki **API & SDK Keys** altında *My First API key* adlı bir anahtar, her API etkin olarak zaten listelenir. Onu kopyalayın.
3. İlk girdinin kurulumuna yapıştırın. Home Assistant'ın kendi özel deposunda saklanır, asla bir girdide değil, ve bu kurulumun her girdisine hizmet eder. **TomTom Ayarlar** girdisindeki **Yapılandır** onu hepsi için değiştirir.

## TomTom'un gördüğü

Bir girdinin konusu ne ise o, başka hiçbir şey değil: bir alanın veya takipçinin aradığı kutu, bir rotanın başlangıcı, varışı ve ara noktaları ve yazdığınız haliyle bir adres. Home Assistant'ınızın ev konumu asla gönderilmez - anahtar denetimi Amsterdam'daki sabit bir noktayı sorar ve bir adres evinize öncelik verilmeden aranır; bu yüzden iki şehirde bulunan bir sokak için şehri de yazmanız gerekir.
