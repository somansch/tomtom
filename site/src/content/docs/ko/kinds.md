---
title: "교통 정보의 종류"
description: "TomTom이 정보를 분류하는 열세 가지 종류와 추가 소스가 더하는 여덟 가지."
---

TomTom은 모든 정보를 하나의 범주로 분류합니다. 열세 가지 범주와 각각의 키는 다음과 같습니다:

| 키 | 이름 |
|---|---|
| `jam` | 정체 |
| `lane_closed` | 차로 통제 |
| `road_closed` | 도로 통제 |
| `road_works` | 도로 공사 |
| `accident` | 사고 |
| `broken_down_vehicle` | 고장 차량 |
| `dangerous_conditions` | 위험 상황 |
| `fog` | 안개 |
| `rain` | 비 |
| `ice` | 결빙 |
| `wind` | 강풍 |
| `flooding` | 침수 |
| `unknown` | 알 수 없음 |

키는 `type` 속성에 담기는 값이며, 블루프린트와 이벤트가 이 값으로 거릅니다. 범주 외에 모든 정보에는 TomTom이 직접 적은 설명이 `description`에 있습니다. "차로 통제; 왼쪽 차로 통제; 도로 공사"처럼 범주보다 더 많은 것을 알려 주는 경우가 많습니다.

TomTom의 종류는 모두 같은 요청에서 나옵니다. 종류를 적게 선택해도 요청이 줄지 않고, 표시에서 빠질 뿐입니다. 카메라, 단속, 경찰 교통 정보의 여덟 가지 종류는 추가 소스에서 옵니다. 여덟 가지 모두 blitzer.de에서, 그중 네 가지는 Lufop에서도 오며, 소스를 켜기 전까지는 비어 있습니다. [데이터 소스](../data-sources/)를 참고하세요.

| 키 | 이름 |
|---|---|
| `camera_fixed` | 고정식 과속 단속 카메라 - [blitzer.de와 Lufop](../data-sources/)에서만, 목록 아래의 별도 섹션으로 소스마다 스위치가 있음 |
| `camera_mobile` | 이동식 과속 단속 카메라 - [blitzer.de와 Lufop](../data-sources/)에서만, 목록 아래의 별도 섹션으로 소스마다 스위치가 있음 |
| `camera_trailer` | 트레일러형 과속 단속 카메라 - [blitzer.de](../data-sources/)에서만 |
| `camera_redlight` | 신호 위반 단속 카메라 - [blitzer.de와 Lufop](../data-sources/)에서만, 목록 아래의 별도 섹션으로 소스마다 스위치가 있음 |
| `camera_section` | 구간 단속 - [blitzer.de와 Lufop](../data-sources/)에서만, 목록 아래의 별도 섹션으로 소스마다 스위치가 있음 |
| `check_distance` | 차간 거리 단속 - [blitzer.de](../data-sources/)에서만 |
| `check_police` | 경찰 검문 - [blitzer.de](../data-sources/)에서만 |
| `police_report` | 경찰 교통 정보 - 교통 관제 센터의 공지, [blitzer.de](../data-sources/)에서만 |
