---
title: "Az API-kulcs"
description: "Hogyan szerezhetsz ingyenes TomTom API-kulcsot, hol tárolódik, és mit lát belőled a TomTom."
---

Itt minden a TomTomtól jön, amihez API-kulcs kell. Ingyenes, és nem kell fizetési módot megadni:

1. Regisztrálj a [developer.tomtom.com](https://developer.tomtom.com/) oldalon.
2. Rögtön utána az irányítópult **API & SDK Keys** része már mutat egy kulcsot, a *My First API key*-t, minden API-val engedélyezve. Másold ki.
3. Illeszd be az első bejegyzés beállításánál. A Home Assistant saját, privát tárhelyén tárolódik, soha nem egy bejegyzésben, és ennek a telepítésnek minden bejegyzését kiszolgálja. A **TomTom Beállítások** bejegyzés **Konfigurálás** gombja mindegyikhez lecseréli.

## Mit lát belőled a TomTom

Azt, amiről egy bejegyzés szól, és semmi mást: a dobozt, amelyben egy terület vagy nyomkövető keres, egy útvonal indulását, célját és köztes pontjait, valamint a címet úgy, ahogy beírtad. A Home Assistantod otthoni pozícióját soha nem küldi el - a kulcs ellenőrzése egy rögzített amszterdami pontra kérdez rá, a címeket pedig az otthonod előnyben részesítése nélkül keresi, ezért egy két településen is létező utcához írd be a települést is.
