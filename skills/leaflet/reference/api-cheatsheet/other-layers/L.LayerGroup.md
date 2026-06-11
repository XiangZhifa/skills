# `L.LayerGroup(layers?, options?) → LayerGroup instance`

Groups several layers and handles them as one. Extends `Layer`.

**Methods**:
- `toGeoJSON(<Number|false> precision?) → Object` — GeoJSON `FeatureCollection`/`GeometryCollection`/`MultiPoint`.
- `addLayer(<Layer> layer) → this`
- `removeLayer(<Layer> layer) → this`
- `removeLayer(<Number> id) → this` — by internal ID.
- `hasLayer(<Layer> layer) → Boolean`
- `hasLayer(<Number> id) → Boolean`
- `clearLayers() → this`
- `eachLayer(<Function> fn, <Object> context?) → this`
- `getLayer(<Number> id) → Layer`
- `getLayers() → Layer[]`
- `setZIndex(<Number> zIndex) → this`
- `getLayerId(<Layer> layer) → Number`

---

> **See also**: [`L.FeatureGroup.md`](L.FeatureGroup.md), [`../base-classes/L.Layer.md`](../base-classes/L.Layer.md)
