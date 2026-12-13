---
title: "Configurar"
description: "Adicionar a integração, a sua primeira entrada, os três modos de pesquisa e a entrada TomTom Definições."
---

Vá a **Configuração → Dispositivos & serviços**. Use **Adicionar integração** em baixo à direita e procure "TomTom". Da primeira vez, isso é a própria configuração: a [chave de API](../api-key/), depois as [predefinições para novas rotas](#tomtom-definições) - os dias e as horas, o regresso, os tipos de ocorrência e as definições opcionais com que cada rota começa, tudo alterável mais tarde em **TomTom Definições → Configurar** - e depois a escolha: **Concluir a configuração**, ou **Adicionar já a primeira área, rastreador ou rota**.

A integração é adicionada só uma vez. Para observar lugares - por exemplo "Casa" e "Trajeto" -, abra o mosaico "TomTom" e use o seu próprio **Adicionar entrada**. Uma entrada por área ou rota, cada uma com as suas entidades.

## Os modos de pesquisa

Depois de dar um nome à entrada, escolha um modo de pesquisa:

- **Área (raio)** - o modo clássico: um ponto central mais um círculo de raio - ver [Área e rastreador de dispositivo](../area/).
- **Rastreador de dispositivo (raio)** - o mesmo círculo, à volta de um rastreador em vez de um ponto fixo - ver [Rastreador de dispositivo](../area/#rastreador-de-dispositivo-raio).
- **Rota (partida/destino, em direto com o trânsito)** - a rota que a TomTom calcula a partir de uma partida, um destino e pontos intermédios opcionais, de novo em cada consulta - ver [Rota](../route/).

A chave foi indicada durante a configuração, pelo que nenhuma entrada a pede; **Configurar** na entrada **TomTom Definições** substitui-a.

## Alterar uma entrada

Todos os campos podem ser alterados mais tarde. Abra **Configuração → Dispositivos & serviços**, encontre a entrada e clique em **Configurar**. A chave altera-se num só sítio para todas as entradas: **Configurar** na entrada **TomTom Definições** que a integração cria para si própria.

## TomTom Definições

**⚙ TomTom Definições** é uma entrada que a configuração cria sozinha, antes de qualquer área ou rota. O seu **Configurar** tem cinco coisas:

- **A chave de API**, para todas as entradas - ver [A chave de API](../api-key/).
- **Predefinições para novas rotas** - os dias e as horas em que uma rota é mantida atualizada, se o regresso é criado com ela, os tipos de ocorrência e as definições opcionais com que cada nova rota começa, e a entidade de onde parte uma rota planeada no cartão.
- **Aviso de quota** - ver [Quota](../quota/).
- **Fontes de dados** - ver [Fontes de dados](../data-sources/).
- **Unidade de distância** - quilómetros ou milhas para todas as entradas de uma vez, seja qual for a medida do resto do Home Assistant: as distâncias das ocorrências, o seu `summary`, os eventos e tudo o que está no cartão. **Unidade do Home Assistant** é a predefinição. O sensor **Comprimento da rota** tem uma unidade própria, que se altera nas definições da entidade.

![Configurar na entrada TomTom Definições: alterar a chave de API, as predefinições para novas rotas, o aviso de quota e as fontes de dados](../../../assets/docs/tomtom-config.png)
