---
title: "Fluxo de trânsito"
description: "O fluxo de trânsito da TomTom no mapa do cartão: de onde vêm os mosaicos, o que custam e como são desenhados."
---

**Mostrar o fluxo de trânsito**, sob o interruptor do mapa - ligado por predefinição -, põe os mosaicos de fluxo da TomTom sobre o mapa: cada estrada colorida conforme o trânsito se move nela, do verde, passando pelo amarelo e pelo vermelho, ao vermelho escuro. Os mosaicos são servidos através da integração - a chave nunca chega ao navegador - e obtidos pelo mapa para a vista que mostra, de novo sempre que chega a consulta da entrada, pelo que o fluxo é tão antigo como as ocorrências ao lado; e não são obtidos enquanto ninguém está a ver. A integração guarda um mosaico durante dois minutos, e assim dois cartões na mesma vista partilham um pedido. Cada mosaico conta na entrada que o cartão estava a mostrar - o seu sensor **Mosaicos de fluxo este mês** - e em TomTom Geral; uma chave gratuita tem 200.000 por mês, e um dashboard aberto o dia inteiro gasta algumas centenas.

## Coloração e botão

**Disposição → Mapa** escolhe a coloração - a predefinição da TomTom mostra o congestionamento onde o trânsito ainda se move; as outras acrescentam as estradas livres a verde, mostram a velocidade absoluta ou o atraso - e quão sólidos os mosaicos são desenhados. Com a opção ligada, um botão **Trânsito** ao lado do botão de atualizar - e um sob o título do pop-up do formato mínimo - mostra ou esconde o fluxo por agora, preenchido enquanto o fluxo é mostrado; **Mostrar o botão Trânsito**, em **Geral**, retira-o e deixa o fluxo desenhado, e **Disposição → Botão Trânsito** define o seu símbolo, as suas cores, o seu fundo e a sua letra, tal como para o botão de atualizar. Funciona com os dois motores de mapa do Home Assistant.
