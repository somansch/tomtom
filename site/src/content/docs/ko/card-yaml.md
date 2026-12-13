---
title: "YAML"
description: "YAML로 쓰는 카드: 동작하는 예시 두 가지와 카드의 성격을 정하는 옵션."
---

동작하는 카드는 이것이 전부입니다:

```yaml
type: custom:tomtom-card
```

한 항목에 고정하고, 최소형으로, 팝업에 교통 흐름을 켠 카드:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## 옵션

카드가 어떻게 그려지는지가 아니라 카드가 *무엇인지*를 정하는 옵션입니다:

| 옵션 | 기본값 | 하는 일 |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` 또는 `minimal`. |
| `areas` | *(모두)* | 표시할 항목의 기기 ID. 비우면 설정된 모든 항목입니다. |
| `title` | *(번역된 기본 제목)* | 카드 자체의 제목. |
| `sort` | `distance` | `distance`, `newest` 또는 `oldest`. |
| `reference_mode` / `reference` | `area` / - | 거리를 재는 기준: `area`, `map` 또는 `entity`, 그리고 그 엔티티. 경로에서는 이 값과 관계없이 모든 거리가 출발지부터 경로를 따라 잰 거리입니다. `map`은 카드 자체 지도의 중심이며, 최소형에는 지도가 없으므로 항목을 기준으로 잽니다. |
| `only_new` | `false` | 아직 신규인 것만 보여줍니다. |
| `show_max` / `max` | `false` / `5` | 목록에 표시하는 정보의 수를 제한합니다. |
| `collapse_list` / `collapse_after` | `false` / `3` | 이 수의 항목 뒤로 목록을 접습니다. 세로형에서만. |
| `show_map` / `show_list` | `true` / `true` | 카드의 두 부분이며, 최소형에서는 팝업의 두 부분입니다. |
| `map_theme` | `auto` | 지도만 밝게 또는 어둡게 합니다. `auto`는 Home Assistant의 테마를 따르고, `light`와 `dark`는 고정합니다. 어두운 대시보드에 밝은 지도를 쓸 때 유용합니다. 팝업의 지도에도 적용됩니다. |
| `map_aspect_ratio` | `16:9` | 지도의 모양. |
| `map_always` | `true` | 보고된 정보가 없는 동안에도 지도를 유지하며 원이나 경로에 맞춥니다. |
| `map_scale` | `true` | 지도 왼쪽 아래의 축척 막대. |
| `map_google` | `false` | 항목을 Google Maps에서 여는 지도 오른쪽 위의 버튼. 경로는 출발지, 경유지, 목적지와 함께 경로 플래너에서, 지역이나 추적기는 그 중심에서 엽니다. |
| `map_route` | `true` | 경로 항목의 경로를 지도에 그립니다. `route_color`와 `route_width`로 꾸밉니다. 실시간 경로에서 이 색은 선의 테두리이고, 그 안에 교통 흐름이 그려집니다. 원활한 곳은 초록, TomTom이 지연으로 평가한 곳은 노랑, 주황 또는 빨강, 통제된 곳은 회색입니다. |
| `map_lines` | `true` | 모든 정보의 도로 구간을 지도에 띠로 그립니다. |
| `map_traffic` | `true` | TomTom의 교통 흐름을 지도 위에 덮습니다. [교통 흐름](../card-traffic/)을 참고하세요. |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | 흐름의 색상 기준(`relative0`, `relative`, `absolute` 또는 `relative-delay`)과 얼마나 진하게 그릴지(퍼센트). |
| `map_cluster` / `cluster_style` | `true` / `bubble` | 축소했을 때 가까운 정보를 묶는지, 그리고 Home Assistant 2026.10부터 묶음을 그리는 방식. |
| `center_on_click` | `true` | 항목을 클릭하면 지도가 그 정보를 중심으로 이동합니다. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | 지도와 목록 사이, 즉 지도 아래에, 가로형에서는 지도 옆에 있는 막대로, 지도에 있는 정보 종류마다 기호 하나와 개수를 표시합니다. 클릭하면 그 종류를 지도와 목록에서 숨기고, 다시 클릭하면 되돌립니다. 숨긴 것은 이 브라우저에서 이 카드에 대해 기억되며, 막대가 꺼져 있는 동안에는 아무것도 거르지 않습니다. |
| `kind_<kind>_icon`, `kind_<kind>_color` | 비어 있음 | 한 종류에 카드 자체의 기호와 색을 정합니다. 예: `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone`. 지도의 마커, 도로를 따라 그려지는 띠, 목록, 막대에 적용됩니다. 편집기에서는 **레이아웃 → 일반 → 제보 종류**에 있으며, TomTom과 켜 둔 소스가 보고할 수 있는 모든 종류가 있습니다. 비우면 통합 구성요소의 기호와 카드의 색을 유지합니다. |
| `map_open_link` | `false` | 정보의 기호를 클릭하면 새 탭에서 `url`을 엽니다. blitzer.de 정보는 blitzer.de 지도, TomTom 정보는 해당 지점의 TomTom 경로 플래너입니다. Lufop의 정보에는 링크가 없으므로 클릭이 기존대로 동작합니다. 이 옵션이 켜져 있고 Lufop이 꺼져 있으면 모든 정보에 페이지가 있습니다. 이때 편집기는 **지도 클릭으로 항목 강조**를 꺼진 상태로 흐리게 표시하고, 저장된 값은 그대로 둡니다. |
| `show_area_picker` | `true` | 항목 선택 메뉴. 상단 부분이 없는 최소형에는 없습니다. |
| `show_planner` | `true` | 선택 메뉴 끝의 **+ 새 경로**와 그것이 여는 경로 계획 도구. 최소형에는 없습니다. |
| `follow_map` | `true` | 목록이 지도를 따릅니다. 목록은 지도에서 보이는 부분의 정보만 나열하고, 지도는 계속 모두 보여줍니다. 지도가 팝업에 있는 최소형에는 적용되지 않습니다. |
| `show_traffic_switch` | `true` | 새로고침 버튼 옆, 최소형에서는 팝업 지도 위에 있는 **교통** 버튼으로, 흐름을 잠시 보이거나 숨깁니다. |
| `show_row_provider` | `false` | 항목의 기호 아래에 보고한 곳의 로고(TomTom, blitzer.de 또는 Lufop)를 표시합니다. |
| `show_travel_time` | `true` | 실시간 경로의 소요 시간을 제목 아래에 크게, 최소형에서는 팝업에 표시합니다. |
| `mini_show_travel` | `true` | 최소형: 줄의 네 번째 부분인 실시간 경로의 소요 시간. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | 지연이 몇 분부터 소요 시간이 노랑, 그리고 빨강이 되는지. `delay_ok_color`, `delay_warn_color`, `delay_alert_color`로 세 가지 색을 바꿉니다. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | 상단의 부분: 제목, 두 배지, 정보 표시줄. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | 정보 표시줄의 부분: 교통 지연분(실시간 경로), 항목 이름, 검색 방식 또는 경로 길이. 마지막으로 가져온 시점은 항상 표시됩니다. 새로고침 버튼 안에 있거나, 버튼이 없으면 줄의 마지막 부분에 있습니다. 최소형에서는 이 줄이 팝업의 소요 시간 아래에 있고, 스위치가 있는 부분은 교통 지연분뿐입니다. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | 목록 항목의 부분: 종류의 기호, 거리와 종류, 위치, TomTom의 상황 설명. |
| `show_row_reported` / `show_row_until` | `true` | 칩: 보고된 시각과 종료 시점. |
| `show_row_stars` | `true` | 칩 옆의 blitzer.de 확인 별. 커뮤니티가 이동식 카메라나 단속을 확인한 횟수로, 최대 세 개입니다. 세 칩 스위치는 각각 자기 부분만 숨기며, 이 스위치는 blitzer.de가 소스 중 하나일 때만 편집기에 나타납니다. |
| `show_refresh` | `true` | 항목을 마지막으로 가져온 지 얼마나 되었는지 함께 표시하는 새로고침 버튼. 실시간 경로의 소요 시간 옆에, 없으면 정보 표시줄 끝에 있고, 정보 표시줄이 꺼져 있는 동안에는 제목 아래에 단독으로 있습니다. 최소형에서는 팝업의 소요 시간 옆에 있습니다. |
| `mini_tap_action` | *(팝업 열기)* | 최소형: 줄의 어느 부분이든 탭했을 때의 동작. |

나머지 키는 각 요소를 어떻게 그릴지를 정합니다. **레이아웃** 패널이 기록하는 것이 바로 그 키이며, 같은 내용을 [CSS 변수](../card-editor/#css-변수)로도 정할 수 있습니다.
