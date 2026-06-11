# Coordinate Reference Systems — Choosing the right CRS

| CRS                       | Use when                                                   | Projection          |
|---------------------------|------------------------------------------------------------|---------------------|
| `L.CRS.EPSG3857` (default) | Web maps (Google, OSM, Mapbox, etc.)                       | Spherical Mercator  |
| `L.CRS.EPSG4326`          | Geo data with lat/lon; WMS layers expecting WGS84           | Equirectangular     |
| `L.CRS.EPSG3395`          | Legacy commercial providers                                | Elliptical Mercator |
| `L.CRS.Simple`            | Flat maps (game worlds, indoor maps, image overlays)       | Identity (x=lon, y=lat) |

### Distance units
- `EPSG3857` / `EPSG3395`: meters
- `EPSG4326`: degrees
- `Simple`: arbitrary (treated as pixels by default)

### Common WMS pattern
```js
const wms = L.tileLayer.wms('https://example.com/wms?', {
  layers: 'layer_name',
  format: 'image/png',
  transparent: true,
  crs: L.CRS.EPSG4326, // explicit
});
```
