---
title: "インストール"
description: "TomTom統合をMarketplace (HACS) から、または手動でインストールする方法。"
---

Home Assistant **2024.12** 以降と、無料の[TomTom APIキー](../api-key/)が必要です。

## 含まれるもの

1回のダウンロードに3つのものが入っています。

- **統合** そのもの。
- **[TomTomカード](../card/)** 。統合が配信し、すべてのダッシュボードに渡すため、`www` にコピーするファイルも、登録するリソースもありません。
  最初のインストールの後は、ダッシュボードのページを一度読み込み直してください。すでに開いているページには、まだカードがありません。それ以降は、更新が開いているすべてのページに自動で届きます。Home Assistantの再起動後、カードは配信されているバージョンを確認し、新しいものにその場で切り替わります。再読み込みもキャッシュの消去も不要です。
- **[Report Alertsブループリント](../blueprint/)** 。起動時に `config/blueprints/automation/tomtom/` に置かれます。

## Marketplace (HACS)

推奨の方法です。TomTomはMarketplaceの既定のリストに入っています。MarketplaceはHome Assistant 2026.11に付属するストアで、それより前のバージョンではHACSです。リポジトリを追加する必要はありません。

[![My Home AssistantでMarketplaceのリポジトリを開く](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. 上のボタンをクリックするか、Home AssistantでMarketplace (HACS) を開いて「TomTom」を検索します
2. **ダウンロード** をクリックします

## 手動インストール

[最新リリース](https://github.com/somansch/tomtom/releases/latest)から `tomtom.zip` をダウンロードし、`config/custom_components/tomtom` に展開します。

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
