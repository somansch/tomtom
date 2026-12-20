---
title: "作成されるエンティティ"
description: "統合が作成するすべてのセンサー、デバイス「TomTom 一般」、報告のすべての属性。"
---

各エントリは次のエンティティを作成します。センサーの名前はHome Assistantの言語になります。

| エンティティ | IDの例 | 説明 |
|---|---|---|
| 件数センサー: **報告** | `sensor.<entry>_reports` | エントリが提供する報告の件数です。近いものから **報告数** の上限までで、全体の件数は `in_range` にあります。属性には種類ごとの内訳と、`last_update`、`new` があります。同じ提供済みの報告を数えるため、カードのバッジと一致します。エントリの設定とライブルートの数値を読み取れる唯一の場所でもあります: `search_mode`、`new_minutes`、`distance_unit`、ライブルートではさらに `travel_time_minutes`、`traffic_delay_minutes`、`route_distance_km`、`route_changed`。`incident_details_ok` は、エントリがIncident Detailsなしで動作している間（TomTomでの残りがない、または1日の上限に達した）falseになります。[割り当てを使い切ったとき](../quota/#割り当てを使い切ったとき)を参照してください。 |
| 報告ごとに1つの `geo_location` エンティティ | `geo_location.<entry>_road_closed_a8` | 報告が現れたり消えたりするのに合わせて作成・削除されます。固定数のエンティティが用意されているわけではありません。名前は種類と道路、または区間が始まる場所から付けられます。 |
| 数値: **新着とみなす時間** | `number.<entry>_new_for` | 報告を新着とみなす分数です。オプションのフォームと同じ設定を、それが影響するセンサーの並びに置いたものです。変更してもエントリが再構築 **されない** 唯一の設定です。 |
| ボタン: **更新** | `button.<entry>_refresh` | 間隔の設定にかかわらず、エントリをすぐに取得します。アクション `tomtom.refresh` と同じです。 |
| 診断センサー: **最終更新** | `sensor.<entry>_last_updated` | エントリが最後に報告を取得した時刻です。 |
| 件数センサー: **すべての速度取締カメラ** 、 **新しい速度取締カメラ** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | 提供された報告のうちblitzer.deまたはLufopからのものの件数と、そのうちエントリの「新着」の時間内に報告されたものの件数です。 **報告** が数え、カードが表示するのと同じ報告なので、新着の件数はカードのバッジと一致します。新着の件数は、取得と取得の間も1分ごとに自動で更新されます。属性には、ソースごと（`blitzer`、`lufop`）と種類ごとの件数、上限を超えた分も含む件数の `in_range`、そして `sources_ok` があります。これはblitzer.deまたはLufopが応答しない間falseになり、そうした取得が3回続くと、再び応答するまでその報告は件数から除かれます。両方のソースが報告する取締カメラは1件と数え、両方のソースに含めます。 |
| ライブルートのみ: **所要時間** 、 **渋滞による遅延** 、 **ルートの長さ** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | 今ルートにかかる時間、そのうちの遅延、そしてルートの長さです。[ルート](../route/)を参照してください。 |
| 診断センサー: **今月のTomTomリクエスト** | `sensor.<entry>_tomtom_requests_this_month` | このエントリが今月TomTomに送信したすべてのリクエストです。属性にはAPIごとの回数と先月の合計があります。月が変わると0から始まります。横にはAPIごとにセンサーが1つずつあり、blitzer.deがオンになると **今月のblitzer.de** も加わります。 |
| 診断センサー: **今月のIncident Details** 、 **今月のRouting** 、 **今月のGeocoding** 、 **今月の交通流タイル** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | 同じ内容を、このエントリに数えられるAPIごとに1つずつ、それぞれの無料枠に対して示します。交通流タイルは、カードがこのエントリを表示している間に取得したものです。 |

## TomTom 一般

エントリ **⚙ TomTom 設定** （[セットアップ](../setup/#tomtom-設定)）には、インストール全体の合計を示すデバイス **TomTom 一般** があります。すべてのエントリの合計に、どのエントリにも属さないもの、つまりキーの確認と交通流タイルを加えたものです。

| エンティティ | IDの例 | 説明 |
|---|---|---|
| **今月の全リクエスト** | `sensor.tomtom_general_all_requests_this_month` | 今月のすべてのリクエストで、属性にAPIごとの回数があります。 |
| バイナリセンサー **割り当て超過のおそれ** | `binary_sensor.tomtom_general_quota_at_risk` | いずれかのAPIの無料枠が今月中になくなる見込みの間、TomTomが使い切ったと示している間、そしてIncident Detailsの1日の上限に達している間、オンになります。[割り当て](../quota/)を参照してください。属性には、超過のおそれがあるAPIと、すべてのAPIの月末までの予想回数があります。`used_up` にはTomTomが拒否しているAPIが並び、`incident_details_day_limit` と `incident_details_day_limit_reached` には1日の上限と、今日それに達したかどうかが入ります。 |
| **今月のIncident Details** 、 **今月のRouting** 、 **今月のGeocoding** 、 **今月のReverse Geocoding** 、 **今月のSearch** 、 **今月の交通流タイル** 、ソースがオンの場合は **今月のblitzer.de** と **今日のLufop** | `sensor.tomtom_general_incident_details_this_month`, ... | APIごとに1つ、TomTom自身のダッシュボードに並ぶ6つです。それぞれ無料枠を `free_per_month` として持ち、`remaining` と `used_percent` も付きます。 |

## エントリのデバイス

すべてのエントリは、エントリの名前が付いた独自の **デバイス** を持ちます。デバイスの **モデル** 欄は検索方法を示します: `Radius`、`Tracker`、または `Route`。マーカーも含め、エントリのすべてのエンティティがこの1つのデバイスカードにまとまります。

`last_update` は常に、エントリが最後に *取得した* 時点です。データが最後に変わった時点ではありません。

## 報告の属性

各報告の `geo_location` エンティティには次の属性があります。

| 属性 | 説明 |
|---|---|
| `state` | 距離（kmまたはマイル）です。エリアの中心点から、トラッカーから、またはルートでは出発地から報告の始点までのルートに沿った道のりです。そのためマーカーは走行順に読めます。これは3 km地点、あれは23 km地点、というように。 |
| `source` | `tomtom_<entry>`。表示名を小文字にしてスラッグ化したものです。地図カードで1つのエントリを選べます。 |
| `area` | このエントリに付けた表示名です。 |
| `type` | 種類を示すキーです。[報告の種類](../kinds/)を参照してください。 |
| `type_name` | 同じ内容を言葉で示したもので、 **設定 → システム → 一般** の **サーバー** の言語になります。英語のサーバーでは「Roadworks」です。 |
| `summary` | 報告全体を読みやすい1行にまとめたものです。カードは6つではなく1つの項目を出力するだけで済みます: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`。種類、区間の長さ、損失時間（分）、場所、そしてダッシュの後にTomTom自身による説明が続きます。TomTomが送ってきた数値だけが含まれます。 |
| `description` | TomTom自身による状況の説明です。TomTomが対応していればサーバーの言語になります。例:「Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks」。 |
| `events` | 同じ内容をリストにしたもので、それぞれTomTomのイベントの `code`、`description`、`category` を持ちます。 |
| `id`, `short_id` | TomTomのインシデントIDと、その最後のダッシュより後ろの部分です。後者はライブルートの区間が示す形式で、エンティティの登録にも使われます。前の部分は、TomTomがインシデントを得た元を示し、地域によって異なります。blitzer.deの報告は、先頭の数字を除いたblitzer.deのIDで登録されます（`94657`、または同じ場所の2台目の取締カメラなら `98878-T1`）。Lufopの報告はLufopのIDで登録されます。どちらもブラックリストに指定できます。 |
| `road`, `roads` | 道路番号（「A8 / E52」）と、そのリストです。一般の通りでは空です。 |
| `from`, `to`, `place` | TomTomによる区間の始点と終点の名前と、両方を道路とともに1つにまとめたものです。 |
| `length` | 区間の長さ（メートル）です。 |
| `delay`, `delay_minutes` | 損失時間です。TomTomが送ってきた秒数と、分単位に切り上げた値です。通行止めなど、TomTomが値を示さない場合はありません。ルートでは、今そのルート上で測定された遅延です。 |
| `speed`, `speed_unit` | ルートの報告で、その区間を車が流れている速さです。システムの速度単位に従い、km/h、またはヤード・ポンド法ではmphです。 |
| `magnitude`, `magnitude_name` | 深刻さです。`minor`、`moderate`、`major`、`indefinite`（通行止め）、または `unknown` と、それを表す言葉です。 |
| `probability` | `certain`、`probable`、`risk_of`、または `improbable`。 |
| `created`, `created_at` | TomTomが最初に報告した時刻です。まだ問い合わせが済んでいないルートの報告では、このエントリが最初に見つけた時刻です。現地時間の `2026-10-16 21:25:30` と、同じものをISO 8601で示したものです。 |
| `ends_at` | TomTomが見込む終了時刻です（ISO 8601、示されている場合）。 |
| `polyline` | 道路区間をGoogleエンコードのポリラインで表したものです。[TomTomカード](../card/)はこれを道路沿いの帯として描画します。 |
| `end_latitude`, `end_longitude` | 区間の終端です。`latitude` と `longitude` は始点です。 |
| `reports`, `last_report_at` | コミュニティからの報告で、何人の運転者が報告したかと、最後に報告された時刻です。 |
| `provider`, `providers` | 報告元（`tomtom`、`blitzer`、または `lufop`）と、それを載せているすべてのソースです。 |
| `speed_limit`, `confirmed_at`, `confirmations` | blitzer.deの取締カメラで、制限速度（km/h）、コミュニティが最後に確認した時刻、確認の回数です。 |
| `url` | 報告へのリンクです。blitzer.deの報告では、その報告を開いたblitzer.deの地図です: `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`。TomTomの報告では、区間を中心にし、収まるようにズームしたTomTomのルートプランナーです: `https://plan.tomtom.com/?p=52.51596,13.28582,12z`。プランナーには個々の報告のページがないため、これはその地点を示し、プランナーの交通情報がオンのときに報告が表示されます。リンクに言語は含まれず、プランナーが閲覧者の言語を選びます。Lufopの報告にはありません。 |
| `blitzer_key` | blitzer.deの報告で、blitzer.de自身のIDです。地図のリンクに使われるものです。 |

エンティティの `icon` は種類ごとのもので（渋滞は `mdi:car-multiple`、道路工事は `mdi:excavator`）、カードがマーカーとリストの項目の先頭に描画するものです。
