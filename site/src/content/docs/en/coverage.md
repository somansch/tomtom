---
title: "Around the world"
description: "Where TomTom, blitzer.de and Lufop report, and what to expect where they do not."
---

The integration and its card speak 30 languages anywhere. What fills the list depends on where the area or the route lies, because each source reports in its own countries:

| Source | Where it reports |
|---|---|
| **TomTom** | Jams, closures, roadworks and accidents in more than 70 countries - most of Europe, the United States and Canada, much of Asia and the Middle East, Australia and New Zealand, parts of Africa and Latin America; see TomTom's [market coverage](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage). Routes and travel times work wherever TomTom has maps. Not covered by the Traffic API this integration uses: Japan and China. South Korea is served only through a separate Korean endpoint the integration does not use. |
| **blitzer.de** | Speed cameras and checks, strongest in Germany and the rest of Europe, with cameras further afield too - Dubai, for one. None in Japan. |
| **Lufop** | The 24 countries of its country list: most of Europe, the United Kingdom, Canada, Australia, New Zealand, Morocco and the United Arab Emirates. Its free plan is meant for France, Belgium and Switzerland; a paid plan opens the rest. |

A route in Japan therefore shows its travel time and length, and an empty list. Arabic and Hebrew read right to left, the card included.

![The card in Arabic, read right to left: a route in Dubai with its travel time, a jam from TomTom and red-light and speed cameras from blitzer.de and Lufop](../../../assets/docs/tomtom-card-dubai.png)

![The card in Japanese: a route from Yokohama to Tokyo Station with its travel time and length, and no reports, since TomTom's Traffic API does not cover Japan](../../../assets/docs/tomtom-card-japan.png)

Know a source with a public API for a country these three leave empty? Suggestions are welcome as a [feature request](https://github.com/somansch/tomtom/issues).
