import importlib

import pytest

import studioapps.common


@pytest.mark.parametrize("name", ["settings", "mail", "auth", "customers", "hub"])
def test_modules_import(name: str) -> None:
    assert importlib.import_module(f"studioapps.{name}").__doc__


def test_version() -> None:
    assert studioapps.common.__version__ == "0.4.1"


def test_studioapps_is_a_namespace() -> None:
    import studioapps

    assert getattr(studioapps, "__file__", None) is None, "studioapps must stay a namespace package"
