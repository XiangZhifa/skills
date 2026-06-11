# `L.BlanketOverlay` (abstract — do not use directly)

A single HTML element covering the entire map. Used by `Renderer`. Extends `Layer`.

**Options**:
- `padding: Number` — default: `0.1`. Clip padding (relative).
- `continuous: Boolean` — default: `false`. Update during pan/zoom.

**Subclass interface** (must implement):
- `_initContainer()` — set `this._container` to the HTML element.
- `_destroyContainer()` — destroy `this._container`.
- `_resizeContainer() → Point` — resize, return new CSS-pixel size.
- `_onZoomEnd(<PointerEvent> ev?)` — (optional) runs on `zoomend`.
- `_onViewReset(<PointerEvent> ev?)` — (optional) runs on `viewreset`.
- `_onSettled()` — runs when map state settles (or on any change if `continuous: true`).

---

> **See also**: [`L.Layer.md`](L.Layer.md)
