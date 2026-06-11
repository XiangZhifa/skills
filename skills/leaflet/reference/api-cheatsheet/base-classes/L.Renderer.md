# `L.Renderer` (abstract — do not use directly)

Base for `SVG` and `Canvas`. Implicit layer group for all `Paths`. Extends `BlanketOverlay`.

**Events**:
- `update` (`Event`) — renderer updates bounds/center/zoom.

> The `continuous` option inherited from `BlanketOverlay` **cannot** be `true` for renderers.

---

> **See also**: [`L.BlanketOverlay.md`](L.BlanketOverlay.md), [`../vector-layers/L.SVG.md`](../vector-layers/L.SVG.md), [`../vector-layers/L.Canvas.md`](../vector-layers/L.Canvas.md)
