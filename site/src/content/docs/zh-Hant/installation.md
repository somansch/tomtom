---
title: "安裝"
description: "透過 Marketplace (HACS) 或手動安裝 TomTom 整合。"
---

需要 Home Assistant **2024.12** 或更新版本，以及免費的 [TomTom API 金鑰](../api-key/)。

## 你會得到什麼

一次下載，包含三樣東西：

- **整合**本身。
- **[TomTom 卡片](../card/)**。由整合提供並交給每個儀表板，因此沒有檔案要複製到 `www`，也沒有資源要註冊。
  第一次安裝後，請重新載入一次儀表板頁面——已經開啟的頁面還沒有這張卡片。此後的更新會自行送達每個開啟的頁面：Home Assistant 重新啟動後，卡片會檢查目前提供的版本，並就地換成新版，不需重新載入，也不需清除快取。
- **[Report Alerts 藍圖](../blueprint/)**，啟動時放入 `config/blueprints/automation/tomtom/`。

## Marketplace (HACS)

建議的方式。TomTom 在 Marketplace 的預設清單中——也就是 Home Assistant 2026.11 內建的商店，較舊的版本則是 HACS——因此不必新增儲存庫：

[![在 My Home Assistant 中開啟 Marketplace 儲存庫](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. 點擊上方按鈕，或在 Home Assistant 中開啟 Marketplace (HACS) 並搜尋「TomTom」
2. 點擊 **下載**

## 手動安裝

從[最新版本](https://github.com/somansch/tomtom/releases/latest)下載 `tomtom.zip`，並解壓縮到 `config/custom_components/tomtom`：

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
