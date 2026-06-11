# `L.Point(x, y, round?)` / `L.Point([x, y])` / `L.Point({x, y})`

Represents a point with `x` and `y` in pixels. Not a `Class` subclass.

**Methods**:
- `clone() → Point`
- `add(<Point> otherPoint) → Point`
- `subtract(<Point> otherPoint) → Point`
- `divideBy(<Number> num) → Point`
- `multiplyBy(<Number> num) → Point`
- `scaleBy(<Point> scale) → Point` — multiply each coord.
- `unscaleBy(<Point> scale) → Point` — divide each coord.
- `floor() → Point`
- `ceil() → Point`
- `distanceTo(<Point> otherPoint) → Number`
- `equals(<Point> otherPoint) → Boolean`
- `contains(<Point> otherPoint) → Boolean`
- `toString() → String`

**Static functions**:
- `L.Point.validate(<Number> x, <Number> y) → Boolean`
- `L.Point.validate(<Array> coords) → Boolean`
- `L.Point.validate(<Object> coords) → Boolean`

**Properties**:
- `x: Number`
- `y: Number`
