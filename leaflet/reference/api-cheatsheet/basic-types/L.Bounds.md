# `L.Bounds(corner1, corner2)` / `L.Bounds(points)`

Represents a rectangular area in pixel coordinates. Not a `Class` subclass.

**Methods**:
- `extend(<Point> point) → this`
- `extend(<Bounds> otherBounds) → this`
- `getCenter(<Boolean> round?) → Point`
- `getBottomLeft() → Point`
- `getTopRight() → Point`
- `getTopLeft() → Point`
- `getBottomRight() → Point`
- `getSize() → Point`
- `contains(<Bounds> otherBounds) → Boolean`
- `contains(<Point> point) → Boolean`
- `intersects(<Bounds> otherBounds) → Boolean`
- `overlaps(<Bounds> otherBounds) → Boolean`
- `isValid() → Boolean`
- `pad(<Number> bufferRatio) → Bounds`
- `equals(<Bounds> otherBounds) → Boolean`

**Properties**:
- `min: Point` — top-left corner.
- `max: Point` — bottom-right corner.
