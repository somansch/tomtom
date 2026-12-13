---
title: "ビジュアルエディター"
description: "カードのビジュアルエディターと、テーマからカードの見た目を変えられるCSS変数。"
---

このエディターは[Annualsカード](https://github.com/somansch/annuals#custom-dashboard-card)のものと同じで、自由度も同じです。カードに何を表示するか、各要素をどう描画するか（色、フォント、サイズ、シンボル、背景）を、すべてビジュアルエディターで設定します。YAMLもcard-modも不要です。パネルは2つあり、それぞれ3つのグループに分かれています。

- **設定** - *一般、内容、リスト* : カードに表示する内容。
- **レイアウト** - *一般、地図、リスト* : その描画方法。タイトル、バッジ、項目の各行、ドロップダウン、項目間の区切り線など、要素ごとに折りたたみ式のブロックが1つあり、色、書体、サイズ、そして要素にシンボルがある場合はそのシンボルを設定できます。

どの項目にも説明を表示する **i** が付いているので、約200ある設定のリファレンスはエディターそのものです。エディターはデフォルトと異なるものだけを書き込むため、画面だけで設定したカードのYAMLは短いままです。

![カードエディター: 「設定」と「レイアウト」のパネル。「レイアウト」の「リスト」タブが開いており、項目の部分ごとにブロックが1つある](../../../assets/docs/tomtom-card-editor.png)

## CSS変数

**レイアウト** パネルの設定は、カードが地図に描き込むルートの線と帯を除いて、すべてカスタムプロパティでもあります。そのため、誰もエディターを開かなくても、テーマからカードの見た目を変えられます。名前はすべて同じ規則に従います。

```
--tomtom-<element>-<css-property>
```

`<element>` はエディターでその要素を扱うブロック、`<css-property>` はCSSと同じ綴りのプロパティ名です。`--tomtom-row-line2-font-size` は項目の2行目のフォントサイズです。カードのエディターでの設定は変数より優先され、変数はカード自身のデフォルトより優先されます。

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

要素と、それぞれで使える接尾辞です。接尾辞は `-color`、次に `-font-size`、`-font-weight`、`-font-style`、`-text-transform`、`-text-decoration`、`-letter-spacing`、次に `-background`、次に `-icon-color`、`-icon-size`、最後に `-size` です。

| 変数の接頭辞 | 要素 | 色 | 文字 | 背景 | シンボル | サイズ |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | カードのタイトル | ✓ | ✓ | | | |
| `--tomtom-sub-` | 情報行 | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | 新着マーク | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | 遅延バッジ | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | 報告がないときのテキスト | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | ライブルートの所要時間 | ✓ | ✓ | | | |
| `--tomtom-area-select-` | エントリのドロップダウン | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | 「交通」ボタン | ✓ | ✓ | | | |
| `--tomtom-planner-` | プランナーのパネル | | | ✓ | | |
| `--tomtom-plan-title-` | プランナーの見出し | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | プランナーのラベル | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | プランナーのボタン | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | 計画したルートの所要時間 | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | その横の詳細 | ✓ | ✓ | | | |
| `--tomtom-refresh-` | 更新ボタン | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | 項目のシンボル | | | | | ✓ |
| `--tomtom-row-line1-` | 距離と種類 | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | 場所 | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | 説明 | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | チップ | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | ミニマル形式: 合計 | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | ミニマル形式: 新着 | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | ミニマル形式: 渋滞による損失時間 | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | ポップアップのリストの項目に付く新着マーク | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | 地図上のまとめられた報告 | ✓ | ✓ | ✓ | | |

単独のもの: カードの背景には `--tomtom-card-background-color`、`-image`、`-size`、`-repeat`、`-opacity`。項目間の区切り線には `--tomtom-divider-color`、`-width`、`-style`。地図で報告がクリックされた項目には `--tomtom-highlight-background`。ミニマル形式の行の各部分の背後の塗りつぶしには `--tomtom-mini-total-fill-color` / `-opacity`、`--tomtom-mini-new-fill-color` / `-opacity`、`--tomtom-mini-delay-fill-color` / `-opacity`。
