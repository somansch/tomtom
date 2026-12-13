---
title: "報告の種類"
description: "TomTomが報告を分類する13の種類と、その他のソースが追加する8つの種類。"
---

TomTomはすべての報告を1つのカテゴリーに分類します。その13種類と、それぞれのキーは次のとおりです。

| キー | 名前 |
|---|---|
| `jam` | 渋滞 |
| `lane_closed` | 車線規制 |
| `road_closed` | 通行止め |
| `road_works` | 道路工事 |
| `accident` | 事故 |
| `broken_down_vehicle` | 故障車 |
| `dangerous_conditions` | 危険な状況 |
| `fog` | 霧 |
| `rain` | 雨 |
| `ice` | 凍結 |
| `wind` | 強風 |
| `flooding` | 冠水 |
| `unknown` | 不明 |

キーは `type` 属性に入る値で、ブループリントとイベントの絞り込みに使われます。すべての報告には、カテゴリーのほかにTomTom自身による説明 `description` が付きます（「Lane closed; Left lane closed; Roadworks」など）。カテゴリーより詳しいことがよくあります。

TomTomの種類はすべて同じリクエストで得られます。選択する種類を減らしてもリクエストは減らず、表示から除かれるだけです。取締カメラ、取締り、警察の交通情報の8つの種類はその他のソースから得られ（8つすべてがblitzer.de、うち4つはLufopからも）、ソースをオンにするまで空のままです。[データソース](../data-sources/)を参照してください。

| キー | 名前 |
|---|---|
| `camera_fixed` | 固定式速度取締機 - [blitzer.deとLufop](../data-sources/)のみ。リストの下に独自のセクションがあり、ソースごとにスイッチがあります |
| `camera_mobile` | 移動式速度取締機 - [blitzer.deとLufop](../data-sources/)のみ。リストの下に独自のセクションがあり、ソースごとにスイッチがあります |
| `camera_trailer` | トレーラー型速度取締機 - [blitzer.de](../data-sources/)のみ |
| `camera_redlight` | 信号無視取締機 - [blitzer.deとLufop](../data-sources/)のみ。リストの下に独自のセクションがあり、ソースごとにスイッチがあります |
| `camera_section` | 区間速度取締 - [blitzer.deとLufop](../data-sources/)のみ。リストの下に独自のセクションがあり、ソースごとにスイッチがあります |
| `check_distance` | 車間距離取締り - [blitzer.de](../data-sources/)のみ |
| `check_police` | 警察の検問 - [blitzer.de](../data-sources/)のみ |
| `police_report` | 警察の交通情報 - 交通管制センターの情報。[blitzer.de](../data-sources/)のみ |
