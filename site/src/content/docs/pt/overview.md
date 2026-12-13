---
title: "Visão geral"
description: "O que a integração TomTom faz pelo Home Assistant, para quem é, e o início rápido."
---

Saber o que há na estrada à frente costuma significar abrir uma app no telemóvel. Esta integração traz as ocorrências de trânsito da TomTom para o Home Assistant: engarrafamentos, estradas e vias cortadas, obras, acidentes, veículos avariados e o estado do tempo na estrada - e, para um trajeto diário, quanto tempo demora o caminho neste momento. Podem estar no seu dashboard, alimentar as notificações que já usa e responder a "o que há lá fora neste momento" sem que tenha de ir ver.

Configura uma área ou uma rota. Uma área é um ponto central mais um raio. Uma rota é calculada pela TomTom a partir de uma partida e de um destino - de novo em cada consulta, com o trânsito do momento. O que a TomTom comunica aí chega como entidades `geo_location`. Estas funcionam nativamente no [cartão de mapa](https://www.home-assistant.io/dashboards/map/) do Home Assistant, cada uma com a sua distância, a sua estrada, o troço que abrange e o que realmente é.

Tudo vem das APIs da própria TomTom, com uma só chave gratuita: o Traffic Incident Details para as ocorrências de uma área, a Routing API para uma rota em direto e as ocorrências nela, a Search API para as moradas com que uma rota é configurada, e os mosaicos do Traffic Flow que o cartão põe sobre o seu mapa.

![O cartão TomTom nos seus três formatos numa rota de Marietta até Downtown Atlanta: retrato e paisagem com o tempo de viagem, o atraso de trânsito, o fluxo de trânsito no mapa e ao longo da rota, o acidente e os engarrafamentos no caminho, a barra de tipos e o botão Google Maps, e o formato mínimo de uma linha](../../../assets/docs/tomtom-card-overview.png)

Razões típicas para a usar:

- **Ser avisado no momento em que surge algo novo.** Uma notificação push, um anúncio falado ou o que já usa. O [blueprint](blueprint/) incluído trata disso sem YAML.
- **Perguntar o que há lá fora antes de partir.** Uma mensagem com a lista de tudo o que está comunicado de momento - a uma hora certa, ao sair de casa ou a pedido.
- **Saber quanto demora o caminho neste momento.** Uma rota da partida ao destino é calculada em cada consulta com o trânsito do momento: o caminho que é mais rápido agora, os minutos que demora e quantos deles são atraso, como sensores e no cartão - e as ocorrências exatamente nesse caminho. Ver [Rota](route/).
- **Pô-la num dashboard.** O [cartão TomTom](card/) vem com a integração: as ocorrências da entrada como lista, as mais próximas primeiro, com um mapa por cima, o troço de estrada que cada ocorrência abrange desenhado sob o seu símbolo, e o tempo de viagem em grande sob o título. Nada para descarregar e nenhum recurso para registar.
- **Ver como flui o trânsito.** O mapa do cartão põe o fluxo de trânsito da TomTom sobre as estradas, obtido para a vista no ecrã enquanto está a ver - e assim um trajeto observado mostra o engarrafamento a formar-se antes de ser comunicado. Ver [Fluxo de trânsito](card-traffic/).
- **Vê-las num mapa**, com um símbolo por tipo de ocorrência, numa fonte de mapa por entrada.
- **Observar um trajeto em vez de um círculo.** Deixe a TomTom calcular a rota, e a pesquisa segue ao longo dela.
- **Apresentar uma ocorrência numa linha.** Cada entidade traz um `summary` já pronto, e assim um cartão ou uma notificação usa um campo em vez de seis.

A TomTom arquiva cada ocorrência sob um de treze tipos: um engarrafamento, uma via cortada, uma estrada cortada, obras na estrada, um acidente, um veículo avariado, condições perigosas, nevoeiro, chuva, gelo, vento, inundação - e aquilo que não consegue nomear. Cada um é um interruptor na entrada, e assim uma entrada pode comunicar só cortes e acidentes enquanto outra aceita tudo; ver [Tipos de ocorrência](kinds/).

Há mais uma coisa que vive só no cartão, e não numa entidade: o [fluxo de trânsito](card-traffic/), as estradas coloridas conforme o trânsito se move nelas, obtido para a parte do mapa no ecrã só enquanto alguém está a ver.

## Início rápido

1. **Instale** através do [Marketplace (HACS)](installation/#marketplace-hacs) ou [manualmente](installation/#manual).
2. Obtenha uma chave de API TomTom gratuita - a configuração da primeira entrada diz-lhe como, e demora um minuto: registe-se em [developer.tomtom.com](https://developer.tomtom.com/), e a chave já está à espera no painel. Sem meio de pagamento.
3. Vá a **Configuração → Dispositivos & serviços → Adicionar integração** e procure "TomTom". Cole a chave, defina as predefinições com que cada nova rota começa - ou deixe-as como estão - e depois termine ou siga diretamente para a sua primeira entrada: dê-lhe um nome e escolha um modo de pesquisa ([Adicionar uma área, um rastreador ou uma rota](setup/)).
4. Escolha o que comunicar: os treze [tipos de ocorrência](kinds/). Todos ligados por predefinição.
5. Ponha-a num dashboard. **Adicionar cartão → TomTom** dá-lhe o [cartão que vem com a integração](card/). Ou acrescente a fonte `tomtom_<entry>` da entrada ao [cartão de mapa](map-card/).
6. Prefere ser avisado a ter de ir ver? Crie uma automatização a partir do [blueprint Report Alerts](blueprint/), que é instalado com a integração. Sem YAML.

Adicione a própria integração só uma vez. Cada entrada seguinte é adicionada a partir de **Adicionar entrada** no próprio mosaico "TomTom" - uma por área ou rota, cada uma com as suas entidades. A chave é pedida uma vez e serve todas.

É toda a configuração. As outras páginas tratam as opções individuais em mais pormenor.
