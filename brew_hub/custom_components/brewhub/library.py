"""Validate shared snapshots before committing them to HA storage."""
import math
import re

LISTS = ("queue", "favorites", "history", "recipes", "cups")
FIELDS = {"strength", "temperature", "milk_s", "milk_foam_s", "water_ml", "bypass_ml", "grinder_ratio"}


def empty():
    return {key: [] for key in (*LISTS, "people")}


def number(n):
    return type(n) in (float, int) and 0 <= n <= 100000 and math.isfinite(n)


def with_people(data):
    """Preserve standalone profiles and import legacy drink labels."""
    names = {}
    for name in data.get("people", []):
        names.setdefault(name.strip().lower(), name.strip())
    for key in LISTS[:-1]:
        for row in data.get(key, []):
            name = row.get("person", "").strip()
            if name:
                names.setdefault(name.lower(), name)
    if len(names) > 500:
        raise ValueError
    return {**data, "people": list(names.values())}


def validate_photo(photo):
    if not isinstance(photo, str) or len(photo) > 24000 or (
        photo and not re.fullmatch(r"data:image/jpeg;base64,/9j/[A-Za-z0-9+/]+=*", photo)
    ):
        raise ValueError


def validate_cup(cup):
    if (not isinstance(cup, dict) or set(cup) - {"name", "photo", "ml", "icon", "hidden"}
            or not isinstance(cup.get("name"), str) or not cup["name"].strip() or len(cup["name"]) > 40
            or type(cup.get("hidden", False)) != bool
            or type(cup.get("ml")) != int or not 1 <= cup["ml"] <= 10000
            or cup.get("icon") not in ("espresso","mug","glass","latte","travel")):
        raise ValueError
    validate_photo(cup.get("photo", ""))


def validate(data):
    if isinstance(data, dict) and "recipes" not in data:
        data = {**data, "recipes": []}
    if not isinstance(data, dict) or (set(data) - {"hiddenPresets", "people", "confirmQueueCup"}) != set(LISTS):
        raise ValueError
    if not isinstance(data.get("confirmQueueCup", False), bool):
        raise ValueError
    people = data.get("people", [])
    if not isinstance(people, list) or len(people) > 500 or any(
        not isinstance(name, str) or not name.strip() or len(name) > 80 for name in people
    ):
        raise ValueError
    hidden = data.get("hiddenPresets", [])
    if (not isinstance(hidden, list) or len(hidden) > 105
            or any(not isinstance(item, str) or len(item) > 150 or not (
                item in ("espresso","glass","mug","latte","travel") or item.startswith("config:")
            ) for item in hidden)):
        raise ValueError
    for key in LISTS:
        rows = data[key]
        seen = set()
        if not isinstance(rows, list) or len(rows) > 100:
            raise ValueError
        for row in rows:
            if not isinstance(row, dict):
                raise ValueError
            name, photo = row.get("name"), row.get("photo", "")
            if not isinstance(name, str) or not name.strip() or len(name) > 100:
                raise ValueError
            validate_photo(photo)
            if key == "cups":
                validate_cup(row)
                continue
            if row.get("cup") is not None:
                validate_cup(row["cup"])
                if row["cup"]["ml"] != row.get("capacity"):
                    raise ValueError
            if set(row) - {"name","photo","uid","product","values","volume","capacity","created","custom","person","symbol","cup"}:
                raise ValueError
            if not isinstance(row.get("symbol",""),str) or len(row.get("symbol","")) > 12:
                raise ValueError
            if not isinstance(row.get("person",""), str) or len(row.get("person","")) > 80:
                raise ValueError
            if not re.fullmatch("[a-z0-9_]{1,100}", row["product"]) or not re.fullmatch("[a-z0-9-]{1,64}", row["uid"]):
                raise ValueError
            if row["uid"] in seen or type(row["custom"]) != bool:
                raise ValueError
            seen.add(row["uid"])
            if not isinstance(row["values"],dict) or set(row["values"]) - FIELDS or not all(map(number,row["values"].values())):
                raise ValueError
            if not number(row["capacity"]) or (row["volume"] is not None and not number(row["volume"])):
                raise ValueError
            if type(row["created"]) != int or not 0 <= row["created"] <= 8640000000000000:
                raise ValueError
    return with_people(data)


def visible(data, allowed):
    result = {**data, **{key: [row for row in data[key] if allowed(row["product"])]
                         for key in LISTS[:-1]}}
    # Do not expose names associated only with inaccessible products.
    hidden = {r.get("person", "").strip().lower() for k in LISTS[:-1]
              for r in data[k] if not allowed(r["product"])}
    result["people"] = [name for name in data.get("people", []) if name.lower() not in hidden]
    return with_people(result)


def merge(rows, filtered, updated, control):
    """Keep inaccessible entries in place. Check only affected products."""
    result = dict(updated)
    private = [name for name in rows.get("people", []) if name not in filtered["people"]]
    result["people"] = [*updated.get("people", []), *private]
    for key in LISTS[:-1]:
        old = {r["uid"]: r for r in filtered[key]}
        new = {r["uid"]: r for r in updated[key]}
        for uid in old.keys() | new.keys():
            if old.get(uid) != new.get(uid):
                for group in (old,new):
                    if uid in group and not control(group[uid]["product"]):
                        raise PermissionError
        before = [uid for uid in old if uid in new]
        after = [uid for uid in new if uid in old]
        for a,b in zip(before, after):
            if a != b and not (control(old[a]["product"]) and control(old[b]["product"])):
                raise PermissionError
        pending = iter(updated[key])
        merged = []
        for row in rows[key]:
            if row["uid"] not in old:
                merged.append(row)
            elif item := next(pending, None):
                merged.append(item)
        merged.extend(pending)
        result[key] = merged
    return validate(result)
