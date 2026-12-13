---
title: "Em todo o mundo"
description: "Onde a TomTom, a blitzer.de e a Lufop comunicam ocorrências, e o que esperar onde não o fazem."
---

A integração e o seu cartão falam 30 idiomas em qualquer parte. O que enche a lista depende de onde fica a área ou a rota, porque cada fonte comunica nos seus próprios países:

| Fonte | Onde comunica |
|---|---|
| **TomTom** | Engarrafamentos, cortes, obras e acidentes em mais de 70 países - a maior parte da Europa, os Estados Unidos e o Canadá, grande parte da Ásia e do Médio Oriente, a Austrália e a Nova Zelândia, partes de África e da América Latina; ver a [cobertura de mercado](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) da TomTom. As rotas e os tempos de viagem funcionam onde quer que a TomTom tenha mapas. Não cobertos pela Traffic API que esta integração usa: Japão e China. A Coreia do Sul só é servida através de um endpoint coreano separado, que a integração não usa. |
| **blitzer.de** | Radares e operações de controlo, sobretudo na Alemanha e no resto da Europa, com radares também mais longe - no Dubai, por exemplo. Nenhum no Japão. |
| **Lufop** | Os 24 países da sua lista: a maior parte da Europa, o Reino Unido, o Canadá, a Austrália, a Nova Zelândia, Marrocos e os Emirados Árabes Unidos. O seu plano gratuito destina-se a França, Bélgica e Suíça; um plano pago abre os restantes. |

Uma rota no Japão mostra, por isso, o seu tempo de viagem e o seu comprimento, e uma lista vazia. O árabe e o hebraico leem-se da direita para a esquerda, também no cartão.

![O cartão em árabe, lido da direita para a esquerda: uma rota no Dubai com o seu tempo de viagem, um engarrafamento da TomTom e radares de semáforo e de velocidade da blitzer.de e da Lufop](../../../assets/docs/tomtom-card-dubai.png)

![O cartão em japonês: uma rota de Yokohama à estação de Tóquio com o seu tempo de viagem e comprimento, e sem ocorrências, porque a Traffic API da TomTom não cobre o Japão](../../../assets/docs/tomtom-card-japan.png)

Conhece uma fonte com uma API pública para um país que estas três deixam vazio? As sugestões são bem-vindas como [pedido de funcionalidade](https://github.com/somansch/tomtom/issues).
