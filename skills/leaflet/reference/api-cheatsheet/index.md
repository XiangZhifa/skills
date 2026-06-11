# Leaflet 1.9.4 API Cheatsheet

> 完整 API 参考, extract 自 Leaflet 官方 v1.9.4 reference。本文档涵盖所有公开 class、option、method、event、property。
>
> **约定**:
> - "inherited" 标记表示该方法/事件/选项从父类继承 — 见 [`inherited.md`](inherited.md) "Shared Inherited API" 章节。
> - 所有 method 返回 `this` (链式调用) 的, 标记为 `→ this`, 否则注明返回类型。
> - 安全提示: 任何接受 `String` 内容的 popup/tooltip/bind, **必须** sanitize(用 DOMPurify)或传 `HTMLElement` 配合 `textContent`, 否则 XSS 风险。

---

### Alphabetical API Index

| A–C | D–L | M–P | R–Z |
|-----|-----|-----|-----|
| [`L.BlanketOverlay`](base-classes/L.BlanketOverlay.md) | [`L.DivIcon`](basic-types/L.DivIcon.md) | [`L.Map`](map/L.Map.md) | [`L.Rectangle`](vector-layers/L.Rectangle.md) |
| [`L.Bounds`](basic-types/L.Bounds.md) | [`L.DivOverlay`](ui-layers/L.DivOverlay.md) | [`L.Marker`](ui-layers/L.Marker.md) | [`L.Renderer`](base-classes/L.Renderer.md) |
| [`L.Browser`](utility/L.Browser.md) | [`L.DomEvent`](utility/L.DomEvent.md) | [`L.Path`](vector-layers/L.Path.md) | [`L.SVG`](vector-layers/L.SVG.md) |
| [`L.CRS`](base-classes/L.CRS.md) | [`L.DomUtil`](utility/L.DomUtil.md) | [`L.Point`](basic-types/L.Point.md) | [`L.SVGOverlay`](raster-layers/L.SVGOverlay.md) |
| [`L.Canvas`](vector-layers/L.Canvas.md) | [`L.Draggable`](utility/L.Draggable.md) | [`L.PolyUtil`](utility/L.PolyUtil.md) | [`L.TileLayer`](raster-layers/L.TileLayer.md) |
| [`L.Circle`](vector-layers/L.Circle.md) | [`L.Evented`](base-classes/L.Evented.md) | [`L.Polygon`](vector-layers/L.Polygon.md) | [`L.TileLayer.WMS`](raster-layers/L.TileLayer.WMS.md) |
| [`L.CircleMarker`](vector-layers/L.CircleMarker.md) | [`L.FeatureGroup`](other-layers/L.FeatureGroup.md) | [`L.Polyline`](vector-layers/L.Polyline.md) | [`L.Tooltip`](ui-layers/L.Tooltip.md) |
| [`L.Class`](base-classes/L.Class.md) | [`L.GeoJSON`](other-layers/L.GeoJSON.md) | [`L.Popup`](ui-layers/L.Popup.md) | [`L.Transformation`](utility/L.Transformation.md) |
| [`L.Control`](controls/L.Control.md) | [`L.GridLayer`](other-layers/L.GridLayer.md) | [`L.PosAnimation`](utility/L.PosAnimation.md) | [`L.Util`](utility/L.Util.md) |
| [`L.Control.Attribution`](controls/L.Control.Attribution.md) | [`L.Handler`](base-classes/L.Handler.md) | [`L.Projection`](base-classes/L.Projection.md) | [`L.VideoOverlay`](raster-layers/L.VideoOverlay.md) |
| [`L.Control.Layers`](controls/L.Control.Layers.md) | [`L.Icon`](basic-types/L.Icon.md) | | |
| [`L.Control.Scale`](controls/L.Control.Scale.md) | [`L.ImageOverlay`](raster-layers/L.ImageOverlay.md) | | |
| [`L.Control.Zoom`](controls/L.Control.Zoom.md) | [`L.InteractiveLayer`](base-classes/L.InteractiveLayer.md) | | |
| | [`L.LatLng`](basic-types/L.LatLng.md) | | |
| | [`L.LatLngBounds`](basic-types/L.LatLngBounds.md) | | |
| | [`L.Layer`](base-classes/L.Layer.md) | | |
| | [`L.LayerGroup`](other-layers/L.LayerGroup.md) | | |
| | [`L.LineUtil`](utility/L.LineUtil.md) | | |

