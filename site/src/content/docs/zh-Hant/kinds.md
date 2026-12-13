---
title: "通報類型"
description: "TomTom 歸類通報的十三種類型，以及其他來源增加的八種。"
---

TomTom 把每則通報歸在一個類別下。它有十三種，以及各自對應的鍵值：

| 鍵值 | 名稱 |
|---|---|
| `jam` | 塞車 |
| `lane_closed` | 車道封閉 |
| `road_closed` | 道路封閉 |
| `road_works` | 道路施工 |
| `accident` | 事故 |
| `broken_down_vehicle` | 故障車輛 |
| `dangerous_conditions` | 路況危險 |
| `fog` | 濃霧 |
| `rain` | 降雨 |
| `ice` | 路面結冰 |
| `wind` | 強風 |
| `flooding` | 淹水 |
| `unknown` | 不明 |

`type` 屬性帶有的就是鍵值，藍圖與事件也以它篩選。除了類別之外，每則通報還帶有 TomTom 自己的描述——`description`，「Lane closed; Left lane closed; Roadworks」——往往比類別說得更多。

TomTom 的所有類型都來自同一批請求：少勾選幾種不會節省任何東西，只是把它們排除。八種照相、檢查與警方通報來自其他來源——八種都來自 blitzer.de，其中四種也來自 Lufop——在開啟來源之前保持空白；請見[資料來源](../data-sources/)。

| 鍵值 | 名稱 |
|---|---|
| `camera_fixed` | 固定式測速照相——僅來自 [blitzer.de 與 Lufop](../data-sources/)，在清單下方自成一個區段，每個來源各有開關 |
| `camera_mobile` | 移動式測速照相——僅來自 [blitzer.de 與 Lufop](../data-sources/)，在清單下方自成一個區段，每個來源各有開關 |
| `camera_trailer` | 拖車式測速照相——僅來自 [blitzer.de](../data-sources/) |
| `camera_redlight` | 闖紅燈照相——僅來自 [blitzer.de 與 Lufop](../data-sources/)，在清單下方自成一個區段，每個來源各有開關 |
| `camera_section` | 區間測速——僅來自 [blitzer.de 與 Lufop](../data-sources/)，在清單下方自成一個區段，每個來源各有開關 |
| `check_distance` | 車距檢查——僅來自 [blitzer.de](../data-sources/) |
| `check_police` | 警察臨檢——僅來自 [blitzer.de](../data-sources/) |
| `police_report` | 警方通報——交通控制中心的公告，僅來自 [blitzer.de](../data-sources/) |
