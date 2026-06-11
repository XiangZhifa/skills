# `L.LineUtil` (namespace)

**Static functions**:
- `L.LineUtil.simplify(<Point[]> points, <Number> tolerance) → Point[]` — Ramer–Douglas–Peucker.
- `L.LineUtil.pointToSegmentDistance(<Point> p, <Point> p1, <Point> p2) → Number`
- `L.LineUtil.closestPointOnSegment(<Point> p, <Point> p1, <Point> p2) → Number` — closest point from `p` on segment.
- `L.LineUtil.clipSegment(<Point> a, <Point> b, <Bounds> bounds, <Boolean> useLastCode?, <Boolean> round?) → Point[]|Boolean` — Cohen–Sutherland.
- `L.LineUtil.isFlat(<LatLng[]> latlngs) → Boolean` — true if not nested.
- `L.LineUtil.polylineCenter(<LatLng[]> latlngs, <CRS> crs) → LatLng` — centroid.
