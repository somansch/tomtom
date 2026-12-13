---
title: "Nastavení"
description: "Přidání integrace, její první záznam, tři režimy hledání a záznam TomTom Nastavení."
---

Přejděte na **Nastavení → Zařízení a služby**. Vpravo dole použijte **Přidat integraci** a vyhledejte „TomTom“. Poprvé je to samotné nastavení: [API klíč](../api-key/), pak [výchozí hodnoty pro nové trasy](#tomtom-nastavení) – dny a hodiny, cesta zpět, druhy hlášení a volitelná nastavení, se kterými každá trasa začíná, vše později změnitelné pod **TomTom Nastavení → Nastavit** – a pak volba: **Dokončit nastavení**, nebo **Přidat teď první oblast, sledovač nebo trasu**.

Integrace se přidává jen jednou. Chcete-li sledovat více míst – třeba „Domov“ i „Cesta do práce“ – otevřete dlaždici „TomTom“ a použijte její **Přidat položku**. Jeden záznam na oblast nebo trasu, každý s vlastními entitami.

## Režimy hledání

Po pojmenování záznamu vyberte režim hledání:

- **Oblast (okruh)** – klasický režim: jeden středový bod a kruh okruhu – viz [Oblast a sledovač zařízení](../area/).
- **Sledovač zařízení (okruh)** – stejný kruh, kolem sledovače místo pevného bodu – viz [Sledovač zařízení](../area/#sledovač-zařízení-okruh).
- **Trasa (start/cíl, živě s provozem)** – trasa, kterou TomTom spočítá ze startu, cíle a volitelných průjezdních bodů, při každém dotazu znovu – viz [Trasa](../route/).

Klíč byl zadán při nastavení, takže se na něj žádný záznam neptá; vymění ho **Nastavit** u záznamu **TomTom Nastavení**.

## Změna záznamu

Každé pole lze později změnit. Otevřete **Nastavení → Zařízení a služby**, najděte záznam a klikněte na **Nastavit**. Klíč se mění na jednom místě pro všechny záznamy: **Nastavit** u záznamu **TomTom Nastavení**, který si integrace vytváří sama.

## TomTom Nastavení

**⚙ TomTom Nastavení** je záznam, který nastavení vytvoří samo, ještě před jakoukoli oblastí nebo trasou. Jeho **Nastavit** obsahuje pět věcí:

- **API klíč**, pro všechny záznamy – viz [API klíč](../api-key/).
- **Výchozí hodnoty pro nové trasy** – dny a hodiny, ve kterých se trasa udržuje aktuální, zda se s ní vytvoří i cesta zpět, druhy hlášení a volitelná nastavení, se kterými každá nová trasa začíná, a entita, ze které vychází trasa plánovaná na kartě.
- **Upozornění na kvótu** – viz [Kvóta](../quota/).
- **Zdroje dat** – viz [Zdroje dat](../data-sources/).
- **Jednotka vzdálenosti** – kilometry nebo míle pro všechny záznamy najednou, ať zbytek Home Assistantu měří v čemkoli: vzdálenosti hlášení, jejich `summary`, události a vše na kartě. **Jednotka Home Assistantu** je výchozí. Senzor **Délka trasy** má vlastní jednotku, která se mění v nastavení entity.

![Nastavit u záznamu TomTom Nastavení: změna API klíče, výchozí hodnoty pro nové trasy, upozornění na kvótu a zdroje dat](../../../assets/docs/tomtom-config.png)
