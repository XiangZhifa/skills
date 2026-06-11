# `L.Circle(latlng, options?) → Circle instance`

A circle with radius in **meters**. Extends `CircleMarker`.

> It's an approximation and diverges from a real circle near the poles (projection distortion).

**Options** (inherits from CircleMarker):
- `radius: Number` — default: `10` (inherited). Radius in **meters**.

**Methods** (inherits from CircleMarker):
- `setRadius(<Number> radius) → this` — in meters.
- `getRadius() → Number` — in meters.
- `getBounds() → LatLngBounds`

---

> **See also**: [`L.CircleMarker.md`](L.CircleMarker.md), [`L.Path.md`](L.Path.md)
