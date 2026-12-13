---
title: "Karta TomTom"
description: "Karta, ktorá je súčasťou integrácie: jej pridanie, tri formáty a čo dokáže."
---

Vlastná karta integrácie. Jeden zoznam, ktorý pre každý záznam odpovedá na otázku „čo mám práve teraz na ceste“: každé hlásenie, ktoré k nemu TomTom má, najbližšie najprv, nad nimi mapa, ktorá môže zoznam zrkadliť alebo riadiť - a pri živej trase aj to, ako dlho cesta práve teraz trvá.

Je súčasťou integrácie. Nič sa nesťahuje, nič sa nekopíruje do `www` a nič sa neregistruje ako prostriedok panela: karta je tam, pod **TomTom** vo výbere kariet. Prostriedok, ktorý sa objaví v **Nastavenia → Panely → Prostriedky**, patrí samotnej integrácii.

Všetko, čo kreslí, už je vo vlastnom stave frontendu: hlásenia sú entity `geo_location`, názvy záznamov a ich režim hľadania pochádzajú z registra zariadení, okamih poslednej aktualizácie a čas jazdy zo senzora **Hlásenia** záznamu a to, čo sa ešte počíta ako nové, z vlastného okna záznamu. Vzdialenosti sú v km alebo míľach, podľa [TomTom Nastavenia](../setup/#tomtom-nastavenia) alebo podľa sústavy jednotiek vášho Home Assistant, a čísla, časy a dátumy sa píšu tak, ako hovorí váš profil - jeho formát čísel, času a dátumu a jeho časové pásmo.

Kartu aj s jej editorom si môžete vyskúšať na [úvodnej stránke](../../#playground) tohto webu.

## Pridanie

- **Pridať kartu → TomTom.** Ak nie je vybraný žiadny záznam, karta ponúka všetky nastavené vo vlastnom rozbaľovacom zozname.
- **Záložka „Podľa entity“ vo výbere kariet.** Vyberte ľubovoľné hlásenie, počet alebo okno a karta sa preň ponúkne, už pripnutá k záznamu, ku ktorému entita patrí.

## Formáty

`layout`, prvé nastavenie v editore. Obrázok ukazuje všetky tri, na trase v Atlante:

![Karta TomTom v troch formátoch na trase z Marietty do centra Atlanty: na výšku a na šírku s časom jazdy, zdržaním v premávke, plynulosťou premávky na mape a pozdĺž trasy, nehodou a zápchami na ceste, lištou druhov a tlačidlom Google Maps, a jednoriadkový minimálny formát](../../../assets/docs/tomtom-card-overview.png)

| Hodnota | Čo to je |
|---|---|
| `portrait` | Mapa hore, zoznam dole. Predvolené. |
| `landscape` | Mapa a zoznam vedľa seba. |
| `minimal` | Jeden riadok s najviac štyrmi časťami - všetko, čo záznam hlási, čo z toho je ešte nové, čo stoja zápchy medzi nimi a pri živej trase ako dlho práve teraz trvá, zafarbené podľa zdržania - každá otvorí vyskakovacie okno s tým, čo počítala. |

## Čo dokáže

- **Vybrať záznam na karte** alebo ju k jednému pripnúť.
- **Ukázať, ako dlho živá trasa práve teraz trvá.** Čas jazdy je veľký pod názvom a riadok pod ním hovorí, koľko z neho je premávka, zelenou, žltou alebo červenou podľa prahov, ktoré si zvolíte.
- **Mapa, ktorá odpovedá zoznamu.** Kliknutie na položku môže mapu vycentrovať na dané hlásenie.
- **Nakresliť trasu na mape**, pod hláseniami, pri prvom vykreslení karty vsadenú do zobrazenia; pri zázname trasy je každá vzdialenosť cesta pozdĺž trasy od jej štartu, takže sa zoznam číta v poradí jazdy.
- **Nakresliť úsek cesty, ktorý každé hlásenie pokrýva**, ako pás pod jeho symbolom vo farbe jeho druhu: tmavočervená pre uzavretú cestu, s bielymi pruhmi v strede; oranžová pre práce na ceste a uzavretý jazdný pruh; červená pre zápchu; jantárová pre všetko ostatné. Túto farbu má aj symbol na mape a symbol na začiatku riadku hlásenia, takže sa zoznam číta ako mapa.
- **Vlastný symbol a farba pre každý druh hlásenia**, v **Rozloženie → Všeobecné → Druhy hlásení** - na značke mapy, páse pozdĺž cesty, v zozname a v lište. Prázdne ponechá symbol integrácie a farby uvedené vyššie.
- **Lišta druhov na mape**, medzi mapou a zoznamom, jeden symbol za každý druh, ktorý mapa obsahuje, s jeho počtom; kliknutie ten druh skryje na mape aj v zozname, druhé ho vráti - zapamätané v tomto prehliadači pre túto kartu.
- **Kliknutie na hlásenie otvorí jeho stránku.** **Kliknutie na mapu otvorí hlásenie**, medzi nastaveniami mapy, spôsobí, že kliknutie na symbol otvorí hlásenie z blitzer.de na mape blitzer.de a hlásenie TomTom v plánovači trás TomTom, priblížené na jeho úsek. Lufop nemá pre radar žiadnu stránku.
- **Ponechať mapu, keď nie je nič hlásené**, vsadenú na kruh, ktorý záznam prehľadáva, alebo na jeho trasu.
- **Vlastný motív mapy.** **Motív mapy** v **Rozloženie → Mapa** kreslí mapu svetlú alebo tmavú bez ohľadu na motív panela - napríklad svetlú mapu na tmavom paneli; **Automaticky** sleduje motív Home Assistant.
- **Otvoriť záznam v Google Maps.** **Zobraziť tlačidlo Google Maps** v **Nastavenia → Všeobecné** umiestni špendlík Google vpravo hore na mapu a v minimálnom formáte na mapu vyskakovacieho okna. Kliknutie otvorí na novej karte prehliadača trasu so štartom, zastávkami a cieľom v plánovači trás Google a oblasť alebo sledovač v ich strede. Predvolene vypnuté.
- **Zobraziť plynulosť premávky.** Vlastné zafarbenie ciest od TomTom, položené na mapu, kým je karta viditeľná. Pozri [Plynulosť premávky](../card-traffic/).
- **Zoznam sleduje mapu.** Mapa ukazuje každé hlásenie záznamu; zoznam tie, ktoré sú v jej viditeľnej časti - posuňte alebo priblížte a zoznam ju nasleduje. **Zoznam sleduje mapu** v **Obsah** to vypína a zoznam ukáže všetky. Symbol každého hlásenia stojí na jeho bode a rovnako bublina skupiny - nie na stopke pod ním - takže sa dá z mapy odčítať, kde hlásenie je.
- **Naplánovať trasu na karte**, so štartom, zastávkami a cieľom, a uložiť ju ako záznam. Pozri [Plánovanie trasy](../card-planner/).
- **Zoradiť podľa vzdialenosti, od najnovších alebo najstarších.** **Merať vzdialenosť od stredu záznamu, od mapy alebo od osoby či zóny.**
- **Označiť, čo je nové**, podľa vlastných okien záznamu, s odznakom, ktorý kartu zúži na nové hlásenia.
- **Povedať, čo stoja zápchy**: červený odznak vedľa odznaku NOVÉ sčítava zdržanie každého hlásenia, ktoré nejaké nesie, a po kliknutí kartu zúži na tieto hlásenia.
- **Zložiť dlhý zoznam**, **obnoviť na požiadanie** tlačidlom, ktoré zároveň hovorí, ako dávno sa záznam naposledy načítal, a **akcia pri ťuknutí v minimálnom formáte**.
- **Povedať, keď niečo chýba.** Riadok nad zoznamom, aj nad zoznamom vyskakovacieho okna, kým posledná aktualizácia záznamu zlyhala a zobrazený je stav pred ňou, kým je oblasť alebo sledovač bez hlásení TomTom, pretože nezostali žiadne požiadavky Incident Details, a kým nové hlásenia trasy prichádzajú bez podrobností.

![Tlačidlo Google Maps vpravo hore na mape trasy z Elizabeth popri Newarku a Cliftone do Patersonu v New Jersey, jeho tooltip hovorí Otvoriť v Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
