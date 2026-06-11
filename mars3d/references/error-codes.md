# Mars3D Error Codes and Troubleshooting Guide

This guide documents common errors encountered when working with the Mars3D API, organized by category. Each error includes diagnostic steps and fix examples from actual API documentation.

---

## 1. Map Initialization Errors

Errors that occur when creating or initializing a `mars3d.Map` instance.

### Error: Container Element Not Found

**Example Message**:
```
Map container element not found: "mapDiv"
```

**Cause**: The specified `id` does not match any existing DOM element, or the element has not been attached to the document yet when `new mars3d.Map()` is called.

**Steps to Diagnose**:
1. Verify the `div` element exists in the HTML with `id="mapDiv"`
2. Confirm the element is added to the DOM before calling the Map constructor
3. Check that the script loading the map runs after the DOM is ready

**Fix Code**:
```javascript
// Option 1: Ensure DOM is ready
document.addEventListener("DOMContentLoaded", function () {
    new mars3d.Map("mapDiv", {
        terrain: { provider: new Cesium.EllipsoidTerrainProvider() }
    })
})

// Option 2: Place script after the div element
// <div id="mapDiv"></div>
// <script src="mars3d.js"></script>
```

Reference: `Map.html` (map/Map.js 51)

---

### Error: Invalid Map ID Parameter

**Example Message**:
```
Invalid map id: must be string or Cesium.Viewer instance
```

**Cause**: The first parameter to `mars3d.Map` must be either a string (div container id) or an existing `Cesium.Viewer` instance.

**Steps to Diagnose**:
1. Check the type of the first parameter using `typeof`
2. Confirm you are not passing an object or number

**Fix Code**:
```javascript
// Correct: Pass container ID string
new mars3d.Map("mapDiv", options)

// Correct: Pass existing Cesium.Viewer
new mars3d.Map(cesiumViewer, options)

// Wrong: This will throw an error
new mars3d.Map({ container: "mapDiv" }, options)
```

Reference: `Map.html` (map/Map.js 51)

---

## 2. Layer Load Errors

Errors that occur when loading or creating layer instances.

### Error: URL Required But Not Provided

**Example Message**:
```
options.url is required for ArcGisLayer
```

**Cause**: The `url` property was not specified in the layer options, or was provided as `undefined` or `null`.

