---
title: "Karta TomTom"
description: "Karta, která se dodává s integrací: její přidání, tři formáty a co umí."
---

Vlastní karta integrace. Jeden seznam, který pro každý záznam odpovídá na otázku „co je právě teď na mé cestě“: každé hlášení, které pro něj TomTom má, od nejbližšího, nad nimi mapa, která může seznam buď zrcadlit, nebo řídit – a u živé trasy, jak dlouho cesta právě teď trvá.

Dodává se s integrací. Není co stahovat, nic se nekopíruje do `www` a nic se neregistruje jako zdroj dashboardu: karta tam je, ve výběru karet pod **TomTom**. Zdroj, který se objeví pod **Nastavení → Ovládací panely → Zdroje**, patří samotné integraci.

Vše, co kreslí, už je ve stavu samotného frontendu: hlášení jsou entity `geo_location`, názvy záznamů a jejich režim hledání pocházejí z registru zařízení, okamžik poslední aktualizace a doba jízdy ze senzoru **Hlášení** daného záznamu a to, co ještě platí za nové, z vlastního okna záznamu. Vzdálenosti jsou v km nebo mílích, podle [TomTom Nastavení](../setup/#tomtom-nastavení) nebo podle jednotek vašeho Home Assistantu, a čísla, časy a data se píší tak, jak říká váš profil – jeho formát čísel, času a data a jeho časové pásmo.

Kartu i s jejím editorem si můžete vyzkoušet na [úvodní stránce](../../#playground) tohoto webu.

## Přidání karty

- **Přidat kartu → TomTom.** Není-li vybrán žádný záznam, karta nabídne všechny nastavené ve vlastní rozbalovací nabídce.
- **Záložka „Podle entity“ ve výběru karet.** Vyberte libovolné hlášení, počet nebo okno a karta se pro ně nabídne, rovnou připnutá k záznamu, ke kterému entita patří.

## Formáty

`layout`, první nastavení v editoru. Obrázek ukazuje všechny tři, na trase v Atlantě:

![Karta TomTom ve svých třech formátech na trase z Marietty do centra Atlanty: na výšku a na šířku s dobou jízdy, zdržením provozem, plynulostí provozu na mapě a podél trasy, nehodou a zácpami na cestě, lištou druhů a tlačítkem Google Maps, a jednořádkový minimální formát](../../../assets/docs/tomtom-card-overview.png)

| Hodnota | Co to je |
|---|---|
| `portrait` | Mapa nahoře, seznam dole. Výchozí. |
| `landscape` | Mapa a seznam vedle sebe. |
| `minimal` | Jeden řádek s až čtyřmi částmi – vše, co záznam hlásí, co z toho je ještě nové, kolik stojí zácpy mezi tím a u živé trasy, jak dlouho právě teď trvá, obarveno podle zdržení – každá otevře vyskakovací okno s tím, co počítala. |

## Co umí

- **Vybrat záznam na kartě**, nebo ji k jednomu připnout.
- **Ukázat, jak dlouho živá trasa právě teď trvá.** Doba jízdy stojí velká pod názvem a řádek pod ní říká, kolik z ní je provoz, zeleně, žlutě nebo červeně podle prahů, které si zvolíte.
- **Mapa, která odpovídá seznamu.** Kliknutí na položku může na její hlášení vystředit mapu.
- **Kreslit trasu na mapě**, pod hlášeními, při prvním vykreslení karty vměstnanou do výřezu; u záznamu trasy je každá vzdálenost cesta po trase od jejího startu, takže se seznam čte v pořadí jízdy.
- **Kreslit úsek silnice, kterého se hlášení týká**, jako pás pod jeho symbolem v barvě jeho druhu: tmavě červená pro uzavřenou silnici, s bílým pruhováním uprostřed; oranžová pro práce na silnici a uzavřený pruh; červená pro zácpu; jantarová pro vše ostatní. Tutéž barvu má i symbol na mapě a symbol na začátku řádku hlášení, takže se seznam čte jako mapa.
- **Vlastní symbol a barva pro každý druh hlášení**, pod **Rozložení → Obecné → Druhy hlášení** – na značce na mapě, v pásu podél silnice, v seznamu a v liště. Prázdné ponechá symbol integrace a barvy uvedené výše.
- **Lišta druhů na mapě**, mezi mapou a seznamem, jeden symbol za každý druh na mapě s jejich počtem; kliknutí ten druh skryje na mapě i v seznamu, druhé ho vrátí – tento prohlížeč si to pro tuto kartu pamatuje.
- **Kliknutí na hlášení otevře jeho stránku.** **Kliknutí na mapu otevře hlášení**, v nastavení mapy, způsobí, že kliknutí na symbol otevře hlášení z blitzer.de na mapě blitzer.de a hlášení od TomTomu v plánovači tras TomTomu, přiblížené na jeho úsek. Lufop stránku pro radar nemá.
- **Ponechat mapu, když není nic hlášeno**, vměstnanou na kruh, který záznam prohledává, nebo na jeho trasu.
- **Vlastní motiv mapy.** **Motiv mapy** pod **Rozložení → Mapa** kreslí mapu světle nebo tmavě bez ohledu na motiv dashboardu – například světlou mapu na tmavém dashboardu; **Automaticky** sleduje motiv Home Assistantu.
- **Otevřít záznam v Google Maps.** **Zobrazit tlačítko Google Maps** pod **Nastavení → Obecné** umístí špendlík Googlu vpravo nahoře na mapu i na mapu vyskakovacího okna minimálního formátu. Kliknutí otevře trasu s jejím startem, zastávkami a cílem v plánovači tras Googlu a oblast nebo sledovač v jejich středu, na nové kartě prohlížeče. Ve výchozím stavu vypnuto.
- **Ukázat plynulost provozu.** Vlastní obarvení silnic od TomTomu, položené přes mapu, dokud je karta vidět. Viz [Plynulost provozu](../card-traffic/).
- **Seznam sleduje mapu.** Mapa ukazuje každé hlášení záznamu; seznam ta, která leží ve viditelné části mapy – posuňte nebo přibližte ji a seznam ji následuje. **Seznam sleduje mapu** pod **Obsah** to vypne a seznam ukáže všechna. Symbol každého hlášení stojí přímo na svém bodě a bublina skupiny také – ne na ocásku pod ním – takže lze z mapy vyčíst, kde hlášení je.
- **Naplánovat trasu na kartě**, se startem, zastávkami a cílem, a uložit ji jako záznam. Viz [Plánování trasy](../card-planner/).
- **Řadit podle vzdálenosti, od nejnovějších nebo od nejstarších.** **Měřit vzdálenost od středu záznamu, od mapy nebo od osoby či zóny.**
- **Označit, co je nové**, podle vlastních oken záznamu, s odznakem, který kartu zúží na nová hlášení.
- **Říct, kolik stojí zácpy**: červený odznak vedle odznaku NOVÉ sčítá zdržení všech hlášení, která nějaké mají, a po kliknutí kartu zúží na ně.
- **Sbalit dlouhý seznam**, **obnovit na vyžádání** tlačítkem, které také říká, jak dávno se záznam naposledy načetl, a **akce při klepnutí v minimálním formátu**.
- **Říct, když něco chybí.** Řádek nad seznamem, i nad seznamem vyskakovacího okna, dokud poslední aktualizace záznamu selhala a zobrazen je stav před ní, dokud je oblast nebo sledovač bez hlášení TomTomu, protože nezbývají žádné požadavky Incident Details, a dokud nová hlášení trasy přicházejí bez podrobností.

![Tlačítko Google Maps vpravo nahoře na mapě trasy z Elizabeth kolem Newarku a Cliftonu do Patersonu v New Jersey, s popiskem Otevřít v Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
