---
title: "A chave de API"
description: "Como obter uma chave de API TomTom gratuita, onde é guardada e o que a TomTom fica a ver."
---

Tudo aqui vem da TomTom, que precisa de uma chave de API. É gratuita, e não há nenhum meio de pagamento a introduzir:

1. Registe-se em [developer.tomtom.com](https://developer.tomtom.com/).
2. Logo a seguir, **API & SDK Keys** no painel já lista uma chave, *My First API key*, com todas as APIs ativadas. Copie-a.
3. Cole-a na configuração da primeira entrada. É guardada no armazenamento privado do próprio Home Assistant, nunca numa entrada, e serve todas as entradas desta instalação. **Configurar** na entrada **TomTom Definições** substitui-a para todas.

## O que a TomTom fica a ver

Aquilo de que trata uma entrada e mais nada: a caixa que uma área ou um rastreador pesquisa, a partida, o destino e os pontos intermédios de uma rota, e uma morada tal como a escreveu. A posição da casa do seu Home Assistant nunca é enviada - a verificação da chave pergunta por um ponto fixo em Amesterdão, e uma morada é procurada sem preferência pela sua zona, pelo que uma rua que existe em duas localidades precisa que escreva também a localidade.
