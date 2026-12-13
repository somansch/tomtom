---
title: "Tipos de ocorrência"
description: "Os treze tipos sob os quais a TomTom arquiva uma ocorrência, e os oito que as outras fontes acrescentam."
---

A TomTom arquiva cada ocorrência sob uma categoria. As treze que tem, e a chave de cada uma:

| Chave | Nome |
|---|---|
| `jam` | Engarrafamento |
| `lane_closed` | Via cortada |
| `road_closed` | Estrada cortada |
| `road_works` | Obras na estrada |
| `accident` | Acidente |
| `broken_down_vehicle` | Veículo avariado |
| `dangerous_conditions` | Condições perigosas |
| `fog` | Nevoeiro |
| `rain` | Chuva |
| `ice` | Gelo |
| `wind` | Vento |
| `flooding` | Inundação |
| `unknown` | Desconhecido |

A chave é o que o atributo `type` traz, e aquilo por que o blueprint e os eventos filtram. Além da categoria, cada ocorrência traz a redação da própria TomTom - `description`, "Via cortada; Via da esquerda cortada; Obras na estrada" -, que muitas vezes diz mais do que a categoria.

Todas as da TomTom vêm nos mesmos pedidos: assinalar menos tipos não poupa nada, só os deixa de fora. Os oito tipos de radar, controlo e aviso da polícia vêm das outras fontes - todos os oito da blitzer.de, quatro deles da Lufop - e ficam vazios até que uma fonte seja ligada; ver [Fontes de dados](../data-sources/).

| Chave | Nome |
|---|---|
| `camera_fixed` | Radar fixo - só da [blitzer.de e da Lufop](../data-sources/), numa secção própria abaixo da lista com um interruptor por fonte |
| `camera_mobile` | Radar móvel - só da [blitzer.de e da Lufop](../data-sources/), numa secção própria abaixo da lista com um interruptor por fonte |
| `camera_trailer` | Radar em reboque - só da [blitzer.de](../data-sources/) |
| `camera_redlight` | Radar de semáforo - só da [blitzer.de e da Lufop](../data-sources/), numa secção própria abaixo da lista com um interruptor por fonte |
| `camera_section` | Controlo de velocidade média - só da [blitzer.de e da Lufop](../data-sources/), numa secção própria abaixo da lista com um interruptor por fonte |
| `check_distance` | Controlo de distância - só da [blitzer.de](../data-sources/) |
| `check_police` | Controlo policial - só da [blitzer.de](../data-sources/) |
| `police_report` | Aviso da polícia - o boletim de um centro de controlo de tráfego, só da [blitzer.de](../data-sources/) |
