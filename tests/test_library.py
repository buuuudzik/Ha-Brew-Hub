import importlib.util
import pathlib
import unittest

path = pathlib.Path(__file__).resolve().parents[1] / "brew_hub/custom_components/brewhub/library.py"
spec = importlib.util.spec_from_file_location("library", path)
lib = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lib)


class Library(unittest.TestCase):
    def test_cup_confirmation(self):
        data = dict(lib.empty(), confirmQueueCup=True)
        self.assertTrue(lib.visible(lib.validate(data), lambda _: True)["confirmQueueCup"])
        with self.assertRaises(ValueError):
            lib.validate(dict(data, confirmQueueCup="false"))

    def test_people(self):
        data = lib.empty()
        data.pop("people")
        data["favorites"] = [dict(name="Coffee", person="Anne", product="coffee", uid="aa",
                                  volume=120, capacity=200, custom=False, values={}, created=1)]
        saved = lib.validate(data)
        self.assertEqual(saved["people"], ["Anne"])
        self.assertEqual(lib.visible(saved, lambda _: False)["people"], [])
        saved["people"].extend([" anne ", "Sławek"])
        saved["favorites"] = []
        self.assertEqual(lib.validate(saved)["people"], ["Anne", "Sławek"])
        for bad in ["name", [""], [123], ["a"*81]]:
            with self.assertRaises(ValueError):
                lib.validate({**saved,"people":bad})

    def test_cups(self):
        data = lib.empty()
        cup = {"name":"Latte", "ml":320, "icon":"latte"}
        data["cups"].append(cup)
        lib.validate(data)
        for key, value in [("ml", -1), ("photo", "https://example.org/a"), ("name", "")]:
            with self.assertRaises(ValueError):
                lib.validate({**data, "cups":[{**cup,key:value}]})

    def test_cup_snapshot(self):
        cup = dict(name="Poranna",ml=275,icon="mug",photo="data:image/jpeg;base64,/9j/AA==")
        order = dict(name="Coffee",product="coffee",uid="aa",volume=240,capacity=275,
                     custom=False,values={},created=1,cup=cup)
        result = lib.validate(dict(lib.empty(),history=[order]))
        self.assertEqual(result["history"][0]["cup"], cup)
        for invalid in [dict(cup,ml=300), dict(cup,photo="https://example.org/cup"), {"nested":cup}]:
            with self.assertRaises(ValueError):
                lib.validate(dict(lib.empty(),history=[dict(order,cup=invalid)]))

    def test_visibility(self):
        old = lib.empty()
        old["cups"] = [dict(name="Home",ml=275,icon="glass")]
        updated = {**old, "hiddenPresets":["espresso","travel"],
                   "cups":[dict(old["cups"][0],hidden=True)]}
        merged = lib.merge(old,old,updated,lambda _: True)
        self.assertEqual(lib.visible(merged, lambda _: False), updated)
        for bad in [dict(updated,hiddenPresets=["no"]),dict(updated,hiddenPresets="glass"),
                    dict(updated,cups=[dict(old["cups"][0],hidden=1)])]:
            with self.assertRaises(ValueError):
                lib.validate(bad)

    def test_restricted(self):
        first = dict(name="Coffee", person="Anne", product="coffee", uid="aa",
                     volume=120, capacity=200, custom=False, values={}, created=1)
        second = dict(first, uid="bb", product="espresso")
        data = {**lib.empty(), "queue":[first,second]}
        def allowed(p):
            return p == "coffee"
        view = lib.visible(data, allowed)
        self.assertEqual(view["queue"], [first])
        self.assertEqual(lib.merge(data, view, lib.empty(), allowed)["queue"], [second])
        with self.assertRaises(PermissionError):
            lib.merge(data, view, data, allowed)
        with self.assertRaises(ValueError):
            lib.validate({**data, "queue":[first,first]})
