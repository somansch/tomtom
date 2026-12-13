---
title: "YAML"
description: "O cartão em YAML: dois exemplos funcionais e as opções que decidem o que o cartão é."
---

Um cartão funcional completo:

```yaml
type: custom:tomtom-card
```

Um fixado numa entrada, mínimo, com o fluxo de trânsito ligado no seu pop-up:

```yaml
type: custom:tomtom-card
layout: minimal
areas:
  - 4f2c1b9d8e7a6c5b4a39281706f5e4d3   # the entry's device id
show_area_picker: false
map_traffic: true
```

## As opções

As opções que decidem o que o cartão *é*, e não como é desenhado:

| Opção | Predefinição | O que faz |
|---|---|---|
| `layout` | `portrait` | `portrait`, `landscape` ou `minimal`. |
| `areas` | *(todas)* | Ids de dispositivo das entradas a mostrar. Vazio significa todas as configuradas. |
| `title` | *(a predefinição traduzida)* | O título do próprio cartão. |
| `sort` | `distance` | `distance`, `newest` ou `oldest`. |
| `reference_mode` / `reference` | `area` / - | De onde são medidas as distâncias: `area`, `map` ou `entity`, e a entidade. Numa rota, cada distância é o caminho ao longo da rota desde a sua partida, diga isto o que disser. `map` é o centro do mapa do próprio cartão; o formato mínimo não tem nenhum e mede a partir da entrada. |
| `only_new` | `false` | Mostrar só o que ainda é novo. |
| `show_max` / `max` | `false` / `5` | Limitar quantas ocorrências são listadas. |
| `collapse_list` / `collapse_after` | `false` / `3` | Recolher a lista depois deste número de entradas. Só em retrato. |
| `show_map` / `show_list` | `true` / `true` | As duas metades do cartão, e do pop-up no formato mínimo. |
| `map_theme` | `auto` | O claro ou escuro próprio do mapa: `auto` segue o tema do Home Assistant, `light` e `dark` fixam-no - para um dashboard escuro com um mapa claro. Vale também para o mapa do pop-up. |
| `map_aspect_ratio` | `16:9` | A forma do mapa. |
| `map_always` | `true` | Manter o mapa enquanto nada é comunicado, ajustado ao círculo ou à rota. |
| `map_scale` | `true` | Uma barra de escala no canto inferior esquerdo do mapa. |
| `map_google` | `false` | Um botão no canto superior direito do mapa que abre a entrada no Google Maps: uma rota com a sua partida, paragens e destino no planeador de rotas, uma área ou um rastreador no seu centro. |
| `map_route` | `true` | Desenhar no mapa a rota de uma entrada de rota. `route_color` e `route_width` dão-lhe o aspeto. Numa rota em direto, a cor é o contorno da linha; dentro dele é desenhado o fluxo de trânsito - verde onde o trânsito flui livremente, amarelo, laranja ou vermelho onde a TomTom avalia um atraso, cinzento onde está cortado. |
| `map_lines` | `true` | Desenhar o troço de estrada de cada ocorrência como uma faixa no mapa. |
| `map_traffic` | `true` | Pôr o fluxo de trânsito da TomTom sobre o mapa - ver [Fluxo de trânsito](../card-traffic/). |
| `traffic_style` / `traffic_opacity` | `relative0` / `70` | A coloração do fluxo - `relative0`, `relative`, `absolute` ou `relative-delay` - e quão sólido é desenhado, em percentagem. |
| `map_cluster` / `cluster_style` | `true` / `bubble` | Juntar ocorrências próximas em grupos ao reduzir o zoom, e como um grupo é desenhado a partir do Home Assistant 2026.10. |
| `center_on_click` | `true` | Um clique numa entrada centra o mapa nela. |
| `show_kind_bar`, `kind_bar_count` | `false`, `true` | Uma barra entre o mapa e a lista - sob o mapa, ou ao lado dele no formato paisagem - com um símbolo por cada tipo de ocorrência que o mapa contém, e quantas são. Um clique esconde esse tipo no mapa e na lista, um segundo trá-lo de volta. O que está escondido fica memorizado neste navegador para este cartão, e nada é filtrado enquanto a barra está desligada. |
| `kind_<kind>_icon`, `kind_<kind>_color` | vazio | Um símbolo e uma cor próprios do cartão para um tipo - `kind_jam_color: "#8e24aa"`, `kind_road_works_icon: mdi:cone` - no marcador do mapa, na faixa ao longo da estrada, na lista e na barra. No editor em **Disposição → Geral → Tipos de aviso**, para cada tipo que a TomTom e as fontes ligadas podem comunicar. Vazio mantém o símbolo da integração e a cor do cartão. |
| `map_open_link` | `false` | Um clique no símbolo de uma ocorrência abre o seu `url` num novo separador - o mapa da blitzer.de para uma ocorrência da blitzer.de, o planeador de rotas da TomTom no local para uma da TomTom. As ocorrências da Lufop não têm nenhum, pelo que um clique numa delas faz o que já fazia. Com isto ligado e a Lufop não ligada, todas as ocorrências têm página: o editor mostra então **O clique no mapa realça a entrada** desligado e a cinzento, e mantém o que estava guardado para essa opção. |
| `show_area_picker` | `true` | A lista de áreas. Não no formato mínimo, que não tem cabeçalho. |
| `show_planner` | `true` | **+ Nova rota** no fim da lista de áreas, e o planeador que abre. Não no formato mínimo. |
| `follow_map` | `true` | A lista segue o mapa: lista as ocorrências dentro da parte do mapa à vista, e o mapa continua a mostrá-las todas. Não no formato mínimo, onde o mapa é o do pop-up. |
| `show_traffic_switch` | `true` | O botão **Trânsito** ao lado do botão de atualizar - no formato mínimo, acima do mapa do pop-up -, que mostra ou esconde o fluxo por agora. |
| `show_row_provider` | `false` | O logótipo de quem a comunicou, sob o símbolo de uma entrada - TomTom, blitzer.de ou Lufop. |
| `show_travel_time` | `true` | O tempo de viagem de uma rota em direto, em grande sob o título - no formato mínimo, no pop-up. |
| `mini_show_travel` | `true` | Formato mínimo: a quarta parte da linha, o tempo de viagem da rota em direto. |
| `delay_warn_minutes` / `delay_alert_minutes` | `5` / `15` | A partir de quantos minutos de atraso o tempo de viagem fica amarelo, e vermelho. `delay_ok_color`, `delay_warn_color` e `delay_alert_color` substituem as três cores. |
| `show_title` / `show_new` / `show_delay` / `show_sub` | `true` | As partes do cabeçalho: o título, os dois distintivos, a linha de informação. |
| `sub_show_delay` / `sub_show_area` / `sub_show_mode` | `true` | As partes da linha de informação: a parte do trânsito (numa rota em direto), o nome da entrada, como pesquisa ou o comprimento da rota. O momento da última atualização está sempre lá - no botão de atualizar ou, sem ele, como última parte da linha. No formato mínimo a linha fica sob o tempo de viagem do pop-up, e a parte do trânsito é a única com um interruptor. |
| `show_row_picture` / `show_row_line1` / `show_row_line2` / `show_row_extra` | `true` | As partes de uma entrada da lista: o símbolo do tipo, distância e tipo, o lugar, a redação da TomTom. |
| `show_row_reported` / `show_row_until` | `true` | As etiquetas: quando foi comunicada e até quando dura. |
| `show_row_stars` | `true` | As estrelas de confirmação da blitzer.de ao lado das etiquetas - quantas vezes a comunidade confirmou um radar ou controlo móvel, até três. Cada um dos três interruptores das etiquetas esconde só a sua parte; este só é oferecido no editor enquanto a blitzer.de é uma das fontes. |
| `show_refresh` | `true` | O botão de atualizar, com há quanto tempo a entrada foi consultada pela última vez - ao lado do tempo de viagem de uma rota em direto, senão no fim da linha de informação - ou sozinho sob o título enquanto a linha está desligada. No formato mínimo, ao lado do tempo de viagem no pop-up. |
| `mini_tap_action` | *(abre o pop-up)* | Formato mínimo: o que faz um toque em qualquer parte da linha. |

As restantes chaves dizem como um determinado elemento é desenhado. São as que o painel **Disposição** escreve, e o mesmo é coberto pelas [variáveis CSS](../card-editor/#variáveis-css).
