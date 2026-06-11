# `L.Polyline(latlngs, options?) → Polyline instance`

Class for drawing polyline overlays. Extends `Path`.

**Constructor**:
- `new L.Polyline(<LatLng[]> latlngs, <Polyline options> options?)`
- Pass nested arrays for MultiPolyline: `[[[lat,lng],[lat,lng]],[[lat,lng],...]]`.

**Options** (inherits from Path):
- `smoothFactor: Number` — default: `1.0`. How much to simplify polyline.
- `noClip: Boolean` — default: `false`. Disable polyline clipping.

**Methods**:
- `toGeoJSON(<Number|false> precision?) → Object` — GeoJSON `LineString`/`MultiLineString`.
- `getLatLngs() → LatLng[]` (or nested for multipolylines).
- `setLatLngs(<LatLng[]> latlngs) → this`
- `isEmpty() → Boolean`
- `closestLayerPoint(<Point> p) → Point`
- `getCenter() → LatLng` — centroid.
- `getBounds() → LatLngBounds`
- `addLatLng(<LatLng> latlng, <LatLng[]> latlngs?) → this` — append a point to a specific ring.

---

> **See also**: [`L.Path.md`](L.Path.md) for inherited options/methods.
