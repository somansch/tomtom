---
title: "Instalacja"
description: "Instalacja integracji TomTom przez Marketplace (HACS) lub ręcznie."
---

Wymaga Home Assistant **2024.12** lub nowszego i darmowego [klucza API TomTom](../api-key/).

## Co dostajesz

Trzy rzeczy w jednym pobraniu:

- Samą **integrację**.
- **[Kartę TomTom](../card/)**. Podaje ją integracja i przekazuje każdemu dashboardowi, więc nie ma pliku do skopiowania do `www` ani zasobu do zarejestrowania.
  Po pierwszej instalacji wczytaj raz ponownie stronę dashboardu – strona, która była już otwarta, nie ma jeszcze nic z karty. Od tej pory aktualizacja sama trafia do każdej otwartej strony: po restarcie Home Assistant karta sprawdza, która wersja jest podawana, i przejmuje nową w miejscu, bez ponownego wczytywania i bez czyszczenia pamięci podręcznej.
- **[Schemat Report Alerts](../blueprint/)**, umieszczany przy starcie w `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

Zalecany sposób. TomTom jest na domyślnej liście Marketplace – sklepu dostarczanego z Home Assistant 2026.11, a w starszych wersjach HACS – więc nie trzeba dodawać repozytorium:

[![Otwórz repozytorium Marketplace w My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Kliknij przycisk powyżej albo otwórz Marketplace (HACS) w Home Assistant i wyszukaj „TomTom”
2. Kliknij **Pobierz**

## Ręcznie

Pobierz `tomtom.zip` z [najnowszego wydania](https://github.com/somansch/tomtom/releases/latest) i rozpakuj do `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
