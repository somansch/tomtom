"""The "refresh" action as a button on the entry's own device: one press
fetches the entry right now, whatever its interval and - for a live route -
its hours say. Made for an entry set to manual only, which nothing else
fetches; it is the same fetch the `tomtom.refresh` action starts."""

from homeassistant.components.button import ButtonEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import TomTomCoordinator


async def async_setup_entry(
    hass: HomeAssistant,
    config_entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
):
    coordinator: TomTomCoordinator = hass.data[DOMAIN][config_entry.entry_id].coordinator
    async_add_entities([RefreshButton(coordinator)])


class RefreshButton(ButtonEntity):
    """Fetch this entry again."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_icon = "mdi:refresh"
    _attr_translation_key = "refresh"

    def __init__(self, coordinator: TomTomCoordinator) -> None:
        self.coordinator = coordinator
        self._attr_unique_id = f"{DOMAIN}-refresh-{coordinator.entry_id}"
        self._attr_device_info = coordinator.device_info

    async def async_press(self) -> None:
        await self.coordinator.async_refresh_all()
