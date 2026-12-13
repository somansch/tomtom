---
title: "Blueprint: Report Alerts"
description: "Der mitgelieferte Blueprint: Live-Benachrichtigungen für neue Meldungen und eine Übersicht über alles Gemeldete, ohne YAML."
---

Ein fertiger Automations-[Blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) deckt beides ab, was man tatsächlich haben will, ohne eine Zeile YAML zu schreiben. Seine Felder sind auf Englisch: Home Assistant übersetzt Blueprints nicht.

**Er kommt mit der Integration.** Ist die Integration eingerichtet, wartet er unter **Einstellungen → Automationen & Szenen → Blueprints**, und **Automation erstellen** ist alles, was noch zu tun bleibt. Ein Release, das den Blueprint ändert, bringt die neue Version mit, solange deine Kopie unverändert ist. Eine Kopie, die du bearbeitet hast, bleibt unangetastet; lösche sie und starte neu, um die neue zu bekommen.

## Was er kann

- **Live-Benachrichtigungen (Live alerts)** – nur, was neu ist. Eine Benachrichtigung je neu gemeldetem Ereignis, in dem Moment, in dem es auftaucht. Nie für eines, das schon bekannt ist, und nie direkt nach einem Neustart. Ein Zeitfenster hält sie nachts still.
- **Übersicht (Digest)** – alles, was gerade gemeldet ist. Eine Nachricht, die auflistet, was im Moment ansteht, das Nächste zuerst, begrenzt auf eine Länge, die du wählst. Auslösen lässt sie sich zu einer Uhrzeit, wenn jemand eine Zone verlässt, durch eine beliebige Entität, die ihren Zustand ändert, oder auf Abruf über `automation.trigger`.
- **Ein Satz Filter für beides.** Welche Einträge, welche Meldungsarten und eine Mindestverzögerung, damit ein Stau von einer Minute still bleibt.
- **Nähe (Proximity).** Miss die Entfernung zu einer Zone, einer Person oder einem Gerätetracker, melde nur, was in einem Radius darum liegt, und sortiere die Übersicht nach dieser Entfernung.
- **Benachrichtigen, wo du willst**: Push über die Companion App, die Benachrichtigungsglocke und ein Dashboard-Helfer, Sprachausgabe (Text-to-Speech) und alles andere mit dem normalen Aktionseditor.
- **Anpassbarer Text.** `{{ summary }}` liefert die fertige einzeilige Beschreibung; die Übersicht läuft selbst über `reports`.

![Der Blueprint Report Alerts: Abschnitte dafür, was gemeldet wird, für Live-Benachrichtigungen, die Übersicht, die Nähe, den Benachrichtigungstext, Push aufs Telefon, Benachrichtigungen, Sprachausgabe und eigene Aktionen](../../../assets/docs/tomtom-blueprint.png)

## Von Hand importieren

[![Öffne deine Home-Assistant-Instanz und zeige den Dialog zum Importieren eines Blueprints, mit einem bestimmten Blueprint vorausgefüllt.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Der Knopf importiert den Blueprint stattdessen direkt von GitHub. Ist die Integration installiert, brauchst du ihn nicht: Seine Kopie landet in `config/blueprints/automation/somansch/`, taucht ein zweites Mal in der Liste auf und wird von der Integration nicht aktuell gehalten.