Additional references: [`Event-Objects`](events/Event-Objects.md), [`global.md`](global.md), [`inherited.md`](inherited.md), [`installation.md`](installation.md), [`internals.md`](internals.md), [`crs-selection.md`](crs-selection.md), [`tilelayer-url-templates.md`](tilelayer-url-templates.md), [`alphabetical-class-index.md`](alphabetical-class-index.md), [`event-type-lookup.md`](event-type-lookup.md), [`factory-function-reference.md`](factory-function-reference.md), [`inherited-members.md`](inherited-members.md), [`practical-guides.md`](practical-guides.md)

---

## Quick Class Lookup (by Category)

| Category | Classes |
|----------|---------|
| **Map** | [`L.Map`](map/L.Map.md) — central class |
| **UI Layers** | [`L.Marker`](ui-layers/L.Marker.md), [`L.DivOverlay`](ui-layers/L.DivOverlay.md), [`L.Popup`](ui-layers/L.Popup.md), [`L.Tooltip`](ui-layers/L.Tooltip.md) |
| **Raster Layers** | [`L.TileLayer`](raster-layers/L.TileLayer.md), [`L.TileLayer.WMS`](raster-layers/L.TileLayer.WMS.md), [`L.ImageOverlay`](raster-layers/L.ImageOverlay.md), [`L.VideoOverlay`](raster-layers/L.VideoOverlay.md), [`L.SVGOverlay`](raster-layers/L.SVGOverlay.md) |
| **Vector Layers** | [`L.Path`](vector-layers/L.Path.md), [`L.Polyline`](vector-layers/L.Polyline.md), [`L.Polygon`](vector-layers/L.Polygon.md), [`L.Rectangle`](vector-layers/L.Rectangle.md), [`L.Circle`](vector-layers/L.Circle.md), [`L.CircleMarker`](vector-layers/L.CircleMarker.md), [`L.SVG`](vector-layers/L.SVG.md), [`L.Canvas`](vector-layers/L.Canvas.md) |
| **Other Layers** | [`L.LayerGroup`](other-layers/L.LayerGroup.md), [`L.FeatureGroup`](other-layers/L.FeatureGroup.md), [`L.GeoJSON`](other-layers/L.GeoJSON.md), [`L.GridLayer`](other-layers/L.GridLayer.md) |
| **Basic Types** | [`L.LatLng`](basic-types/L.LatLng.md), [`L.LatLngBounds`](basic-types/L.LatLngBounds.md), [`L.Point`](basic-types/L.Point.md), [`L.Bounds`](basic-types/L.Bounds.md), [`L.Icon`](basic-types/L.Icon.md), [`L.DivIcon`](basic-types/L.DivIcon.md) |
| **Controls** | [`L.Control`](controls/L.Control.md), [`L.Control.Zoom`](controls/L.Control.Zoom.md), [`L.Control.Attribution`](controls/L.Control.Attribution.md), [`L.Control.Layers`](controls/L.Control.Layers.md), [`L.Control.Scale`](controls/L.Control.Scale.md) |
| **Utility** | [`L.Browser`](utility/L.Browser.md), [`L.Util`](utility/L.Util.md), [`L.Transformation`](utility/L.Transformation.md), [`L.LineUtil`](utility/L.LineUtil.md), [`L.PolyUtil`](utility/L.PolyUtil.md), [`L.DomEvent`](utility/L.DomEvent.md), [`L.DomUtil`](utility/L.DomUtil.md), [`L.PosAnimation`](utility/L.PosAnimation.md), [`L.Draggable`](utility/L.Draggable.md) |
| **Base Classes** | [`L.Class`](base-classes/L.Class.md), [`L.Evented`](base-classes/L.Evented.md), [`L.Layer`](base-classes/L.Layer.md), [`L.InteractiveLayer`](base-classes/L.InteractiveLayer.md), [`L.Handler`](base-classes/L.Handler.md), [`L.Projection`](base-classes/L.Projection.md), [`L.CRS`](base-classes/L.CRS.md), [`L.BlanketOverlay`](base-classes/L.BlanketOverlay.md), [`L.Renderer`](base-classes/L.Renderer.md) |
| **Event Objects** | [`Event-Objects`](events/Event-Objects.md) |
| **Global** | [`global.md`](global.md) — `L.Icon.Default`, `L.version`, `L.noConflict` |
| **Inherited API** | [`inherited.md`](inherited.md) — shared methods/events from `L.Evented`, `L.Layer`, `L.InteractiveLayer`, `L.Control` |

