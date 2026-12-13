"""The unit distances are given in: Home Assistant's own, unless TomTom
Settings say otherwise."""

from __future__ import annotations

from homeassistant.core import HomeAssistant
from homeassistant.util.unit_system import METRIC_SYSTEM, US_CUSTOMARY_SYSTEM, UnitSystem

from .const import CONF_DISTANCE_UNIT, CONF_SEARCH_MODE, DOMAIN, SEARCH_MODE_SETTINGS


def report_units(hass: HomeAssistant) -> UnitSystem:
    """The unit system every distance of this integration is worked out and
    labelled in. Read live, so a changed setting needs no restart."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.data.get(CONF_SEARCH_MODE) == SEARCH_MODE_SETTINGS:
            unit = entry.options.get(CONF_DISTANCE_UNIT)
            if unit == "km":
                return METRIC_SYSTEM
            if unit == "mi":
                return US_CUSTOMARY_SYSTEM
            break
    return hass.config.units
