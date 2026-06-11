# Practical Guides & Tips

> Performance optimization, plugin compatibility, common gotchas, decision trees, and version notes.

---

## Performance Tips

1. **Use Canvas for many paths**: `L.map('m', { preferCanvas: true })`.
2. **Reduce polyline complexity**: `polyline.smoothFactor = 5` for lower zoom levels.
3. **Reuse layers**: Don't create thousands of Markers — use `L.markerCluster` (plugin) or `L.canvasIconLayer`.
4. **Listen to events selectively**: Avoid `map.on('move', fn)` if `moveend` is enough.
5. **Use `L.Util.throttle`**: For high-frequency events.
6. **Disable `trackResize`** if you manage the map size yourself.
7. **Avoid `worldCopyJump: true`** if not needed — extra projection work.
8. **Use `Marker.divIcon`** for many small markers — cheaper than image markers.

---

## Plugin Compatibility Notes

Most Leaflet 1.x plugins should work without changes. Common plugin patterns:
- `L.MyPlugin` — exposes a class on the `L` namespace.
- `L.Control.MyControl.extend({...})` — extends base classes.
- `MyClass.include(MyMixin)` — uses Leaflet's mixin system.

To load Leaflet without polluting the global `L`, use ES modules:
```js
import L from 'leaflet';
```

For UMD usage with another `L`-using library, see `L.noConflict()` in [`global.md`](global.md).

---

## Quick-Reference Decision Trees

### "How do I add a marker?"
```js
L.marker([51.5, -0.09]).addTo(map);
// or with options:
L.marker([51.5, -0.09], { title: 'Hello', draggable: true }).addTo(map);
```

### "How do I show a popup?"
```js
// Standalone:
L.popup()
  .setLatLng([51.5, -0.09])
  .setContent('<b>Hello!</b>')
  .openOn(map);

// Bound to a layer:
marker.bindPopup('Hello!');
marker.openPopup();

// At specific lat/lng:
L.popup().setLatLng([51.5, -0.09]).setContent('Hi').openOn(map);
```

### "How do I load GeoJSON?"
```js
fetch('/data.geojson')
  .then(r => r.json())
  .then(data => {
    L.geoJSON(data, {
      style: feature => ({ color: feature.properties.color || '#3388ff' }),
      onEachFeature: (feature, layer) => {
        layer.bindPopup(feature.properties.name);
      },
    }).addTo(map);
  });
```

### "How do I draw a circle in meters?"
```js
L.circle([51.5, -0.09], { radius: 500 }).addTo(map); // 500 meters
```

### "How do I draw a circle in pixels?"
```js
L.circleMarker([51.5, -0.09], { radius: 20 }).addTo(map); // 20 px
```

### "How do I add a custom CRS?"
```js
const MyCRS = L.extend({}, L.CRS, {
  latLngToPoint(latlng, zoom) { /* ... */ },
  pointToLatLng(point, zoom) { /* ... */ },
});
map.options.crs = MyCRS;
```

### "How do I listen once?"
```js
map.once('click', e => console.log('first click at', e.latlng));
```

### "How do I remove all popups?"
```js
map.closePopup();
```

### "How do I get the lat/lng under the cursor?"
```js
map.on('mousemove', e => console.log(e.latlng));
```

---

## Common Gotchas

1. **Tile flickering**: Add `decoding: 'sync'` to `ImageOverlay` options.
2. **Icons not loading**: Check `Icon.Default.imagePath` or use CDN.
3. **GeoJSON markers**: Default is `Marker` — set `pointToLayer` to use `CircleMarker` for many points.
4. **`LatLng` from external source**: Always use `L.latLng(input)` to normalize arrays/objects.
5. **Stale tile cache**: Set `crossOrigin: 'anonymous'` on TileLayer for canvas access.
6. **`maxBounds` not working**: The map option is `maxBounds`, method is `setMaxBounds`.
7. **Panes not in order**: Pane z-index is fixed. Use `bringToFront` for ad-hoc ordering.
8. **Popup closes on every map click**: Set `closePopupOnClick: false` on the map.
9. **Custom div icon not visible**: Need `iconSize` for the `<div>` to render at the right size.
10. **`worldCopyJump` with non-mercator CRS**: Only works correctly with `EPSG3857`.

---

## Version-specific notes (1.9.4)

- CSS file size: ~14 KB
- JS file size: ~150 KB (uncompressed), ~42 KB gzipped
- No breaking changes from 1.9.0
- Bug fixes primarily in tile loading and touch interaction
- 2.0.0-alpha.1 introduces TypeScript and refactored types but breaks the 1.x plugin API in some places

For migration to 2.x:
- `LeafletMap` is exported as `Map` (just rename).
- Some plugin APIs may need updates.
- TypeScript types are now official.

---

## Further Resources

- [Official Leaflet website](https://leafletjs.com/)
- [Leaflet tutorials](https://leafletjs.com/examples.html)
- [Plugin list](https://leafletjs.com/plugins.html)
- [Source on GitHub](https://github.com/Leaflet/Leaflet)
- [API reference (this doc's source)](https://leafletjs.com/reference.html)

---

*End of practical guides. For any discrepancy, the [online reference](https://leafletjs.com/reference.html) is authoritative.*
