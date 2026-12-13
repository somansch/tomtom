---
title: "YAML"
description: "以 YAML 撰寫卡片：兩個可用的範例，以及決定卡片內容的選項。"
---

一張可用卡片的全部內容：

```yaml
type: custom:tomtom-card
```

固定在一個項目、採用極簡版面，並在彈出視窗中開啟車流的卡片：

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## 選項

以下選項決定卡片*是什麼*，而不是如何繪製：

| 選項 | 預設值 | 作用 |
|---|---|---|
| `layout` | `portrait` | `portrait`、`landscape` 或 `minimal`。 |
| `areas` | *（全部）* | 要顯示之項目的裝置 ID。留空表示所有已設定的項目。 |
| `title` | *（翻譯後的預設值）* | 卡片自己的標題。 |
| `sort` | `distance` | `distance`、`newest` 或 `oldest`。 |
| `reference_mode` / `reference` | `area` / - | 測量距離的起點：`area`、`map` 或 `entity`，以及該實體。在路線上，無論此設定為何，每個距離都是從起點沿路線算起的里程。`map` 是卡片自己地圖的中心；極簡版面沒有地圖，因此從項目測量。 |
| `only_new` | `false` | 只顯示仍為新的通報。 |
| `show_max` / `max` | `false` / `5` | 限制列出的通報數量。 |
| `collapse_list` / `collapse_after` | `false` / `3` | 在此數量的項目之後收合清單。僅限直向。 |
| `show_map` / `show_list` | `true` / `true` | 卡片的兩個部分，在極簡版面中則為彈出視窗的兩個部分。 |
| `map_theme` | `auto` | 地圖自己的淺色或深色：`auto` 跟隨 Home Assistant 的主題，`light` 與 `dark` 則固定——例如深色儀表板配淺色地圖。彈出視窗的地圖也適用。 |
| `map_aspect_ratio` | `16:9` | 地圖的形狀。 |
| `map_always` | `true` | 沒有通報時保留地圖，並調整到圓圈或路線。 |
| `map_scale` | `true` | 地圖左下角的比例尺。 |
| `map_google` | `false` | 地圖右上角的按鈕，可在 Google Maps 中開啟項目：路線會連同起點、途經點與終點開在路線規劃中，範圍或追蹤器則以其中心開啟。 |
| `map_route` | `true` | 在地圖上畫出路線項目的路線。`route_color` 與 `route_width` 設定其外觀。在即時路線上，該顏色為線條的邊線；其內繪製車流——車流順暢處為綠色，TomTom 判定有延誤處為黃色、橙色或紅色，封閉處為灰色。 |
| `map_lines` | `true` | 在地圖上將每則通報的路段畫成色帶。 |
| `map_traffic` | `true` | 將 TomTom 的車流疊在地圖上——請見[車流](../card-traffic/)。 |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | 車流的著色方式——`relative0`、`relative`、`absolute` 或 `relative-delay` ——以及繪製的實色程度，以百分比表示。 |
| `map_cluster` / `cluster_style` | `true` / `bubble` | 縮小時將鄰近的通報聚成群組，以及從 Home Assistant 2026.10 起群組的繪製方式。 |
| `center_on_click` | `true` | 點擊項目時，地圖以其為中心。 |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | 地圖與清單之間的一列——位於地圖下方，橫向版面中則在地圖旁——地圖上的每種通報類型各有一個符號及其數量。點擊一次會在地圖與清單中隱藏該類型，再點一次則恢復。隱藏的內容會為此卡片記在這個瀏覽器中，此列關閉時則不會篩選任何內容。 |
| `kind_<kind>_icon`, `kind_<kind>_color` | 空 | 為某一類型設定卡片自己的符號與顏色——`kind_jam_color: "#8e24aa"`、`kind_road_works_icon: mdi:cone` ——用於地圖上的標記、沿道路的色帶、清單與類型列。在編輯器中位於 **版面配置 → 一般 → 回報類型**，涵蓋 TomTom 與已開啟來源能通報的每種類型。留空則沿用整合的符號與卡片的顏色。 |
| `map_open_link` | `false` | 點擊通報的符號時，在新分頁開啟其 `url` ——來自 blitzer.de 的通報為 blitzer.de 的地圖，來自 TomTom 的為 TomTom 路線規劃器的該地點。Lufop 的通報沒有連結，因此點擊時維持原樣。此選項開啟且未開啟 Lufop 時，每則通報都有頁面：編輯器會將 **點擊地圖時標示項目** 顯示為關閉並變灰，同時保留其已儲存的設定。 |
| `show_area_picker` | `true` | 項目下拉選單。極簡版面沒有標題列，因此不適用。 |
| `show_planner` | `true` | 下拉選單最後的 **+ 新路線**，以及它開啟的規劃工具。不適用於極簡版面。 |
| `follow_map` | `true` | 清單跟隨地圖：只列出地圖可見部分內的通報，地圖則繼續全部顯示。不適用於極簡版面，因為其地圖屬於彈出視窗。 |
| `show_traffic_switch` | `true` | 重新整理按鈕旁的 **交通** 按鈕——極簡版面中位於彈出視窗的地圖上方——可暫時顯示或隱藏車流。 |
| `show_row_provider` | `false` | 項目符號下方顯示通報來源的標誌——TomTom、blitzer.de 或 Lufop。 |
| `show_travel_time` | `true` | 即時路線的行車時間，以大字顯示在標題下方——極簡版面中則在彈出視窗內。 |
| `mini_show_travel` | `true` | 極簡版面：該行的第四部分，即時路線的行車時間。 |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | 延誤達到幾分鐘時，行車時間變為黃色與紅色。`delay_ok_color`、`delay_warn_color` 與 `delay_alert_color` 可取代這三種顏色。 |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | 標題區的各部分：標題、兩個徽章、資訊列。 |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | 資訊列的各部分：交通所佔時間（即時路線）、項目名稱、搜尋方式或路線長度。上次取得的時刻一律會顯示——在重新整理按鈕中，若沒有按鈕則為該行的最後一部分。在極簡版面中，該行位於彈出視窗的行車時間下方，其中只有交通所佔時間有開關。 |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | 清單項目的各部分：類型的符號、距離與類型、地點、TomTom 的描述。 |
| `show_row_reported` / `show_row_until` | `true` | 標籤：何時通報，以及持續到何時。 |
| `show_row_stars` | `true` | 標籤旁的 blitzer.de 確認星號——社群確認移動式照相或稽查的次數，最多三顆。三個標籤開關各自只隱藏自己的部分；此開關只在 blitzer.de 為來源之一時才會出現在編輯器中。 |
| `show_refresh` | `true` | 重新整理按鈕，並顯示項目上次取得距今多久——位於即時路線的行車時間旁，否則在資訊列末尾——資訊列關閉時則單獨顯示在標題下方。極簡版面中位於彈出視窗的行車時間旁。 |
| `mini_tap_action` | *（開啟彈出視窗）* | 極簡版面：點擊該行任一部分時的動作。 |

其餘的鍵值說明各元素如何繪製。這些由 **版面配置** 面板寫入，[CSS 變數](../card-editor/#css-變數)也涵蓋同樣的內容。
