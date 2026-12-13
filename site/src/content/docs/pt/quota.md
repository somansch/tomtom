---
title: "Quota"
description: "O que custa cada consulta, como a integração conta, quando avisa e o que acontece quando uma quota se esgota."
---

O plano gratuito da TomTom é um número de pedidos por API e por mês. A integração conta cada pedido que envia, avisa antes de os pedidos de um mês se esgotarem, pode limitar o que um dia gasta e mantém todas as entradas a funcionar quando uma API já não tem nenhum.

## O que custa uma consulta

| API | Usada para | Gratuitos por mês |
|---|---|---|
| Traffic Incident Details | as ocorrências de uma área ou de um rastreador: um pedido por consulta, mais um por cada 10.000 km² de pesquisa. Numa rota, um por cada cinco ocorrências novas, feito uma só vez | **2.500** |
| Routing | uma rota em direto e as ocorrências nela: um pedido por consulta dentro das suas horas; no planeador do cartão, um para a pré-visualização e um ao guardá-la (dois com o regresso) | 20.000 |
| Search (Geocoding) | as moradas com que uma rota é configurada; a única procura que verifica a chave | 20.000 |
| Search API | as sugestões enquanto se escreve uma morada no planeador do cartão: um pedido por pausa (a partir de três letras) | **2.500** |
| Mosaicos raster do Traffic Flow | o fluxo no mapa do cartão: alguns por vista, obtidos de novo em cada consulta da entrada enquanto alguém está a ver | 200.000 |

