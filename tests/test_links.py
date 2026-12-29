import re
from urllib.parse import urljoin


def test_every_link_leads_somewhere(home):
    broken = []

    for link in home.get_by_role("link").all():
        href = link.get_attribute("href")
        if href.startswith("#"):
            target = href[1:]
            ok = bool(target) and home.locator(f"[id='{target}']").count() == 1
        elif href.startswith("mailto:"):
            ok = re.fullmatch(r"mailto:[^@\s]+@[^@\s]+\.[^@\s]+", href) is not None
        else:
            ok = home.request.get(urljoin(home.url, href)).ok

        if not ok:
            broken.append(f"{link.inner_text()!r} -> {href!r}")

    assert broken == []
