---
title: "O cartão TomTom"
description: "O cartão que vem com a integração: como adicioná-lo, os seus três formatos e o que sabe fazer."
---

O cartão da própria integração. Uma lista que responde a "o que há no meu caminho neste momento", por entrada: cada ocorrência que a TomTom tem para ela, as mais próximas primeiro, com um mapa por cima que pode refletir a lista ou comandá-la - e, numa rota em direto, quanto tempo demora o caminho neste momento.

Vem com a integração. Não há nada para descarregar, nada para copiar para `www` e nada para registar como recurso do dashboard: o cartão está lá, em **TomTom** na escolha de cartões. O recurso que aparece em **Configuração → Painéis → Recursos externos** é o da própria integração.

Tudo o que desenha já está no estado do próprio frontend: as ocorrências são entidades `geo_location`, os nomes das entradas e o seu modo de pesquisa vêm do registo de dispositivos, o momento da "última atualização" e o tempo de viagem do sensor **Ocorrências** da entrada, e o que ainda conta como novo da janela da própria entrada. As distâncias vêm em km ou milhas, conforme [TomTom Definições](../setup/#tomtom-definições) ou o sistema de unidades do seu Home Assistant, e os números, as horas e as datas escrevem-se como diz o seu perfil - o seu formato de números, de horas e de datas, e o seu fuso horário.

Pode experimentar o cartão, com o seu editor, na [página inicial](../../#playground) deste site.

## Adicioná-lo

- **Adicionar cartão → TomTom.** Sem nenhuma entrada escolhida, o cartão oferece todas as configuradas numa lista própria.
- **O separador "Pela entidade" da escolha de cartões.** Escolha qualquer ocorrência, contagem ou janela e o cartão é-lhe oferecido, já fixado na entrada a que essa entidade pertence.

## Formatos

`layout`, a primeira definição no editor. A imagem mostra os três, numa rota em Atlanta:

![O cartão TomTom nos seus três formatos numa rota de Marietta até Downtown Atlanta: retrato e paisagem com o tempo de viagem, o atraso de trânsito, o fluxo de trânsito no mapa e ao longo da rota, o acidente e os engarrafamentos no caminho, a barra de tipos e o botão Google Maps, e o formato mínimo de uma linha](../../../assets/docs/tomtom-card-overview.png)

| Valor | O que é |
|---|---|
| `portrait` | O mapa em cima, a lista em baixo. A predefinição. |
| `landscape` | Mapa e lista lado a lado. |
| `minimal` | Uma linha com até quatro partes - tudo o que a entrada comunica, o que ainda é novo, o que os engarrafamentos custam e, numa rota em direto, quanto tempo demora neste momento, colorido pelo seu atraso -, cada uma abrindo o pop-up no que contou. |

## O que sabe fazer

- **Escolher a entrada no cartão**, ou fixá-lo numa.
- **Mostrar quanto demora uma rota em direto neste momento.** O tempo de viagem está em grande sob o título, e a linha por baixo diz quanto dele é trânsito, a verde, amarelo ou vermelho segundo limiares à sua escolha.
- **Um mapa que responde à lista.** Clicar numa entrada pode centrar o mapa nessa ocorrência.
- **Desenhar uma rota no mapa**, sob as ocorrências, ajustada à vista quando o cartão a desenha pela primeira vez; numa entrada de rota, cada distância é o caminho ao longo da rota desde a sua partida, e assim a lista lê-se pela ordem da viagem.
- **Desenhar o troço de estrada que cada ocorrência abrange**, como uma faixa sob o seu símbolo na cor do seu tipo: vermelho escuro para uma estrada cortada, com tracejado branco ao meio; laranja para obras e uma via cortada; vermelho para um engarrafamento; âmbar para tudo o resto. O símbolo no mapa e o do início da linha da ocorrência têm também essa cor, e assim a lista lê-se como o mapa.
- **O seu próprio símbolo e cor por tipo de ocorrência**, em **Disposição → Geral → Tipos de aviso** - no marcador do mapa, na faixa ao longo da estrada, na lista e na barra. Vazio mantém o símbolo da integração e as cores acima.
- **Uma barra dos tipos no mapa**, entre o mapa e a lista, um símbolo por cada tipo que o mapa contém com quantas são; um clique esconde esse tipo no mapa e na lista, um segundo trá-lo de volta - memorizado neste navegador para este cartão.
- **Um clique numa ocorrência abre a sua página.** **Um clique no mapa abre o aviso**, nas definições do mapa, faz com que um clique num símbolo abra uma ocorrência da blitzer.de no mapa da blitzer.de e uma da TomTom no planeador de rotas da TomTom, ampliado no seu troço. A Lufop não tem página para um radar.
- **Manter o mapa quando nada é comunicado**, ajustado ao círculo que a entrada pesquisa ou à sua rota.
- **Um tema próprio para o mapa.** **Tema do mapa**, em **Disposição → Mapa**, desenha o mapa claro ou escuro seja qual for o tema do dashboard - um mapa claro num dashboard escuro, por exemplo; **Automático** segue o tema do Home Assistant.
- **Abrir a entrada no Google Maps.** **Mostrar o botão Google Maps**, em **Definições → Geral**, põe o marcador da Google no canto superior direito do mapa, e no mapa do pop-up do formato mínimo. Um clique abre uma rota com a sua partida, paragens e destino no planeador de rotas da Google, e uma área ou um rastreador no seu centro, num novo separador. Desligado por predefinição.
- **Mostrar o fluxo de trânsito.** A coloração das estradas da própria TomTom, posta sobre o mapa enquanto o cartão está visível. Ver [Fluxo de trânsito](../card-traffic/).
- **A lista segue o mapa.** O mapa mostra todas as ocorrências da entrada; a lista, as que estão dentro da parte à vista - desloque ou amplie, e a lista acompanha. **A lista segue o mapa**, em **Conteúdo**, desliga isto, e a lista mostra-as todas. O símbolo de cada ocorrência está no seu ponto, e o mesmo vale para o balão de um grupo - não numa ponta por baixo dele -, e assim pode ler-se no mapa onde está uma ocorrência.
- **Planear uma rota no cartão**, com partida, paragens e destino, e guardá-la como entrada. Ver [Planear uma rota](../card-planner/).
- **Ordenar pela distância, pelas mais recentes ou pelas mais antigas.** **Medir a distância a partir do centro da entrada, do mapa, ou de uma pessoa ou zona.**
- **Marcar o que é novo**, segundo as janelas da própria entrada, com um distintivo que restringe o cartão às ocorrências novas.
- **Dizer o que os engarrafamentos custam**: um distintivo vermelho ao lado de NOVO soma o atraso de cada ocorrência que traz um, e restringe o cartão a essas ocorrências quando é clicado.
- **Recolher uma lista longa**, **atualizar a pedido** com um botão que também diz há quanto tempo a entrada foi consultada pela última vez, e **uma ação ao tocar no formato mínimo**.
- **Dizer quando falta alguma coisa.** Uma linha acima da lista, e acima da do pop-up, enquanto a última atualização da entrada falhou e o que é mostrado é de antes, enquanto uma área ou um rastreador fica sem ocorrências da TomTom porque já não há pedidos ao Incident Details, e enquanto as ocorrências novas de uma rota chegam sem os seus detalhes.

![O botão Google Maps no canto superior direito do mapa de uma rota de Elizabeth, passando por Newark e Clifton, até Paterson, em Nova Jérsia, com a dica Abrir no Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
