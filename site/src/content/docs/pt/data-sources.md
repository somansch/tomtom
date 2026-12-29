---
title: "Fontes de dados"
description: "blitzer.de e Lufop como outras fontes ao lado da TomTom: o que acrescentam, com que frequência são consultadas e os seus limites."
---

A TomTom é a única fonte que todas as entradas têm. As outras ligam-se para todas as entradas de uma vez em **⚙ TomTom Definições → Configurar → Fontes de dados**, e cada entrada continua a escolher os seus tipos. Uma fonte só acrescenta o que a TomTom não tem, sob tipos próprios: dela não se aproveita nada que a TomTom também comunique, pelo que nenhuma ocorrência aparece duas vezes na lista.

## blitzer.de

Radares e operações de controlo do trânsito, fixos e móveis, na Alemanha e nos países vizinhos. Sem chave, sem conta. Vêm sob sete tipos conforme o que é medido - um radar fixo, um móvel, um em reboque, um radar de semáforo, um controlo de velocidade média, um controlo de distância, um controlo policial -, cada um com o seu próprio símbolo, todos desenhados a vermelho.

Um oitavo tipo traz os avisos de trânsito da polícia, que a blitzer.de transmite: um boletim redigido em alemão, num só ponto - "A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn" -, em `description`, com a estrada e a localidade como lugar, sob um megafone no mesmo vermelho.

Uma ocorrência recebe o nome do que é exatamente (um radar de semáforo e velocidade, um radar num túnel, um controlo de alcoolemia) com o seu limite a seguir - `speed_limit` como atributo -, depois rua e localidade, e depois a nota da própria blitzer.de sobre ela em `description`, quando existe. Um radar ou controlo móvel traz a confirmação da comunidade: quando foi a última, `confirmed_at`, e quantas, `confirmations` - o cartão mostra ambas, a contagem com até três estrelas. Os controlos de peso e de altura não são pedidos.

Cada ocorrência diz quem a comunicou em `provider` - `tomtom`, `blitzer` ou `lufop` -, e o cartão pode mostrar o logótipo da fonte sob o seu símbolo: **Logótipo do fornecedor** em **Definições → Lista**.

### Com que frequência é consultada

Numa área, a fonte é consultada uma vez por consulta da entrada - e onde a resposta volta agrupada, o que numa cidade acontece acima de algumas centenas de marcadores, cada grupo é pedido de novo numa caixa mais pequena: um círculo de 10 km sobre Munique deu cerca de 30 pedidos por consulta. Ao longo de uma rota em direto é consultada caixa a caixa, a 6 km de distância, no máximo 40 caixas por consulta, e só fica o que está a menos de 60 m da linha da rota - a estrada e as suas bermas, a mesma tolerância que a integração Blitzer usa para uma rota calculada pela TomTom.

Sabe-se que a blitzer.de já bloqueou um endereço que a consultava demasiadas vezes, pelo que uma hora entre consultas é o ritmo sensato para uma entrada com esta fonte ligada. Cada pedido é contado no sensor **blitzer.de este mês** da entrada e no total da instalação; não há nenhuma quota com que os comparar. Uma consulta à blitzer.de que falhe não afeta a da TomTom: as últimas ocorrências que trouxe ficam até voltar a responder, e o registo di-lo uma vez.

Uma palavra sobre a origem: a blitzer.de não publicou nenhuma API. A integração lê o que o próprio mapa do site lê, como a integração Blitzer faz há anos - o que pode mudar ou fechar por decisão da blitzer.de, e é por isso que a fonte está desligada até a ligar.

## Lufop

Radares, fixos, móveis (entre eles as unidades em obras) e de semáforo, e controlos de velocidade média, da base de dados de radares em [lufop.net](https://lufop.net): uma API documentada com uma chave pessoal gratuita de [api.lufop.net](https://api.lufop.net/), introduzida em **Fontes de dados** com o único país que cada entrada pede - um pedido limita-se a um país, e o plano gratuito responde por França, Bélgica e Suíça, com 200 pedidos por dia, 10 por minuto e 200 radares por pedido. Com uma chave guardada, a lista oferece os países que o seu plano permite.

A integração mantém cada pedido da instalação a pelo menos 6,5 s do anterior e consulta uma rota em círculos de 5 km a cada 8 km, no máximo 12 por consulta; uma rota longa e um intervalo curto são, por isso, o que há a vigiar em relação aos 200 do dia.

Os radares vêm sob os quatro tipos que a Lufop consegue distinguir; `provider` diz `lufop`. Um radar que tanto a blitzer.de como a Lufop listam - o mesmo tipo num raio de 40 m - é uma só ocorrência, a da blitzer.de com a sua nota e as suas confirmações, e `providers` indica ambas.

### O dia da Lufop

O plano da Lufop conta dia a dia, de meia-noite a meia-noite UTC, e os seus pedidos são por isso contados pelo mesmo dia: **Lufop hoje**, por entrada e para a instalação, com os 200 do plano e o que resta como atributos, e o aviso de quota di-lo - como reparação e no sensor **Quota em risco** - assim que a contagem de hoje atinge a parte definida na secção **Lufop** do aviso de quota - 80 %, salvo alteração, com um interruptor próprio.

Aí contam os números da própria Lufop: de quarto em quarto de hora a integração pergunta ao documento da chave da Lufop (uma chamada que não gasta quota) quantos pedidos a chave usou hoje e quantos o seu plano permite - a Lufop conta também tudo o resto que usa a chave, e o limite de um plano pago substitui os 200 gratuitos. O sensor traz o que resta como `lufop_remaining_today` e o plano como `lufop_plan`.

Quando o dia está gasto, a reparação di-lo por palavras próprias: a Lufop recusa todos os pedidos até à meia-noite UTC, e a reparação indica essa hora na hora local.

![O cartão em alemão numa rota até Berlim: a rota com o seu fluxo de trânsito, a barra de tipos ao lado do mapa, uma via cortada da TomTom com a sua descrição, e um radar móvel da blitzer.de confirmado pela comunidade com três estrelas](../../../assets/docs/tomtom-card-berlin.png)
