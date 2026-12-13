---
title: "Område och enhetsspårare"
description: "Fälten för ett område och för en enhetsspårare: mittpunkt, radie, typer av rapport, gränser och uppdateringsintervallet."
---

Ett område är en mittpunkt plus en radie; en spårare är samma cirkel runt den plats där en enhet befinner sig. Båda ställs in på samma sätt.

## Område (radie)

| Fält | Beskrivning |
|---|---|
| **Visningsnamn** | Fritt valt namn på posten. Det ger postens enhet dess namn, och genom den varje entitets-id (`sensor.home_reports`). Det är också attributet `area` på varje entitet. Det går bra att byta namn senare: entiteterna identifieras av posten, inte av dess namn. |
| **Område** | Dra kartan till den mittpunkt du vill ha och justera sedan radiecirkeln. Allt innanför rapporteras, med de val som gjorts under **Rapporter**. Upp till **50 km** - den största ruta TomTom svarar på i en förfrågan är 10 000 km², vilket är en kvadrat med 100 km sida. |
| **Rapporter** | En lista med tretton, en per typ - se [Typer av rapport](../kinds/). Alla är förkryssade som standard. |
| **Bara rapporter TomTom är säker på** | TomTom betygsätter varje rapport som `certain`, `probable`, `risk_of` eller `improbable`: en kö mätt från bilar i rörelse är säker, ett vägarbete från en vägmyndighet sannolikt, en enskild förares rapport en risk. På - standard - behålls de två första. Av kommer de osäkra med också. |
| **Kö från den här fördröjningen** | En kö rapporteras när den fördröjning TomTom mäter för den når så många minuter. Standard **0**: varje kö, även en på några sekunder; 5 behåller dem som är värda en omväg. En kö som TomTom inte skickar någon fördröjning för räknas som ingen. |
| **Antal rapporter** | Övre gräns för hur många rapporter som följs som entiteter samtidigt, närmast först. Standard 20. En stadskärna har hundratals små avstängningar; gränsen håller entitetslistan läsbar. |
| **Uppdateringsintervall** | Minuter mellan hämtningarna. Standard **60**, och talet att hålla ögonen på: varje hämtning är en förfrågan till TomToms Incident Details, som har 2 500 gratis i månaden - se [vad en hämtning kostar](../quota/#vad-en-hämtning-kostar). **0** stänger av den automatiska hämtningen; posten uppdateras då bara genom åtgärden `tomtom.refresh`. Vad som än står här hämtar en ny post genast en gång, och det gör även varje post efter en omstart. |
| **Räknas som ny i** | Hur många minuter en rapport räknas som ny, för attributet `new` på antalssensorn och märket NY på kortet. Standard 60. **0** stänger av markeringen. Finns också på postens enhetssida, som en talentitet. |
| **Bara dessa vägar** | Kommaseparerade vägnummer, `A8, A99, B2`. Bara rapporter som TomTom för under något av dem behålls - till exempel pendlingens motorvägar utan varje sidogata längs dem. Skiftläge och mellanslag spelar ingen roll. Tomt behåller varje väg. |
| **Svartlista** | Kommaseparerade händelse-id:n att utelämna. TomToms egna appar visar aldrig ett id; det är attributet `id` på en rapports entitet - eller `short_id`, dess slut efter det sista bindestrecket - i entitetens detaljer. |

## Enhetsspårare (radie)

Samma cirkel som ett områdes, runt den plats där en enhetsspårare befinner sig vid varje hämtning. Bara spårare som just nu rapporterar koordinater erbjuds: en som bara känner till hemma och borta har ingen position att lägga en cirkel runt.

| Fält | Beskrivning |
|---|---|
| **Enhetsspårare** | Spåraren att följa. |
| **Radie (meter)** | Hur stor cirkel som ska sökas runt den, 50 till 50 000 m. Standard 1000. |

Allt annat är områdets formulär, fält för fält. En spårare utan position gör att hämtningen misslyckas - entiteterna blir otillgängliga i stället för att rapportera en cirkel runt ingenstans - och tre misslyckade hämtningar i rad skapar en reparation som anger orsaken.
