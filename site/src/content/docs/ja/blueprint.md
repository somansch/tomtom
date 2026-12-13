---
title: "ブループリント: Report Alerts"
description: "同梱のブループリント: 新しい報告のライブ通知と、報告中のすべてのまとめ。YAMLは不要です。"
---

すぐに使えるオートメーションの[ブループリント](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml)が、実際に求められる2つの用途を、YAMLを書かずにまかないます。項目は英語です。Home Assistantはブループリントを翻訳しません。

**統合に同梱されています。** 統合のセットアップが終わると、 **設定 → オートメーションとシーン → ブループリント** に用意されており、あとは **オートメーションを作成** するだけです。ブループリントが変わるリリースでは、手元のコピーが未変更なら新しいバージョンに置き換わります。編集したコピーには手を付けません。新しいものにするには、コピーを削除して再起動してください。

## できること

- **ライブ通知 (Live alerts)** - 新しいものだけを知らせます。新しく報告されたインシデントごとに、現れた瞬間に通知が1件届きます。すでに知られているものでは通知せず、再起動直後にも通知しません。時間帯を指定して夜は静かにできます。
- **まとめ (Digest)** - 現在報告されているすべてです。今あるものを近い順に並べた1件のメッセージで、長さの上限を選べます。決まった時刻、誰かがゾーンを離れたとき、任意のエンティティの状態が変わったとき、または必要なときに `automation.trigger` で実行できます。
- **両方に共通のフィルター。** どのエントリか、どの種類の報告か、そして1分程度の渋滞では通知しないための最小遅延です。
- **近さ (Proximity)。** ゾーン、人、またはデバイストラッカーを基準に距離を測り、その半径内にあるものだけを報告し、まとめをその距離で並べ替えます。
- **どこへでも通知** : Companion Appのプッシュ通知、通知ベルとダッシュボード用ヘルパー、音声読み上げ、そして通常のアクションエディターでできるその他すべて。
- **自由に変えられるテキスト。** `{{ summary }}` は完成した1行の説明を返します。まとめでは `reports` を自分でループします。

![Report Alertsブループリント: 報告する対象、ライブ通知、まとめ、近さ、通知テキスト、モバイルプッシュ、通知、音声読み上げ、カスタムアクションの各セクション](../../../assets/docs/tomtom-blueprint.png)

## 手動でインポートする

[![Home Assistantインスタンスを開き、特定のブループリントが入力済みのインポートダイアログを表示します。](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

このボタンは、ブループリントをGitHubから直接インポートします。統合がインストールされていれば必要ありません。インポートしたコピーは `config/blueprints/automation/somansch/` に置かれ、リストに2つ目として表示され、統合による更新の対象になりません。