**Steps to Diagnose**:
1. Verify `options.url` is defined in the layer constructor
2. Check that the URL is correctly formatted (http:// or https://)
3. Confirm the service endpoint is accessible

**Fix Code**:
```javascript
// Correct: URL properly specified
new mars3d.layer.ArcGisLayer({
    url: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer"
})

// Wrong: Missing URL will fail
new mars3d.layer.ArcGisLayer({}) // throws error
```

Reference: `ArcGisLayer.html` (layer/tileLayer/ArcGisLayer.js 24)

---

### Error: GeoJSON Data Load Failure

**Example Message**:
```
Failed to load GeoJSON: network request failed
```

**Cause**: The GeoJSON file could not be fetched. Common causes include CORS issues, incorrect URL, or the server returning an error status.

**Steps to Diagnose**:
1. Open the URL directly in a browser to verify accessibility
2. Check browser console for CORS errors
3. Verify the Content-Type header is `application/json` or `application/geo+json`

**Fix Code**:
```javascript
// Option 1: Use correct CORS-enabled URL
new mars3d.layer.GeoJsonLayer({
    url: "https://example.com/data.geojson",
    cors: true // Enable if needed
})

// Option 2: Use callback to handle data directly
new mars3d.layer.GeoJsonLayer({
    data: myGeoJsonObject // Inline GeoJSON data
})

// Option 3: Use loadJSON for explicit control
const data = await fetch("https://example.com/data.geojson").then(r => r.json())
layer.loadJSON(data)
```

Reference: `GeoJsonLayer.html` (layer/graphicLayer/GeoJsonLayer.js 56)

---

### Error: 3D Tileset Load Timeout

**Example Message**:
```
I3S/Tileset load timeout after 30000ms
```

**Cause**: The 3D tileset or I3S layer took too long to load. This can happen with large datasets or slow network connections.

**Steps to Diagnose**:
1. Check network latency to the tileset server
2. Verify the tileset manifest (`.json`) is accessible
3. Consider reducing the initial load bounds

**Fix Code**:
```javascript
// Increase timeout for large tilesets
new mars3d.layer.TilesetLayer({
    url: "https://example.com/3dtiles/tileset.json",
    timeout: 60000 // 60 second timeout
})

// Limit initial loading bounds to speed up initial display
new mars3d.layer.TilesetLayer({
    url: "https://example.com/3dtiles/tileset.json",
    bounds: { west: 110, south: 30, east: 120, north: 40 }
})
```

Reference: `TilesetLayer.html` (layer/tileLayer/TilesetLayer.js)

---

## 3. Graphic Data Errors

Errors related to vector graphic creation and data manipulation.

### Error: Invalid Geometry Coordinates

**Example Message**:
```
Invalid polygon coordinates: at least 3 points required
```

**Cause**: The graphic was created with insufficient coordinate points. Polygons require at least 3 distinct points.

**Steps to Diagnose**:
1. Log the coordinates array to verify contents
2. Check for duplicate or null values in the coordinates
3. Ensure coordinates are in the correct format `[lng, lat, alt]`

**Fix Code**:
```javascript
// Correct: Polygon with 3+ points
new mars3d.graphic.PolygonEntity({
    positions: [
        [110, 30, 0],
        [111, 30, 0],
        [111, 31, 0]
    ],
    style: { color: "#00ff00" }
})

// Wrong: Only 2 points will fail
new mars3d.graphic.PolygonEntity({
    positions: [
        [110, 30, 0],
        [111, 30, 0]
    ]
})
```

Reference: `PolygonEntity.html` (graphic/entities/PolygonEntity.js)

---

### Error: Coordinate Array Mismatch

**Example Message**:
```
Position array length mismatch: expected 3, got 2
```

**Cause**: Coordinates provided without required altitude component, or malformed coordinate pairs.

**Steps to Diagnose**:
1. Verify each coordinate has 3 components: `[longitude, latitude, altitude]`
2. Check for empty arrays or `undefined` values
3. Use `LngLatArray` utility to normalize coordinate formats

**Fix Code**:
```javascript
// Correct: 3D coordinates with altitude
positions: [
    [110.0, 30.0, 100],  // with altitude
    [111.0, 30.0, 100],
    [111.0, 31.0, 100]
]

// Use utility to validate and convert
const validated = mars3d.LngLatArray(positions)
```

Reference: `LngLatArray.html` (util/LngLatArray.js)

---

## 4. Plugin Errors

Errors related to plugin initialization and configuration.

### Error: Plugin Dependency Not Loaded

**Example Message**:
```
EchartsLayer requires echarts plugin to be loaded first
```

**Cause**: The plugin-specific library (ECharts, MapV, etc.) was not loaded before creating the plugin layer.

**Steps to Diagnose**:
1. Check that the plugin JS library is included in the HTML before `mars3d.js`
2. Verify the plugin script tag has correct `src` path
3. Confirm the global echarts object exists

**Fix Code**:
```html
<!-- Correct: Plugin script before mars3d.js -->
<script src="path/to/echarts.min.js"></script>
<script src="path/to/mars3d.js"></script>
```

```javascript
// Check plugin availability before use
if (window.echarts) {
    new mars3d.layer.EchartsLayer({})
} else {
    console.error("ECharts plugin not loaded")
}
```

Reference: `EchartsLayer.html` (layer/tileLayer/EchartsLayer.js)

---

### Error: Plugin Configuration Invalid

**Example Message**:
```
WindLayer configuration error: missing wind size
```

**Cause**: Required plugin-specific configuration options were not provided.

**Steps to Diagnose**:
1. Review the plugin layer documentation for required options
2. Check that all mandatory fields are present in the options object
3. Validate the data format matches the plugin requirements

**Fix Code**:
```javascript
// Correct: All required WindLayer options provided
new mars3d.layer.WindLayer({
    size: 300,        // required: number of particles
    speed: 10,        // required: wind speed factor
    direction: 45     // degrees from north
})

// Verify data format for specific plugins
// MapVLayer requires specific data format
const mapvData = dataset.map(item => ({
    geometry: { type: "Point", coordinates: [item.lng, item.lat] },
    properties: { value: item.count }
}))
```

Reference: `WindLayer.html` (layer/tileLayer/WindLayer.js)

---

## 5. Performance Warnings

Warnings and considerations for maintaining smooth map performance.

### Warning: High Memory Usage

**Example Message**:
```
Warning: Large dataset detected. Consider using LOD or clustering.
```

**Cause**: Adding thousands of graphics without optimization can cause memory issues and frame rate drops.

**Steps to Diagnose**:
1. Monitor browser memory usage with DevTools
2. Count total graphic instances in the layer
3. Identify non-essential detail levels that could use simplified geometries

**Fix Code**:
```javascript
// Enable clustering for point layers
new mars3d.layer.GraphicLayer({
    clustering: {
        enabled: true,
        pixelRange: 20,
        minimumClusterSize: 10
    }
})

// Use LOD for detailed models
new mars3d.layer.TilesetLayer({
    url: "https://example.com/lod-tileset.json",
    maximumScreenSpaceError: 16 // Lower = more detail, higher = better performance
})
```

Reference: `GraphicLayer.html` (layer/graphicLayer/GraphicLayer.js 81)

---

### Warning: Foveated Rendering Disabled

**Example Message**:
```
foveatedScreenSpaceError optimization recommended for 3D tiles
```

**Cause**: Foveated rendering can improve performance by reducing quality at the edges of the view. It is disabled by default but recommended for tilesets.

**Steps to Diagnose**:
1. Check if the tileset supports foveated rendering
2. Verify the Cesium version supports this feature
3. Test with and without to assess visual quality vs performance

**Fix Code**:
```javascript
// Enable foveated rendering for tilesets
new mars3d.layer.TilesetLayer({
    url: "https://example.com/3dtiles/tileset.json",
    cesium3dTileset: {
        foveatedScreenSpaceError: true,
        foveatedMinimumScreenSpaceError: 1.0,
        foveatedInterpolationCallback: (tileset) => {
            return Cesium.defaultValue(tileset.foveatedMinimumScreenSpaceError, 1.0)
        }
    }
})
```

Reference: `TilesetLayer.html` (layer/tileLayer/TilesetLayer.js 2388)

---

## Quick Reference Table

| Error Type | Common Cause | Quick Check |
|-----------|--------------|-------------|
| Map container not found | DOM element missing | `document.getElementById("mapDiv")` |
| Layer URL required | Missing url option | `console.log(options.url)` |
| GeoJSON load failed | CORS or network | Browser network tab |
| Invalid coordinates | Wrong point count | `console.log(positions.length)` |
| Plugin not loaded | Script load order | Check `window.echarts` exists |
| Memory warning | Too many graphics | Enable clustering |
| Foveated disabled | Performance issue | Enable in cesium3dTileset |

---

## Getting Help

If you encounter an error not covered here:

1. Check the full error stack trace in browser console
2. Search the [Mars3D documentation](http://mars3d.cn/api/) for the specific class
3. Verify the source file referenced in the HTML documentation
4. Check that all required parameters are documented in the constructor signature