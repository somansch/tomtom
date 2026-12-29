---
title: "Zdroje dat"
description: "blitzer.de a Lufop jako další zdroje vedle TomTomu: co přidávají, jak často se na ně ptá a jaké mají limity."
---

TomTom je jediný zdroj, který má každý záznam. Další se zapínají pro všechny záznamy najednou pod **⚙ TomTom Nastavení → Nastavit → Zdroje dat** a každý záznam si přesto vybírá své druhy. Zdroj přidá jen to, co TomTom nemá, pod vlastními druhy: nepřebírá se z něj nic, co hlásí i TomTom, takže žádné hlášení není v seznamu dvakrát.

## blitzer.de

Radary a dopravní kontroly, pevné i mobilní, v Německu a sousedních zemích. Bez klíče, bez účtu. Přicházejí pod sedmi druhy podle toho, co se měří – pevný radar, mobilní radar, radar na přívěsu, kamera na červenou, úsekové měření rychlosti, kontrola odstupu, policejní kontrola – každý s vlastním symbolem, všechny kreslené červeně.

Osmý druh přináší dopravní hlášení policie, která blitzer.de předává: slovně popsané hlášení v němčině k jednomu bodu – „A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn“ – v `description`, se silnicí a městem jako místem, pod megafonem ve stejné červené.

Hlášení je pojmenováno podle toho, co přesně je (kamera na červenou a rychlost, radar v tunelu, kontrola alkoholu), za tím následuje limit – `speed_limit` jako atribut – pak ulice a město a pak vlastní poznámka blitzer.de v `description`, pokud nějaká je. Mobilní radar nebo kontrola nese potvrzení komunity: kdy bylo poslední, `confirmed_at`, a kolik jich bylo, `confirmations` – karta ukazuje obojí, počet jako nejvýš tři hvězdičky. Na kontroly hmotnosti a výšky se neptá.

Každé hlášení říká v `provider`, kdo ho nahlásil – `tomtom`, `blitzer` nebo `lufop` – a karta může pod jeho symbolem ukázat logo zdroje: **Logo poskytovatele** pod **Nastavení → Seznam**.

### Jak často se na něj ptá

V oblasti se na zdroj ptá jednou za dotaz – a kde odpověď přijde seskupená, což se u města stává nad několik set značek, ptá se na každou skupinu znovu v menším výřezu: kruh 10 km nad Mnichovem vyšel asi na 30 požadavků za dotaz. Podél živé trasy se ptá výřez po výřezu, po 6 km, nejvýše 40 výřezů za dotaz, a ponechá se jen to, co stojí do 60 m od čáry trasy – silnice a její krajnice, stejná tolerance, jakou má integrace Blitzer u trasy spočítané TomTomem.

O blitzer.de je známo, že odřízne adresu, která se ptá příliš často, takže pro záznam s tímto zdrojem je rozumným tempem hodina mezi dotazy. Každý požadavek se počítá na senzoru **blitzer.de tento měsíc** daného záznamu a v součtu instalace; žádná kvóta, se kterou by se porovnával, není. Neúspěšný dotaz na blitzer.de TomTom nic nestojí: hlášení, která přinesl naposledy, zůstávají, dokud zase neodpoví, a protokol to jednou uvede.

Slovo k tomu, odkud to pochází: blitzer.de žádné API nezveřejnil. Integrace čte to, co čte mapa samotného webu, jak to integrace Blitzer dělá už léta – což se může podle uvážení blitzer.de změnit nebo zavřít, a proto je zdroj vypnutý, dokud ho nezapnete.

## Lufop

Radary, pevné, mobilní (včetně těch u prací na silnici) a na červenou, a úsekové měření rychlosti z databáze radarů na [lufop.net](https://lufop.net): zdokumentované API s bezplatným osobním klíčem z [api.lufop.net](https://api.lufop.net/), zadaným pod **Zdroje dat** spolu s jedinou zemí, na kterou se každý záznam ptá – požadavek platí pro jednu zemi a bezplatný tarif odpovídá pro Francii, Belgii a Švýcarsko, 200 požadavků denně, 10 za minutu a 200 radarů na požadavek. S uloženým klíčem seznam nabízí země, které umožňuje jeho tarif.

Integrace drží každý požadavek instalace nejméně 6,5 s od předchozího a na trasu se ptá v kruzích o 5 km každých 8 km, nejvýše 12 za dotaz, takže s ohledem na denních 200 je třeba hlídat dlouhou trasu a krátký interval.

Radary přicházejí pod čtyřmi druhy, které Lufop umí rozlišit; `provider` uvádí `lufop`. Radar, který uvádí blitzer.de i Lufop – stejný druh do 40 m – je jedno hlášení, to z blitzer.de s jeho poznámkou a potvrzeními, a `providers` jmenuje oba.

### Den u Lufopu

Tarif Lufopu počítá po dnech, od půlnoci do půlnoci UTC, takže se jeho požadavky počítají podle téhož dne: **Lufop dnes** pro každý záznam a pro instalaci, s 200 z tarifu a zbývajícím počtem jako atributy, a upozornění na kvótu to oznámí – jako oprava a na senzoru **Kvóta ohrožena** – jakmile dnešní počet dosáhne podílu nastaveného v oddílu **Lufop** upozornění na kvótu – 80 %, pokud ho nezměníte, s vlastním přepínačem.

Počítají se tam vlastní čísla Lufopu: každou čtvrthodinu se integrace zeptá dokumentu ke klíči Lufop (volání, které kvótu nestojí), kolik požadavků klíč dnes použil a kolik jich jeho tarif povoluje – Lufop počítá i vše ostatní, co klíč používá, a limit placeného tarifu nahradí bezplatných 200. Senzor nese zbývající počet jako `lufop_remaining_today` a tarif jako `lufop_plan`.

Jakmile je den vyčerpán, říká to oprava vlastními slovy: Lufop odmítá každý požadavek do půlnoci UTC a oprava tento čas uvádí v místním čase.

![Karta v němčině na trase do Berlína: trasa s plynulostí provozu, lišta druhů vedle mapy, uzavřený pruh od TomTomu s popisem a mobilní radar z blitzer.de potvrzený komunitou se třemi hvězdičkami](../../../assets/docs/tomtom-card-berlin.png)
