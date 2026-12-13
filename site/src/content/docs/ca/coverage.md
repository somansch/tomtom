---
title: "Arreu del món"
description: "On informen TomTom, blitzer.de i Lufop, i què cal esperar on no ho fan."
---

La integració i la seva targeta parlen 30 idiomes a tot arreu. El que omple la llista depèn d'on és l'àrea o la ruta, perquè cada font informa en els seus països:

| Font | On informa |
|---|---|
| **TomTom** | Embussos, talls, obres i accidents en més de 70 països - la major part d'Europa, els Estats Units i el Canadà, bona part d'Àsia i de l'Orient Mitjà, Austràlia i Nova Zelanda, parts d'Àfrica i de l'Amèrica Llatina; vegeu la [cobertura de mercats](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) de TomTom. Les rutes i els temps de viatge funcionen allà on TomTom té mapes. La Traffic API que fa servir aquesta integració no cobreix el Japó ni la Xina. Corea del Sud només se serveix a través d'un punt d'accés coreà separat que la integració no fa servir. |
| **blitzer.de** | Radars i controls, sobretot a Alemanya i la resta d'Europa, amb radars també més lluny - Dubai, per exemple. Cap al Japó. |
| **Lufop** | Els 24 països de la seva llista: la major part d'Europa, el Regne Unit, el Canadà, Austràlia, Nova Zelanda, el Marroc i els Emirats Àrabs Units. El seu pla gratuït està pensat per a França, Bèlgica i Suïssa; un pla de pagament obre la resta. |

Per tant, una ruta al Japó mostra el seu temps de viatge i la seva longitud, i una llista buida. L'àrab i l'hebreu es llegeixen de dreta a esquerra, inclosa la targeta.

![La targeta en àrab, llegida de dreta a esquerra: una ruta a Dubai amb el seu temps de viatge, un embús de TomTom i radars de semàfor i de velocitat de blitzer.de i Lufop](../../../assets/docs/tomtom-card-dubai.png)

![La targeta en japonès: una ruta de Yokohama a l'estació de Tòquio amb el seu temps de viatge i la seva longitud, i sense incidències, ja que la Traffic API de TomTom no cobreix el Japó](../../../assets/docs/tomtom-card-japan.png)

Coneixes una font amb una API pública per a un país que aquestes tres deixen buit? Els suggeriments són benvinguts com a [petició de funció](https://github.com/somansch/tomtom/issues).
