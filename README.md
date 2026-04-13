# isleward-addons

**Client-side JavaScript addon toolkit for Isleward focused on visibility, quality-of-life improvements, and lightweight gameplay UX enhancements.**

`isleward-addons` is a collection of shipped browser userscripts maintained as a practical product project, not a demo. Based on supplied project context, these addons are used by **500+ players**. This repository does **not** claim official affiliation with Isleward and does **not** claim telemetry-verified install analytics.

## Positioning

> **An addon toolkit for Isleward focused on gameplay visibility, quality-of-life improvements, and client-side enhancements, used by 500+ players (per project-maintainer supplied context).**

## Key highlights

- **Real users:** reported usage by **500+ players** (maintainer-supplied context).
- **Modular addons:** each file is a standalone userscript you can enable independently.
- **JavaScript-only:** no build chain required.
- **Client-side enhancement:** overlays and visual logic run in your browser session.

## What’s included

- **`AutoTier.js`**: Computes and displays a calculated tier score from explicit + implicit item stats in a draggable overlay.
- **`TierHighlighter.js`**: Highlights inventory items that meet configurable tier or spell-damage thresholds.
- **`DecoyTimer.js`**: Tracks active Decoy durations (when Nyxaliss' Nock is detected) in a draggable timer queue.
- **`RGB_Pathing.js`**: Applies animated rainbow path colors to the player path renderer.

See [docs/ADDONS.md](docs/ADDONS.md) for addon-level behavior and assumptions.

## Why this project exists

Isleward has rich mechanics, but repeated manual stat checks and timing calculations add friction. This project exists to reduce that friction with readable overlays and automation-lite helpers while keeping logic transparent and configurable.

## How it works

1. Each addon is a userscript with a `// ==UserScript==` header.
2. Addons defer initialization until `window.jQuery` is available.
3. Addons register with the in-game addon/event interface (`addons.register(...)`) or poll visible UI state when needed.
4. UI enhancements are rendered as DOM overlays or inventory tint/border elements.

Architecture details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Installation

See [docs/SETUP.md](docs/SETUP.md) for a full walkthrough.

Quick start:

1. Install a userscript manager (e.g., Tampermonkey).
2. Copy one addon file (for example `AutoTier.js`) into a new userscript.
3. Save and enable the script.
4. Open `https://play.isleward.com/` (or PTR) and verify behavior.

## Usage

- Use each addon independently.
- Configure constants at the top of each file (thresholds, visual style, timers, RGB settings).
- Reload the game tab after changes.

## Repository structure

```text
.
├── AutoTier.js
├── DecoyTimer.js
├── RGB_Pathing.js
├── TierHighlighter.js
├── docs/
│   ├── ADDONS.md
│   ├── ARCHITECTURE.md
│   ├── PORTFOLIO_POSITIONING.md
│   └── SETUP.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── .github/
    ├── ISSUE_TEMPLATE/
    │   ├── bug_report.md
    │   └── feature_request.md
    └── pull_request_template.md
```

## Configuration & customization

- **Scoring logic:** edit `STAT_CONFIG` and threshold constants.
- **Visual behavior:** update color, opacity, delay, and wave constants.
- **Overlay placement:** drag supported overlays; positions persist in `localStorage`.

## Safety, compatibility, and limitations

- Client-side only; no server-side modifications.
- Depends on Isleward client internals (event names and UI selectors). Game updates can break behavior.
- Designed for play/PTR URLs defined in userscript metadata.
- No official Isleward endorsement is implied.

## Roadmap

- Extract shared stat/tier helpers into a common snippet pattern.
- Add lightweight smoke checks for syntax and lint quality.
- Add screenshots/GIF demos in `docs/assets/`.
- Publish tagged release notes for future changes.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a PR.

## License

This repository is licensed under the MIT License. See [LICENSE](LICENSE).

## Built by a student developer

This project was built and iterated in a real user environment. The goal is practical utility: shipped improvements, clear code, and continuous refinement.
