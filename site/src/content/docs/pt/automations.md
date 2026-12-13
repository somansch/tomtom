---
title: "As suas próprias automatizações"
description: "Os eventos, a ação de atualização e exemplos para as suas próprias automatizações."
---

Cada ocorrência é ao mesmo tempo um simples evento e uma simples entidade `geo_location`.

## Ocorrências novas em qualquer ponto da entrada

Cada entrada dispara um evento **`tomtom_new_report`** no momento em que é detetada uma ocorrência realmente nova - numa consulta ou num `tomtom.refresh` a pedido. Nunca para uma já conhecida de uma consulta anterior, e nunca logo após o arranque do Home Assistant.

```yaml
automation:
  - alias: "Engarrafamento ou acidente no trajeto"
    triggers:
      - trigger: event
        event_type: tomtom_new_report
        event_data:
          area: Commute
    conditions:
      - condition: template
        value_template: "{{ trigger.event.data.type in ['jam', 'road_closed', 'accident'] }}"
    actions:
      - action: notify.mobile_app_your_phone
        data:
          message: "{{ trigger.event.data.summary }}"
```

Os dados do evento contêm `config_entry_id`, `area`, `id`, `type`, `type_name`, `summary`, `description`, `road`, `roads`, `from`, `to`, `length`, `delay`, `delay_minutes`, `magnitude`, `latitude`, `longitude`, `distance` e `distance_unit`. Mantenha o bloco `conditions`: sem ele, uma área grande notifica-o de todas as obras que descobre.

## A rota mudou

Uma rota em direto dispara **`tomtom_route_changed`** quando o caminho mais rápido passa a ser outro - com `config_entry_id`, `area`, `distance`, `duration` e `delay`. A primeira rota depois de um arranque não conta: é só o ponto de partida para a comparação.

## Atualização a pedido para um trajeto

Definir o intervalo de atualização como **0** desliga a consulta automática. A entrada só se atualiza então através da ação **`tomtom.refresh`** - **Atualizar** na interface -, que obtém a rota e as ocorrências de uma só vez e devolve as ocorrências em `reports`, cada uma com `id`, `type`, `summary`, `description`, `road`, `from`, `to`, `delay_minutes`, `latitude` e `longitude`.

```yaml
automation:
  - alias: "Enviar o trajeto ao sair de casa"
    triggers:
      - trigger: zone
        entity_id: person.your_name
        zone: zone.home
        event: leave
    actions:
      - action: tomtom.refresh
        data:
          config_entry_id: YOUR_ROUTE_CONFIG_ENTRY_ID
        response_variable: commute
      - action: notify.mobile_app_your_phone
        data:
          message: >-
            🚗 {{ states('sensor.commute_travel_time') }} min right now
            {% for r in commute.reports %}
            • {{ r.summary }}
            {% endfor %}
```

Para encontrar `YOUR_ROUTE_CONFIG_ENTRY_ID`, crie a ação uma vez em **Ferramentas de desenvolvimento → Ações** (nas versões mais recentes do Home Assistant, **Configuração → Ferramentas → Ações**): escolha a rota na lista, mude para o modo YAML e copie o `config_entry_id` já preenchido.

## Uma mensagem de manhã quando o trajeto está lento

O sensor **Tempo de viagem** de uma rota em direto transforma a pergunta habitual numa automatização: uma vez por manhã nos dias úteis, quando o caminho para o trabalho está mais lento do que devia, enviar o tempo e o que está na estrada.

```yaml
automation:
  - alias: "Trajeto lento esta manhã"
    triggers:
      - trigger: state
        entity_id: sensor.commute_travel_time
    conditions:
      - condition: time
        after: "06:00:00"
        before: "09:00:00"
        weekday: [mon, tue, wed, thu, fri]
      - condition: numeric_state
        entity_id: sensor.commute_travel_time
        above: 40
      - condition: template
        value_template: >-
          {{ this.attributes.last_triggered is none
             or now() - this.attributes.last_triggered > timedelta(hours=20) }}
    actions:
      - action: notify.mobile_app_your_phone
        data:
          title: "Commute: {{ states('sensor.commute_travel_time') }} min right now"
          message: |
            {%- set reports = expand(integration_entities('tomtom') | select('search', '^geo_location\.') | list)
                 | selectattr('attributes.area', 'eq', 'Commute') | sort(attribute='state') -%}
            🚗 {{ states('sensor.commute_travel_time') }} min, {{ state_attr('sensor.commute_travel_time', 'travel_time_no_traffic_minutes') }} without traffic, {{ states('sensor.commute_route_length') }} km
            {% for r in reports %}
            • km {{ '%.1f' | format(r.state | float(0)) }}: {{ r.attributes.summary }}
            {% endfor %}
    mode: single
```
