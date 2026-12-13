---
title: "世界各地"
description: "TomTom、blitzer.de 與 Lufop 在哪些地方有通報，以及沒有通報的地方會是什麼情況。"
---

整合與卡片在任何地方都支援 30 種語言。清單中有什麼，則取決於範圍或路線的所在地，因為每個來源都只在自己的國家提供通報：

| 來源 | 通報的地區 |
|---|---|
| **TomTom** | 70 多個國家的塞車、封閉、施工與事故——歐洲大部分地區、美國與加拿大、亞洲與中東的許多地區、澳洲與紐西蘭、非洲與拉丁美洲的部分地區；請見 TomTom 的[市場涵蓋範圍](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage)。只要 TomTom 有地圖的地方，路線與行車時間就能使用。此整合使用的 Traffic API 未涵蓋：日本與中國。南韓只能透過另一個韓國專用端點取得，整合並未使用。 |
| **blitzer.de** | 測速照相與稽查，以德國與歐洲其他地區最為完整，更遠的地方也有照相——例如杜拜。日本沒有。 |
| **Lufop** | 其國家清單中的 24 個國家：歐洲大部分地區、英國、加拿大、澳洲、紐西蘭、摩洛哥與阿拉伯聯合大公國。免費方案適用於法國、比利時與瑞士；付費方案則開放其餘國家。 |

因此，日本的路線會顯示行車時間與長度，以及空的清單。阿拉伯文與希伯來文由右至左閱讀，卡片也是如此。

![阿拉伯文的卡片，由右至左閱讀：杜拜的一條路線，有行車時間、來自 TomTom 的塞車，以及來自 blitzer.de 與 Lufop 的闖紅燈照相與測速照相](../../../assets/docs/tomtom-card-dubai.png)

![日文的卡片：從橫濱到東京車站的路線，有行車時間與長度，沒有通報，因為 TomTom 的 Traffic API 未涵蓋日本](../../../assets/docs/tomtom-card-japan.png)

你知道有哪個來源提供公開 API，且涵蓋這三者沒有資料的國家嗎？歡迎以[功能請求](https://github.com/somansch/tomtom/issues)提出建議。
