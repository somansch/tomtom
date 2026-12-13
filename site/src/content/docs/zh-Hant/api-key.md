---
title: "API 金鑰"
description: "如何取得免費的 TomTom API 金鑰、它存放在哪裡，以及 TomTom 會看到什麼。"
---

這裡的所有資料都來自 TomTom，需要一組 API 金鑰。它是免費的，也不必輸入付款方式：

1. 到 [developer.tomtom.com](https://developer.tomtom.com/) 註冊。
2. 註冊後，儀表板的 **API & SDK Keys** 已列出一組金鑰 *My First API key*，所有 API 都已啟用。複製它。
3. 貼到第一個項目的設定中。它存放在 Home Assistant 自己的私有儲存空間，絕不會放在項目裡，並供這個安裝的所有項目使用。**TomTom 設定** 項目的 **設定** 可為所有項目更換金鑰。

## TomTom 會看到什麼

只有項目本身涉及的內容，別無其他：範圍或追蹤器搜尋的方框、路線的起點、終點與途經點，以及你輸入的地址原文。你的 Home Assistant 的住家位置絕不會送出——檢查金鑰時查詢的是阿姆斯特丹的一個固定點，查詢地址時也不會偏向你的住家，因此兩個城鎮都有的街道，需要連同城鎮一起輸入。