---

## Factory Function Quick-Reference

| Factory | Class | Returns |
|---------|-------|---------|
| `L.map(id, options?)` | `L.Map` | `Map` |
| `L.tileLayer(url, options?)` | `L.TileLayer` | `TileLayer` |
| `L.tileLayer.wms(url, options)` | `L.TileLayer.WMS` | `TileLayer` (WMS) |
| `L.imageOverlay(url, bounds, options?)` | `L.ImageOverlay` | `ImageOverlay` |
| `L.videoOverlay(video, bounds, options?)` | `L.VideoOverlay` | `VideoOverlay` |
| `L.svgOverlay(svg, bounds, options?)` | `L.SVGOverlay` | `SVGOverlay` |
| `L.marker(latlng, options?)` | `L.Marker` | `Marker` |
| `L.popup(options?, source?)` / `L.popup(latlng, options?)` | `L.Popup` | `Popup` |
| `L.tooltip(options?, source?)` / `L.tooltip(latlng, options?)` | `L.Tooltip` | `Tooltip` |
| `L.polyline(latlngs, options?)` | `L.Polyline` | `Polyline` |
| `L.polygon(latlngs, options?)` | `L.Polygon` | `Polygon` |
| `L.rectangle(bounds, options?)` | `L.Rectangle` | `Rectangle` |
| `L.circle(latlng, options?)` | `L.Circle` | `Circle` |
| `L.circleMarker(latlng, options?)` | `L.CircleMarker` | `CircleMarker` |
| `L.svg(options?)` | `L.SVG` | `SVG` (renderer) |
| `L.canvas(options?)` | `L.Canvas` | `Canvas` (renderer) |
| `L.layerGroup(layers?, options?)` | `L.LayerGroup` | `LayerGroup` |
| `L.featureGroup(layers?, options?)` | `L.FeatureGroup` | `FeatureGroup` |
| `L.geoJSON(geojson?, options?)` | `L.GeoJSON` | `GeoJSON` |
| `L.gridLayer(options?)` | `L.GridLayer` | `GridLayer` |
| `L.icon(options)` | `L.Icon` | `Icon` |
| `L.divIcon(options)` | `L.DivIcon` | `DivIcon` |
| `L.latLng(lat, lng, alt?)` | `L.LatLng` | `LatLng` |
| `L.latLngBounds(c1, c2)` / `L.latLngBounds(latlngs)` | `L.LatLngBounds` | `LatLngBounds` |
| `L.point(x, y, round?)` | `L.Point` | `Point` |
| `L.bounds(c1, c2)` / `L.bounds(points)` | `L.Bounds` | `Bounds` |
| `L.transformation(a,b,c,d)` | `L.Transformation` | `Transformation` |
| `L.draggable(el, handle?, preventOutline?, options?)` | `L.Draggable` | `Draggable` |
| `L.posAnimation()` | `L.PosAnimation` | `PosAnimation` |
| `L.control.zoom(options?)` | `L.Control.Zoom` | `ZoomControl` |
| `L.control.attribution(options?)` | `L.Control.Attribution` | `AttributionControl` |
| `L.control.layers(base?, overlays?, options?)` | `L.Control.Layers` | `LayersControl` |
| `L.control.scale(options?)` | `L.Control.Scale` | `ScaleControl` |

