---
title: "시각적 편집기"
description: "카드의 시각적 편집기와 테마로 카드를 꾸밀 수 있는 CSS 변수."
---

편집기는 [Annuals 카드](https://github.com/somansch/annuals#custom-dashboard-card)의 것과 같으며 자유도도 같습니다. 카드가 무엇을 보여주는지, 각 요소의 색, 글꼴, 크기, 기호, 배경을 어떻게 그릴지를 시각적 편집기에서 설정합니다. YAML도 card-mod도 필요 없습니다. 패널은 두 개이며 각각 세 그룹이 있습니다:

- **설정** - *일반, 내용, 목록*: 카드가 보여주는 것.
- **레이아웃** - *일반, 지도, 목록*: 그려지는 방식. 제목, 배지, 항목의 각 줄, 선택 메뉴, 항목 사이 구분선처럼 요소마다 접을 수 있는 블록이 하나씩 있으며, 색, 글꼴, 크기, 그리고 기호가 있는 요소라면 기호를 정합니다.

모든 필드에는 설명이 담긴 **i**가 있으므로, 약 200개 설정의 참고서는 편집기 자체입니다. 편집기는 기본값과 다른 것만 기록하므로, 화면에서만 설정한 카드는 YAML도 짧게 유지됩니다.

![카드 편집기: 설정과 레이아웃 패널이 있고, 레이아웃의 목록 탭에 항목의 부분마다 블록이 하나씩 열려 있습니다](../../../assets/docs/tomtom-card-editor.png)

## CSS 변수

**레이아웃** 패널의 모든 설정은 사용자 지정 속성이기도 합니다. 카드가 지도 안에 그리는 경로 선과 띠만 예외입니다. 그래서 편집기를 열지 않고도 테마로 카드를 꾸밀 수 있습니다. 이름은 모두 하나의 규칙을 따릅니다:

```
--tomtom-<element>-<css-property>
```

`<element>`는 편집기에서 그 설정이 있는 블록이고, `<css-property>`는 CSS의 표기 그대로입니다. `--tomtom-row-line2-font-size`는 항목 둘째 줄의 글꼴 크기입니다. 카드 편집기에서 정한 설정이 변수보다 우선하고, 변수는 카드의 기본값보다 우선합니다.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

요소와 각 요소에 쓸 수 있는 접미사입니다. `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| 변수 접두사 | 요소 | 색 | 글자 | 배경 | 기호 | 크기 |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | 카드 제목 | ✓ | ✓ | | | |
| `--tomtom-sub-` | 정보 표시줄 | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | 신규 표시 | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | 지연 배지 | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | 정보가 없을 때의 문구 | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | 실시간 경로의 소요 시간 | ✓ | ✓ | | | |
| `--tomtom-area-select-` | 항목 선택 메뉴 | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | "교통" 버튼 | ✓ | ✓ | | | |
| `--tomtom-planner-` | 경로 계획 도구의 패널 | | | ✓ | | |
| `--tomtom-plan-title-` | 경로 계획 도구의 제목 | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | 경로 계획 도구의 라벨 | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | 경로 계획 도구의 버튼 | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | 계획한 경로의 시간 | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | 그 옆의 세부 사항 | ✓ | ✓ | | | |
| `--tomtom-refresh-` | 새로고침 버튼 | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | 항목의 기호 | | | | | ✓ |
| `--tomtom-row-line1-` | 거리와 종류 | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | 위치 | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | 설명 | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | 칩 | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | 최소형: 전체 수 | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | 최소형: 새 정보 | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | 최소형: 정체로 잃는 시간 | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | 팝업 목록의 항목에 붙는 신규 표시 | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | 지도의 묶인 정보 | ✓ | ✓ | ✓ | | |

따로 있는 변수: 카드 배경에는 `--tomtom-card-background-color`, `-image`, `-size`, `-repeat`, `-opacity`. 항목 사이 구분선에는 `--tomtom-divider-color`, `-width`, `-style`. 지도에서 정보를 클릭한 항목에는 `--tomtom-highlight-background`. 최소형 줄의 각 부분 뒤 채우기에는 `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity`가 있습니다.
