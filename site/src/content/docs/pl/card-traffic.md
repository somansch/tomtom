---
title: "Natężenie ruchu"
description: "Natężenie ruchu TomTom na mapie karty: skąd pochodzą kafelki, ile kosztują i jak są rysowane."
---

**Pokaż natężenie ruchu** pod przełącznikiem mapy – domyślnie włączone – nakłada na mapę kafelki natężenia TomTom: każda droga jest zabarwiona według tego, jak płynie na niej ruch, od zieleni przez żółty i czerwony po ciemnoczerwony. Kafelki są podawane przez integrację – klucz nigdy nie trafia do przeglądarki – a mapa pobiera je dla widoku, który pokazuje, i ponownie przy każdym pobraniu wpisu, więc natężenie jest tak stare jak zgłoszenia obok; wcale, gdy nikt nie patrzy. Integracja przechowuje kafelek przez dwie minuty, więc dwie karty na jednym widoku korzystają z jednego pobrania. Każdy kafelek liczy się na wpisie, który karta pokazywała – jego sensor **Kafelki natężenia w tym miesiącu** – i na TomTom Ogólne; darmowy klucz ma ich 200 000 miesięcznie, a dashboard otwarty cały dzień zużywa kilkaset.

## Kolorowanie i przycisk

**Układ → Mapa** wybiera kolorowanie – domyślne TomTom pokazuje zatory tam, gdzie ruch w ogóle się odbywa; pozostałe dodają na zielono wolne drogi, pokazują prędkość bezwzględną lub opóźnienie – oraz to, jak kryjąco rysowane są kafelki. Przy włączonej opcji przycisk **Ruch** obok przycisku odświeżania – i jeden pod tytułem okienka w formacie minimalnym – pokazuje lub ukrywa natężenie na daną chwilę i jest wypełniony, gdy natężenie jest pokazane; **Pokaż przycisk Ruch** w **Ogólne** usuwa go i pozostawia natężenie narysowane, a **Układ → Przycisk Ruch** ustawia jego symbol, kolory, tło i czcionkę, tak jak w przycisku odświeżania. Działa na obu silnikach map Home Assistant.
