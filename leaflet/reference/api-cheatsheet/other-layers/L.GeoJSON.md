# `L.GeoJSON(geojson?, options?) → GeoJSON instance`

Represents a GeoJSON object or array. Parses and displays GeoJSON. Extends `FeatureGroup`.

**Options**:
- `pointToLayer: Function` — default: spawns a `Marker`. Signature: `function(geoJsonPoint, latlng) → Layer`.
- `style: Function` — default: `{}`. Signature: `function(geoJsonFeature) → Path options`.
- `onEachFeature: Function` — default: noop. Signature: `function(feature, layer)`.
- `filter: Function` — default: include all. Signature: `function(geoJsonFeature) → Boolean`.
- `coordsToLatLng: Function` — default: `GeoJSON.coordsToLatLng`.
- `markersInheritOptions: Boolean` — default: `false`. Whether default `Marker`s for `Point` inherit from group options.

**Methods**:
- `addData(<Object> data) → this` — add a GeoJSON object.
- `resetStyle(<Layer> layer?) → this` — reset vector style to original.
- `setStyle(<Function> style) → this` — set new style function.

**Static functions**:
- `L.GeoJSON.geometryToLayer(<Object> featureData, <GeoJSON options> options?) → Layer`
- `L.GeoJSON.coordsToLatLng(<Array> coords) → LatLng` — `[lng, lat]` or `[lng, lat, alt]`.
- `L.GeoJSON.coordsToLatLngs(<Array> coords, <Number> levelsDeep?, <Function> coordsToLatLng?) → Array` — multi-dim.
- `L.GeoJSON.latLngToCoords(<LatLng> latlng, <Number|false> precision?) → Array`
- `L.GeoJSON.latLngsToCoords(<Array> latlngs, <Number> levelsDeep?, <Boolean> close?, <Number|false> precision?) → Array`
- `L.GeoJSON.getFeature(<Layer> layer, <Object> newGeometry) → Object` — returns GeoJSON geometries/features.
- `L.GeoJSON.asFeature(<Object> geojson) → Object` — normalize to Feature.

---

> **See also**: [`L.FeatureGroup.md`](L.FeatureGroup.md), [`L.LayerGroup.md`](L.LayerGroup.md)
