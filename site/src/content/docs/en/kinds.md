---
title: "Kinds of report"
description: "The thirteen kinds TomTom files a report under, and the eight the further sources add."
---

TomTom files every report under one category. The thirteen it has, and the key each goes by:

| Key | Name |
|---|---|
| `jam` | Traffic jam |
| `lane_closed` | Lane closed |
| `road_closed` | Road closed |
| `road_works` | Roadworks |
| `accident` | Accident |
| `broken_down_vehicle` | Broken down vehicle |
| `dangerous_conditions` | Dangerous conditions |
| `fog` | Fog |
| `rain` | Rain |
| `ice` | Ice |
| `wind` | Wind |
| `flooding` | Flooding |
| `unknown` | Unknown |

The key is what the `type` attribute carries, and what the blueprint and the events filter on. Beside the category every report carries TomTom's own wording of it - `description`, "Lane closed; Left lane closed; Roadworks" - which is often more than the category says.

All of TomTom's come out of the same requests: ticking fewer kinds saves nothing, it only leaves them out. The eight kinds of camera, check and police report come from the further sources - all eight from blitzer.de, four of them from Lufop - and stay empty until a source is switched on; see [Data sources](../data-sources/).

| Key | Name |
|---|---|
| `camera_fixed` | Fixed speed camera - from [blitzer.de and Lufop](../data-sources/) only, as a section of its own below the list with a switch per source |
| `camera_mobile` | Mobile speed camera - from [blitzer.de and Lufop](../data-sources/) only, as a section of its own below the list with a switch per source |
| `camera_trailer` | Speed camera trailer - from [blitzer.de](../data-sources/) only |
| `camera_redlight` | Red-light camera - from [blitzer.de and Lufop](../data-sources/) only, as a section of its own below the list with a switch per source |
| `camera_section` | Section control - from [blitzer.de and Lufop](../data-sources/) only, as a section of its own below the list with a switch per source |
| `check_distance` | Distance check - from [blitzer.de](../data-sources/) only |
| `check_police` | Police check - from [blitzer.de](../data-sources/) only |
| `police_report` | Police report - a traffic control centre's bulletin, from [blitzer.de](../data-sources/) only |
