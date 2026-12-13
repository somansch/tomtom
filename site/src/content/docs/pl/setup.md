---
title: "Konfiguracja"
description: "Dodawanie integracji, jej pierwszy wpis, trzy tryby wyszukiwania i wpis TomTom Ustawienia."
---

Przejdź do **Ustawienia → Urządzenia oraz usługi**. Użyj **Dodaj integrację** w prawym dolnym rogu i wyszukaj „TomTom”. Za pierwszym razem to właśnie konfiguracja: [klucz API](../api-key/), potem [ustawienia domyślne nowych tras](#tomtom-ustawienia) – dni i godziny, droga powrotna, rodzaje zgłoszeń i ustawienia opcjonalne, od których zaczyna każda trasa, a wszystko można później zmienić w **TomTom Ustawienia → Konfiguruj** – a następnie wybór: **Zakończ konfigurację** albo **Dodaj teraz pierwszy obszar, lokalizator lub trasę**.

Integrację dodaje się tylko raz. Aby obserwować miejsca – na przykład „Dom” i „Dojazd” – otwórz kafelek „TomTom” i użyj jego **Dodaj wpis**. Jeden wpis na obszar lub trasę, każdy z własnymi encjami.

## Tryby wyszukiwania

Po nazwaniu wpisu wybierz tryb wyszukiwania:

- **Obszar (promień)** – klasyczny tryb: jeden punkt środkowy plus okrąg o danym promieniu – zobacz [Obszar i lokalizator](../area/).
- **Lokalizator (promień)** – ten sam okrąg, wokół lokalizatora zamiast stałego punktu – zobacz [Lokalizator](../area/#lokalizator-promień).
- **Trasa (start/cel, na żywo z ruchem)** – trasa, którą TomTom wylicza ze startu, celu i opcjonalnych punktów pośrednich, na nowo przy każdym pobraniu – zobacz [Trasa](../route/).

Klucz podano podczas konfiguracji, więc żaden wpis o niego nie pyta; **Konfiguruj** na wpisie **TomTom Ustawienia** go zastępuje.

## Zmienianie wpisu

Każde pole można później zmienić. Otwórz **Ustawienia → Urządzenia oraz usługi**, znajdź wpis i kliknij **Konfiguruj**. Klucz zmienia się w jednym miejscu dla wszystkich wpisów: **Konfiguruj** na wpisie **TomTom Ustawienia**, który integracja tworzy dla siebie.

## TomTom Ustawienia

**⚙ TomTom Ustawienia** to wpis, który konfiguracja tworzy sama, przed jakimkolwiek obszarem lub trasą. Jego **Konfiguruj** zawiera pięć rzeczy:

- **Klucz API**, dla wszystkich wpisów – zobacz [Klucz API](../api-key/).
- **Ustawienia domyślne nowych tras** – dni i godziny, w których trasa jest aktualizowana, czy razem z nią powstaje droga powrotna, rodzaje zgłoszeń i ustawienia opcjonalne, od których zaczyna każda nowa trasa, oraz encja, od której zaczyna się trasa planowana na karcie.
- **Ostrzeżenie o limicie** – zobacz [Limit](../quota/).
- **Źródła danych** – zobacz [Źródła danych](../data-sources/).
- **Jednostka odległości** – kilometry lub mile dla wszystkich wpisów naraz, niezależnie od tego, w czym mierzy reszta Home Assistant: odległości zgłoszeń, ich `summary`, zdarzenia i wszystko na karcie. **Jednostka Home Assistant** to ustawienie domyślne. Sensor **Długość trasy** ma własną jednostkę, zmienianą w ustawieniach encji.

![Konfiguruj na wpisie TomTom Ustawienia: zmiana klucza API, ustawienia domyślne nowych tras, ostrzeżenie o limicie i źródła danych](../../../assets/docs/tomtom-config.png)
