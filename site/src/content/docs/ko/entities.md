---
title: "생성되는 엔티티"
description: "통합 구성요소가 만드는 모든 센서, TomTom 일반 기기, 그리고 정보의 모든 속성."
---

항목마다 다음 엔티티가 만들어집니다. 센서 이름은 Home Assistant의 언어로 표시됩니다:

| 엔티티 | 예시 ID | 설명 |
|---|---|---|
| 개수 센서: **교통 정보** | `sensor.<entry>_reports` | 항목이 제공하는 정보의 수로, 가까운 순으로 **정보 수**까지입니다. `in_range`는 전체가 몇 건인지 알려 줍니다. 속성에는 종류별 개수와 `last_update`, `new`가 있습니다. 이 값들은 제공된 같은 정보를 기준으로 세므로 카드의 배지와 일치합니다. 항목의 설정과 실시간 경로의 수치를 읽을 수 있는 유일한 곳이기도 합니다. `search_mode`, `new_minutes`, `distance_unit`, 그리고 실시간 경로에서는 `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km`, `route_changed`입니다. TomTom에 남은 요청이 없거나 하루 한도에 이르러 항목이 Incident Details 없이 동작하는 동안 `incident_details_ok`는 false입니다. [할당량이 소진되면](../quota/#할당량이-소진되면)을 참고하세요. |
| 정보마다 `geo_location` 엔티티 하나 | `geo_location.<entry>_road_closed_a8` | 정보가 나타나고 사라질 때 만들어지고 제거됩니다. 고정된 수의 엔티티를 미리 만들어 두지 않습니다. 이름은 종류와 도로, 또는 구간이 시작되는 곳을 따릅니다. |
| 숫자: **신규 유지 시간** | `number.<entry>_new_for` | 정보를 몇 분 동안 신규로 볼지 정합니다. 옵션 양식과 같은 설정을, 이 설정이 영향을 주는 센서가 있는 곳에 둔 것입니다. 이 값은 바꿔도 항목이 다시 만들어지지 **않는** 유일한 설정입니다. |
| 버튼: **새로 고침** | `button.<entry>_refresh` | 간격 설정과 관계없이 항목을 즉시 조회합니다. `tomtom.refresh` 동작과 같습니다. |
| 진단 센서: **마지막 업데이트** | `sensor.<entry>_last_updated` | 항목이 마지막으로 제보를 조회한 시각입니다. |
| 개수 센서: **모든 과속 단속 카메라**, **새 과속 단속 카메라** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | 제공된 정보 중 몇 건이 blitzer.de나 Lufop에서 왔는지, 그중 몇 건이 항목의 신규 시간 안에 보고되었는지입니다. **교통 정보** 센서가 세고 카드가 보여주는 것과 같은 정보이므로, 새 개수는 카드의 배지와 같습니다. 새 개수는 조회 사이에도 1분마다 스스로 줄어듭니다. 소스별(`blitzer`, `lufop`) 개수와 종류별 개수가 속성으로 있고, `in_range`는 한도를 넘는 것까지 센 수입니다. `sources_ok`는 blitzer.de나 Lufop이 응답하지 않는 동안 false이며, 그런 조회가 세 번 이어지면 다시 응답할 때까지 그 정보가 개수에서 빠집니다. 두 소스가 모두 보고하는 카메라는 한 번만 세고, 양쪽 모두에 포함됩니다. |
| 실시간 경로만: **소요 시간**, **교통 지연**, **경로 길이** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | 경로가 지금 얼마나 걸리는지, 그중 지연이 얼마인지, 길이가 얼마인지입니다. [경로 (출발지/목적지)](../route/)를 참고하세요. |
| 진단 센서: **이번 달 TomTom 요청** | `sensor.<entry>_tomtom_requests_this_month` | 이 항목이 이번 달에 TomTom에 보낸 모든 요청이며, API별 개수와 지난달 합계가 속성으로 있습니다. 매달 0에서 시작합니다. 그 옆에 API마다 센서가 하나씩 더 있고, 해당 소스를 켜면 **이번 달 blitzer.de**도 있습니다. |
| 진단 센서: **이번 달 Incident Details**, **이번 달 Routing**, **이번 달 Geocoding**, **이번 달 흐름 타일** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | 같은 내용으로, 이 항목에 집계되는 API마다 하나씩이며 각각 자체 무료 한도를 기준으로 합니다. 흐름 타일은 카드가 이 항목을 보여주는 동안 가져온 것입니다. |

## TomTom 일반

**⚙ TomTom 설정** 항목([설정하기](../setup/#tomtom-설정))에는 설치 전체의 합계를 담은 **TomTom 일반** 기기가 있습니다. 모든 항목을 합친 것에, 어느 항목에도 속하지 않는 키 확인과 흐름 타일을 더한 값입니다.

| 엔티티 | 예시 ID | 설명 |
|---|---|---|
| **이번 달 전체 요청** | `sensor.tomtom_general_all_requests_this_month` | 이번 달의 모든 요청이며, API별 개수가 속성으로 있습니다. |
| 바이너리 센서 **할당량 초과 위험** | `binary_sensor.tomtom_general_quota_at_risk` | API의 무료 한도가 이번 달에 떨어질 것으로 예상되는 동안, TomTom이 할당량이 소진되었다고 하는 동안, 그리고 Incident Details의 하루 한도에 이른 동안 켜집니다. [할당량](../quota/)을 참고하세요. 어떤 API가 위험한지와 모든 API의 월말 예상 개수가 속성으로 있습니다. `used_up`은 TomTom이 거부하는 API를 나열하고, `incident_details_day_limit`과 `incident_details_day_limit_reached`는 하루 한도와 오늘 그 한도에 이르렀는지를 담고 있습니다. |
| **이번 달 Incident Details**, **이번 달 Routing**, **이번 달 Geocoding**, **이번 달 Reverse Geocoding**, **이번 달 Search**, **이번 달 흐름 타일**, 그리고 소스를 켜면 **이번 달 blitzer.de**와 **오늘 Lufop** | `sensor.tomtom_general_incident_details_this_month`, ... | API마다 하나씩이며, TomTom 자체 대시보드에 나오는 여섯 개입니다. 각각 무료 한도를 `free_per_month`로, 그 옆에 `remaining`과 `used_percent`를 담고 있습니다. |

## 항목의 기기

모든 항목은 항목 이름을 딴 자체 **기기**를 가집니다. 기기의 **모델** 필드는 검색 방식을 알려 주며, 값은 `Radius`, `Tracker`, `Route` 중 하나입니다. 마커를 포함한 항목의 모든 엔티티가 그 기기 카드 하나에 모입니다.

모든 `last_update`는 항목이 마지막으로 *가져온* 시점이며, 데이터가 마지막으로 바뀐 시점이 아닙니다.

## 정보의 속성

정보마다 `geo_location` 엔티티에 다음이 들어 있습니다:

| 속성 | 설명 |
|---|---|
| `state` | 거리이며 단위는 km(또는 마일)입니다. 지역의 중심점에서, 추적기에서, 또는 경로라면 출발지에서 정보가 시작되는 곳까지 경로를 따라 잰 거리입니다. 그래서 마커가 주행 순서대로 읽힙니다. 이것은 3 km 지점, 저것은 23 km 지점입니다. |
| `source` | `tomtom_<entry>`이며, 표시 이름을 소문자로 바꾸고 슬러그로 만든 것입니다. 지도 카드에서 항목 하나를 고를 때 씁니다. |
| `area` | 이 항목에 붙인 표시 이름입니다. |
| `type` | 종류를 나타내는 키입니다. [교통 정보의 종류](../kinds/)를 참고하세요. |
| `type_name` | 같은 내용을 말로 나타낸 것으로, **설정 → 시스템 → 일반**에 있는 **서버** 언어를 따릅니다. 한국어라면 "도로 공사"입니다. |
| `summary` | 정보 전체를 읽기 쉬운 한 줄로 담아, 카드가 필드 여섯 개 대신 하나만 출력하면 됩니다: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. 종류, 구간의 길이, 잃는 시간, 위치, 그리고 줄표 뒤에 TomTom의 상황 설명이 이어집니다. TomTom이 보낸 수치만 나타납니다. |
| `description` | TomTom이 직접 적은 상황 설명이며, 서버 언어로 제공되는 경우 그 언어로 나옵니다: "차로 통제; 왼쪽 차로 통제; 한 차로로 축소; 도로 공사". |
| `events` | 같은 내용의 목록으로, 각각 TomTom의 이벤트 `code`, `description`, `category`가 있습니다. |
| `id`, `short_id` | TomTom의 사고 ID와, 마지막 하이픈 뒤의 끝부분입니다. 끝부분은 실시간 경로의 구간이 쓰는 형태이자 엔티티를 저장하는 기준입니다. 그 앞부분은 TomTom이 사고 정보를 얻은 출처를 나타내며 지역마다 다릅니다. blitzer.de의 정보는 맨 앞 숫자 뒤의 blitzer.de ID로 저장됩니다. `94657`, 또는 한 지점의 두 번째 카메라라면 `98878-T1`입니다. Lufop의 정보는 Lufop의 ID로 저장됩니다. 어느 쪽이든 차단 목록에 넣을 수 있습니다. |
| `road`, `roads` | 도로 번호로, "A8 / E52"와 같은 형태와 목록입니다. 일반 거리에서는 비어 있습니다. |
| `from`, `to`, `place` | TomTom이 부르는 이름으로 구간이 시작하고 끝나는 곳, 그리고 둘을 도로와 함께 하나로 합친 것입니다. |
| `length` | 미터 단위의 구간 길이입니다. |
| `delay`, `delay_minutes` | 잃는 시간입니다. TomTom이 보낸 그대로의 초와, 분으로 올림한 값입니다. 도로 통제처럼 TomTom이 알려 주지 않는 경우에는 없습니다. 경로에서는 지금 경로에서 측정한 지연입니다. |
| `speed`, `speed_unit` | 경로의 정보에서 차량이 그 구간을 지나는 속도이며, 시스템의 속도 단위를 따릅니다. km/h이거나, 야드파운드법 시스템에서는 mph입니다. |
| `magnitude`, `magnitude_name` | 얼마나 심한지를 나타냅니다. `minor`, `moderate`, `major`, `indefinite`(통제), `unknown` 중 하나와, 그것을 말로 나타낸 것입니다. |
| `probability` | `certain`, `probable`, `risk_of`, `improbable` 중 하나입니다. |
| `created`, `created_at` | TomTom이 처음 보고한 시점입니다. 아직 세부 정보를 가져오지 않은 경로의 정보라면 이 항목이 처음 본 시점입니다. 현지 시간의 `2026-10-16 21:25:30`과, 같은 시각의 ISO 8601 형식입니다. |
| `ends_at` | TomTom이 예상하는 종료 시점이며 ISO 8601 형식입니다. TomTom이 알려 주는 경우에만 있습니다. |
| `polyline` | 도로 구간을 Google 방식으로 인코딩한 폴리라인입니다. [TomTom 카드](../card/)가 이를 도로를 따라 띠로 그립니다. |
| `end_latitude`, `end_longitude` | 그 구간의 먼 쪽 끝입니다. `latitude`와 `longitude`는 시작점입니다. |
| `reports`, `last_report_at` | 커뮤니티 제보에서 몇 명의 운전자가 보고했는지와 마지막 보고 시점입니다. |
| `provider`, `providers` | 누가 보고했는지(`tomtom`, `blitzer`, `lufop`)와, 그 정보가 있는 모든 소스입니다. |
| `speed_limit`, `confirmed_at`, `confirmations` | blitzer.de의 카메라에서 km/h 단위의 제한 속도, 커뮤니티가 마지막으로 확인한 시점과 확인 횟수입니다. |
| `url` | 정보로 가는 링크입니다. blitzer.de의 정보는 해당 정보가 열린 blitzer.de 지도입니다: `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. TomTom의 정보는 그 구간을 중심으로 크기를 맞춘 TomTom의 경로 플래너입니다: `https://plan.tomtom.com/?p=52.51596,13.28582,12z`. 플래너에는 정보 하나만의 페이지가 없으므로 이것은 그 위치이며, 플래너의 교통 정보가 켜져 있으면 그곳에 정보가 보입니다. 링크에는 언어가 없고 플래너가 보는 사람의 언어를 고릅니다. Lufop의 정보에는 없습니다. |
| `blitzer_key` | blitzer.de의 정보에서 blitzer.de 자체의 ID로, 지도 링크에 쓰이는 것입니다. |

엔티티의 `icon`은 종류 고유의 아이콘입니다. 정체는 `mdi:car-multiple`, 도로 공사는 `mdi:excavator`이며, 카드가 마커와 목록 항목 앞에 그리는 것도 이 아이콘입니다.
