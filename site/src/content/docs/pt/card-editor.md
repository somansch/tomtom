---
title: "O editor visual"
description: "O editor visual do cartão e as variáveis CSS com que um tema pode vestir o cartão."
---

O editor é o que o [cartão Annuals](https://github.com/somansch/annuals#custom-dashboard-card) tem, com a mesma liberdade: o que o cartão mostra e como cada elemento seu é desenhado - cor, letra, tamanho, símbolo, fundo - define-se no editor visual, sem YAML e sem card-mod. Dois painéis, cada um com três grupos:

- **Definições** - *Geral, Conteúdo, Lista*: o que o cartão mostra.
- **Disposição** - *Geral, Mapa, Lista*: como é desenhado. Um bloco recolhível por elemento - o título, os distintivos, cada linha de uma entrada, as listas de escolha, a linha entre entradas - com cor, letra, tamanho e, quando o elemento o tem, o seu símbolo.

Cada campo traz um **i** que o descreve, pelo que a referência das suas cerca de 200 definições é o próprio editor. O editor só escreve o que difere da predefinição, e assim um cartão configurado inteiramente na interface continua curto em YAML.

![O editor do cartão: os painéis Definições e Disposição, com o separador Lista de Disposição aberto, um bloco por cada parte de uma entrada](../../../assets/docs/tomtom-card-editor.png)

## Variáveis CSS

Cada definição que o painel **Disposição** faz é também uma propriedade personalizada - exceto a linha da rota e as faixas, que o cartão desenha dentro do mapa -, e assim um tema pode vestir o cartão sem que ninguém abra o editor. Os nomes seguem sempre o mesmo esquema:

```
--tomtom-<element>-<css-property>
```

`<element>` é o bloco em que o editor o apresenta, e `<css-property>` escreve-se como o CSS o escreve. `--tomtom-row-line2-font-size` é o tamanho de letra da segunda linha de uma entrada. Uma definição feita no editor do cartão prevalece sobre a variável, e a variável prevalece sobre a predefinição do próprio cartão.

```yaml
# themes.yaml
my_theme:
  tomtom-title-font-size: 22px
  tomtom-row-line1-color: "#e8eaed"
  tomtom-new-background: "#ff5722"
  tomtom-divider-color: "rgba(255, 255, 255, 0.12)"
```

Os elementos, e que sufixos cada um aceita - `-color`; `-font-size`, `-font-weight`, `-font-style`, `-text-transform`, `-text-decoration`, `-letter-spacing`; `-background`; `-icon-color`, `-icon-size`; `-size`:

| Prefixo da variável | O elemento | Cor | Texto | Fundo | Símbolo | Tamanho |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `--tomtom-title-` | Título do cartão | ✓ | ✓ | | | |
| `--tomtom-sub-` | Linha de informação | ✓ | ✓ | | ✓ | |
| `--tomtom-new-` | Marca de novo | ✓ | ✓ | ✓ | | |
| `--tomtom-delay-` | O distintivo de atraso | ✓ | ✓ | ✓ | | |
| `--tomtom-no-reports-` | Texto sem ocorrências | ✓ | ✓ | | | |
| `--tomtom-travel-time-` | O tempo de viagem de uma rota em direto | ✓ | ✓ | | | |
| `--tomtom-area-select-` | Lista de áreas | ✓ | ✓ | ✓ | | |
| `--tomtom-switch-` | O botão Trânsito | ✓ | ✓ | | | |
| `--tomtom-planner-` | O painel do planeador | | | ✓ | | |
| `--tomtom-plan-title-` | O título do planeador | ✓ | ✓ | | | |
| `--tomtom-plan-role-` | Os rótulos do planeador | ✓ | ✓ | | | |
| `--tomtom-plan-button-` | Os botões do planeador | ✓ | ✓ | | | |
| `--tomtom-plan-time-` | O tempo da rota planeada | ✓ | ✓ | | | |
| `--tomtom-plan-facts-` | Os dados ao lado dele | ✓ | ✓ | | | |
| `--tomtom-refresh-` | Botão de atualizar | ✓ | ✓ | ✓ | ✓ | |
| `--tomtom-row-picture-` | O símbolo de uma entrada | | | | | ✓ |
| `--tomtom-row-line1-` | Distância e tipo | ✓ | ✓ | | | |
| `--tomtom-row-line2-` | Lugar | ✓ | ✓ | | ✓ | |
| `--tomtom-row-extra-` | Descrição | ✓ | ✓ | | ✓ | |
| `--tomtom-row-chip-` | Etiquetas | ✓ | ✓ | ✓ | | |
| `--tomtom-mini-total-` | Formato mínimo: o total | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-new-` | Formato mínimo: o que é novo | ✓ | ✓ | | ✓ | |
| `--tomtom-mini-delay-` | Formato mínimo: o que os engarrafamentos custam | ✓ | ✓ | | ✓ | |
| `--tomtom-pop-new-` | Marca de novo numa entrada da lista do pop-up | ✓ | ✓ | ✓ | | |
| `--tomtom-cluster-` | Ocorrências agrupadas no mapa | ✓ | ✓ | ✓ | | |

Isoladas: `--tomtom-card-background-color`, `-image`, `-size`, `-repeat` e `-opacity` para o fundo do cartão; `--tomtom-divider-color`, `-width` e `-style` para a linha entre entradas; `--tomtom-highlight-background` para a entrada cuja ocorrência foi clicada no mapa; e `--tomtom-mini-total-fill-color` / `-opacity`, `--tomtom-mini-new-fill-color` / `-opacity`, `--tomtom-mini-delay-fill-color` / `-opacity` para os preenchimentos por trás das partes da linha mínima.
