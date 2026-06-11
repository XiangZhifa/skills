# `L.CRS` (abstract)

Base for coordinate reference systems.

**Methods**:
- `latLngToPoint(<LatLng> latlng, <Number> zoom) → Point` — geo → pixel for given zoom.
- `pointToLatLng(<Point> point, <Number> zoom) → LatLng` — inverse.
- `project(<LatLng> latlng) → Point` — geo → CRS units (e.g. meters).
- `unproject(<Point> point) → LatLng` — CRS units → geo.
- `scale(<Number> zoom) → Number` — scale factor (e.g. `256 * 2^zoom` for Mercator).
- `zoom(<Number> scale) → Number` — inverse of `scale`.
- `getProjectedBounds(<Number> zoom) → Bounds` — projected bounds for zoom.
- `distance(<LatLng> latlng1, <LatLng> latlng2) → Number`
- `wrapLatLng(<LatLng> latlng) → LatLng`
- `wrapLatLngBounds(<LatLngBounds> bounds) → LatLngBounds`

**Properties**:
- `code: String` — standard CRS code (e.g. `'EPSG:3857'`).
- `wrapLng: Number[]` — default: `[-180, 180]`. Longitude wrap range.
- `wrapLat: Number[]` — like `wrapLng`, for latitude. `undefined` = no wrap.
- `infinite: Boolean` — unbounded coordinate space.

**Defined CRSs** (in `L.CRS`):
- `L.CRS.Base` — base object for defining CRSs.
- `L.CRS.Earth` — base for global CRSs; `distance()` returns meters. Cannot be used directly.
- `L.CRS.EPSG3395` — Elliptical Mercator.
- `L.CRS.EPSG3857` — Spherical Mercator. **Default CRS for maps.**
- `L.CRS.EPSG4326` — Equirectangular. For lat/lon input.
- `L.CRS.Simple` — maps lon/lat to x/y directly. Useful for game maps.

Note: `L.CRS` is not a `L.Class` subclass.
