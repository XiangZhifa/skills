# `L.DomUtil` (namespace)

**Static functions**:
- `L.DomUtil.get(<String|HTMLElement> id) → HTMLElement`
- `L.DomUtil.create(<String> tagName, <String> className?, <HTMLElement> container?) → HTMLElement`
- `L.DomUtil.toFront(<HTMLElement> el)` — last child.
- `L.DomUtil.toBack(<HTMLElement> el)` — first child.
- `L.DomUtil.setTransform(<HTMLElement> el, <Point> offset, <Number> scale?)` — CSS 3D translate.
- `L.DomUtil.setPosition(<HTMLElement> el, <Point> position)` — set CSS position.
- `L.DomUtil.getPosition(<HTMLElement> el) → Point`
- `L.DomUtil.disableTextSelection()` — document-wide.
- `L.DomUtil.enableTextSelection()` — undo.
- `L.DomUtil.disableImageDrag()` — disable `dragstart` on images.
- `L.DomUtil.enableImageDrag()`
- `L.DomUtil.preventOutline(<HTMLElement> el)` — hide focus outline.
- `L.DomUtil.restoreOutline()` — undo.
- `L.DomUtil.getSizedParentNode(<HTMLElement> el) → HTMLElement` — closest sized parent.
- `L.DomUtil.getScale(<HTMLElement> el) → Object` — `{x, y, boundingClientRect}`.
