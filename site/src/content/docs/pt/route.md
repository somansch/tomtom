---
title: "Rota"
description: "Uma rota calculada de novo pela TomTom em cada consulta, com o trânsito do momento: os seus campos, os seus sensores e o que custa."
---

Uma rota que a TomTom calcula a partir de uma partida, um destino e pontos intermédios opcionais - e volta a calcular em cada consulta, com o trânsito do momento: o caminho que é mais rápido agora, quanto demora, quanto disso é atraso, e as ocorrências exatamente nesse caminho. Cada extremidade é uma zona, um ponto no mapa ou uma morada; uma morada é procurada através do geocodificador da TomTom e mostrada de volta antes de ser aceite.

## Os campos

| Campo | Descrição |
|---|---|
| **Criar também o regresso** | Uma segunda entrada, do destino à partida, calculada nesse sentido - numa autoestrada o regresso é a outra faixa de rodagem, e um engarrafamento numa não o é na outra. **Nome do regresso** dá-lhe nome; "Casa" e "Trabalho", por exemplo. Só é oferecido enquanto uma rota está a ser configurada. |
| **Dias em que a rota é mantida atualizada**, **Das**, **Até** | Quando é que a rota é consultada. Fora dessas horas nada é obtido - nem a rota nem as ocorrências - até a ação `tomtom.refresh` o pedir. Todos os dias e a mesma hora nas duas pontas significa sempre; um período que passa da meia-noite continua no dia seguinte. O regresso tem horas próprias no mesmo formulário, já que é percorrido a outra hora do dia. |
| **Obter os detalhes das ocorrências** | Se se pede ao Incident Details o resto de uma ocorrência nova: o troço inteiro, onde começa e onde acaba, os números de estrada, a redação da TomTom e os seus horários - um pedido por cada cinco ocorrências novas. Ligado por predefinição. Desligado, a rota não custa nenhum pedido ao Incident Details, e as suas ocorrências mostram o que a própria rota indica: tipo, lugar e atraso. |
| **Minutos entre pedidos de detalhes** | Com que frequência se pedem os detalhes, independentemente da frequência com que a rota é consultada. Vazio - a predefinição - é em cada consulta. Com 30, uma ocorrência nova aparece logo tal como a rota a indica e os seus detalhes seguem dentro de meia hora: várias ocorrências num só pedido, e nenhum para um engarrafamento que entretanto já desapareceu. |

A própria rota é reduzida a algumas centenas de pontos e guardada com a entrada, e substituída pela rota do momento em cada consulta. Quando o caminho mais rápido passa a ser outro, a entrada dispara um evento `tomtom_route_changed`.

## O que uma rota acrescenta

Uma rota em direto traz mais do que as suas ocorrências:

- Mais três sensores: **Tempo de viagem**, **Atraso de trânsito** e **Comprimento da rota**, em minutos e quilómetros, com o tempo sem trânsito, o tempo típico para essa hora e o momento em que foram calculados como atributos.
- O **atraso** é o tempo de viagem menos o tempo numa estrada livre - seja o que for que esteja na estrada. O `trafficDelayInSeconds` da própria TomTom só conta engarrafamentos, e umas obras a passo de caracol custam minutos que ele não conta.
- No [cartão](../card/): o tempo de viagem em grande sob o título, a linha por baixo que diz quanto é trânsito a verde, amarelo ou vermelho, e os troços da rota que o trânsito está a abrandar, coloridos ao longo da linha.
- As próprias ocorrências vêm com cada rota, sem pedido adicional: a Routing API indica o que a rota atravessa - um engarrafamento, obras, um corte, um acidente - como secções dela, cada uma com o id da TomTom. Para as novas pede-se ao Incident Details o resto - a redação da TomTom, a estrada, onde o troço começa e acaba, desde quando e até quando -, cinco ocorrências por pedido, e a resposta é guardada, pelo que um engarrafamento que dura uma hora é procurado uma vez e não em cada consulta. Até os seus detalhes serem pedidos, uma ocorrência mostra o que a secção diz. Só se pedem os detalhes das ocorrências que a entrada mostra - um tipo desligado, um engarrafamento abaixo de **Engarrafamento a partir deste atraso** ou uma ocorrência na lista negra não custa nenhum -, e **Obter os detalhes das ocorrências** desliga esses pedidos ou espaça-os.

## Recomendado para um trajeto diário

Uma rota de ida e o regresso, cada uma com as suas horas - das 06:00 às 09:00 nos dias úteis para o caminho do trabalho, das 15:00 às 19:00 para o caminho de casa -, consultada a cada 15 minutos. Dentro dessas horas, cada consulta é um pedido ao Routing, mais um pedido ao Incident Details por cada cinco ocorrências novas; fora delas, absolutamente nenhum.
