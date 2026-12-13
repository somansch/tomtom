---
title: "Blueprint: Report Alerts"
description: "O blueprint incluído: alertas em direto para ocorrências novas e um resumo de tudo o que está comunicado, sem YAML."
---

Um [blueprint](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) de automatização pronto a usar cobre as duas coisas que as pessoas realmente querem, sem escrever YAML. Os seus campos estão em inglês: o Home Assistant não traduz blueprints.

**Vem com a integração.** Assim que a integração está configurada, está à espera em **Configuração → Automatizações & cenários → Blueprints**, e só falta **Criar automatização**. Uma versão que altere o blueprint traz a nova versão consigo, desde que a sua cópia esteja inalterada. Uma cópia que tenha editado não é tocada; apague-a e reinicie para obter a nova.

## O que faz

- **Alertas em direto** (Live alerts) - só o que é novo. Uma notificação por cada ocorrência comunicada de novo, no momento em que aparece. Nunca para uma já conhecida, e nunca logo após um reinício. Uma janela horária mantém-no em silêncio à noite.
- **Resumo** (Digest) - tudo o que está comunicado de momento. Uma mensagem com a lista do que há agora, as mais próximas primeiro, limitada ao comprimento que escolher. Dispare-o a uma hora do dia, quando alguém sai de uma zona, quando uma entidade qualquer muda de estado, ou a pedido através de `automation.trigger`.
- **Um só conjunto de filtros para ambos.** Que entradas, que tipos de ocorrência e um atraso mínimo, para que um engarrafamento de um minuto fique em silêncio.
- **Proximidade** (Proximity). Meça em relação a uma zona, uma pessoa ou um rastreador de dispositivo, comunique só o que está dentro de um raio à sua volta e ordene o resumo por essa distância.
- **Notificar em qualquer lado**: push através da Companion App, o sino das notificações e um auxiliar no dashboard, conversão de texto em voz, e tudo o resto com o editor de ações normal.
- **Texto personalizável.** `{{ summary }}` dá a descrição pronta numa linha; o resumo percorre ele próprio `reports`.

![O blueprint Report Alerts: secções para o que comunicar, alertas em direto, o resumo, a proximidade, o texto da notificação, push no telemóvel, notificações, conversão de texto em voz e ações personalizadas](../../../assets/docs/tomtom-blueprint.png)

## Importá-lo à mão

[![Abrir a sua instância do Home Assistant e mostrar o diálogo de importação de blueprints com um determinado blueprint já preenchido.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Em alternativa, o botão importa o blueprint diretamente do GitHub. Com a integração instalada não precisa dele: a sua cópia vai para `config/blueprints/automation/somansch/`, aparece uma segunda vez na lista e não é mantida atualizada pela integração.
