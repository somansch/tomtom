---
title: "블루프린트: Report Alerts"
description: "함께 제공되는 블루프린트: 새 정보의 실시간 알림과 보고된 모든 정보의 요약을 YAML 없이."
---

바로 쓸 수 있는 자동화 [블루프린트](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml)로, 사람들이 실제로 원하는 두 가지를 YAML 작성 없이 모두 해결합니다. 필드는 영어로 되어 있습니다. Home Assistant는 블루프린트를 번역하지 않습니다.

**통합 구성요소에 포함되어 있습니다.** 통합 구성요소를 설정하면 **설정 → 자동화 및 장면 → 블루프린트**에 준비되어 있고, 남은 일은 **자동화 생성**뿐입니다. 릴리스에서 블루프린트가 바뀌면, 사본을 수정하지 않은 한 새 버전도 함께 옵니다. 수정한 사본은 그대로 둡니다. 새 버전을 받으려면 사본을 삭제하고 재시작하세요.

## 하는 일

- **실시간 알림** (Live alerts) - 새로운 것만 알립니다. 새로 보고된 정보마다 나타나는 순간 알림 하나를 보냅니다. 이미 알려진 정보나 재시작 직후에는 보내지 않습니다. 시간대를 정해 밤에는 조용히 할 수 있습니다.
- **요약** (Digest) - 현재 보고된 모든 정보입니다. 지금 있는 것을 가까운 순으로 나열한 메시지 하나이며, 길이는 직접 정한 한도까지입니다. 정해진 시각에, 누군가 구역을 나갈 때, 어떤 엔티티든 상태가 바뀔 때, 또는 필요할 때 `automation.trigger`로 실행하세요.
- **둘에 공통인 필터 한 벌.** 어떤 항목과 어떤 종류의 정보를 다룰지, 그리고 1분짜리 정체로 알림이 오지 않도록 최소 지연을 정합니다.
- **근접도** (Proximity). 구역, 사람 또는 기기 추적기를 기준으로 거리를 재고, 그 반경 안에 있는 것만 보고하며, 요약을 그 거리순으로 정렬합니다.
- **어디로든 알림**: Companion App을 통한 푸시, 알림 벨과 대시보드 도우미, 텍스트 음성 변환, 그리고 일반 액션 편집기로 할 수 있는 모든 것.
- **문구를 자유롭게 변경.** `{{ summary }}`는 완성된 한 줄 설명을 제공하고, 요약은 `reports` 자체를 반복해 처리합니다.

![Report Alerts 블루프린트: 보고할 내용, 실시간 알림, 요약, 근접도, 알림 문구, 모바일 푸시, 알림, 텍스트 음성 변환, 사용자 지정 액션 섹션](../../../assets/docs/tomtom-blueprint.png)

## 수동으로 가져오기

[![Home Assistant를 열고 이 블루프린트가 미리 채워진 블루프린트 가져오기 대화 상자를 표시합니다.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

이 버튼은 대신 GitHub에서 블루프린트를 바로 가져옵니다. 통합 구성요소가 설치되어 있으면 필요 없습니다. 이렇게 가져온 사본은 `config/blueprints/automation/somansch/`에 저장되어 목록에 두 번째로 나타나며, 통합 구성요소가 최신 상태로 유지하지 않습니다.
