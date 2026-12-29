import pytest
from playwright.sync_api import expect

VIEWPORTS = {
    "small-mobile": {"width": 320, "height": 568},
    "mobile": {"width": 375, "height": 667},
    "tablet": {"width": 768, "height": 1024},
    "desktop": {"width": 1280, "height": 720},
}


@pytest.mark.parametrize("viewport", VIEWPORTS.values(), ids=VIEWPORTS.keys())
def test_layout_fits_screen(page, viewport):
    page.set_viewport_size(viewport)
    page.goto("./")

    for name in ("About", "Experience", "Projects", "Contact"):
        expect(page.get_by_role("link", name=name)).to_be_in_viewport(ratio=1)

    overflow = page.evaluate(
        "document.documentElement.scrollWidth - document.documentElement.clientWidth"
    )
    assert overflow <= 0, f"page scrolls sideways by {overflow}px"
