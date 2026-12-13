---
title: "Útvonal"
description: "Egy útvonal, amelyet a TomTom minden lekérdezéskor újraszámol a pillanatnyi forgalommal: a mezői, az érzékelői és amibe kerül."
---

Egy útvonal, amelyet a TomTom egy indulásból, egy célból és választható köztes pontokból számít ki - és minden lekérdezéskor újraszámol a pillanatnyi forgalommal: a most leggyorsabb út, mennyi ideig tart, ebből mennyi a késés, és a jelentések pontosan ezen az úton. Mindkét végpont lehet zóna, egy pont a térképen vagy egy cím; egy címet a TomTom geokódolója keres meg, és elfogadás előtt visszamutatja.

## A mezők

| Mező | Leírás |
|---|---|
| **A visszaút létrehozása is** | Egy második bejegyzés, a céltól az indulásig, abban az irányban kiszámítva - autópályán a visszaút a másik pálya, és az egyiken lévő dugó nem dugó a másikon. A nevét **A visszaút neve** adja; például „Otthon” és „Munka”. Csak az útvonal beállítása közben választható. |
| **Napok, amelyeken az útvonal naprakészen marad**, **Ettől**, **Eddig** | Mikor kérdez le egyáltalán az útvonal. Ezeken az órákon kívül semmit nem kér le - sem az útvonalat, sem a jelentéseket -, amíg a `tomtom.refresh` művelet nem kéri. Minden nap és mindkét végén ugyanaz az idő azt jelenti, hogy mindig; az éjfélen átnyúló időszak átfordul. A visszaútnak saját órái vannak ugyanazon az űrlapon, mivel a nap más szakában teszik meg. |
| **A jelentések részleteinek lekérése** | Lekérje-e az Incident Detailstől egy új jelentés többi adatát: a teljes szakaszt, a kezdetét és a végét, az útszámokat, a TomTom szövegezését és az időpontjait - öt új jelentésenként egy kérés. Alapértelmezés szerint be van kapcsolva. Kikapcsolva az útvonal egyetlen Incident Details kérésbe sem kerül, és a jelentései azt mutatják, amit maga az útvonal megnevez: fajta, hely és késés. |
| **Percek a részletek lekérései között** | Milyen gyakran kéri le a részleteket, függetlenül attól, milyen gyakran kérdezi le az útvonalat. Üresen - ez az alapértelmezés - minden lekérdezéskor. 30-nál egy új jelentés azonnal megjelenik úgy, ahogy az útvonal megnevezi, a részletei pedig fél órán belül követik: több jelentés egy kérésben, és egy sem olyan dugóért, amely időközben megszűnt. |

Maga az útvonal néhány száz pontra ritkítva a bejegyzéssel együtt tárolódik, és minden lekérdezéskor a pillanatnyi útvonal váltja fel. Amikor egy másik út lesz a leggyorsabb, a bejegyzés `tomtom_route_changed` eseményt küld.

## Mit ad hozzá egy útvonal

Egy élő útvonal többet hoz a jelentéseinél:

- Három további érzékelő: **Menetidő**, **Forgalmi késés** és **Útvonal hossza**, percben és kilométerben, attribútumként a forgalom nélküli idővel, az adott órára jellemző idővel és a kiszámításuk pillanatával.
- A **késés** a menetidő mínusz a szabad úton szükséges idő - bármi is áll az úton. A TomTom saját `trafficDelayInSeconds` értéke csak a dugókat számolja, és a lépésben haladó útmunkák olyan percekbe kerülnek, amelyeket nem számol bele.
- A [kártyán](../card/): a menetidő nagyban a cím alatt, az alatta lévő sorban zölddel, sárgával vagy pirossal az, hogy mennyi a forgalom, és az útvonalnak azok a szakaszai, amelyeket a forgalom lassít, a vonal mentén színezve.
- Maguk a jelentések minden útvonallal együtt jönnek, külön kérés nélkül: a Routing API megnevezi, min halad át az útvonal - dugó, útmunkák, lezárás, baleset -, annak szakaszaiként, mindegyiket a TomTom azonosítójával. Az újaknál az Incident Details adja meg a többit - a TomTom szövegezését, az utat, a szakasz kezdetét és végét, mióta és meddig -, öt jelentést egy kérésben, és a válasz megmarad, így egy órán át tartó dugót egyszer kér le, nem minden lekérdezéskor. Amíg a lekérésére nem kerül sor, egy jelentés azt mutatja, amit a szakasz mond. Csak azokat a jelentéseket kéri le, amelyeket a bejegyzés meg is mutat - egy kikapcsolt fajta, a **Dugó ettől a késéstől** értéke alatti dugó vagy egy tiltólistás jelentés nem kerül semmibe -, **A jelentések részleteinek lekérése** pedig kikapcsolja vagy ritkítja a lekéréseket.

## Ajánlás ingázáshoz

Egy útvonal oda és a visszaút, mindegyik a saját óráival - hétköznap 06:00-tól 09:00-ig a munkába vezető úthoz, 15:00-tól 19:00-ig a hazaúthoz -, 15 percenként lekérdezve. Ezeken az órákon belül minden lekérdezés egy Routing kérés, plusz öt új jelentésenként egy Incident Details kérés; rajtuk kívül egy sem.
