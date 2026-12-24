# Agent Deploy Steroid

![Agent Deploy Steroid hero](assets/hero.svg)

**Forecast the production bill and the missing safeguards before you ship the agent.**

> Proof: traffic × tokens × model prices with sensitivity analysis, a readiness score, checklist, .env template and config output.
> **Try it: open `index.html`, enter expected traffic, read the monthly forecast.**

Free forever · No account · No build step · No tracking · Your data never leaves your browser.

## Problem → Result → Try

- **Problem:** Agent demos ship to production without a cost model, a secrets plan, rate limits or monitoring — and the first surprise is usually the bill or an outage.
- **Result:** enter traffic, token sizes and prices to get a monthly cost forecast with sensitivity analysis, work through a weighted readiness checklist that flags critical blockers, and export a deployment plan and .env template.
- **Try it:** open `index.html`, click **Try the sample**, then replace it with your own data. Everything recalculates locally.

## Quick start

1. Download or clone this repository.
2. Open `index.html` in any modern browser — double-clicking the file is enough.
3. Use the sample, edit the inputs, and export your work for backup.
4. **Import** restores an exported file. State auto-saves to `localStorage` on this device only.

Optional local server: `python3 -m http.server 8000` → http://localhost:8000

## Features

- **Cost engine**: per-request, daily and monthly cost from traffic × tokens × model prices, plus fixed infra
- **Sensitivity analysis**: what +50% traffic or +50% output tokens does to the bill
- **Weighted readiness checklist** across Security, Reliability, Observability, Cost and Compliance — critical items block a “ready” verdict
- **Config validation** (missing model, negative prices, zero traffic…) and risk flags
- **Generated artefacts**: `.env.example` template (placeholders only, never real secrets) and a Markdown deployment plan
- Sample production config, JSON import/export, auto-save to localStorage

## Honest limits

Prices are whatever you type in — this app ships no price database and cannot know your provider's current rates, discounts or taxes, so verify them on the provider's official pricing page. Readiness is a planning heuristic, not a security audit or compliance certification.

## Privacy

No network calls, no CDN, no analytics. Import/export files are created and read locally in your browser. Clear the app's data with its **Reset** button or by clearing site data.

## Tests

```bash
node tests/test.js
```

The tests extract the exact engine script embedded in `index.html` and run assertions against it — what is tested is what ships.
