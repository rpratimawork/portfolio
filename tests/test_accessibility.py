import pytest
from axe_playwright_python.sync_playwright import Axe


@pytest.mark.parametrize("width", [375, 1280], ids=["mobile", "desktop"])
def test_no_accessibility_violations(page, width):
    page.set_viewport_size({"width": width, "height": 720})
    page.goto("./")
    page.get_by_role("heading", level=1).wait_for()

    results = Axe().run(page)

    assert results.violations_count == 0, results.generate_report()
