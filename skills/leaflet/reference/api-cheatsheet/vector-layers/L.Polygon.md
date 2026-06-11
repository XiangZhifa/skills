# `L.Polygon(latlngs, options?) → Polygon instance`

A class for drawing polygon overlays. Extends `Polyline`.

> Note: don't repeat the first point at the end — Leaflet closes it automatically.

**Methods**:
- `toGeoJSON(<Number|false> precision?) → Object` — GeoJSON `Polygon`/`MultiPolygon`.
- `getCenter() → LatLng` — centroid.

---

> **See also**: [`L.Polyline.md`](L.Polyline.md), [`L.Path.md`](L.Path.md)
