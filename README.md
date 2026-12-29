# Portfolio

Personal portfolio page, built with React + Vite.

## Getting started

```
npm install
npm run dev
```

Build for production with `npm run build`.

Edit `src/App.jsx` to update your bio, skills, projects and contact info.

## Tests

UI tests written with pytest and Playwright live in `tests/`:

| File | Checks |
|---|---|
| `test_page.py` | Title and heading, no console or HTTP errors |
| `test_navigation.py` | Nav links and buttons scroll to the right section, and the header doesn't cover headings |
| `test_links.py` | No dead or placeholder links |
| `test_layout.py` | No sideways scrolling on mobile, tablet and desktop |
| `test_accessibility.py` | No axe-core violations |

One-time setup (Windows PowerShell):

```
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-test.txt
.\.venv\Scripts\python.exe -m playwright install chromium
```

Run the tests:

```
.\.venv\Scripts\python.exe -m pytest
```

By default the tests run against the live site. To test a local copy, run `npm run dev` and add `--base-url http://localhost:5173/portfolio/`. Add `--headed` to watch the browser.

## Deployment

Every push is built and tested by GitHub Actions. Pushes to `main` are published to https://rpratimawork.github.io/portfolio/ only if all tests pass. The test report is attached to each workflow run as the `test-report` artifact.

One-time setup: in the GitHub repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
