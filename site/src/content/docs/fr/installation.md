---
title: "Installation"
description: "Installer l'intégration TomTom via le Marketplace (HACS) ou à la main."
---

Nécessite Home Assistant **2024.12** ou plus récent, et une [clé API TomTom](../api-key/) gratuite.

## Ce que vous obtenez

Trois choses, en un seul téléchargement :

- L'**intégration** elle-même.
- La **[carte TomTom](../card/)**. Servie par l'intégration et fournie à chaque tableau de bord : il n'y a donc aucun fichier à copier dans `www` et aucune ressource à enregistrer.
  Après la première installation, chargez une fois la page du tableau de bord - une page déjà ouverte ne contient encore rien de la carte. Ensuite, une mise à jour atteint d'elle-même chaque page ouverte : après un redémarrage de Home Assistant, la carte vérifie quelle version est servie et adopte la nouvelle sur place, sans recharger la page ni vider de cache.
- Le **[blueprint Alertes de signalement (Report Alerts)](../blueprint/)**, placé au démarrage dans `config/blueprints/automation/tomtom/`.

## Marketplace (HACS)

La voie recommandée. TomTom figure dans la liste par défaut du Marketplace - la boutique livrée avec Home Assistant 2026.11, HACS sur les versions antérieures - il n'y a donc aucun dépôt à ajouter :

[![Ouvrir le dépôt Marketplace sur My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Cliquez sur le bouton ci-dessus, ou ouvrez le Marketplace (HACS) dans Home Assistant et recherchez « TomTom »
2. Cliquez sur **Télécharger**

## Manuellement

Téléchargez `tomtom.zip` depuis la [dernière version](https://github.com/somansch/tomtom/releases/latest) et extrayez-le dans `config/custom_components/tomtom` :

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
