# Cinnamon BD — দারুচিনি Guide

Offline, bilingual (EN/বাংলা) field guide to daruchini in Bangladesh: which cinnamon is actually in your kitchen, how much is sensible, and how to keep it fragrant. Factory run #703 (2026-12-21).

**Live:** https://fahad3235.github.io/cinnamon-bd/ · **Repo:** https://github.com/fahad3235/cinnamon-bd

## Problem

Most Bangladeshi bazaar "daruchini" is cassia, not true Ceylon cinnamon — they differ in bark, taste and, importantly, coumarin content. Health claims (especially blood sugar) are repeated without that distinction. This app separates the types honestly, helps identify a stick, and puts daily intake against EFSA's coumarin budget.

## Features

- **Guide** — 8 source-labelled fact cards (import dependence, Ceylon vs cassia, coumarin, blood-sugar evidence, tejpata the leaf cousin) plus 6 storage/freshness cards and an "Honest numbers" panel.
- **Types** — 5 entries (Ceylon *Cinnamomum verum*, cassia, Saigon, Korintje, tejpata *C. tamala*) with EN/BN/scientific search and group filter.
- **Identify** — 9-clue checker (thickness, layers, crumble vs splinter, taste, colour, leaf) ranking all 5 types with scores.
- **Tools** — coumarin budget checker (body weight + g/day + type vs EFSA TDI 0.1 mg/kg/day, labelled typical content ranges) and a stick→grams/teaspoon kitchen converter, both with validation.
- **Log** — personal spice log in `localStorage` with validation (future dates rejected), JSON export/import.
- **Quiz** — 8 bilingual questions with instant feedback and score.
- EN/বাংলা toggle persisted; Bangla digits in BN mode; fully offline, zero network requests.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Pure logic in `js/core.js` (shared by browser and Node tests), UI in `js/app.js`.

## Prerequisites

Any modern browser. Node.js only for running tests.

## Install / run

```bash
git clone https://github.com/fahad3235/cinnamon-bd.git
cd cinnamon-bd
# open index.html in a browser, or:
python3 -m http.server 8000
```

## Environment

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # 38 unit checks
node tests/smoke.mjs      # 36 headless-Chromium checks (1280px + 390px)
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site; GitHub Pages from `main` root. Any static host works.

## Limitations

- Import-share figures are market-report estimates (IndexBox 2026), not official statistics — labelled as such in-app.
- Coumarin contents vary by batch and origin; the checker uses labelled typical ranges and is **not medical advice**.
- Cinnamon is presented as a spice, not a diabetes treatment; evidence is small and inconsistent (2023 umbrella review).
- No prices, contact numbers or exact locations anywhere.

## Status

PUBLISHED_AND_VERIFIED — see ledger run #703. Facts checked 2026-12-21.
