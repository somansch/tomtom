---
title: "Quota"
description: "What each poll costs, how the integration counts, when it warns, and what happens once a quota is used up."
---

TomTom's free tier is a number of requests per API per month. The integration counts every request it sends, warns before a month's requests run out, can cap what a day spends, and keeps every entry running when an API has none left.

## What a poll costs

| API | Used for | Free per month |
|---|---|---|
| Traffic Incident Details | an area's or a tracker's reports: one request per poll, one more per 10,000 km² of the search. On a route, one per five new reports, asked once | **2,500** |
| Routing | a live route and the reports on it: one request per poll inside its hours; on the card's planner, one for the preview and one when it is saved (two with the way back) | 20,000 |
| Search (Geocoding) | the addresses a route is set up with; the one lookup that checks the key | 20,000 |
| Search API | the suggestions while an address is typed on the card's planner: one request per pause (from three letters on) | **2,500** |
| Traffic Flow raster tiles | the flow on the card's map: a few per view, fetched again with every poll of the entry while someone looks | 200,000 |

Incident Details' 2,500 is the one to plan around: that is about three polls an hour across every entry of the installation. At the default hour an area spends about 720 a month; a live route only what its new reports cost, since the reports themselves come with the Routing request. Every form says what its entry costs. What TomTom charges beyond the free tier is on its [pricing page](https://developer.tomtom.com/pricing).

What keeps the count down:

- **A longer update interval** on an area or a tracker: every poll is one Incident Details request. With **0** the entry is fetched only when the `tomtom.refresh` action asks.
- **Days and hours on a route**: outside them nothing is fetched.
- **Look up the reports' details** off on a route, or **Minutes between detail lookups** under it - see [Route (start/destination)](../route/).
- **The traffic flow on fewer cards**: its tiles have a quota of their own.

## Keeping count

Every entry carries a **TomTom requests this month** sensor, with the count per API as attributes, and one sensor per API beside it. The device **TomTom General** has the same for every entry together, so the month's spend is on the device page and in the history - see [Created entities](../entities/). They count what this integration asks for: a key used elsewhere as well stands higher at TomTom.

![The diagnostic sensors of TomTom General: all requests this month, one counter per API with blitzer.de and the flow tiles, Lufop today, and Quota at risk reading OK](../../../assets/docs/tomtom-quota-check.png)

## The warning before a month runs out

From the eighth day of the month on, every API's count is projected to the month's end at the pace so far, with the month's own length. The warning comes in two stages, each as a repair under **Settings → System → Repairs** naming the API and the numbers - "14200 of 20000 free Routing requests after 18 days; at this pace about 24500 by the month's end":

| Stage | When | Repair |
|---|---|---|
| First | The projection reaches a share of the free tier - 80 % unless set otherwise. | **The Routing requests of the month run low** |
| Second | The projection reaches the whole tier. | **The Routing quota will not last the month** |

Both go away by themselves once the pace drops, and with the new month. The **Quota at risk** sensor on TomTom General is on through both, for an automation that sends it on, and the projection is on every per-API sensor as `projected_month`.

## The day's limit on Incident Details

A warning does not stop anything; the day's limit does. **Incident Details requests a day, at most** counts every entry together from midnight to midnight UTC. Once it is reached no Incident Details request is sent until the next day - with the effect [a used-up quota](#when-a-quota-is-used-up) has - and the repair **The day's Incident Details requests are used** names the count, the limit and the time it ends in your time zone. **Quota at risk** is on meanwhile.

**80** unless set otherwise, which makes the 2,500 last the month; **0** is no limit. A single area polled every 15 minutes is 96 a day: lengthen its interval, or raise the number.

## When a quota is used up

TomTom counts per API, and answers the one that has no requests left with *insufficient funds* while the others go on answering. That is not a refused key: the integration raises the repair **TomTom has no Incident Details requests left**, with the API and the month's count, and every entry keeps running on what it still gets.

| Entry | Without Incident Details |
|---|---|
| Area, tracker | No TomTom reports. The further sources' speed cameras and the traffic flow stay. |
| Route | The route, its travel time and its reports stay. New reports come as the route itself names them - kind, place and delay - without the whole stretch, the road numbers, TomTom's wording and its times. |

- The entry's **Reports** sensor reads `incident_details_ok: false` for as long, and the [card](../card/) says so above its list.
- The API is asked again with the next request there is for it, no sooner than an hour after the refusal. The repair goes with the first answer, and reports that return with it are not announced as new.
- Without Routing a route cannot be worked out: its poll fails - see [when a request fails](#when-a-request-fails).

![The card on a route from Marietta to Downtown Atlanta with its travel time, its map and a roadworks report, and above the list the line: New reports come without details: the Incident Details requests are used up for now](../../../assets/docs/tomtom-card-quota-reached.png)

## Quota settings

**TomTom Settings → Configure → Quota warning** has two sections, both folded until opened:

| Section | Field | Default | What it does |
|---|---|---|---|
| **TomTom** | **Warn when the month's requests run low or will not last** | on | Both stages of [the month's warning](#the-warning-before-a-month-runs-out). |
| **TomTom** | **Warn from this share of the month's requests** | 80 % | Where the first stage begins; at 100 % the two stages are one. An installation from before 1.1.0 keeps the 100 % it had. |
| **TomTom** | **Incident Details requests a day, at most** | 80 | [The day's limit](#the-days-limit-on-incident-details); 0 is no limit. |
| **Lufop** | **Warn when the day's requests run low or out** | on | The same for Lufop's day - see [Data sources](../data-sources/). |
| **Lufop** | **Warn from this share of the day's requests** | 80 % | Where Lufop's first stage begins; the second comes when the day's requests are all used. |

The switches are for the warnings. A quota TomTom calls used up and a day's limit that is reached are reported whatever they say.

## When a request fails

A request that TomTom refuses fails the poll where the entry cannot do without it - a key that stopped working, or a route with no Routing requests left. Three failed polls in a row raise a repair under **Settings → System → Repairs** naming the reason.

TomTom also caps a free key at five requests a second, over every API. The integration keeps every request of the installation behind one gate, four a second and four in flight at most, so a restart that starts every entry at once stays inside it.
