---
title: "설치"
description: "TomTom 통합 구성요소를 Marketplace (HACS) 또는 수동으로 설치하는 방법."
---

Home Assistant **2024.12** 이상과 무료 [TomTom API 키](../api-key/)가 필요합니다.

## 설치되는 것

한 번의 다운로드에 세 가지가 들어 있습니다:

- **통합 구성요소** 자체.
- **[TomTom 카드](../card/)**. 통합 구성요소가 직접 제공하고 모든 대시보드에 전달하므로, `www`에 복사할 파일도 등록할 리소스도 없습니다.
  처음 설치한 뒤에는 대시보드 페이지를 한 번 새로 불러오세요. 이미 열려 있던 페이지에는 아직 카드가 없습니다. 그다음부터는 업데이트가 열려 있는 모든 페이지에 저절로 반영됩니다. Home Assistant가 재시작되면 카드가 제공되는 버전을 확인하고 그 자리에서 새 버전으로 바꾸므로, 새로고침도 캐시 삭제도 필요 없습니다.
- **[Report Alerts 블루프린트](../blueprint/)**. 시작할 때 `config/blueprints/automation/tomtom/`에 저장됩니다.

## Marketplace (HACS)

권장하는 방법입니다. TomTom은 Marketplace의 기본 목록에 있으므로 추가할 저장소가 없습니다. Marketplace는 Home Assistant 2026.11에 포함된 스토어이며, 이전 버전에서는 HACS입니다:

[![My Home Assistant에서 Marketplace 저장소 열기](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. 위 버튼을 클릭하거나, Home Assistant에서 Marketplace (HACS)를 열고 "TomTom"을 검색합니다
2. **다운로드**를 클릭합니다

## 수동 설치

[최신 릴리스](https://github.com/somansch/tomtom/releases/latest)에서 `tomtom.zip`을 내려받아 `config/custom_components/tomtom`에 압축을 풉니다:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
