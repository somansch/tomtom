---
title: "Sources de données"
description: "blitzer.de et Lufop comme autres sources à côté de TomTom : ce qu'elles ajoutent, à quelle fréquence elles sont interrogées, et leurs limites."
---

TomTom est la seule source qu'a chaque entrée. D'autres s'activent pour toutes les entrées à la fois sous **⚙ TomTom Paramètres → Configurer → Sources de données**, et chaque entrée choisit toujours ses types. Une source n'ajoute que ce que TomTom n'a pas, sous ses propres types : rien n'en est repris que TomTom signale aussi, si bien qu'aucun signalement ne figure deux fois dans la liste.

## blitzer.de

Radars et contrôles routiers, fixes et mobiles, en Allemagne et dans les pays voisins. Ni clé ni compte. Ils arrivent sous sept types selon ce qui est mesuré - un radar fixe, un radar mobile, une remorque, un radar feu rouge, un radar tronçon, un contrôle de distance, un contrôle de police - chacun avec son propre symbole, tous dessinés en rouge.

Un huitième type apporte les messages de trafic de la police, que blitzer.de relaie : un bulletin rédigé, en allemand, en un point - « A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn » - dans `description`, avec la route et la ville comme lieu, sous un mégaphone du même rouge.

Un signalement est nommé d'après ce qu'il est exactement (un radar feu rouge et vitesse, un radar dans un tunnel, un contrôle d'alcoolémie) suivi de sa limite - `speed_limit` en attribut - puis la rue et la ville, puis la note de blitzer.de à son sujet dans `description` quand il y en a une. Un radar ou un contrôle mobile porte la confirmation de la communauté : quand a eu lieu la dernière, `confirmed_at`, et combien il y en a, `confirmations` - la carte affiche les deux, le nombre avec jusqu'à trois étoiles. Les contrôles de poids et de hauteur ne sont pas demandés.

Chaque signalement indique dans `provider` qui l'a signalé - `tomtom`, `blitzer` ou `lufop` - et la carte peut afficher le logo de la source sous son symbole : **Logo du fournisseur** sous **Paramètres → Liste**.

### À quelle fréquence elle est interrogée

Dans un secteur, la source est interrogée une fois par interrogation - et là où la réponse revient groupée, ce que fait une ville au-delà de quelques centaines de marqueurs, chaque groupe est redemandé dans une boîte plus petite : un cercle de 10 km sur Munich a donné environ 30 requêtes par interrogation. Le long d'un itinéraire en direct, elle est interrogée boîte par boîte, tous les 6 km, au plus 40 boîtes par interrogation, et seul ce qui se trouve à moins de 60 m de la ligne de l'itinéraire est gardé - la route et ses abords, la même tolérance que l'intégration Blitzer applique à un itinéraire calculé par TomTom.

Il est déjà arrivé que blitzer.de bloque une adresse qui l'interroge trop souvent : une heure entre les interrogations est donc le rythme raisonnable pour une entrée où cette source est activée. Chaque requête est comptée sous le capteur **blitzer.de ce mois-ci** de l'entrée et dans le total de l'installation ; il n'y a pas de quota auquel les comparer. Une interrogation de blitzer.de qui échoue ne coûte rien à celle de TomTom : les signalements qu'elle a apportés en dernier restent jusqu'à ce qu'elle réponde à nouveau, et le journal l'indique une fois.

Un mot sur leur provenance : blitzer.de n'a pas publié d'API. L'intégration lit ce que lit la carte du site lui-même, comme l'intégration Blitzer le fait depuis des années - ce qui peut changer ou fermer au gré de blitzer.de, et c'est pourquoi la source est désactivée tant que vous ne l'activez pas.

## Lufop

Radars, fixes, mobiles (y compris ceux des chantiers) et feu rouge, ainsi que les radars tronçon, depuis la base de données de radars de [lufop.net](https://lufop.net) : une API documentée avec une clé personnelle gratuite d'[api.lufop.net](https://api.lufop.net/), saisie sous **Sources de données** avec le seul pays que chaque entrée interroge - une requête porte sur un pays, et l'offre gratuite répond pour la France, la Belgique et la Suisse, 200 requêtes par jour, 10 par minute et 200 radars par requête. Avec une clé enregistrée, la liste propose les pays que son offre permet.

L'intégration espace toutes les requêtes de l'installation d'au moins 6,5 s et interroge un itinéraire par cercles de 5 km tous les 8 km, au plus 12 par interrogation : un long itinéraire et un intervalle court sont donc ce qu'il faut surveiller face aux 200 du jour.

Les radars arrivent sous les quatre types que Lufop sait distinguer ; `provider` indique `lufop`. Un radar que blitzer.de et Lufop listent tous deux - le même type à moins de 40 m - est un seul signalement, celui de blitzer.de avec sa note et ses confirmations, et `providers` nomme les deux.

### Le jour de Lufop

L'offre de Lufop compte par jour, de minuit à minuit UTC, et ses requêtes sont donc comptées sur le même jour : **Lufop aujourd'hui** par entrée et pour l'installation, avec les 200 de l'offre et ce qui reste en attributs, et l'alerte de quota le signale - par une réparation et sur le capteur **Quota menacé** - dès que le compte du jour atteint la part réglée dans la section **Lufop** de l'alerte de quota - 80 % sauf modification, avec son propre interrupteur.

Là, ce sont les chiffres de Lufop qui comptent : tous les quarts d'heure, l'intégration demande au document de la clé de Lufop (un appel qui ne coûte aucun quota) combien de requêtes la clé a utilisées aujourd'hui et combien son offre en permet - Lufop compte aussi tout ce qui utilise la clé par ailleurs, et la limite d'une offre payante remplace les 200 gratuites. Le capteur porte ce qui reste sous `lufop_remaining_today` et l'offre sous `lufop_plan`.

Une fois le jour épuisé, la réparation le dit avec ses propres mots : Lufop refuse toute requête jusqu'à minuit UTC, et la réparation donne cette heure en heure locale.

![La carte en allemand sur un itinéraire vers Berlin : l'itinéraire avec son flux de trafic, la barre des types à côté du plan, une voie fermée signalée par TomTom avec sa description, et un radar mobile de blitzer.de confirmé par la communauté avec trois étoiles](../../../assets/docs/tomtom-card-berlin.png)
