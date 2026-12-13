---
title: "Установка"
description: "Установка интеграции TomTom через Marketplace (HACS) или вручную."
---

Требуется Home Assistant **2024.12** или новее и бесплатный [API-ключ TomTom](../api-key/).

## Что вы получаете

Три вещи в одной загрузке:

- Саму **интеграцию**.
- **[Карточку TomTom](../card/)**. Интеграция сама отдаёт её и передаёт каждой панели, поэтому не нужно ни копировать файл в `www`, ни регистрировать ресурс.
  После первой установки один раз загрузите страницу панели заново — на уже открытой странице карточки ещё нет. Дальше обновление само доходит до каждой открытой страницы: после перезапуска Home Assistant карточка проверяет, какая версия отдаётся, и подхватывает новую на месте, без перезагрузки страницы и без очистки кэша.
- **[Проект Report Alerts](../blueprint/)**, который при запуске помещается в `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Рекомендуемый способ. TomTom есть в списке по умолчанию Marketplace — магазина, который входит в Home Assistant 2026.11, а в более ранних версиях это HACS, — поэтому добавлять репозиторий не нужно:

[![Открыть репозиторий Marketplace в My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Нажмите кнопку выше или откройте Marketplace (HACS) в Home Assistant и найдите «TomTom»
2. Нажмите **Скачать**

## Вручную

Скачайте `tomtom.zip` из [последнего релиза](https://github.com/somansch/tomtom/releases/latest) и распакуйте его в `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
