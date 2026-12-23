import importlib.util
import pathlib
import unittest

path = pathlib.Path(__file__).resolve().parents[1] / "brew_hub/custom_components/brewhub/library.py"
spec = importlib.util.spec_from_file_location("library", path)
lib = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lib)


class Library(unittest.TestCase):
    def test_cups(self):
        data = lib.empty()
        cup = {"name":"Latte", "ml":320, "icon":"latte"}
        data["cups"].append(cup)
        lib.validate(data)
        for key, value in [("ml", -1), ("photo", "https://example.org/a"), ("name", "")]:
            with self.assertRaises(ValueError):
                lib.validate({**data, "cups":[{**cup,key:value}]})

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
