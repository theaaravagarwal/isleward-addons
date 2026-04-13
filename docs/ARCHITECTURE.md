# Architecture

## Addon model

Each addon is distributed as a standalone userscript file with:

- userscript metadata (`@name`, `@match`, `@version`, etc.),
- optional top-of-file configuration constants,
- deferred startup until dependencies are ready,
- registration into Isleward's runtime event model or UI polling loop.

## Lifecycle and initialization

Typical lifecycle:

1. Script loads in browser for matching Isleward URL.
2. `defer(...)` waits until `window.jQuery` exists.
3. Addon registers handlers (e.g., `onShowItemTooltip`, `onGetItems`, `onGetObject`) or starts UI checks.
4. Runtime logic updates overlays, highlights, or path visuals.

## Hook points into the game client

Current addons rely on client-side extension points and selectors such as:

- `addons.register({ init(events) { ... } })`
- event callbacks from `events.on(...)`
- inventory DOM selectors (`.uiInventory .grid .item`)
- player pathing object (`player.pather`)

Because these are game-client internals, they may change over time.

## Shared patterns

- **Combined-stat calculation:** explicit stats merged with implicit stats.
- **Tier-scoring maps:** weighted stat model (`STAT_CONFIG`) converted into class-tier estimate.
- **Overlay UI:** draggable fixed-position containers with persisted `localStorage` coordinates.
- **Animation loops:** `setInterval` for timer and RGB effects.

## Design principles

- Keep each addon independent and configurable.
- Prefer constants over magic numbers.
- Keep behavior transparent; avoid hidden automation.
- Use conservative fallbacks and defensive checks around optional game data.

## How to structure a new addon

Suggested skeleton:

1. Userscript header.
2. Metadata comment block (purpose, assumptions, customization points).
3. Config constants.
4. Utility helpers (defer, stat merge, safe guards).
5. Addon registration and event handlers.
6. Cleanup/interval management where appropriate.

Minimal pseudo-structure:

```js
// ==UserScript==
// ...metadata...
// ==/UserScript==

const CONFIG = { /* tunables */ };

function defer(method) { /* wait for jQuery */ }

defer(() => {
  addons.register({
    init(events) {
      events.on('eventName', this.handler.bind(this));
    },
    handler(payload) {
      // implement behavior
    }
  });
});
```
