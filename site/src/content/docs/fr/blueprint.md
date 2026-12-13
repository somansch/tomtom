---
title: "Blueprint : Alertes de signalement"
description: "Le blueprint fourni : des alertes en direct pour les nouveaux signalements et un résumé de tout ce qui est signalé, sans YAML."
---

Un [blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) d'automatisation prêt à l'emploi, Alertes de signalement (Report Alerts), couvre les deux choses que l'on veut vraiment, sans écrire de YAML. Ses champs sont en anglais : Home Assistant ne traduit pas les blueprints.

**Il est fourni avec l'intégration.** Une fois l'intégration configurée, il attend sous **Paramètres → Automatisations et scènes → Blueprints**, et **Créer une automatisation** est tout ce qu'il reste à faire. Une version qui modifie le blueprint apporte la nouvelle avec elle, tant que votre copie est inchangée. Une copie que vous avez modifiée n'est pas touchée ; supprimez-la et redémarrez pour obtenir la nouvelle.

## Ce qu'il fait

- **Alertes en direct (Live alerts)** - seulement ce qui est nouveau. Une notification par incident nouvellement signalé, au moment où il apparaît. Jamais pour un incident déjà connu, et jamais juste après un redémarrage. Une plage horaire le garde silencieux la nuit.
- **Résumé (Digest)** - tout ce qui est actuellement signalé. Un seul message qui liste ce qu'il y a en ce moment, les plus proches d'abord, limité à une longueur de votre choix. Déclenchez-le à une heure donnée, quand quelqu'un quitte une zone, par le changement d'état de n'importe quelle entité, ou à la demande via `automation.trigger`.
- **Un seul jeu de filtres pour les deux.** Quelles entrées, quels types de signalement, et un retard minimal pour qu'un bouchon d'une minute reste silencieux.
- **Proximité (Proximity).** Mesurez par rapport à une zone, une personne ou un traqueur d'appareil, ne signalez que ce qui se trouve dans un rayon autour, et triez le résumé selon cette distance.
- **Notifier partout** : push via la Companion App, la cloche de notification et une entrée (helper) pour le tableau de bord, la synthèse vocale (Text-to-Speech), et tout le reste avec l'éditeur d'actions normal.
- **Texte personnalisable.** `{{ summary }}` donne la description d'une ligne toute prête ; le résumé parcourt lui-même `reports`.

![Le blueprint Alertes de signalement (Report Alerts) : des sections pour ce qu'il faut signaler, les alertes en direct, le résumé, la proximité, le texte de la notification, le push mobile, les notifications, la synthèse vocale et les actions personnalisées](../../../assets/docs/tomtom-blueprint.png)

## L'importer à la main

[![Ouvrir votre instance Home Assistant et afficher la boîte de dialogue d'importation de blueprint avec un blueprint prérempli.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Le bouton importe le blueprint directement depuis GitHub. Avec l'intégration installée, vous n'en avez pas besoin : sa copie arrive dans `config/blueprints/automation/somansch/`, apparaît une seconde fois dans la liste, et n'est pas tenue à jour par l'intégration.