**Convenience normalizers**:
- `L.latLng(input)` — normalize to `LatLng`
- `L.latLngBounds(input)` — normalize to `LatLngBounds`
- `L.point(input)` — normalize to `Point`
- `L.bounds(input)` — normalize to `Bounds`

---

## Class Hierarchy

```
L.Class
└── L.Evented
    ├── L.Map
    ├── L.Layer
    │   ├── L.InteractiveLayer
    │   │   └── L.Path (abstract)
    │   │       ├── L.Polyline
    │   │       │   └── L.Polygon
    │   │       │       └── L.Rectangle
    │   │       └── L.CircleMarker
    │   │           └── L.Circle
    │   ├── L.Marker
    │   ├── L.DivOverlay (abstract)
    │   │   ├── L.Popup
    │   │   └── L.Tooltip
    │   ├── L.GridLayer
    │   │   └── L.TileLayer
    │   │       └── L.TileLayer.WMS
    │   ├── L.ImageOverlay
    │   │   ├── L.VideoOverlay
    │   │   └── L.SVGOverlay
    │   ├── L.LayerGroup
    │   │   └── L.FeatureGroup
    │   │       └── L.GeoJSON
    │   └── L.BlanketOverlay
    │       └── L.Renderer
    │           ├── L.SVG
    │           └── L.Canvas
    ├── L.Control (abstract)
    │   ├── L.Control.Zoom
    │   ├── L.Control.Attribution
    │   ├── L.Control.Layers
    │   └── L.Control.Scale
    └── L.Handler
```

**Namespaces** (not classes): `L.Browser`, `L.Util`, `L.DomEvent`, `L.DomUtil`, `L.LineUtil`, `L.PolyUtil`

**Other objects**: `L.Projection`, `L.CRS`, `L.Icon`, `L.DivIcon`, `L.Transformation`, `L.Draggable`, `L.PosAnimation`, `L.LatLng`, `L.LatLngBounds`, `L.Point`, `L.Bounds`

---

## Quick Event Lookup

| Event | Fired By | Data Class | File |
|-------|----------|------------|------|
| `click`, `dblclick` | Map, InteractiveLayer | `PointerEvent` | [L.Map](map/L.Map.md) / [L.InteractiveLayer](base-classes/L.InteractiveLayer.md) |
| `pointerdown`, `pointerup`, `pointerover`, `pointerout` | Map, InteractiveLayer | `PointerEvent` | [L.Map](map/L.Map.md) / [L.InteractiveLayer](base-classes/L.InteractiveLayer.md) |
| `contextmenu` | Map, InteractiveLayer | `PointerEvent` | [L.Map](map/L.Map.md) / [L.InteractiveLayer](base-classes/L.InteractiveLayer.md) |
| `zoomstart`, `zoom`, `zoomend` | Map | `Event` | [L.Map](map/L.Map.md) |
| `movestart`, `move`, `moveend` | Map, Marker | `Event` | [L.Map](map/L.Map.md) / [L.Marker](ui-layers/L.Marker.md) |
| `resize` | Map | `ResizeEvent` | [L.Map](map/L.Map.md) |
| `locationfound` / `locationerror` | Map | `LocationEvent` / `ErrorEvent` | [L.Map](map/L.Map.md) |
| `popupopen` / `popupclose` | Layer | `PopupEvent` | [L.Layer](base-classes/L.Layer.md) |
| `tooltipopen` / `tooltipclose` | Layer | `TooltipEvent` | [L.Layer](base-classes/L.Layer.md) |
| `add` / `remove` | Layer | `Event` | [L.Layer](base-classes/L.Layer.md) |
| `layeradd` / `layerremove` | Map, FeatureGroup | `LayerEvent` | [L.Map](map/L.Map.md) / [L.FeatureGroup](other-layers/L.FeatureGroup.md) |
| `baselayerchange`, `overlayadd`, `overlayremove` | Map | `LayersControlEvent` | [L.Map](map/L.Map.md) |
| `load` / `loading` | Map, GridLayer, ImageOverlay | `Event` | [L.Map](map/L.Map.md) / [L.GridLayer](other-layers/L.GridLayer.md) |
| `tileload` / `tileerror` / `tileunload` | GridLayer | `TileEvent` / `TileErrorEvent` | [L.GridLayer](other-layers/L.GridLayer.md) |
| `dragstart`, `drag`, `dragend` | Draggable, Marker | `Event` / `DragEndEvent` | [L.Draggable](utility/L.Draggable.md) / [L.Marker](ui-layers/L.Marker.md) |
| `zoomanim` | Map | `ZoomAnimEvent` | [L.Map](map/L.Map.md) |
| `keydown`, `keypress`, `keyup` | Map | `KeyboardEvent` | [L.Map](map/L.Map.md) |
| `contentupdate` | DivOverlay | `Event` | [L.DivOverlay](ui-layers/L.DivOverlay.md) |

