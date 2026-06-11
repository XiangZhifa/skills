# `L.Projection` (abstract)

Defines coordinate projection methods.

**Methods**:
- `project(<LatLng> latlng) → Point` — geographic → 2D point.
- `unproject(<Point> point) → LatLng` — inverse.

**Properties**:
- `bounds: Bounds` — valid projection bounds (in CRS units).

**Defined projections** (in `L.Projection`):
- `L.Projection.LonLat` — Equirectangular (used by EPSG:4326 and Simple CRS).
- `L.Projection.Mercator` — Elliptical Mercator (used by EPSG:3395).
- `L.Projection.SphericalMercator` — Spherical Mercator (used by EPSG:3857).

Note: `L.Projection` is not a `L.Class` subclass — can't instantiate or inherit from it.
