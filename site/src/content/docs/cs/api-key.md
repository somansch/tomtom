---
title: "API klíč"
description: "Jak získat bezplatný API klíč TomTom, kde se uchovává a co se TomTom dozví."
---

Vše zde pochází od TomTomu, a ten potřebuje API klíč. Je zdarma a žádná platební metoda se nezadává:

1. Zaregistrujte se na [developer.tomtom.com](https://developer.tomtom.com/).
2. Hned poté je v dashboardu pod **API & SDK Keys** už uveden klíč, *My First API key*, se všemi API povolenými. Zkopírujte ho.
3. Vložte ho při nastavení prvního záznamu. Uchovává se ve vlastním soukromém úložišti Home Assistantu, nikdy v záznamu, a slouží všem záznamům této instalace. **Nastavit** u záznamu **TomTom Nastavení** ho vymění pro všechny.

## Co se TomTom dozví

To, čeho se záznam týká, a nic jiného: výřez, který prohledává oblast nebo sledovač, start, cíl a průjezdní body trasy a adresu tak, jak jste ji napsali. Domovská poloha vašeho Home Assistantu se nikdy neposílá – ověření klíče se ptá na pevný bod v Amsterdamu a adresa se vyhledává bez upřednostnění okolí vašeho domova, takže u ulice, která existuje ve dvou městech, je třeba napsat i město.
