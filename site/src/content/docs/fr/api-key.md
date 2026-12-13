---
title: "La clé API"
description: "Comment obtenir une clé API TomTom gratuite, où elle est conservée, et ce que TomTom voit."
---

Tout ici vient de TomTom, qui demande une clé API. Elle est gratuite, et il n'y a aucun moyen de paiement à saisir :

1. Inscrivez-vous sur [developer.tomtom.com](https://developer.tomtom.com/).
2. Juste après, **API & SDK Keys** dans le tableau de bord liste déjà une clé, *My First API key*, avec toutes les API activées. Copiez-la.
3. Collez-la dans la configuration de la première entrée. Elle est conservée dans le stockage privé de Home Assistant, jamais dans une entrée, et sert à toutes les entrées de cette installation. **Configurer** sur l'entrée **TomTom Paramètres** la remplace pour toutes.

## Ce que TomTom voit

Ce sur quoi porte une entrée et rien d'autre : la boîte dans laquelle un secteur ou un traqueur cherche, le départ, la destination et les points de passage d'un itinéraire, et une adresse telle que vous l'avez tapée. La position du domicile de votre Home Assistant n'est jamais envoyée - la vérification de la clé porte sur un point fixe à Amsterdam, et une adresse est recherchée sans préférence pour votre domicile : une rue qui existe dans deux villes demande donc que sa ville soit indiquée.
