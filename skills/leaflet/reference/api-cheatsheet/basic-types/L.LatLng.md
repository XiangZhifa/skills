# `L.LatLng(latitude, longitude, altitude?)` / `L.LatLng([lat, lng, alt?])` / `L.LatLng({lat, lng, alt?})`

Represents a geographical point. **Not** a `Class` subclass — cannot be inherited from.

Accepts:
- Two or three numbers
- An array `[lat, lng]` or `[lat, lng, alt]`
- An object `{lat, lng}` (or `{lat, lon}`) or `{lat, lng, alt}`

**Methods**:
- `equals(<LatLng> otherLatLng, <Number> maxMargin?) → Boolean`
- `toString(<Number> precision?) → String`
- `distanceTo(<LatLng> otherLatLng) → Number` — meters, Haversine formula.
- `wrap() → LatLng` — wrap longitude to [-180, 180].
- `toBounds(<Number> sizeInMeters) → LatLngBounds`
- `clone() → LatLng`

**Static functions**:
- `L.LatLng.validate(<Number> lat, <Number> lng, <Number> alt?) → Boolean`
- `L.LatLng.validate(<Array> coords) → Boolean`
- `L.LatLng.validate(<Object> coords) → Boolean`

**Properties**:
- `lat: Number` — latitude in degrees.
- `lng: Number` — longitude in degrees.
- `alt: Number` — altitude in meters (optional).
