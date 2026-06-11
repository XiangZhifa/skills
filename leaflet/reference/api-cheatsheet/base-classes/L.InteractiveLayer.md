# `L.InteractiveLayer` (abstract)

Layers that emit pointer events. Use the event handling methods on the layer. Extends `Layer`.

**Options** (inherits from `Layer`):
- `interactive: Boolean` — default: `true`. Emit pointer events.
- `bubblingPointerEvents: Boolean` — default: `true`. Bubble events to map.

**Events** (pointer events):
- `click` (`PointerEvent`) — user clicks/taps.
- `dblclick` (`PointerEvent`) — double click.
- `pointerdown`, `pointerup`, `pointerover`, `pointerout` (`PointerEvent`)
- `contextmenu` (`PointerEvent`) — right-click or long press.

---

> **See also**: [`L.Layer.md`](L.Layer.md)
