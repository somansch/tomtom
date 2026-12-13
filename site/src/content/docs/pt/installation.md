---
title: "Instalação"
description: "Instalar a integração TomTom através do Marketplace (HACS) ou à mão."
---

Precisa do Home Assistant **2024.12** ou mais recente e de uma [chave de API TomTom](../api-key/) gratuita.

## O que recebe

Três coisas, num só download:

- A própria **integração**.
- O **[cartão TomTom](../card/)**. Servido pela integração e entregue a todos os dashboards, pelo que não há nenhum ficheiro para copiar para `www` nem nenhum recurso para registar.
  Depois da primeira instalação, recarregue uma vez a página do dashboard - uma página que já está aberta ainda não tem nada do cartão. A partir daí, uma atualização chega sozinha a todas as páginas abertas: depois de o Home Assistant reiniciar, o cartão verifica que versão é servida e assume a nova ali mesmo, sem recarregar e sem limpar a cache.
- O **[blueprint Report Alerts](../blueprint/)**, colocado em `config/blueprints/automation/tomtom/` no arranque.

## Marketplace (HACS)

A forma recomendada. A TomTom está na lista predefinida do Marketplace - a loja que o Home Assistant 2026.11 traz, o HACS nas versões anteriores -, pelo que não há nenhum repositório a adicionar:

[![Abrir o repositório do Marketplace no My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Clique no botão acima, ou abra o Marketplace (HACS) no Home Assistant e procure "TomTom"
2. Clique em **Descarregar**

## Manual

Descarregue `tomtom.zip` da [versão mais recente](https://github.com/somansch/tomtom/releases/latest) e extraia-o para `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
