---
title: "Data sources"
description: "blitzer.de and Lufop as further sources beside TomTom: what they add, how often they are asked, and their limits."
---

TomTom is the one source every entry has. Further ones are switched on for every entry at once under **⚙ TomTom Settings → Configure → Data sources**, and each entry still picks its kinds. A source adds only what TomTom has not got, under kinds of its own: nothing is taken from it that TomTom reports too, so no report stands in the list twice.

## blitzer.de

Speed cameras and traffic checks, fixed and mobile, in Germany and its neighbours. No key, no account. They come under seven kinds by what is measured - a fixed speed camera, a mobile one, a trailer, a red-light camera, a section control, a distance check, a police check - each with a symbol of its own, all drawn in red.

An eighth kind brings the police's traffic reports, which blitzer.de passes on: a written-out bulletin in German at one point - "A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn" - in `description`, with the road and the town as the place, under a megaphone in the same red.

A report is named by what exactly it is (a red-light and speed camera, a camera in a tunnel, an alcohol check) with its limit after it - `speed_limit` as an attribute - then street and town, then blitzer.de's own note on it in `description` where it has one. A mobile camera or check carries the community's confirmation: when the last was, `confirmed_at`, and how many, `confirmations` - the card shows both, the count as up to three stars. Weight and height checks are not asked for.

Every report says who reported it in `provider` - `tomtom`, `blitzer` or `lufop` - and the card can show the source's logo under its symbol: **Provider's logo** under **Settings → List**.

### How often it is asked

In an area the source is asked once per poll - and where the answer comes back grouped, which a city does above a few hundred markers, each group is asked for again in a smaller box: a 10 km circle over Munich came to about 30 requests a poll. Along a live route it is asked box by box, 6 km apart, at most 40 boxes a poll, and only what stands within 60 m of the route's line is kept - the road and its verges, the same tolerance the Blitzer integration keeps for a route TomTom worked out.

blitzer.de has been known to shut an address out that polls it too often, so an hour between polls is the sensible pace for an entry with this source on. Each request is counted under the entry's **blitzer.de this month** sensor and the installation's total; there is no tier to hold them against. A poll of blitzer.de that fails costs TomTom's nothing: the reports it last brought stay until it answers again, and the log says so once.

A word on where it comes from: blitzer.de has not published an API. The integration reads what the site's own map reads, as the Blitzer integration has for years - which can change or close at blitzer.de's discretion, and is why the source is off until you switch it on.

## Lufop

Speed cameras, fixed, mobile (the units at roadworks among them) and red-light, and section controls, from the radar database at [lufop.net](https://lufop.net): a documented API with a free personal key from [api.lufop.net](https://api.lufop.net/), entered under **Data sources** with the one country every entry asks for - a request is scoped to a country, and the free plan answers France, Belgium and Switzerland, 200 requests a day, 10 a minute and 200 radars a request. With a key saved, the country field offers the countries that key's plan allows.

The integration keeps every request of the installation at least 6.5 s from the last and asks a route in circles of 5 km every 8 km, at most 12 a poll, so a long route and a short interval are what to watch against the day's 200.

The radars come under the four kinds Lufop can tell apart; `provider` says `lufop`. A camera both blitzer.de and Lufop list - the same kind within 40 m - is one report, blitzer.de's with its note and its confirmations, and `providers` names both.

### Lufop's day

Lufop's plan counts a day at a time, from midnight to midnight UTC, so its requests are counted by the same day too: **Lufop today** per entry and for the installation, with the plan's 200 and what is left as attributes, and the quota warning says so - as a repair and on the **Quota at risk** sensor - once today's count reaches the share set in the quota warning's **Lufop** section - 80 % unless changed, with a switch of its own.

Lufop's own figures count there: every quarter of an hour the integration asks Lufop's key document (a call that costs no quota) how many requests the key has used today and how many its plan allows - Lufop counts whatever else uses the key too, and a paid plan's limit replaces the free 200. The sensor carries what is left as `lufop_remaining_today` and the plan as `lufop_plan`.

Once the day is spent, the repair says so in its own words: Lufop refuses every request until midnight UTC, and the repair gives that time in local time.

![The card in German on a route into Berlin: the route with its traffic flow, the bar of kinds beside the map, a lane closure from TomTom with its description, and a mobile speed camera from blitzer.de confirmed by the community with three stars](../../../assets/docs/tomtom-card-berlin.png)
