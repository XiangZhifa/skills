# `L.ImageOverlay(imageUrl, bounds, options?) → ImageOverlay instance`

Loads and displays a single image over specific bounds. Extends `Layer`.

**Options**:
- `opacity: Number` — default: `1.0`.
- `alt: String` — default: `''`. Alt attribute for image.
- `interactive: Boolean` — default: `false`. Emit pointer events.
- `crossOrigin: Boolean|String` — default: `false`.
- `errorOverlayUrl: String` — default: `''`. Fallback image URL.
- `zIndex: Number` — default: `1`.
- `className: String` — default: `''`.
- `decoding: String` — default: `'auto'`. HTML `decoding` attribute (e.g. `'sync'` to fix flicker).
- `pane: String` — default: `'overlayPane'`.
- `attribution: String` — default: `null`.

**Events**:
- `load` (`Event`) — image loaded.
- `error` (`Event`) — image failed to load.

**Methods**:
- `setOpacity(<Number> opacity) → this`
- `bringToFront() → this`
- `bringToBack() → this`
- `setUrl(<String> url) → this`
- `setBounds(<LatLngBounds> bounds) → this`
- `setZIndex(<Number> value) → this`
- `getBounds() → LatLngBounds`
- `getElement() → HTMLImageElement`
- `getCenter() → LatLng`

---

> **See also**: [`../base-classes/L.Layer.md`](../base-classes/L.Layer.md) for inherited methods.
