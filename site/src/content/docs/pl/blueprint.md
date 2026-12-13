---
title: "Schemat: Report Alerts"
description: "Dołączony schemat: powiadomienia na żywo o nowych zgłoszeniach i przegląd wszystkiego, co zgłoszono, bez YAML."
---

Gotowy do użycia [schemat](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) automatyzacji obejmuje obie rzeczy, których ludzie naprawdę chcą, bez pisania YAML. Jego pola są po angielsku: Home Assistant nie tłumaczy schematów.

**Jest dostarczany z integracją.** Gdy integracja jest skonfigurowana, czeka w **Ustawienia → Automatyzacje oraz sceny → Schematy**, a **Utwórz automatyzację** to wszystko, co zostaje do zrobienia. Wydanie, które zmienia schemat, przynosi ze sobą nową wersję, o ile twoja kopia jest niezmieniona. Kopia, którą edytujesz, zostaje nietknięta; usuń ją i uruchom ponownie, aby dostać nową.

## Co robi

- **Powiadomienia na żywo (Live alerts)** – tylko to, co nowe. Jedno powiadomienie na każde nowo zgłoszone zdarzenie, w chwili, gdy się pojawi. Nigdy o już znanym i nigdy zaraz po restarcie. Okno czasowe ucisza je w nocy.
- **Przegląd (Digest)** – wszystko, co jest obecnie zgłoszone. Jedna wiadomość wymieniająca to, co w tej chwili trwa, najbliższe najpierw, ograniczona do wybranej przez ciebie długości. Wywołaj go o określonej porze dnia, gdy ktoś opuszcza strefę, zmianą stanu dowolnej encji albo na żądanie przez `automation.trigger`.
- **Jeden zestaw filtrów dla obu.** Które wpisy, które rodzaje zgłoszeń i minimalne opóźnienie, aby jednominutowy korek pozostał cichy.
- **Bliskość (Proximity).** Mierz odległość od strefy, osoby lub lokalizatora, zgłaszaj tylko to, co leży w podanym promieniu, i sortuj przegląd według tej odległości.
- **Powiadamiaj gdziekolwiek**: push przez Companion App, dzwonek powiadomień i pomocnik na dashboardzie, zamiana tekstu na mowę oraz wszystko inne przez zwykły edytor akcji.
- **Dowolny tekst.** `{{ summary }}` daje gotowy jednowierszowy opis; przegląd sam przechodzi w pętli przez `reports`.

![Schemat Report Alerts: sekcje dotyczące tego, co zgłaszać, powiadomień na żywo, przeglądu, bliskości, tekstu powiadomienia, powiadomień push na telefon, powiadomień, zamiany tekstu na mowę i własnych akcji](../../../assets/docs/tomtom-blueprint.png)

## Import ręczny

[![Otwórz swoją instancję Home Assistant i pokaż okno importu schematu z wypełnionym już konkretnym schematem.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Przycisk importuje schemat bezpośrednio z GitHub. Przy zainstalowanej integracji nie potrzebujesz go: jego kopia trafia do `config/blueprints/automation/somansch/`, pojawia się na liście po raz drugi i nie jest aktualizowana przez integrację.
