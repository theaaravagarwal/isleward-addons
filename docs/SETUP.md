# Setup Guide

## Prerequisites

- A modern browser (Chrome/Firefox/Edge).
- A userscript manager (e.g., Tampermonkey, Violentmonkey, Greasemonkey).

## Install an addon

1. Open this repository and choose an addon file (e.g., `AutoTier.js`).
2. Copy the full file contents.
3. In your userscript manager, create a new script.
4. Replace boilerplate content with the addon code.
5. Save and enable.
6. Load Isleward on:
   - `https://play.isleward.com/*`, or
   - `https://ptr.isleward.com/*`

## Configure an addon

Each addon includes constants near the top of the file. Typical changes include:

- highlight thresholds,
- RGB speed/opacity,
- overlay defaults.

After edits, save and reload the game tab.

## Validate install

- Open browser devtools console.
- Confirm no syntax/runtime errors from userscript manager.
- Trigger addon behavior:
  - hover item tooltip (`AutoTier`),
  - open inventory (`TierHighlighter`),
  - summon decoy (`DecoyTimer`),
  - move with path enabled (`RGB Pathing`).

## Troubleshooting

- Ensure userscript is enabled for the correct URL.
- If behavior breaks after a game update, inspect selectors/events in addon source.
- Disable other conflicting userscripts while debugging.
