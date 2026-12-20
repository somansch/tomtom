---
title: "建立的實體"
description: "整合建立的每個感測器、「TomTom 一般」裝置，以及通報的每個屬性。"
---

每個項目會產生以下實體。感測器以你的 Home Assistant 的語言命名：

| 實體 | ID 範例 | 說明 |
|---|---|---|
| 數量感測器：**通報** | `sensor.<entry>_reports` | 項目提供多少則通報——最近的那些，以 **通報數量** 為上限；`in_range` 則表示總共有多少則。它的屬性依類型細分數量，帶有 `last_update` 與 `new` ——以同樣提供的通報計算，因此與卡片的徽章一致——也是唯一能讀取項目設定與即時路線數值的地方：`search_mode`、`new_minutes`、`distance_unit`，以及即時路線上的 `travel_time_minutes`、`traffic_delay_minutes`、`route_distance_km` 與 `route_changed`。項目沒有 Incident Details 可用時——TomTom 已無剩餘，或已達每日上限——`incident_details_ok` 為 false，請見[額度用完時](../quota/#額度用完時)。 |
| 每則通報一個 `geo_location` 實體 | `geo_location.<entry>_road_closed_a8` | 隨通報出現與消失而建立與移除。沒有固定的實體池。以類型與道路命名，或以路段起點的地點命名。 |
| 數字：**視為新通報** | `number.<entry>_new_for` | 通報在多少分鐘內算是新的。與選項表單中的設定相同，放在受其影響的感測器旁。更改它是唯一 **不會** 重建項目的更改。 |
| 按鈕：**更新** | `button.<entry>_refresh` | 不論間隔設定為何，立即查詢此項目。與動作 `tomtom.refresh` 相同。 |
| 診斷感測器：**最後更新** | `sensor.<entry>_last_updated` | 此項目上次查詢通報的時間。 |
| 數量感測器：**所有測速照相**、**新測速照相** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | 提供的通報中有多少來自 blitzer.de 或 Lufop，其中又有多少是在項目的「新」時間內通報的——與 **通報** 計算、卡片顯示的是同一批通報，因此新的數量就是卡片的徽章。新的數量在兩次輪詢之間也會自行隨時間遞減，每分鐘一次。屬性中有各來源（`blitzer`、`lufop`）與各類型的數量、表示超出上限部分的 `in_range`，以及 `sources_ok`：blitzer.de 或 Lufop 沒有回應時為 false，連續三次這樣的輪詢後，其通報會從數量中消失，直到恢復回應。兩個來源都通報的測速照相只計一次，但同時列在兩者之下。 |
| 僅限即時路線：**行車時間**、**交通延誤**、**路線長度** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | 路線此刻需要多久、其中有多少是延誤，以及路線有多長——請見[路線（起點/終點）](../route/)。 |
| 診斷感測器：**本月 TomTom 請求** | `sensor.<entry>_tomtom_requests_this_month` | 此項目在本曆月送往 TomTom 的每次請求，屬性中有各 API 的數量與上個月的總數。每月從零開始。旁邊每個 API 還各有一個感測器，該來源開啟後也包括 **本月 blitzer.de**。 |
| 診斷感測器：**本月 Incident Details**、**本月 Routing**、**本月 Geocoding**、**本月車流圖磚** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | 同樣的內容，此項目使用的每個 API 各一個，各自對照自己的免費額度——車流圖磚指的是卡片在顯示此項目期間取得的圖磚。 |

## TomTom 一般

**⚙ TomTom 設定** 項目（[設定](../setup/#tomtom-設定)）帶有 **TomTom 一般** 裝置，提供整個安裝的總計：所有項目合計，加上不屬於任何項目的部分，即金鑰檢查與車流圖磚。

| 實體 | ID 範例 | 說明 |
|---|---|---|
| **本月所有請求** | `sensor.tomtom_general_all_requests_this_month` | 本月的每次請求，屬性中有各 API 的數量。 |
| 二元感測器 **額度可能超出** | `binary_sensor.tomtom_general_quota_at_risk` | 當某個 API 的免費額度預計在本月用完、TomTom 表示某個額度已用完，以及已達 Incident Details 的每日上限時開啟——請見[額度](../quota/)。哪些 API 有風險，以及每個 API 到月底的預計數量，都在屬性中；`used_up` 列出 TomTom 拒絕的 API，`incident_details_day_limit` 與 `incident_details_day_limit_reached` 則是每日上限，以及今天是否已達到。 |
| **本月 Incident Details**、**本月 Routing**、**本月 Geocoding**、**本月 Reverse Geocoding**、**本月 Search**、**本月車流圖磚**，以及開啟來源後的 **本月 blitzer.de** 與 **今日 Lufop** | `sensor.tomtom_general_incident_details_this_month`, ... | 每個 API 一個——即 TomTom 自己的儀表板列出的那六個——各自以 `free_per_month` 帶有免費額度，旁邊還有 `remaining` 與 `used_percent`。 |

## 項目的裝置

每個項目都有自己的**裝置**，以項目命名。裝置的**型號**欄位說明它如何搜尋：`Radius`、`Tracker` 或 `Route`。項目的所有實體，包括標記，都歸在這一個裝置下。

每個 `last_update` 都是項目上次*取得*資料的時刻，而不是資料上次變更的時刻。

## 通報的屬性

每則通報的 `geo_location` 實體帶有：

| 屬性 | 說明 |
|---|---|
| `state` | 以 km（或英里）表示的距離。從範圍的中心點、從追蹤器算起，或——在路線上——從路線起點沿路線到通報起點的里程，因此標記讀起來就像行程：這個在第 3 公里，那個在第 23 公里。 |
| `source` | `tomtom_<entry>`，即轉為小寫並 slug 化的顯示名稱。讓地圖面板可以選取單一項目。 |
| `area` | 你給此項目的顯示名稱。 |
| `type` | 類型，以鍵值表示——請見[通報類型](../kinds/)。 |
| `type_name` | 同樣的內容以文字表示，使用 **設定 → 系統 → 一般** 中的 **伺服器** 語言：繁體中文伺服器上為「道路施工」。 |
| `summary` | 整則通報濃縮成一行易讀的文字，卡片只需顯示一個欄位，而不是六個：`Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`。依序為類型、路段長度、花費的分鐘數、所在位置，破折號後是 TomTom 自己的描述。只會出現 TomTom 有提供的數值。 |
| `description` | TomTom 自己對狀況的描述，若有伺服器語言的版本則採用：「Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks」。 |
| `events` | 同樣的內容以清單表示，各自帶有 TomTom 的事件 `code`、`description` 與 `category`。 |
| `id`, `short_id` | TomTom 的事件 ID，以及最後一個連字號之後的尾段——即時路線的區段使用這種形式，實體也以此歸檔：前面的部分指出 TomTom 從哪個來源取得該事件，且因地區而異。來自 blitzer.de 的通報以 blitzer.de 的 ID 中開頭數字之後的部分歸檔——`94657`，同一地點的第二台照相則為 `98878-T1` ——來自 Lufop 的則以 Lufop 的 ID 歸檔。兩者都可放入黑名單。 |
| `road`, `roads` | 道路編號「A8 / E52」，以及清單形式。一般街道上為空。 |
| `from`, `to`, `place` | 路段的起點與終點，採用 TomTom 的名稱，以及兩者與道路合為一段的文字。 |
| `length` | 路段長度，以公尺計。 |
| `delay`, `delay_minutes` | 花費的時間：TomTom 送來的秒數，以及無條件進位的整數分鐘。TomTom 未提供時則沒有——例如道路封閉。在路線上，為此刻在路線上測得的延誤。 |
| `speed`, `speed_unit` | 在路線的通報上，車流通過該路段的速度，使用系統的速度單位：km/h，英制系統則為 mph。 |
| `magnitude`, `magnitude_name` | 嚴重程度：`minor`、`moderate`、`major`、`indefinite`（封閉）或 `unknown`，以及對應的文字。 |
| `probability` | `certain`、`probable`、`risk_of` 或 `improbable`。 |
| `created`, `created_at` | TomTom 首次通報的時間——或者，對於尚未輪到查詢的路線通報，為此項目首次看到它的時間：以當地時間表示的 `2026-10-16 21:25:30`，以及同一時間的 ISO 8601 形式。 |
| `ends_at` | TomTom 預計結束的時間，ISO 8601，若有提供。 |
| `polyline` | 路段，以 Google 編碼的折線表示。[TomTom 卡片](../card/)會把它沿道路畫成色帶。 |
| `end_latitude`, `end_longitude` | 該路段的遠端；`latitude` 與 `longitude` 為其起點。 |
| `reports`, `last_report_at` | 社群通報上，有多少駕駛回報過，以及最後一次回報的時間。 |
| `provider`, `providers` | 通報來源——`tomtom`、`blitzer` 或 `lufop` ——以及所有列出它的來源。 |
| `speed_limit`, `confirmed_at`, `confirmations` | 來自 blitzer.de 的照相：以 km/h 表示的速限、社群上次確認的時間與確認次數。 |
| `url` | 通報的連結。來自 blitzer.de：blitzer.de 的地圖，並開啟該通報——`https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`。來自 TomTom：TomTom 的路線規劃器，以該路段為中心並縮放至合適大小——`https://plan.tomtom.com/?p=52.51596,13.28582,12z`；規劃器沒有單一通報的頁面，因此這是它的所在位置，開啟規劃器的路況資訊時，通報就會顯示在那裡。連結中不含語言：規劃器會採用讀者的語言。來自 Lufop 的通報沒有連結。 |
| `blitzer_key` | 來自 blitzer.de 的通報：blitzer.de 自己給它的 ID，也就是其地圖連結中使用的那個。 |

實體的 `icon` 就是該類型的圖示——塞車為 `mdi:car-multiple`，道路施工為 `mdi:excavator` ——卡片在標記中與清單項目開頭畫的就是它。
