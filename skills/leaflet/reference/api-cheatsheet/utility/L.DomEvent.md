# `L.DomEvent` (namespace)

**Static functions**:
- `L.DomEvent.on(<HTMLElement> el, <String> types, <Function> fn, <Object> context?) → this` — space-separated types allowed.
- `L.DomEvent.on(<HTMLElement> el, <Object> eventMap, <Object> context?) → this`
- `L.DomEvent.off(<HTMLElement> el, <String> types, <Function> fn, <Object> context?) → this`
- `L.DomEvent.off(<HTMLElement> el, <Object> eventMap, <Object> context?) → this`
- `L.DomEvent.off(<HTMLElement> el, <String> types) → this` — remove all of given type.
- `L.DomEvent.off(<HTMLElement> el) → this` — remove all.
- `L.DomEvent.stopPropagation(<DOMEvent> ev) → this` — use as listener.
- `L.DomEvent.disableScrollPropagation(<HTMLElement> el) → this` — stops `wheel` events.
- `L.DomEvent.disableClickPropagation(<HTMLElement> el) → this` — stops `dblclick`/`contextmenu`/`pointerdown`.
- `L.DomEvent.preventDefault(<DOMEvent> ev) → this`
- `L.DomEvent.stop(<DOMEvent> ev) → this` — `stopPropagation` + `preventDefault`.
- `L.DomEvent.getPropagationPath(<DOMEvent> ev) → Array` — array of `HTMLElement`s.
- `L.DomEvent.getPointerPosition(<DOMEvent> ev, <HTMLElement> container?) → Point`
- `L.DomEvent.getWheelPxFactor() → Number`
- `L.DomEvent.getWheelDelta(<DOMEvent> ev) → Number` — normalized wheel delta (negative = scroll down).

**Pointer detection**:
- `L.DomEvent.enablePointerDetection(<HTMLElement> el)` — enable pointer tracking.
- `L.DomEvent.disablePointerDetection(<HTMLElement> el)`
- `L.DomEvent.getPointers() → PointerEvent[]` — active pointers.
- `L.DomEvent.cleanupPointers()` — clear pointer state.
