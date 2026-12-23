"""Integration smoke test against an isolated HA Core installation."""
import asyncio
import tempfile
from homeassistant import auth, config_entries
from homeassistant.components.config.config_entries import ConfigManagerFlowIndexView
from custom_components.brewhub.config_flow import BrewHubFlow
from homeassistant.core import HomeAssistant
from homeassistant.components import frontend
from homeassistant.auth.const import GROUP_ID_ADMIN, GROUP_ID_USER, GROUP_ID_READ_ONLY
from homeassistant.helpers import device_registry as dr, entity_registry as er
from custom_components.brewhub import async_setup_entry, request, empty


async def run(path):
    hass = HomeAssistant(path)
    hass.config_entries = config_entries.ConfigEntries(hass,{})
    flow = BrewHubFlow()
    flow.hass = hass
    flow.context = {"source":"user"}
    flow.handler = "brewhub"
    form = await flow.async_step_user()
    payload = ConfigManagerFlowIndexView(hass.config_entries.flow)._prepare_result_json(form)
    assert payload["handler"]=="brewhub" and payload["step_id"]=="user" and payload["data_schema"]==[]
    assert (await flow.async_step_user({}))["type"]=="create_entry"
    hass.data[frontend.DATA_EXTRA_MODULE_URL] = set()
    hass.auth = await auth.auth_manager_from_config(hass, [], [])
    admin, normal, viewer = [
        await hass.auth.async_create_user(role, group_ids=[role])
        for role in [GROUP_ID_ADMIN, GROUP_ID_USER, GROUP_ID_READ_ONLY]
    ]
    assert admin.is_admin and not normal.is_admin and not viewer.is_admin
    entity = "sensor.jura_status"
    hass.states.async_set(entity, "coffee_ready")
    hass.states.async_set("button.jura_brew_coffee", "unknown")
    await async_setup_entry(hass, None)
    assert "brewhub/library" in hass.data["websocket_api"]
    assert hass.data[frontend.DATA_EXTRA_MODULE_URL]

    async def call(user, **kw):
        return await request(hass, hass.data["brewhub"], user, {"entity":entity, **kw})

    async def denied(user, **kw):
        try:
            await call(user, **kw)
        except PermissionError:
            return
        raise AssertionError("Expected permission denial")

    original = await call(normal)
    rows = empty()
    rows["people"] = ["Anna","Sławek"]
    rows["queue"].append(dict(name="Coffee", person="Anna", product="coffee", uid="aa",
                              volume=120, capacity=200, custom=False, values={}, created=1))
    first = await call(admin, revision="0", data=rows)
    assert (await call(normal, revision=original["revision"], data=empty()))["conflict"]
    view = await call(viewer)
    assert view["readonly"] and view["data"] == rows
    await denied(viewer, revision=view["revision"], data=empty())
    await denied(viewer, revision=view["revision"], reserve="coffee")
    normal_view = await call(normal)
    assert normal_view["data"] == rows
    rev = normal_view["revision"]
    await denied(normal, revision=rev, admin=True)
    lease = await call(normal, revision=rev, reserve="coffee")
    assert (await call(admin, revision=first["revision"], reserve="coffee"))["conflict"]
    saved = await call(normal, revision=rev, release=lease["lease"], data=empty())
    assert saved["data"] == empty()
    assert (await call(admin))["data"] == empty()
    cups = dict(empty(), hiddenPresets=["travel"], cups=[
        dict(name="Poranna", ml=275, icon="glass", hidden=True)])
    cups["history"] = [dict(rows["queue"][0],capacity=275,cup=dict(
        name="Poranna",ml=275,icon="glass",photo="data:image/jpeg;base64,/9j/AA=="))]
    cups["people"] = ["Anna","Sławek"]
    cups["confirmQueueCup"] = True
    cups["recipes"] = [dict(rows["queue"][0], name="Cappuccino", symbol="☕", uid="bb")]
    await call(normal, revision=saved["revision"], data=cups)
    assert (await call(viewer))["data"] == cups
    await call(admin, revision=(await call(admin))["revision"], admin=True)
    stored = await hass.data["brewhub"]["store"].async_load()
    assert stored["machines"][entity]["data"] == cups
    await denied(normal)
    assert (await hass.data["brewhub"]["store"].async_load())["admin"]
    await hass.async_block_till_done()
    print("HA Core: admin, user, read-only, storage, permissions, concurrency OK")


with tempfile.TemporaryDirectory() as path:
    asyncio.run(run(path))
