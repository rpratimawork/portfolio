import pytest


@pytest.fixture
def home(page):
    page.goto("./")
    return page
