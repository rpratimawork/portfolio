import re

import pytest
from playwright.sync_api import expect


@pytest.mark.parametrize(
    "link_name, section",
    [
        ("About", "about"),
        ("Projects", "projects"),
        ("Contact", "contact"),
        ("View my work", "projects"),
    ],
)
def test_link_scrolls_to_section(home, link_name, section):
    home.get_by_role("link", name=link_name).click()

    expect(home).to_have_url(re.compile(f"#{section}$"))
    expect(home.locator(f"#{section} h2")).to_be_in_viewport()
