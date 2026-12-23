"""BrewHub shared data. Brewing stays in the signed-in HA session."""
import asyncio
from functools import lru_cache
from time import monotonic
from uuid import uuid4

import voluptuous as vol
from homeassistant.auth.permissions.const import POLICY_CONTROL, POLICY_READ
from homeassistant.components import frontend, websocket_api
from homeassistant.helpers.storage import Store
from .library import merge, empty, validate, visible, with_people

DOMAIN = "brewhub"
VERSION = "0.1.5"


async def async_setup_entry(hass, entry):
    if DOMAIN not in hass.data:
        store = Store(hass, 1, DOMAIN)
        hass.data[DOMAIN] = {
            "store": store, "lock": asyncio.Lock(), "leases": {},
            "data": await store.async_load() or {"admin": False, "machines": {}},
        }
        websocket_api.async_register_command(hass, library)
        frontend.add_extra_js_url(hass, "/local/brewhub/card.js?v=" + VERSION)
    return True


@websocket_api.websocket_command({
    vol.Required("type"): "brewhub/library",
    vol.Required("entity"): vol.Match(r"^sensor\.[a-z0-9_]+_status$"),
    vol.Optional("revision"): str,
    vol.Optional("data"): dict,
    vol.Optional("admin"): bool,
    vol.Optional("reserve"): str,
    vol.Optional("release"): str,
})
@websocket_api.async_response
async def library(hass, connection, msg):
    runtime = hass.data[DOMAIN]
    async with runtime["lock"]:
        try:
            result = await request(hass, runtime, connection.user, msg)
        except PermissionError:
            return connection.send_error(msg["id"], "denied", "BrewHub access denied")
        except (ValueError, KeyError, TypeError, OverflowError):
            return connection.send_error(msg["id"], "invalid", "Invalid BrewHub data")
        connection.send_result(msg["id"], result)


async def request(hass, runtime, user, msg):
    entity = msg["entity"]
    data = runtime["data"]
    if data["admin"] and not user.is_admin:
        raise PermissionError
    check = user.permissions.check_entity
    if not hass.states.get(entity) or not check(entity, POLICY_READ):
        raise PermissionError
    prefix = "button." + entity[7:-6] + "brew_"

    @lru_cache(None)
    def readable(product):
        return user.is_admin or check(prefix + product, POLICY_READ)

    def control(product):
        return (readable(product) and hass.states.get(prefix + product) is not None
                and check(prefix + product, POLICY_CONTROL))

    current = data["machines"].get(entity, {"revision": "0", "data": empty()})
    rows = with_people({"recipes": [], **current["data"]})
    filtered = visible(rows, readable)
    def view_revision(version, view):
        if user.is_admin:
            return version
        return version + "." + str(hash(tuple(r["uid"] for k in ("queue","history","favorites","recipes") for r in view[k])))
    revision = view_revision(current["revision"], filtered)
    leases = runtime["leases"]
    token, until = leases.get(entity, ("", 0))
    if until <= monotonic():
        token = ""
    if token and msg.get("release") == token:
        leases.pop(entity, None)
        token = ""
    result = {"version": VERSION, "revision": revision, "busy": bool(token)}
    if user.is_admin:
        result["admin"] = data["admin"]
    if any(k in msg for k in ("data", "reserve", "admin")):
        if token or msg.get("revision") != revision:
            return {**result, "conflict": True}
        if "admin" in msg and not user.is_admin:
            raise PermissionError
        if "reserve" in msg:
            if not control(msg["reserve"]):
                raise PermissionError
            result["lease"] = uuid4().hex
            leases[entity] = (result["lease"], monotonic() + 60)
            return result
        updated = validate(msg.get("data", rows))
        if not user.is_admin:
            if not check(entity, POLICY_CONTROL):
                raise PermissionError
            updated = merge(rows, filtered, updated, control)
        version = uuid4().hex
        machines = {**data["machines"], entity: {"revision": version, "data": updated}}
        next_data = {"admin": msg.get("admin", data["admin"]), "machines": machines}
        await runtime["store"].async_save(next_data)
        runtime["data"] = next_data
        filtered = visible(updated, readable)
        result["revision"] = view_revision(version, filtered)
    result["readonly"] = not user.is_admin and not check(entity, POLICY_CONTROL)
    if result["revision"] != msg.get("revision"):
        result["data"] = filtered
    return result
