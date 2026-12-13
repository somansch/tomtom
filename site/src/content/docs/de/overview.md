---
title: "Überblick"
description: "Was die Integration TomTom für Home Assistant macht, für wen sie ist und der Schnellstart."
---

Wer wissen will, was auf der Strecke los ist, öffnet meist eine App auf dem Telefon. Diese Integration bringt TomToms Verkehrsmeldungen in Home Assistant: Staus, gesperrte Straßen und Fahrstreifen, Baustellen, Unfälle, liegengebliebene Fahrzeuge und das Wetter auf der Straße – und für einen Arbeitsweg, wie lange die Fahrt gerade dauert. Sie können auf deinem Dashboard stehen, die Benachrichtigungen füttern, die du schon nutzt, und die Frage „Was ist da draußen gerade los?“ beantworten, ohne dass du nachsiehst.

Du richtest einen Bereich oder eine Route ein. Ein Bereich ist ein Mittelpunkt plus ein Radius. Eine Route berechnet TomTom aus Start und Ziel – bei jeder Abfrage neu, mit dem Verkehr des Moments. Was TomTom dort meldet, kommt als `geo_location`-Entitäten an. Die funktionieren von Haus aus auf Home Assistants [Karte „Landkarte“](https://www.home-assistant.io/dashboards/map/), und jede trägt ihre Entfernung, ihre Straße, den Abschnitt, den sie umfasst, und was sie eigentlich ist.

Alles kommt von TomToms eigenen APIs, mit einem kostenlosen Schlüssel: die Traffic Incident Details für die Meldungen eines Bereichs, die Routing API für eine Live-Route und die Meldungen auf ihr, die Search API für die Adressen, mit denen eine Route eingerichtet wird, und die Kacheln des Verkehrsflusses (Traffic Flow), die die Karte über ihre Landkarte legt.

![Die TomTom-Karte in ihren drei Formaten auf einer Route von Marietta nach Downtown Atlanta: Hochformat und Querformat mit der Fahrzeit, der Verzögerung, dem Verkehrsfluss auf der Landkarte und entlang der Route, dem Unfall und den Staus auf dem Weg, der Leiste der Meldungsarten und dem Google-Maps-Knopf, und das einzeilige Minimalformat](../../../assets/docs/tomtom-card-overview.png)

Typische Gründe, sie zu nutzen:

- **Bescheid bekommen, sobald etwas Neues auftaucht.** Eine Push-Benachrichtigung, eine gesprochene Durchsage oder was immer du schon nutzt. Der mitgelieferte [Blueprint](blueprint/) richtet das ohne YAML ein.
- **Fragen, was los ist, bevor du losfährst.** Eine Nachricht, die alles auflistet, was gerade gemeldet ist – zu einer festen Zeit, wenn du das Haus verlässt, oder auf Abruf.
- **Wissen, wie lange die Fahrt gerade dauert.** Eine Route von Start zu Ziel wird bei jeder Abfrage mit dem Verkehr des Moments berechnet: der Weg, der gerade am schnellsten ist, die Minuten, die er dauert, und wie viele davon Verzögerung sind, als Sensoren und auf der Karte – und die Meldungen auf genau diesem Weg. Siehe [Route](route/).
- **Sie auf ein Dashboard legen.** Die [TomTom-Karte](card/) kommt mit der Integration: die Meldungen des Eintrags als Liste, die nächsten zuerst, mit einer Landkarte darüber, dem Straßenabschnitt jeder Meldung unter ihrem Symbol und der Fahrzeit groß unter dem Titel. Nichts herunterzuladen und keine Ressource einzutragen.
- **Sehen, wie der Verkehr fließt.** Die Landkarte der Karte legt TomToms Verkehrsfluss über die Straßen, geholt für den Ausschnitt auf dem Bildschirm, während du hinsiehst – so zeigt ein beobachteter Arbeitsweg, wie sich der Stau aufbaut, bevor er gemeldet wird. Siehe [Verkehrsfluss](card-traffic/).
- **Es auf einer Landkarte sehen**, mit einem Symbol je Meldungsart, mit einer Landkarten-Quelle je Eintrag.
- **Einen Arbeitsweg beobachten statt eines Kreises.** Lass TomTom die Route berechnen, und die Suche läuft an ihr entlang.
- **Eine Meldung in einer Zeile ausgeben.** Jede Entität trägt eine fertige `summary`, sodass eine Karte oder eine Benachrichtigung ein Feld nutzt statt sechs.

TomTom führt jede Meldung unter einer von dreizehn Arten: ein Stau, ein gesperrter Fahrstreifen, eine gesperrte Straße, eine Baustelle, ein Unfall, ein liegengebliebenes Fahrzeug, gefährliche Bedingungen, Nebel, Regen, Glätte, Wind, Überflutung – und was es nicht benennen kann. Jede ist ein Schalter am Eintrag, sodass ein Eintrag nur Sperrungen und Unfälle melden kann, während ein anderer alles nimmt; siehe [Meldungsarten](kinds/).

Eines gibt es nur auf der Karte und nicht in einer Entität: den [Verkehrsfluss](card-traffic/), die Straßen danach gefärbt, wie der Verkehr auf ihnen fließt, geholt für den Teil der Landkarte auf dem Bildschirm und nur, solange jemand hinsieht.

## Schnellstart

1. **Installiere** über den [Marketplace (HACS)](installation/#marketplace-hacs) oder [manuell](installation/#manuell).
2. Hol dir einen kostenlosen TomTom-API-Schlüssel – die Einrichtung des ersten Eintrags sagt dir, wie, und es dauert eine Minute: Registriere dich auf [developer.tomtom.com](https://developer.tomtom.com/), und der Schlüssel liegt im Dashboard bereit. Kein Zahlungsmittel.
3. Geh zu **Einstellungen → Geräte & Dienste → Integration hinzufügen** und suche nach „TomTom“. Füge den Schlüssel ein, stell die Standardwerte ein, mit denen jede neue Route beginnt – oder lass sie, wie sie sind –, und schließe entweder ab oder geh direkt weiter zu deinem ersten Eintrag: Gib ihm einen Namen und wähle einen Suchmodus ([Einen Bereich, einen Tracker oder eine Route hinzufügen](setup/)).
4. Wähle, was gemeldet wird: die dreizehn [Meldungsarten](kinds/). Standardmäßig sind alle an.
5. Leg es auf ein Dashboard. **Karte hinzufügen → TomTom** gibt dir die [Karte, die mit der Integration kommt](card/). Oder trag die Quelle `tomtom_<entry>` des Eintrags in die [Karte „Landkarte“](map-card/) ein.
6. Lieber Bescheid bekommen als nachsehen? Erstelle eine Automation aus dem [Blueprint Report Alerts](blueprint/), der mit der Integration installiert wird. Ohne YAML.

Füge die Integration selbst nur einmal hinzu. Jeder weitere Eintrag kommt über **Eintrag hinzufügen** auf der Kachel „TomTom“ dazu – einer je Bereich oder Route, jeder mit eigenen Entitäten. Nach dem Schlüssel wird einmal gefragt, und er gilt für alle.

Das ist die ganze Einrichtung. Die anderen Seiten gehen genauer auf die einzelnen Optionen ein.
