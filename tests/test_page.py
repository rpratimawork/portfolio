from playwright.sync_api import expect


def test_page_shows_title_and_heading(home):
    expect(home).to_have_title("Pratima Rijal | Portfolio")
    expect(home.get_by_role("heading", level=1)).to_contain_text("Pratima Rijal")


def test_page_loads_without_errors(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on(
        "console",
        lambda msg: errors.append(msg.text) if msg.type == "error" else None,
    )
    page.on(
        "response",
        lambda res: errors.append(f"{res.status} {res.url}") if res.status >= 400 else None,
    )

    page.goto("./", wait_until="networkidle")

    assert errors == []
