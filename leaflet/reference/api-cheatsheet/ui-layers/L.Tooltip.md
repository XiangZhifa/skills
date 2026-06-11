# `L.Tooltip(options?, source?) → Tooltip instance` / `L.Tooltip(latlng, options?) → Tooltip instance`

Used to display small texts on top of map layers. Extends `DivOverlay`.

**Options** (inherits from `DivOverlay`):
- `pane: String` — default: `'tooltipPane'`.
- `offset: Point` — default: `Point(0, 0)`. Optional position offset.
- `direction: String` — default: `'auto'`. `right|left|top|bottom|center|auto`.
- `permanent: Boolean` — default: `false`. Always visible (no pointerover trigger).
- `sticky: Boolean` — default: `false`. Follow pointer instead of feature center.
- `opacity: Number` — default: `0.9`. Container opacity.
- `interactive: Boolean` — default: `false`.
- `className: String` — default: `''`.
- `content: String|HTMLElement|Function` — default: `''`.

---

> **See also**: [`L.DivOverlay.md`](L.DivOverlay.md) for inherited options/events/methods.
