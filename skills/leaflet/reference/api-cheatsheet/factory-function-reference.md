# Appendix: Factory Function Quick-Reference

Leaflet exposes lowercase convenience factories that wrap `new L.Xxx(...)`. The factory and class produce equivalent instances; the factory returns the instance directly (no `new` needed).

| Factory                          | Class                         | Returns              |
|----------------------------------|-------------------------------|----------------------|
| `L.map(id, options?)`            | `L.Map`                       | `Map`                |
| `L.tileLayer(url, options?)`     | `L.TileLayer`                 | `TileLayer`          |
| `L.tileLayer.wms(url, options)`  | `L.TileLayer.WMS`             | `TileLayer` (WMS)    |
| `L.imageOverlay(url, bounds, options?)` | `L.ImageOverlay`     | `ImageOverlay`       |
| `L.videoOverlay(video, bounds, options?)` | `L.VideoOverlay` | `VideoOverlay`       |
| `L.svgOverlay(svg, bounds, options?)` | `L.SVGOverlay`          | `SVGOverlay`         |
| `L.marker(latlng, options?)`     | `L.Marker`                    | `Marker`             |
| `L.popup(options?, source?)`     | `L.Popup`                     | `Popup`              |
| `L.popup(latlng, options?)`      | `L.Popup`                     | `Popup`              |
| `L.tooltip(options?, source?)`   | `L.Tooltip`                   | `Tooltip`            |
| `L.tooltip(latlng, options?)`    | `L.Tooltip`                   | `Tooltip`            |
| `L.polyline(latlngs, options?)`  | `L.Polyline`                  | `Polyline`           |
| `L.polygon(latlngs, options?)`   | `L.Polygon`                   | `Polygon`            |
| `L.rectangle(bounds, options?)`  | `L.Rectangle`                 | `Rectangle`          |
| `L.circle(latlng, options?)`     | `L.Circle`                    | `Circle`             |
| `L.circleMarker(latlng, options?)` | `L.CircleMarker`           | `CircleMarker`       |
| `L.svg(options?)`               | `L.SVG`                       | `SVG` (renderer)     |
| `L.canvas(options?)`            | `L.Canvas`                    | `Canvas` (renderer)  |
| `L.layerGroup(layers?, options?)` | `L.LayerGroup`              | `LayerGroup`         |
| `L.featureGroup(layers?, options?)` | `L.FeatureGroup`          | `FeatureGroup`       |
| `L.geoJSON(geojson?, options?)` | `L.GeoJSON`                   | `GeoJSON`            |
| `L.gridLayer(options?)`         | `L.GridLayer`                 | `GridLayer`          |
| `L.icon(options)`               | `L.Icon`                      | `Icon`               |
| `L.divIcon(options)`            | `L.DivIcon`                   | `DivIcon`            |
| `L.latLng(lat, lng, alt?)`      | `L.LatLng`                    | `LatLng`             |
| `L.latLngBounds(c1, c2)`        | `L.LatLngBounds`              | `LatLngBounds`       |
| `L.latLngBounds(latlngs)`       | `L.LatLngBounds`              | `LatLngBounds`       |
| `L.point(x, y, round?)`         | `L.Point`                     | `Point`              |
| `L.bounds(c1, c2)`              | `L.Bounds`                    | `Bounds`             |
| `L.bounds(points)`              | `L.Bounds`                    | `Bounds`             |
| `L.transformation(a,b,c,d)`     | `L.Transformation`           | `Transformation`     |
| `L.draggable(el, handle?, preventOutline?, options?)` | `L.Draggable` | `Draggable` |
| `L.posAnimation()`              | `L.PosAnimation`              | `PosAnimation`       |
| `L.control.zoom(options?)`     | `L.Control.Zoom`              | `ZoomControl`        |
| `L.control.attribution(options?)` | `L.Control.Attribution`    | `AttributionControl` |
| `L.control.layers(base?, overlays?, options?)` | `L.Control.Layers` | `LayersControl` |
| `L.control.scale(options?)`     | `L.Control.Scale`             | `ScaleControl`       |
| `L.control(options)`            | `L.Control`                   | `Control`            |

**Convenience normalizers** (take array/object/string and return canonical class):
- `L.latLng(input)` — returns `LatLng` from any input form.
- `L.latLngBounds(input)` — returns `LatLngBounds` from array or two corners.
- `L.point(input)` — returns `Point` from array, object, or numbers.
- `L.bounds(input)` — returns `Bounds` from array or two corners.
