---
title: "Instalación"
description: "Instalar la integración TomTom a través del Marketplace (HACS) o a mano."
---

Necesita Home Assistant **2024.12** o posterior y una [clave de API de TomTom](../api-key/) gratuita.

## Qué recibes

Tres cosas, en una sola descarga:

- La propia **integración**.
- La **[tarjeta TomTom](../card/)**. La sirve la integración y la entrega a todos los paneles, así que no hay ningún archivo que copiar en `www` ni ningún recurso que registrar.
  Tras la primera instalación, carga una vez la página del panel: una página que ya está abierta todavía no tiene nada de la tarjeta. A partir de ahí, una actualización llega por sí sola a cada página abierta: cuando Home Assistant se reinicia, la tarjeta comprueba qué versión se sirve y adopta la nueva en el acto, sin recargar y sin caché que vaciar.
- El **[plano Report Alerts](../blueprint/)**, que se coloca en `config/blueprints/automation/tomtom/` al arrancar.

## Marketplace (HACS)

La forma recomendada. TomTom está en la lista predeterminada del Marketplace (la tienda que incluye Home Assistant 2026.11; HACS en versiones anteriores), así que no hay ningún repositorio que añadir:

[![Abrir el repositorio del Marketplace en My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. Haz clic en el botón de arriba, o abre el Marketplace (HACS) en Home Assistant y busca «TomTom»
2. Haz clic en **Descargar**

## Manual

Descarga `tomtom.zip` de la [última versión](https://github.com/somansch/tomtom/releases/latest) y extráelo en `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
