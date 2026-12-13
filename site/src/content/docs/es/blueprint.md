---
title: "Plano: Report Alerts"
description: "El plano incluido: avisos en directo para incidencias nuevas y un resumen de todo lo notificado, sin YAML."
---

Un [plano](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) de automatización listo para usar cubre las dos cosas que la gente quiere de verdad, sin escribir nada de YAML. Sus campos están en inglés: Home Assistant no traduce los planos.

**Viene con la integración.** Una vez configurada la integración, te espera en **Configuración → Automatizaciones y escenas → Planos**, y **Crear automatización** es todo lo que queda por hacer. Una versión que cambia el plano trae la nueva consigo, siempre que tu copia no se haya modificado. Una copia que hayas editado no se toca; elimínala y reinicia para recibir la nueva.

## Lo que hace

- **Avisos en directo (Live alerts)**: solo lo que es nuevo. Una notificación por cada incidencia recién notificada, en el momento en que aparece. Nunca para una ya conocida, y nunca justo después de un reinicio. Una franja horaria lo mantiene en silencio por la noche.
- **Resumen (Digest)**: todo lo notificado en ese momento. Un mensaje que enumera lo que hay ahora mismo, lo más cercano primero, limitado a la longitud que elijas. Actívalo a una hora del día, cuando alguien sale de una zona, cuando cualquier entidad cambia de estado o a petición mediante `automation.trigger`.
- **Un solo conjunto de filtros para ambos.** Qué entradas, qué tipos de aviso y un retraso mínimo para que un atasco de un minuto no avise.
- **Proximidad (Proximity).** Mide respecto a una zona, una persona o un rastreador de dispositivos, notifica solo lo que está dentro de un radio a su alrededor y ordena el resumen por esa distancia.
- **Notifica donde quieras**: push mediante la Companion App, la campana de notificaciones y un ayudante para el panel, texto a voz, y cualquier otra cosa con el editor de acciones normal.
- **Texto personalizable.** `{{ summary }}` da la descripción de una línea ya terminada; el resumen recorre él mismo `reports`.

![El plano Report Alerts: secciones para lo que se notifica, los avisos en directo, el resumen, la proximidad, el texto de la notificación, el push al móvil, las notificaciones, el texto a voz y las acciones personalizadas](../../../assets/docs/tomtom-blueprint.png)

## Importarlo a mano

[![Abre tu instancia de Home Assistant y muestra el diálogo de importación de planos con un plano concreto ya rellenado.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

El botón importa el plano directamente desde GitHub. Con la integración instalada no lo necesitas: su copia acaba en `config/blueprints/automation/somansch/`, aparece una segunda vez en la lista y la integración no la mantiene al día.
