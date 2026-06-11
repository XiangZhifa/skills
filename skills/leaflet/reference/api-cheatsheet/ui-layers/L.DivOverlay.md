# `L.DivOverlay` (abstract — do not instantiate)

Base class for `Popup` and `Tooltip`. Inherit from it for custom overlays.

**Options**:
- `interactive: Boolean` — default: `false`. Listen to pointer events.
- `offset: Point` — default: `Point(0, 0)`. Overlay position offset.
- `className: String` — default: `''`. Custom CSS class.
- `pane: String` — default: `undefined`. Map pane.
- `content: String|HTMLElement|Function` — default: `''`. HTML content (see security note). Function receives source layer.

**Events**:
- `contentupdate` (`Event`) — content was updated.

**Methods** (all returning `this`):
- `openOn(<Map> map) → this` — adds overlay to map (replacing any existing).
- `close() → this`
- `toggle(<Layer> layer?) → this`
- `getLatLng() → LatLng`
- `setLatLng(<LatLng> latlng) → this`
- `getContent() → String|HTMLElement|Function`
- `setContent(<String|HTMLElement|Function> htmlContent) → this`
- `getElement() → HTMLElement`
- `update() → null` — re-layout, re-position.
- `isOpen() → Boolean`
- `bringToFront() → this`
- `bringToBack() → this`

---

> **See also**: [`L.Popup.md`](L.Popup.md), [`L.Tooltip.md`](L.Tooltip.md)
