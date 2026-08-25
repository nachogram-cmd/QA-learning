# QA Portfolio: UI + API Automation with Playwright

A small automation suite built to practice and demonstrate core QA engineering skills:
test design, Page Object Model, API testing, and CI integration.

## Stack
- **Playwright + TypeScript**
- **UI target:** [saucedemo.com](https://www.saucedemo.com) (Sauce Labs' public demo store)
- **API target:** [reqres.in](https://reqres.in) (public mock REST API)

## What this demonstrates
- **Page Object Model** (`/pages`) — separates test logic from page structure so tests
  stay readable and locators aren't duplicated across files.
- **Positive + negative test design** — each suite covers the happy path plus edge cases
  (locked accounts, wrong passwords, empty fields, nonexistent resources, missing params).
- **API testing** — status codes, response schema, pagination behavior, and CRUD operations,
  independent of the UI.
- **Data-driven assertions** — e.g. verifying sort order by comparing rendered prices against
  a sorted copy of the same array, rather than hardcoding expected values.
- **CI pipeline** (`.github/workflows/playwright.yml`) — tests run automatically on every push/PR,
  with an HTML report uploaded as an artifact on failure.

## Running locally
```bash
npm install
npx playwright install
npm test              # run everything
npm run test:ui       # UI suite only
npm run test:api      # API suite only
npm run test:headed   # watch the browser
npm run report        # open the HTML report
```

## Test plan (short version)
| Area | Scenarios covered | Not yet covered (next steps) |
|---|---|---|
| Login | valid login, locked user, wrong password, empty fields | rate limiting, SSO |
| Cart | add item, badge count, item persists to cart page | remove item, cart across sessions |
| Sorting | price low→high | name A→Z, price high→low, name Z→A |
| Users API | GET, POST, PUT, DELETE, 404, pagination | auth token flows, rate limits |

## Why this structure
This mirrors how a real QA/SDET codebase is organized: reusable page objects, suites grouped
by feature, a config that separates UI and API projects, and CI that gates merges on green tests.
The goal isn't to test a huge surface area — it's to show the *practices* (structure, negative
cases, CI, documentation) that a hiring manager would look for in a working codebase.
