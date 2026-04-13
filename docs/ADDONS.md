# Addon Specifications

## AutoTier (`AutoTier.js`)

**Purpose**
- Shows a draggable overlay with calculated item tier from weighted stats.

**Inputs and hooks**
- `onShowItemTooltip`
- `onHideItemTooltip`

**Behavior**
- Merges explicit and implicit stats.
- Scores item against per-class weighting map.
- Displays tier value and contributing stats.
- Supports optional RGB header/body animation.

**Assumptions**
- Tooltip event payload includes `stats`, `implicitStats`, and `slot` when applicable.

**Customization points**
- decimal precision
- RGB toggles and delays
- tier box dimensions and defaults
- stat weights and max values

---

## TierHighlighter (`TierHighlighter.js`)

**Purpose**
- Highlights inventory items that meet a tier or damage threshold.

**Inputs and hooks**
- Inventory UI polling (`.uiInventory .grid .item`)

**Behavior**
- Merges explicit + implicit stats.
- Calculates tier score.
- Applies tint and optional RGB border animation when threshold is met.

**Assumptions**
- Inventory item DOM entries expose `.data('item')`.
- Spell damage roll shape is available for caster items.

**Customization points**
- tier threshold
- damage threshold
- RGB wave controls and colors
- stat config weights

---

## DecoyTimer (`DecoyTimer.js`)

**Purpose**
- Tracks active Decoy durations in a draggable queue.

**Inputs and hooks**
- `onGetItems`
- `onGetObject`

**Behavior**
- Detects Nyxaliss' Nock in inventory.
- Reads decoy duration (ticks) from item effects.
- Starts and updates timers for spawned `Decoy` objects.
- Hides queue if required item is not present.

**Assumptions**
- Item effect path includes `effects[0].rolls.castSpell.duration`.
- Decoy objects provide unique `id` (or fallback ID generated).

**Customization points**
- ticks-per-second conversion
- queue styling and position
- update interval frequency

---

## RGB Pathing (`RGB_Pathing.js`)

**Purpose**
- Animates player path color through RGB spectrum.

**Inputs and hooks**
- `onGetPlayer`

**Behavior**
- Starts interval loop to update `player.pather.pathColor` and alpha.
- Uses sine-wave phase offsets for smooth rainbow transitions.

**Assumptions**
- `player.pather` exists and remains mutable.

**Customization points**
- animation delay
- wave frequency
- amplitude
- path alpha
