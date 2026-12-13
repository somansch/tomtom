---
title: "藍圖：Report Alerts"
description: "隨附的藍圖：新通報的即時警示，以及所有通報的摘要，不需要 YAML。"
---

一個現成的自動化[藍圖](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml)，涵蓋大家真正想要的兩件事，不必撰寫任何 YAML。它的欄位為英文：Home Assistant 不會翻譯藍圖。

**它隨整合一起提供。** 整合設定好之後，它就在 **設定 → 自動化與場景 → 藍圖** 中等著你，只剩下 **新增自動化** 這一步。若某個版本更改了藍圖，只要你的副本未經修改，就會一併帶來新版本。你編輯過的副本則保持不動；刪除它並重新啟動即可取得新版本。

## 它的功能

- **即時警示** (Live alerts)——只有新的內容。每個新通報的事件一則通知，一出現就發出。已知的通報絕不會通知，重新啟動後也不會。可設定時間範圍，讓它在夜間保持安靜。
- **摘要** (Digest)——目前的所有通報。一則訊息列出此刻的所有狀況，最近的在前，長度上限由你選擇。可在一天中的某個時間、某人離開區域時、任何實體狀態變更時，或透過 `automation.trigger` 隨需觸發。
- **兩者共用一組篩選條件。** 哪些項目、哪些通報類型，以及最低延誤，讓一分鐘的塞車不會打擾你。
- **鄰近度** (Proximity)。以區域、人員或裝置追蹤器為基準測量，只通報其半徑內的內容，並依該距離排序摘要。
- **隨處通知**：透過 Companion App 推播、通知鈴鐺與儀表板輔助工具、文字轉語音，以及使用一般動作編輯器的任何其他方式。
- **可自訂文字。** `{{ summary }}` 提供完成的單行描述；摘要則自行逐一處理 `reports`。

![Report Alerts 藍圖：各區段包括要通報的內容、即時警示、摘要、鄰近度、通知文字、行動裝置推播、通知、文字轉語音與自訂動作](../../../assets/docs/tomtom-blueprint.png)

## 手動匯入

[![開啟你的 Home Assistant，並顯示已預先填入指定藍圖的匯入對話框。](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

此按鈕改為直接從 GitHub 匯入藍圖。已安裝整合時並不需要它：其副本會放在 `config/blueprints/automation/somansch/`，在清單中出現第二次，且整合不會讓它保持最新。
