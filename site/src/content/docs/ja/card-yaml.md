---
title: "YAML"
description: "YAMLでのカード: 動作する2つの例と、カードの基本を決めるオプション。"
---

動作するカードはこれだけです。

```yaml
type: custom:tomtom-card
```

1つのエントリに固定し、ミニマル形式で、ポップアップに交通流を表示する例です。

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## オプション

どう描画するかではなく、カードが *何であるか* を決めるオプションです。

| オプション | デフォルト | 働き |
|---|---|---|
| `layout` | `portrait` | `portrait`、`landscape`、または `minimal`。 |
| `areas` | *（すべて）* | 表示するエントリのデバイスID。空の場合は設定済みのすべてのエントリ。 |
| `title` | *（翻訳されたデフォルト）* | カード自身のタイトル。 |
| `sort` | `distance` | `distance`、`newest`、または `oldest`。 |
| `reference_mode` / `reference` | `area` / - | 距離を測る起点。`area`、`map`、または `entity` と、そのエンティティ。ルートでは、この設定にかかわらず、すべての距離はルートの出発地からルートに沿った道のりです。`map` はカード自身の地図の中心です。ミニマル形式には地図がないため、エントリから測ります。 |
| `only_new` | `false` | まだ新着のものだけを表示します。 |
| `show_max` / `max` | `false` / `5` | リストに表示する報告の数を制限します。 |
| `collapse_list` / `collapse_after` | `false` / `3` | この件数より後のリストを折りたたみます。縦形式のみ。 |
| `show_map` / `show_list` | `true` / `true` | カードの2つの部分。ミニマル形式ではポップアップの2つの部分です。 |
| `map_theme` | `auto` | 地図だけのライトまたはダーク。`auto` はHome Assistantのテーマに従い、`light` と `dark` は固定します。ダークのダッシュボードに明るい地図を置くときなどに使います。ポップアップの地図にも適用されます。 |
| `map_aspect_ratio` | `16:9` | 地図の形。 |
| `map_always` | `true` | 報告がない間も地図を表示し、円またはルートに合わせます。 |
| `map_scale` | `true` | 地図の左下隅のスケールバー。 |
| `map_google` | `false` | 地図の右上にあるボタンで、エントリをGoogle Mapsで開きます。ルートは出発地・経由地・目的地をルートプランナーに、エリアやトラッカーはその中心を表示します。 |
| `map_route` | `true` | ルートのエントリのルートを地図に描画します。見た目は `route_color` と `route_width` で変えられます。ライブルートではこの色が線の縁になり、その内側に交通流が描かれます。車が自由に流れている所は緑、TomTomが遅延と評価する所は黄、オレンジ、または赤、通行止めの所はグレーです。 |
| `map_lines` | `true` | 各報告の道路区間を地図に帯として描画します。 |
| `map_traffic` | `true` | TomTomの交通流を地図に重ねます。[交通流](../card-traffic/)を参照してください。 |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | 交通流の色分け（`relative0`、`relative`、`absolute`、または `relative-delay`）と、描画の濃さ（パーセント）。 |
| `map_cluster` / `cluster_style` | `true` / `bubble` | ズームアウト時に近くの報告をまとめるかどうかと、Home Assistant 2026.10以降でのまとまりの描画方法。 |
| `center_on_click` | `true` | 項目をクリックすると、地図がその報告を中心にします。 |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | 地図とリストの間のバー（地図の下、横形式では地図の横）。地図上にある報告の種類ごとにシンボルを1つ表示し、その件数を示します。クリックするとその種類を地図とリストから隠し、もう一度クリックすると戻します。隠したものはこのカードについてこのブラウザーに記憶されます。バーがオフの間は何も絞り込まれません。 |
| `kind_<kind>_icon`, `kind_<kind>_color` | 空 | 1つの種類に対するカード独自のシンボルと色（`kind_jam_color: "#8e24aa"`、`kind_road_works_icon: mdi:cone`）。地図のマーカー、道路沿いの帯、リスト、バーで使われます。エディターでは **レイアウト → 一般 → 報告の種類** にあり、TomTomとオンになっているソースが報告しうるすべての種類が並びます。空の場合は統合のシンボルとカードの色のままです。 |
| `map_open_link` | `false` | 報告のシンボルをクリックすると、その `url` を新しいタブで開きます。blitzer.deの報告はblitzer.deの地図で、TomTomの報告はTomTomのルートプランナーでその地点を表示します。Lufopの報告にはURLがないため、クリックは従来どおりに動作します。これがオンでLufopがオフの場合、すべての報告にページがあります。そのときエディターは **地図のクリックで項目を強調** をオフかつグレー表示にし、保存済みの値は残します。 |
| `show_area_picker` | `true` | エントリのドロップダウン。ヘッダーのないミニマル形式にはありません。 |
| `show_planner` | `true` | ドロップダウンの最後の **+ 新しいルート** と、それが開くプランナー。ミニマル形式にはありません。 |
| `follow_map` | `true` | リストを地図に連動させます。リストには地図の表示範囲内の報告が並び、地図にはすべての報告が表示され続けます。地図がポップアップにあるミニマル形式にはありません。 |
| `show_traffic_switch` | `true` | 更新ボタンの横（ミニマル形式ではポップアップの地図の上）にある **交通** ボタンで、交通流を一時的に表示・非表示にします。 |
| `show_row_provider` | `false` | 項目のシンボルの下に表示する報告元のロゴ（TomTom、blitzer.de、またはLufop）。 |
| `show_travel_time` | `true` | ライブルートの所要時間をタイトルの下に大きく表示します。ミニマル形式ではポップアップ内です。 |
| `mini_show_travel` | `true` | ミニマル形式: 行の4番目の部分であるライブルートの所要時間。 |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | 所要時間が黄色、赤になる遅延の分数。`delay_ok_color`、`delay_warn_color`、`delay_alert_color` で3つの色を置き換えられます。 |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | ヘッダーの各部分: タイトル、2つのバッジ、情報行。 |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | 情報行の各部分: 渋滞分（ライブルート）、エントリの名前、検索方法またはルートの長さ。最終取得の時点は常に表示されます。更新ボタンの中にあり、ボタンがなければ行の最後の部分になります。ミニマル形式では、この行はポップアップの所要時間の下にあり、スイッチがあるのは渋滞分だけです。 |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | リストの項目の各部分: 種類のシンボル、距離と種類、場所、TomTomによる説明。 |
| `show_row_reported` / `show_row_until` | `true` | チップ: 報告された時刻と、いつまで続くか。 |
| `show_row_stars` | `true` | チップの横に表示するblitzer.deの確認の星。移動式の取締カメラや取締りをコミュニティが確認した回数を、最大3つで示します。3つのチップのスイッチは、それぞれ自分の部分だけを隠します。このスイッチは、blitzer.deがソースの1つである間だけエディターに表示されます。 |
| `show_refresh` | `true` | 前回の取得からの経過時間付きの更新ボタン。ライブルートの所要時間の横、なければ情報行の末尾に、情報行がオフの間はタイトルの下に単独で表示します。ミニマル形式ではポップアップの所要時間の横です。 |
| `mini_tap_action` | *（ポップアップを開く）* | ミニマル形式: 行のいずれかの部分をタップしたときの動作。 |

残りのキーは、各要素をどう描画するかを決めます。これらは **レイアウト** パネルが書き込むもので、同じ内容は[CSS変数](../card-editor/#css変数)でも設定できます。