See [`events/Event-Objects.md`](events/Event-Objects.md) for all event data structures.  
See [`event-type-lookup.md`](event-type-lookup.md) for the full Event Type Quick-Lookup table.

---

## Cross-Reference: Where Methods Are Defined

| Method | Defined In |
|--------|------------|
| `addTo(map)` | [`L.Layer`](base-classes/L.Layer.md) |
| `bindPopup(content, opts?)` | [`L.Layer`](base-classes/L.Layer.md) |
| `bindTooltip(content, opts?)` | [`L.Layer`](base-classes/L.Layer.md) |
| `on(type, fn)` / `off(type, fn)` | [`L.Evented`](base-classes/L.Evented.md) |
| `setStyle(style)` | [`L.Path`](vector-layers/L.Path.md) |
| `redraw()` | [`L.Path`](vector-layers/L.Path.md) |
| `bringToFront()` / `bringToBack()` | [`L.Path`](vector-layers/L.Path.md) (or [`L.Layer`](base-classes/L.Layer.md) for non-Path) |
| `setUrl(url)` | [`L.TileLayer`](raster-layers/L.TileLayer.md) |
| `setLatLng(latlng)` | [`L.Marker`](ui-layers/L.Marker.md) / [`L.CircleMarker`](vector-layers/L.CircleMarker.md) |
| `toGeoJSON(precision?)` | [`L.Marker`](ui-layers/L.Marker.md) / [`L.Polyline`](vector-layers/L.Polyline.md) / [`L.LayerGroup`](other-layers/L.LayerGroup.md) |

---

## Other Resources

- [`installation.md`](installation.md) — Installation/CDN, security notes, browser support, TypeScript
- [`internals.md`](internals.md) — Class system internals, renderer details, BlanketOverlay
- [`crs-selection.md`](crs-selection.md) — CRS selection guide
- [`tilelayer-url-templates.md`](tilelayer-url-templates.md) — TileLayer URL template reference
- [`alphabetical-class-index.md`](alphabetical-class-index.md) — Alphabetical class index
- [`event-type-lookup.md`](event-type-lookup.md) — Event type quick-lookup
- [`factory-function-reference.md`](factory-function-reference.md) — Factory function reference
- [`inherited-members.md`](inherited-members.md) — Cross-reference of inherited members
- [`practical-guides.md`](practical-guides.md) — Performance tips, plugin compatibility, decision trees, gotchas, version notes
- [`global.md`](global.md) — `L.Icon.Default`, `L.version`, `L.noConflict`
- [`inherited.md`](inherited.md) — Full shared inherited API reference
- [`../../SKILL.md`](../../SKILL.md) — Leaflet Skill home (tasks, examples, plugins)
