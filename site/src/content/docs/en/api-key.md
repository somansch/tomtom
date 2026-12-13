---
title: "The API key"
description: "How to get a free TomTom API key, where it is kept, and what TomTom gets to see."
---

Everything here comes from TomTom, which needs an API key. It is free, and there is no payment method to enter:

1. Sign up at [developer.tomtom.com](https://developer.tomtom.com/).
2. Right after that, **API & SDK Keys** in the dashboard already lists a key, *My First API key*, with every API enabled. Copy it.
3. Paste it into the first entry's setup. It is kept in Home Assistant's own private storage, never in an entry, and serves every entry of this installation. **Configure** on the **TomTom Settings** entry replaces it for all of them.

## What TomTom gets to see

It is what an entry is about and nothing else: the box an area or a tracker searches, a route's start, destination and via points, and an address as you typed it. Your Home Assistant's home position is never sent - the key check asks about a fixed point in Amsterdam, and an address is looked up without a bias towards your home, so a street that exists in two towns wants its town typed.
