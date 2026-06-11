# `L.CircleMarker(latlng, options?) → CircleMarker instance`

A circle of fixed size with radius in **CSS pixels**. Extends `Path`.

**Options** (inherits from Path):
- `radius: Number` — default: `10`. Radius in CSS pixels.

**Methods**:
- `toGeoJSON(<Number|false> precision?) → Object` — GeoJSON `Point`.
- `setLatLng(<LatLng> latLng) → this`
- `getLatLng() → LatLng`
- `setRadius(<Number> radius) → this` — in CSS pixels.
- `getRadius() → Number` — in CSS pixels.

**Events**:
- `move` (`Event`) — marker moved (via `setLatLng`). Args: `oldLatLng`, `latlng`.

---

> **See also**: [`L.Path.md`](L.Path.md) for inherited options/methods.
