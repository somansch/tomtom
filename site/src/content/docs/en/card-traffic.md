---
title: "Traffic flow"
description: "TomTom's traffic flow on the card's map: where the tiles come from, what they cost, and how they are drawn."
---

**Show the traffic flow** under the map switch - on by default - lays TomTom's flow tiles over the map: every road coloured by how traffic is moving on it, from green through yellow and red to dark red. The tiles are served through the integration - the key never reaches the browser - and fetched by the map for the view it shows, again whenever the entry's poll comes in, so the flow is as old as the reports beside it; not at all while nobody looks. The integration keeps a tile for two minutes, so two cards on one view share a fetch. Each tile counts on the entry the card was showing - its **Flow tiles this month** sensor - and on TomTom General; a free key has 200,000 of them a month, and a dashboard that is open all day uses a few hundred.

## Colouring and button

**Layout → Map** picks the colouring - TomTom's default shows congestion where traffic moves at all; the others add the free roads in green, show absolute speed, or the delay - and how solid the tiles are drawn. With the option on, a **Traffic** button beside the refresh button - and one under the title of the minimal format's pop-up - shows or hides the flow for the moment, filled while the flow is shown; **Show the Traffic button** under **General** takes it away and leaves the flow drawn, and **Layout → Traffic button** sets its symbol, its colours, its background and its font, as the refresh button's does. Works on both of Home Assistant's map engines.
