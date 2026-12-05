# Fosholink · frontend mockup

**Static mockup only. No backend, database, or AI code until Dec 11, 12:00 PM, per rulebook §5.3.**

Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies, no network calls (apart from Google Fonts), no storage. Refreshing the page resets it. All data in `src/data/seed.js` is invented.

## Run

Open `index.html`, or run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## Files

| Path | What it holds |
|---|---|
| `src/styles/tokens.css` | Every colour, size, space, radius and timing. Nothing else defines a value. |
| `src/styles/base.css` | Reset, page shell, phone frame, judge strip |
| `src/styles/components.css` | App bar, bilingual pair, verdict chip, cards, buttons, fields, switch, progress, sheet, toast |
| `src/styles/screens.css` | Layout for the six screens |
| `src/components/` | Helpers (dates, Bangla digits, demo matcher), icons, app bar, verdict chip, screen picker |
| `src/screens/` | One file per screen, each returning its markup and wiring its interactions |
| `src/main.js` | Hash router with a short enter transition |

## Screens and routes

| # | Screen | Route |
|---|---|---|
| 1 | Plot list | `#/plots` |
| 2 | Visit log | `#/log?plot=P-014` (any plot id) |
| 3 | Confirmation | `#/confirm?plot=P-014&src=voice` · `src=typed` · `src=none` · `src=notfound` |
| 4 | Lot verdict | `#/lot/L-0390` (any lot id) |
| 5 | Exporter lot list | `#/exporter` · `#/exporter?v=hold` |
| 6 | Refusal | `#/refusal` |

## Honest limits

- The microphone is simulated: tapping it plays an animation and fills in a fixed sentence.
- The product match is a keyword lookup on two invented products, only to show where the real result appears.
- “Save”, “Share lot record” and “Photo of the packet” show what would happen; nothing is stored or sent.
