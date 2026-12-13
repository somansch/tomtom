---
title: "Pārskats"
description: "Ko integrācija TomTom dara platformā Home Assistant, kam tā domāta, un ātrais sākums."
---

Lai uzzinātu, kas notiek uz ceļa, parasti jāatver lietotne tālrunī. Šī integrācija ienes TomTom satiksmes ziņojumus platformā Home Assistant: sastrēgumus, slēgtus ceļus un joslas, ceļa darbus, avārijas, sabojājušos transportlīdzekļus un laikapstākļus uz ceļa – un ikdienas ceļam arī to, cik ilgs brauciens ir pašlaik. Tie var atrasties tavā infopanelī, papildināt paziņojumus, ko jau izmanto, un atbildēt uz jautājumu „kas tur pašlaik notiek”, tev pašam to nemeklējot.

Tu iestati apgabalu vai maršrutu. Apgabals ir centra punkts un rādiuss. Maršrutu no sākuma līdz galamērķim aprēķina TomTom – katrā vaicājumā no jauna, ar šī brīža satiksmi. Tas, ko TomTom tur ziņo, pienāk kā `geo_location` entītijas. Tās bez papildu darbībām strādā Home Assistant [kartes kartītē](https://www.home-assistant.io/dashboards/map/), un katra nes savu attālumu, ceļu, posmu, ko tā aptver, un to, kas tas īsti ir.

Viss nāk no TomTom paša API ar vienu bezmaksas atslēgu: Traffic Incident Details apgabala ziņojumiem, Routing API dzīvajam maršrutam un ziņojumiem uz tā, Search API adresēm, ar kurām maršrutu iestata, un Traffic Flow flīzes, ko kartīte pārklāj savai kartei.

![TomTom kartīte tās trīs formātos maršrutā no Marietta uz Atlantas centru: vertikālais un horizontālais ar brauciena laiku, satiksmes aizkavi, satiksmes plūsmu kartē un gar maršrutu, avāriju un sastrēgumiem pa ceļam, veidu joslu un Google Maps pogu, un minimālais vienas rindas formāts](../../../assets/docs/tomtom-card-overview.png)

Tipiski iemesli to izmantot:

- **Uzzināt brīdī, kad parādās kas jauns.** Pašpiegādes paziņojums, balss paziņojums vai tas, ko jau izmanto. Komplektā iekļautais [projekts (blueprint)](blueprint/) to iestata bez jebkāda YAML.
- **Pajautāt, kas notiek, pirms dodies ceļā.** Viens ziņojums, kas uzskaita visu pašlaik ziņoto – noteiktā laikā, izejot no mājām vai pēc pieprasījuma.
- **Zināt, cik ilgs ceļš ir pašlaik.** Maršruts no sākuma līdz galamērķim tiek aprēķināts katrā vaicājumā ar šī brīža satiksmi: šobrīd ātrākais ceļš, cik minūšu tas prasa un cik no tām ir aizkave, kā sensori un kartītē – un ziņojumi tieši uz šī ceļa. Skat. [Maršruts](route/).
- **Ievietot to infopanelī.** [TomTom kartīte](card/) nāk līdzi integrācijai: ieraksta ziņojumi kā saraksts, tuvākie vispirms, virs tiem karte, kurā katra ziņojuma aptvertais ceļa posms ir zīmēts zem tā simbola, un brauciena laiks lieliem burtiem zem virsraksta. Nekas nav jālejupielādē, un neviens resurss nav jāreģistrē.
- **Redzēt, kā plūst satiksme.** Kartītes karte pārklāj ceļus ar TomTom satiksmes plūsmu, kas tiek ielādēta ekrānā redzamajam skatam, kamēr tu skaties – tāpēc vērotā ikdienas ceļā sastrēgums ir redzams, jau pirms par to ziņo. Skat. [Satiksmes plūsma](card-traffic/).
- **Redzēt to kartē**, ar simbolu katram ziņojuma veidam, ar vienu kartes avotu katram ierakstam.
- **Vērot ikdienas ceļu, nevis apli.** Ļauj TomTom aprēķināt maršrutu, un meklēšana notiek gar to.
- **Izvadīt ziņojumu vienā rindā.** Katra entītija nes gatavu `summary`, tāpēc kartīte vai paziņojums izmanto vienu lauku sešu vietā.

TomTom katru ziņojumu iekļauj vienā no trīspadsmit veidiem: sastrēgums, slēgta josla, slēgts ceļš, ceļa darbi, avārija, sabojājies transportlīdzeklis, bīstami apstākļi, migla, lietus, apledojums, vējš, plūdi – un viss, ko tas nevar nosaukt. Katrs ir slēdzis ierakstā, tāpēc viens ieraksts var ziņot tikai par slēgtiem ceļiem un avārijām, kamēr cits ņem visu; skat. [Ziņojumu veidi](kinds/).

Vēl kas pastāv tikai kartītē, nevis entītijā: [satiksmes plūsma](card-traffic/) – ceļi, kas iekrāsoti pēc tā, kā pa tiem virzās satiksme, un ielādēti ekrānā redzamajai kartes daļai tikai tad, kad kāds uz to skatās.

## Ātrais sākums

1. **Instalē** no [Marketplace (HACS)](installation/#marketplace-hacs) vai [manuāli](installation/#manuāli).
2. Iegūsti bezmaksas TomTom API atslēgu – pirmā ieraksta iestatīšana pasaka, kā, un tas aizņem minūti: reģistrējies vietnē [developer.tomtom.com](https://developer.tomtom.com/), un atslēga jau gaida infopanelī. Bez maksājuma līdzekļa.
3. Atver **Konfigurācija → Ierīces un pakalpojumi → Pievienot integrāciju** un meklē „TomTom”. Ielīmē atslēgu, iestati noklusējumus, ar kuriem sākas katrs jauns maršruts – vai atstāj tos, kā ir – un vai nu pabeidz, vai uzreiz turpini ar pirmo ierakstu: nosauc to un izvēlies meklēšanas režīmu ([Apgabala, izsekotāja vai maršruta pievienošana](setup/)).
4. Izvēlies, par ko ziņot: trīspadsmit [ziņojumu veidi](kinds/). Pēc noklusējuma ieslēgti visi.
5. Ievieto to infopanelī. **Pievienot kartīti → TomTom** dod [kartīti, kas nāk līdzi integrācijai](card/). Vai arī ievieto ieraksta avotu `tomtom_<entry>` [kartes kartītē](map-card/).
6. Gribi, lai tev paziņo, nevis pats skatīties? Izveido automatizāciju no [projekta Report Alerts](blueprint/), kas tiek instalēts kopā ar integrāciju. YAML nav vajadzīgs.

Pašu integrāciju pievieno tikai vienreiz. Katru nākamo ierakstu pievieno ar „TomTom” flīzes pogu **Pievienot ierakstu** – vienu katram apgabalam vai maršrutam, katru ar savām entītijām. Atslēga tiek prasīta vienreiz un kalpo visiem.

Tā ir visa iestatīšana. Pārējās lapas sīkāk apraksta atsevišķās opcijas.
