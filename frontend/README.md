# Fosholink · Round 1 static mockup

**Static mockup only. No backend, database, or AI code until Dec 11, 12:00 PM, per rulebook §5.3.**

Fosholink lets a field agent log each pesticide spray from the packet, checks it against the Department of Agricultural Extension (DAE) registered list, and gives the exporter a verdict for every lot: Hold, Test or Clear. This repository is the Round 1 frontend mockup for Aethermind 2026 (Agritech). It shows the core flow in six screens and nothing more.

## What is in this mockup

| # | Screen | Who uses it | Route |
|---|---|---|---|
| 1 | Plot list | Field agent (Bangla first) | `#/plots` |
| 2 | Visit log: speak or type the packet name, or mark "nothing sprayed" | Field agent | `#/log` |
| 3 | Confirmation: transcript, product, waiting period, resolved date | Field agent | `#/confirm`, `#/confirm?state=notfound` |
| 4 | Lot verdict with every reason and its source | Exporter (English first) | `#/lot/L-0390` |
| 5 | Exporter lot list, grouped by Hold · Test · Clear | Exporter | `#/exporter` |
| 6 | Refusal: a made-up brand is not on the list, so the lot can never be Clear | Both | `#/refusal` |

A row of numbered links above the phone frame jumps to any screen. The suggested 60-second path is 1 → 2 (tap the microphone) → 3 → Save, then 5 → tap a lot → 4, then 6.

## What this mockup does not do

- **No microphone, no speech recognition, no language model.** Tapping the record button plays an animation and fills in a fixed sentence from the seed file.
- **No matcher.** The suggestion under the text field is a plain substring check against two invented products in `src/data/seed.js`. It exists only to show where the real result will appear.
- **No network calls, no storage.** There is no `fetch`, no API, no `localStorage`, no cookies. Refreshing the page resets everything. "Save" only moves to the next screen.
- **The offline pill is static.** It always says offline, because the mockup has no network to lose.

## Seeded data

All data is invented and hardcoded in `src/data/seed.js`. Every farmer, plot, lot, brand name, company and registration number is made up for the mockup. No real brand appears in this repository, so none needs checking against the DAE list on file. The demo brands are labelled "demo" wherever they appear, and every screen carries an "Invented data" note.

## Design

### References from Mobbin (searched through the Mobbin MCP, iOS screens)

1. **Voice entry with a transcript preview:** Apple Notes (new recording: a large central record button with a waveform), ABY Journal (waveform above a live transcript) and 5 Minute Journal (voice and transcribed text shown together). Used for screen 2: one large central button, a waveform under it, and the transcript landing in an editable field.
2. **Status list:** talabat (order rows with a small tinted status label at the right), Shopify (status pills and filter segments above the list) and DoorDash (rows grouped under headers). Used for screens 4 and 5: the word-plus-dot chip at the right of each row, a three-part segmented control, and grouping by verdict.
3. **Low-connectivity indicator:** AllTrails (a thin "Offline mode" strip that stays at the top), Particle News (a small pill at the top) and Alta (an inline offline banner). Used for the small, always-visible offline pill in the top bar.

Mobbin returned no Bangla or Bangladeshi interface. The closest pattern found was Arc Search's language list, which shows each name in its own script with the English name underneath. Every screen here uses the same pairing: Bangla on top for the agent, English on top for the exporter.

### Design system

- **Type:** Tiro Bangla for headings and Hind Siliguri for body text. Both cover Bangla and Latin. Four sizes only: 28, 20, 16 and 13 px.
- **Colour:** four roles. Paper `#F5F1E8`, ink `#1E2925`, one accent `#2D5A4F`, and one status role. The status role splits into the three verdict tones the verdict chips need: Hold `#A4402E`, Test `#94650F`, Clear `#2F6B3E`. Tints are the same colours at low opacity. There are no gradients, shadows, blur or 3D icons.
- **Grid:** 360 px wide, 20 px side margins, 8 px spacing step. There are no other breakpoints.
- **Icons:** drawn as inline SVG with a 1.5 px stroke. No icon library.
- **Wording:** no screen uses "safe" or any certification language. Clear always comes with "not a lab result".

## Project structure

```
frontend/
  index.html            loads the fonts, styles and scripts in order
  src/
    data/seed.js        all invented data
    components/         icons, top bar, verdict chip, screen switcher, helpers
    screens/            one file per screen (1–6)
    styles/             tokens.css, base.css, screens.css
    assets/             empty: no images are used
    main.js             hash router
  README.md
  LICENSE
```

It uses plain HTML, CSS and JavaScript, with no framework, no build step and no dependencies. The page weighs under 50 KB before fonts.

## Run it locally

Open `index.html` in a browser. It also works from a local server: `python3 -m http.server` inside `frontend/`, then open http://localhost:8000.

## Deploy

**Netlify:** go to app.netlify.com, choose *Add new site → Import an existing project*, pick this GitHub repository, set the base directory to `frontend`, leave the build command empty and set the publish directory to `frontend`, then deploy. On Netlify Drop, you can instead drag the `frontend` folder onto app.netlify.com/drop.

**Vercel:** import the repository, set the root directory to `frontend`, set the framework preset to "Other" and leave the build command empty.

Both give a public URL in under a minute.

## AI tools used to build this mockup

- **Claude (Anthropic), through claude.ai:** generated the code, the seeded data and this README from the team's brief.
- **Mobbin MCP, used through Claude:** searched design references. It returns existing app screenshots and generates nothing.

No AI model runs inside the mockup.

## Licence

MIT. See `LICENSE`.
