import re

import pytest
from playwright.sync_api import expect


@pytest.mark.parametrize(
    "link_name, section",
    [
        ("About", "about"),
        ("Experience", "experience"),
        ("Projects", "projects"),
        ("Contact", "contact"),
        ("View my work", "projects"),
    ],
)
def test_link_scrolls_to_section(home, link_name, section):
    home.get_by_role("link", name=link_name).click()

    expect(home).to_have_url(re.compile(f"#{section}$"))
    expect(home.locator(f"#{section} h2")).to_be_in_viewport()


@pytest.mark.parametrize("width", [320, 1280])
def test_header_does_not_cover_section_headings(page, width):
    page.emulate_media(reduced_motion="reduce")  # jump instead of smooth scrolling
    page.set_viewport_size({"width": width, "height": 640})
    page.goto("./")

    for name in ("About", "Experience", "Projects", "Contact"):
        page.get_by_role("link", name=name).click()
        heading = page.locator(f"#{name.lower()} h2")
        expect(heading).to_be_in_viewport()
        header = page.get_by_role("banner").bounding_box()
        assert heading.bounding_box()["y"] >= header["y"] + header["height"], name
