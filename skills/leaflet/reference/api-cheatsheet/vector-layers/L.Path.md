# `L.Path` (abstract)

An abstract class with options shared between vector overlays. **Do not use directly**. Extends `InteractiveLayer`.

**Options**:
- `stroke: Boolean` — default: `true`. Draw stroke.
- `color: String` — default: `'#3388ff'`. Stroke color.
- `weight: Number` — default: `3`. Stroke width in pixels.
- `opacity: Number` — default: `1.0`. Stroke opacity.
- `lineCap: String` — default: `'round'`. Stroke line cap.
- `lineJoin: String` — default: `'round'`. Stroke line join.
- `dashArray: String` — default: `null`. Stroke dash pattern.
- `dashOffset: String` — default: `null`. Stroke dash offset.
- `fill: Boolean` — default: `depends`. Fill path.
- `fillColor: String` — default: `*` (defaults to `color`).
- `fillOpacity: Number` — default: `0.2`. Fill opacity.
- `fillRule: String` — default: `'evenodd'`. SVG `fill-rule`.
- `bubblingPointerEvents: Boolean` — default: `true`.
- `renderer: Renderer` — default: `''` (auto). Specific renderer instance.
- `className: String` — default: `null`. Custom class (SVG only).
- (inherits from InteractiveLayer)

**Methods** (inherited by all Path subclasses):
- `redraw() → this`
- `setStyle(<Path options> style) → this` — change stroke/fill/etc.
- `bringToFront() → this`
- `bringToBack() → this`

**Static functions** (called on the class, not instances):
- `Path.create(<String> name) → SVGElement` — creates SVG element by tag name.
- `Path.pointsToPath(<Point[]> rings, <Boolean> closed) → String` — generates SVG path string from rings.

---

> **See also**: [`../base-classes/L.InteractiveLayer.md`](../base-classes/L.InteractiveLayer.md), [`../base-classes/L.Layer.md`](../base-classes/L.Layer.md)
