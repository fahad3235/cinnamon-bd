# Test results — cinnamon-bd (run #703, 2026-12-21)

- Unit: `node tests/run-tests.js` → **38/38 passed** (data bilingual completeness, identify ranking incl. error paths, coumarin checker incl. verdicts/validation, converter, search, log validation incl. future-date rejection).
- Smoke: `node tests/smoke.mjs` → **36/36 passed** (headless Chromium via CDP, 1280px + 390px: tabs, cards, BN search, filter, identify, tools incl. rejection, log add/persist, quiz, BN toggle, 0 page errors, 0 network requests, no horizontal overflow).
