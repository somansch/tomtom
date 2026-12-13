---
title: "Àrea i rastrejador de dispositiu"
description: "Els camps d'una àrea i d'un rastrejador de dispositiu: centre, radi, tipus d'incidència, límits i l'interval d'actualització."
---

Una àrea és un punt central més un radi; un rastrejador és el mateix cercle al voltant d'on sigui un dispositiu. Tots dos es configuren igual.

## Àrea (radi)

| Camp | Descripció |
|---|---|
| **Nom per mostrar** | Nom lliure per a aquesta entrada. Dona nom al dispositiu de l'entrada i, a través d'ell, a tots els ids d'entitat (`sensor.home_reports`). També és l'atribut `area` de cada entitat. Es pot canviar més endavant sense risc: les entitats s'identifiquen per l'entrada, no pel seu nom. |
| **Àrea** | Arrossega el mapa fins al punt central que vols i ajusta després el cercle del radi. S'informa de tot el que hi ha a dins, segons els interruptors d'**Incidències**. Fins a **50 km** - la caixa més gran que TomTom respon en una sola petició és de 10.000 km², és a dir, un quadrat de 100 km de costat. |
| **Incidències** | Una llista de tretze, una per tipus - vegeu [Tipus d'incidència](../kinds/). Totes marcades per defecte. |
| **Només incidències de què TomTom està segur** | TomTom valora cada incidència com a `certain`, `probable`, `risk_of` o `improbable`: un embús mesurat a partir de cotxes en moviment és segur, unes obres d'una administració de carreteres probables, l'avís aïllat d'un conductor un risc. Activat - el valor per defecte - es conserven les dues primeres. Desactivat, també hi entren les incertes. |
| **Embús a partir d'aquest retard** | Un embús s'informa quan el retard que TomTom hi mesura arriba a aquests minuts. Per defecte **0**: tots els embussos, també els d'uns segons; 5 conserva els que mereixen un desviament. Un embús per al qual TomTom no envia retard compta com cap. |
| **Nombre d'incidències** | Límit superior de quantes incidències se segueixen alhora com a entitats, primer les més properes. Per defecte 20. El centre d'una ciutat té centenars de petits talls; el límit manté llegible la llista d'entitats. |
| **Interval d'actualització** | Minuts entre consultes. Per defecte **60**, i és el nombre que cal vigilar: cada consulta és una petició a Incident Details de TomTom, que en té 2.500 de gratuïtes al mes - vegeu [què costa una consulta](../quota/#què-costa-una-consulta). **0** desactiva la consulta automàtica; l'entrada s'actualitza aleshores només amb l'acció `tomtom.refresh`. Digui el que digui, una entrada nova fa una consulta de seguida, i també totes les entrades després d'un reinici. |
| **Compta com a nova durant** | Quants minuts una incidència compta com a nova, per a l'atribut `new` del sensor de recompte i la insígnia NOU de la targeta. Per defecte 60. **0** desactiva la marca. També és a la pàgina del dispositiu de l'entrada, com a entitat numèrica. |
| **Només aquestes carreteres** | Números de carretera separats per comes, `A8, A99, B2`. Només es conserven les incidències que TomTom registra sota un d'ells - les autopistes d'un trajecte diari, per exemple, sense tots els carrers laterals. Majúscules i espais no importen. Buit conserva totes les carreteres. |
| **Llista negra** | Ids d'incidència separats per comes que es deixen fora. Les apps pròpies de TomTom no mostren mai cap id; és l'atribut `id` de l'entitat d'una incidència - o `short_id`, la part final després de l'últim guió - als detalls de l'entitat. |

## Rastrejador de dispositiu (radi)

El mateix cercle que el d'una àrea, al voltant d'on sigui un rastrejador de dispositiu en el moment de cada consulta. Només s'ofereixen els rastrejadors que ara mateix informen de coordenades: un que només sap si és a casa o fora no té cap posició on posar un cercle.

| Camp | Descripció |
|---|---|
| **Rastrejador de dispositiu** | El rastrejador que se segueix. |
| **Radi (metres)** | Com d'ample és el cercle de cerca al seu voltant, de 50 a 50.000 m. Per defecte 1000. |

La resta és el formulari de l'àrea, camp per camp. Amb un rastrejador sense posició la consulta falla - les entitats surten com a no disponibles en lloc d'informar d'un cercle al voltant d'enlloc - i tres consultes fallades seguides generen una reparació que n'indica el motiu.
