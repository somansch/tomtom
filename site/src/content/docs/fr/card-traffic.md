---
title: "Flux de trafic"
description: "Le flux de trafic de TomTom sur le plan de la carte : d'où viennent les tuiles, ce qu'elles coûtent et comment elles sont dessinées."
---

**Afficher le flux de trafic** sous l'interrupteur de la carte géographique - activé par défaut - superpose les tuiles de flux de TomTom à la carte géographique : chaque route colorée selon la façon dont le trafic y avance, du vert au rouge foncé en passant par le jaune et le rouge. Les tuiles sont servies par l'intégration - la clé n'atteint jamais le navigateur - et récupérées par la carte géographique pour la vue qu'elle montre, à nouveau chaque fois qu'arrive l'interrogation de l'entrée : le flux a donc le même âge que les signalements à côté ; pas du tout tant que personne ne regarde. L'intégration garde une tuile deux minutes, si bien que deux cartes sur une même vue partagent une récupération. Chaque tuile compte pour l'entrée que la carte affichait - son capteur **Tuiles de flux ce mois-ci** - et pour TomTom Général ; une clé gratuite en a 200 000 par mois, et un tableau de bord ouvert toute la journée en utilise quelques centaines.

## Coloration et bouton

**Mise en page → Carte géographique** choisit la coloration - celle par défaut de TomTom montre la congestion là où il y a du trafic ; les autres ajoutent les routes libres en vert, montrent la vitesse absolue, ou le retard - et l'opacité des tuiles. Quand l'option est activée, un bouton **Trafic** à côté du bouton d'actualisation - et un autre sous le titre du pop-up du format minimal - affiche ou masque le flux pour le moment, rempli tant que le flux est affiché ; **Afficher le bouton Trafic** sous **Général** le retire et laisse le flux dessiné, et **Mise en page → Bouton Trafic** règle son symbole, ses couleurs, son fond et sa police, comme pour le bouton d'actualisation. Fonctionne avec les deux moteurs de carte de Home Assistant.
