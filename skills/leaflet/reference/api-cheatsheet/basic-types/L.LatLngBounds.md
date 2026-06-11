# `L.LatLngBounds(corner1, corner2)` / `L.LatLngBounds(latlngs)`

Represents a rectangular geographical area. Not a `Class` subclass.

**Methods**:
- `extend(<LatLng> latlng) → this`
- `extend(<LatLngBounds> otherBounds) → this`
- `pad(<Number> bufferRatio) → LatLngBounds` — 0.5 extends by 50%, negatives retract.
- `getCenter() → LatLng`
- `getSouthWest() → LatLng`
- `getNorthEast() → LatLng`
- `getNorthWest() → LatLng`
- `getSouthEast() → LatLng`
- `getWest() → Number`
- `getSouth() → Number`
- `getEast() → Number`
- `getNorth() → Number`
- `contains(<LatLngBounds> otherBounds) → Boolean`
- `contains(<LatLng> latlng) → Boolean`
- `intersects(<LatLngBounds> otherBounds) → Boolean`
- `overlaps(<LatLngBounds> otherBounds) → Boolean`
- `toBBoxString() → String` — `'sw_lng,sw_lat,ne_lng,ne_lat'`.
- `equals(<LatLngBounds> otherBounds, <Number> maxMargin?) → Boolean`
- `isValid() → Boolean`
