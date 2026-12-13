---
title: "Área e rastreador de dispositivo"
description: "Os campos de uma área e de um rastreador de dispositivo: centro, raio, tipos de ocorrência, limites e intervalo de atualização."
---

Uma área é um ponto central mais um raio; um rastreador é o mesmo círculo à volta do sítio onde um dispositivo está. Ambos se configuram da mesma maneira.

## Área (raio)

| Campo | Descrição |
|---|---|
| **Nome a apresentar** | Nome à sua escolha para esta entrada. Dá nome ao dispositivo da entrada e, através dele, a cada id de entidade (`sensor.home_reports`). É também o atributo `area` em todas as entidades. Mudar o nome mais tarde é seguro: as entidades são identificadas pela entrada, não pelo seu nome. |
| **Área** | Arraste o mapa até ao ponto central que pretende e depois ajuste o círculo do raio. Tudo o que está lá dentro é comunicado, conforme os interruptores em **Ocorrências**. Até **50 km** - a maior caixa que a TomTom responde num único pedido tem 10.000 km², ou seja, um quadrado com 100 km de lado. |
| **Ocorrências** | Uma lista de treze, uma por tipo - ver [Tipos de ocorrência](../kinds/). Todas assinaladas por predefinição. |
| **Só ocorrências de que a TomTom tem certeza** | A TomTom classifica cada ocorrência como `certain`, `probable`, `risk_of` ou `improbable`: um engarrafamento medido a partir de carros em movimento é certo, umas obras comunicadas por uma autoridade rodoviária são prováveis, o relato isolado de um condutor é um risco. Ligado - a predefinição -, ficam as duas primeiras. Desligado, as incertas vêm também. |
| **Engarrafamento a partir deste atraso** | Um engarrafamento é comunicado assim que o atraso que a TomTom mede para ele chega a estes minutos. Predefinição **0**: todos os engarrafamentos, mesmo os de poucos segundos; 5 mantém os que valem um desvio. Um engarrafamento para o qual a TomTom não envia atraso conta como nenhum. |
| **Número de ocorrências** | Limite máximo de ocorrências mantidas como entidades ao mesmo tempo, as mais próximas primeiro. Predefinição 20. O centro de uma cidade tem centenas de pequenos cortes; o limite mantém a lista de entidades legível. |
| **Intervalo de atualização** | Minutos entre consultas. Predefinição **60**, e é o número a vigiar: cada consulta é um pedido ao Incident Details da TomTom, que tem 2.500 gratuitos por mês - ver [o que custa uma consulta](../quota/#o-que-custa-uma-consulta). **0** desliga a consulta automática; a entrada só se atualiza então através da ação `tomtom.refresh`. Seja qual for o valor, uma entrada nova faz logo uma consulta, e o mesmo faz cada entrada depois de um reinício. |
| **Conta como nova durante** | Quantos minutos uma ocorrência conta como nova, para o atributo `new` do sensor de contagem e o distintivo NOVO no cartão. Predefinição 60. **0** desliga a marcação. Está também na página do dispositivo da entrada, como entidade numérica. |
| **Só estas estradas** | Números de estrada separados por vírgulas, `A8, A99, B2`. Só ficam as ocorrências que a TomTom arquiva sob um deles - as autoestradas de um trajeto diário, por exemplo, sem cada rua lateral ao longo dele. Maiúsculas e espaços não importam. Vazio mantém todas as estradas. |
| **Lista negra** | Ids de incidente a excluir, separados por vírgulas. As apps da própria TomTom nunca mostram um id; é o atributo `id` da entidade de uma ocorrência - ou `short_id`, a sua parte final depois do último hífen - nos detalhes da entidade. |

## Rastreador de dispositivo (raio)

O mesmo círculo de uma área, à volta do sítio onde um rastreador de dispositivo está no momento de cada consulta. Só são oferecidos rastreadores que estão a comunicar coordenadas: um que só conhece casa e fora não tem posição à volta da qual traçar um círculo.

| Campo | Descrição |
|---|---|
| **Rastreador de dispositivo** | O rastreador a seguir. |
| **Raio (metros)** | O tamanho do círculo a pesquisar à sua volta, de 50 a 50.000 m. Predefinição 1000. |

Tudo o resto é o formulário da área, campo por campo. Um rastreador sem posição faz falhar a consulta - as entidades ficam indisponíveis em vez de comunicarem um círculo à volta de nada -, e três consultas falhadas seguidas criam uma reparação que indica o motivo.