Os 2.500 do Incident Details são aquilo à volta do qual planear: são cerca de três consultas por hora para todas as entradas da instalação em conjunto. Com a hora predefinida, uma área gasta cerca de 720 por mês; uma rota em direto só o que custam as suas ocorrências novas, porque as próprias ocorrências vêm com o pedido ao Routing. Cada formulário diz o que custa a sua entrada. O que a TomTom cobra para além do plano gratuito está na sua [página de preços](https://developer.tomtom.com/pricing).

O que mantém a contagem baixa:

- **Um intervalo de atualização mais longo** numa área ou num rastreador: cada consulta é um pedido ao Incident Details. Com **0**, a entrada só é consultada quando a ação `tomtom.refresh` o pede.
- **Dias e horas numa rota**: fora deles nada é obtido.
- **Obter os detalhes das ocorrências** desligado numa rota, ou **Minutos entre pedidos de detalhes** por baixo - ver [Rota (partida/destino)](../route/).
- **O fluxo de trânsito em menos cartões**: os seus mosaicos têm uma quota própria.

## Manter a conta

Cada entrada traz um sensor **Pedidos TomTom este mês**, com a contagem por API como atributos, e ao lado um sensor por API. O dispositivo **TomTom Geral** tem o mesmo para todas as entradas em conjunto, e assim o gasto do mês está na página do dispositivo e no histórico - ver [Entidades criadas](../entities/). Contam o que esta integração pede: uma chave usada também noutro lado tem uma contagem mais alta na TomTom.

![Os sensores de diagnóstico de TomTom Geral: todos os pedidos este mês, um contador por API com a blitzer.de e os mosaicos de fluxo, Lufop hoje, e Quota em risco a mostrar OK](../../../assets/docs/tomtom-quota-check.png)

## O aviso antes de o mês se esgotar

A partir do oitavo dia do mês, a contagem de cada API é projetada até ao fim do mês ao ritmo até então, com a duração do próprio mês. O aviso vem em dois níveis, cada um como reparação em **Configuração → Sistema → Correções** com a API e os números - "14200 de 20000 pedidos Routing gratuitos após 18 dias; a este ritmo, cerca de 24500 até ao fim do mês":

| Nível | Quando | Reparação |
|---|---|---|
| Primeiro | A projeção atinge uma parte da quota gratuita - 80 %, salvo definição em contrário. | **Os pedidos Routing do mês escasseiam** |
| Segundo | A projeção atinge toda a quota. | **A quota Routing não vai chegar para o mês** |

Ambas desaparecem sozinhas assim que o ritmo desce, e com o novo mês. O sensor **Quota em risco** em TomTom Geral está ligado durante as duas, para uma automatização que o transmita, e a projeção está em cada sensor por API como `projected_month`.

## O limite diário do Incident Details

Um aviso não para nada; o limite diário sim. **Pedidos ao Incident Details por dia, no máximo** conta todas as entradas em conjunto de meia-noite a meia-noite UTC. Uma vez atingido, não se envia nenhum pedido ao Incident Details até ao dia seguinte - com o efeito que tem [uma quota esgotada](#quando-uma-quota-se-esgota) -, e a reparação **Os pedidos ao Incident Details do dia estão esgotados** indica a contagem, o limite e a hora a que termina no seu fuso horário. Entretanto, **Quota em risco** está ligado.

**80**, salvo definição em contrário, o que faz os 2.500 chegarem para o mês; **0** é sem limite. Uma única área consultada a cada 15 minutos são 96 por dia: alongue o seu intervalo ou aumente o número.

## Quando uma quota se esgota

A TomTom conta por API, e responde à que já não tem pedidos com *insufficient funds*, enquanto as outras continuam a responder. Isso não é uma chave recusada: a integração cria a reparação **A TomTom já não tem pedidos Incident Details disponíveis**, com a API e a contagem do mês, e cada entrada continua a funcionar com o que ainda recebe.

| Entrada | Sem o Incident Details |
|---|---|
| Área, rastreador | Nenhuma ocorrência da TomTom. Os radares das outras fontes e o fluxo de trânsito ficam. |
| Rota | A rota, o seu tempo de viagem e as suas ocorrências ficam. As ocorrências novas chegam tal como a própria rota as indica - tipo, lugar e atraso -, sem o troço inteiro, os números de estrada, a redação da TomTom e os seus horários. |

- O sensor **Ocorrências** da entrada mostra `incident_details_ok: false` durante esse tempo, e o [cartão](../card/) di-lo acima da sua lista.
- A API volta a ser consultada com o próximo pedido que houver para ela, nunca antes de uma hora após a recusa. A reparação desaparece com a primeira resposta, e as ocorrências que voltam com ela não são anunciadas como novas.
- Sem o Routing, uma rota não pode ser calculada: a sua consulta falha - ver [quando um pedido falha](#quando-um-pedido-falha).

![O cartão numa rota de Marietta a Downtown Atlanta com o seu tempo de viagem, o seu mapa e uma ocorrência de obras e, acima da lista, a linha: As ocorrências novas chegam sem detalhes: os pedidos ao Incident Details estão esgotados por agora](../../../assets/docs/tomtom-card-quota-reached.png)

## Definições da quota

**TomTom Definições → Configurar → Aviso de quota** tem duas secções, ambas recolhidas até serem abertas:

| Secção | Campo | Predefinição | O que faz |
|---|---|---|---|
| **TomTom** | **Avisar quando os pedidos do mês escasseiam ou não vão chegar** | ligado | Os dois níveis do [aviso do mês](#o-aviso-antes-de-o-mês-se-esgotar). |
| **TomTom** | **Avisar a partir desta parte dos pedidos do mês** | 80 % | Onde começa o primeiro nível; com 100 % os dois níveis são um só. Uma instalação anterior à 1.1.0 mantém os 100 % que tinha. |
| **TomTom** | **Pedidos ao Incident Details por dia, no máximo** | 80 | [O limite diário](#o-limite-diário-do-incident-details); 0 é sem limite. |
| **Lufop** | **Avisar quando os pedidos do dia estiverem a escassear ou esgotados** | ligado | O mesmo para o dia da Lufop - ver [Fontes de dados](../data-sources/). |
| **Lufop** | **Avisar a partir desta parte dos pedidos do dia** | 80 % | Onde começa o primeiro nível da Lufop; o segundo chega quando todos os pedidos do dia estão usados. |

Os interruptores são para os avisos. Uma quota que a TomTom diz esgotada e um limite diário atingido são comunicados digam eles o que disserem.

## Quando um pedido falha

Um pedido que a TomTom recusa faz falhar a consulta onde a entrada não pode passar sem ele - uma chave que deixou de funcionar, ou uma rota sem pedidos ao Routing. Três consultas falhadas seguidas criam uma reparação em **Configuração → Sistema → Correções** que indica o motivo.

A TomTom limita também uma chave gratuita a cinco pedidos por segundo, somando todas as APIs. A integração faz passar todos os pedidos da instalação por uma só porta, no máximo quatro por segundo e quatro em curso, e assim um reinício que arranca todas as entradas ao mesmo tempo fica dentro desse limite.
