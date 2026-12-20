---
title: "Entidades criadas"
description: "Todos os sensores que a integração cria, o dispositivo TomTom Geral e todos os atributos de uma ocorrência."
---

Cada entrada produz estas entidades. Os sensores têm nome no idioma do seu Home Assistant:

| Entidade | ID de exemplo | Descrição |
|---|---|---|
| Sensor de contagem: **Ocorrências** | `sensor.<entry>_reports` | Quantas ocorrências a entrada entrega - as mais próximas, limitadas por **Número de ocorrências**; `in_range` diz quantas há ao todo. Os seus atributos repartem a contagem por tipo, trazem `last_update` e `new` - contado sobre as mesmas ocorrências entregues, pelo que coincide com o distintivo do cartão - e são o único sítio onde se podem ler as definições da entrada e os números de uma rota em direto: `search_mode`, `new_minutes`, `distance_unit`, e numa rota em direto `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` e `route_changed`. `incident_details_ok` é false enquanto a entrada fica sem o Incident Details - nenhum pedido restante na TomTom, ou limite do dia atingido -, ver [quando uma quota se esgota](../quota/#quando-uma-quota-se-esgota). |
| Uma entidade `geo_location` por ocorrência | `geo_location.<entry>_road_closed_a8` | Criada e removida à medida que as ocorrências aparecem e desaparecem. Não há um conjunto fixo de entidades. O nome vem do tipo e da estrada, ou do lugar onde o troço começa. |
| Número: **Nova durante** | `number.<entry>_new_for` | Quantos minutos uma ocorrência conta como nova. A mesma definição do formulário de opções, colocada onde está listado o sensor que ela governa. Alterá-la é a única alteração que **não** reconstrói a entrada. |
| Botão: **Atualizar** | `button.<entry>_refresh` | Consulta a entrada de imediato, seja qual for o seu intervalo. O mesmo que a ação `tomtom.refresh`. |
| Sensor de diagnóstico: **Última atualização** | `sensor.<entry>_last_updated` | Quando a entrada consultou os seus avisos pela última vez. |
| Sensores de contagem: **Todos os radares**, **Radares novos** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Quantas das ocorrências entregues vêm da blitzer.de ou da Lufop, e quantas dessas foram comunicadas dentro da janela de "novo" da entrada - as mesmas ocorrências que **Ocorrências** conta e o cartão mostra, pelo que a contagem de novas é o distintivo do cartão. A contagem de novas envelhece sozinha, uma vez por minuto, entre consultas. A contagem por fonte (`blitzer`, `lufop`) e por tipo como atributos, `in_range` para o número além do limite, e `sources_ok`: false enquanto a blitzer.de ou a Lufop não responde, e depois de três consultas dessas as suas ocorrências saem da contagem até que responda. Um radar que ambas as fontes comunicam conta uma vez, em ambas. |
| Só rota em direto: **Tempo de viagem**, **Atraso de trânsito**, **Comprimento da rota** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Quanto demora a rota neste momento, quanto disso é atraso e que comprimento tem - ver [Rota (partida/destino)](../route/). |
| Sensor de diagnóstico: **Pedidos TomTom este mês** | `sensor.<entry>_tomtom_requests_this_month` | Cada pedido que esta entrada enviou à TomTom neste mês de calendário, com a contagem por API e o total do mês passado como atributos. Começa do zero com o mês. Ao lado, mais um sensor por API, entre eles **blitzer.de este mês** assim que essa fonte está ligada. |
| Sensores de diagnóstico: **Incident Details este mês**, **Routing este mês**, **Geocoding este mês**, **Mosaicos de fluxo este mês** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | O mesmo, um por cada API atribuída a esta entrada, cada um em relação à sua própria quota gratuita - sendo os mosaicos de fluxo os que um cartão obteve enquanto mostrava esta entrada. |

## TomTom Geral

A entrada **⚙ TomTom Definições** ([Configurar](../setup/#tomtom-definições)) traz o dispositivo **TomTom Geral** com os totais da instalação: todas as entradas em conjunto, mais o que não pertence a nenhuma, a verificação da chave e os mosaicos de fluxo.

| Entidade | ID de exemplo | Descrição |
|---|---|---|
| **Todos os pedidos este mês** | `sensor.tomtom_general_all_requests_this_month` | Cada pedido do mês, com a contagem por API como atributos. |
| Sensor binário **Quota em risco** | `binary_sensor.tomtom_general_quota_at_risk` | Ligado enquanto se espera que a quota gratuita de uma API se esgote este mês, enquanto a TomTom diz que uma está esgotada, e enquanto o limite diário do Incident Details está atingido - ver [Quota](../quota/). Que APIs estão em risco, e a contagem esperada de cada API até ao fim do mês, como atributos; `used_up` lista as que a TomTom recusa, e `incident_details_day_limit` e `incident_details_day_limit_reached` trazem o limite do dia e se hoje foi atingido. |
| **Incident Details este mês**, **Routing este mês**, **Geocoding este mês**, **Reverse Geocoding este mês**, **Pesquisa este mês**, **Mosaicos de fluxo este mês**, e com uma fonte ligada **blitzer.de este mês** e **Lufop hoje** | `sensor.tomtom_general_incident_details_this_month`, ... | Um por API - as seis que o painel da própria TomTom lista -, cada um com a sua quota gratuita como `free_per_month`, e `remaining` e `used_percent` ao lado. |

## O dispositivo da entrada

Cada entrada tem um **dispositivo** próprio, com o nome da entrada. O campo **modelo** do dispositivo diz como ela pesquisa: `Radius`, `Tracker` ou `Route`. Todas as entidades de uma entrada, marcadores incluídos, agrupam-se sob esse único cartão de dispositivo.

Cada `last_update` é o momento em que a entrada fez a sua última *consulta*, não o momento em que os seus dados mudaram pela última vez.

## Atributos de uma ocorrência

A entidade `geo_location` de cada ocorrência traz:

| Atributo | Descrição |
|---|---|
| `state` | Distância em km (ou milhas). A partir do ponto central da área, do rastreador ou - numa rota - o caminho ao longo da rota desde a sua partida até onde a ocorrência começa, e assim os marcadores leem-se como a viagem: este ao km 3, aquele ao km 23. |
| `source` | `tomtom_<entry>`, o nome a apresentar em minúsculas e convertido em slug. Permite que um cartão de mapa selecione uma entrada. |
| `area` | O nome a apresentar que deu a esta entrada. |
| `type` | O tipo, como chave - ver [Tipos de ocorrência](../kinds/). |
| `type_name` | O mesmo por palavras, no idioma do **servidor** em **Configuração → Sistema → Geral**: "Obras na estrada" num servidor em português. |
| `summary` | A ocorrência inteira numa linha legível, para que um cartão apresente um campo em vez de seis: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. O tipo, o comprimento do troço, os minutos que custa, onde fica, e depois do travessão a redação da própria TomTom. Só aparecem números que a TomTom enviou. |
| `description` | A redação da própria TomTom sobre o que se passa, no idioma do servidor quando a tem: "Via cortada; Via da esquerda cortada; Faixa de rodagem reduzida a uma via; Obras na estrada". |
| `events` | O mesmo como lista, cada um com o `code` do evento da TomTom, a sua `description` e a sua `category`. |
| `id`, `short_id` | O id da TomTom para o incidente, e a sua parte final depois do último hífen - a forma que as secções de uma rota em direto indicam, e aquela sob a qual a entidade é arquivada: a parte anterior indica a fonte de onde a TomTom tirou o incidente e difere entre regiões. Uma ocorrência da blitzer.de é arquivada sob o id da blitzer.de sem o seu algarismo inicial - `94657`, ou `98878-T1` para um segundo radar no mesmo local -, e uma da Lufop sob o id da Lufop. Qualquer deles serve para a lista negra. |
| `road`, `roads` | Os números de estrada, "A8 / E52", e como lista. Vazio numa rua. |
| `from`, `to`, `place` | Onde o troço começa e acaba, tal como a TomTom os nomeia, e ambos num só texto com a estrada. |
| `length` | O troço em metros. |
| `delay`, `delay_minutes` | O que custa: segundos tal como a TomTom os envia, e arredondado para cima a minutos inteiros. Ausente onde a TomTom não indica nenhum - numa estrada cortada, por exemplo. Numa rota, o atraso medido na rota neste momento. |
| `speed`, `speed_unit` | Na ocorrência de uma rota, a que velocidade o trânsito atravessa o troço, na unidade de velocidade do sistema: km/h, ou mph num sistema imperial. |
| `magnitude`, `magnitude_name` | A gravidade: `minor`, `moderate`, `major`, `indefinite` (um corte) ou `unknown`, e a palavra correspondente. |
| `probability` | `certain`, `probable`, `risk_of` ou `improbable`. |
| `created`, `created_at` | Quando a TomTom a comunicou pela primeira vez - ou, para uma ocorrência de uma rota cujos detalhes ainda não foram pedidos, quando esta entrada a viu pela primeira vez: `2026-10-16 21:25:30` na hora local, e o mesmo como ISO 8601. |
| `ends_at` | Quando a TomTom espera que termine, ISO 8601, quando o diz. |
| `polyline` | O troço de estrada, como polilinha codificada no formato da Google. O [cartão TomTom](../card/) desenha-o como uma faixa ao longo da estrada. |
| `end_latitude`, `end_longitude` | A outra ponta desse troço; `latitude` e `longitude` são o seu início. |
| `reports`, `last_report_at` | Quantos condutores a comunicaram e quando o fez o último, numa ocorrência da comunidade. |
| `provider`, `providers` | Quem a comunicou - `tomtom`, `blitzer` ou `lufop` - e todas as fontes que a listam. |
| `speed_limit`, `confirmed_at`, `confirmations` | Num radar da blitzer.de: o seu limite em km/h, quando a comunidade o confirmou pela última vez e quantas vezes. |
| `url` | Uma ligação para a ocorrência. Da blitzer.de: o mapa da blitzer.de com a ocorrência aberta - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Da TomTom: o planeador de rotas da TomTom centrado no troço e ampliado para o mostrar inteiro - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; o planeador não tem página para uma ocorrência isolada, pelo que isto é o seu local, e a ocorrência aparece lá quando a informação de trânsito do planeador está ligada. Não contém idioma: o planeador escolhe o do leitor. Nenhuma numa ocorrência da Lufop. |
| `blitzer_key` | Numa ocorrência da blitzer.de: o id da própria blitzer.de para ela, o que as ligações do seu mapa usam. |

O `icon` da entidade é o do próprio tipo - `mdi:car-multiple` para um engarrafamento, `mdi:excavator` para obras - e é o que o cartão desenha no marcador e no início de uma entrada da lista.
