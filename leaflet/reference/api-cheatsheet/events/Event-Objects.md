# Event Objects

Whenever an `Evented` class fires an event, listeners receive an event object. All event objects share the **base `Event` properties**, plus event-type-specific properties.

### Base `Event` properties
- `type: String` — event type (e.g. `'click'`).
- `target: Object` — last object in propagation chain.
- `sourceTarget: Object` — original firing object.
- `propagatedFrom: Object` — for propagated events.

### `KeyboardEvent` (inherits `Event`)
- `originalEvent: DOMEvent` — the original `KeyboardEvent`.

### `PointerEvent` (inherits `Event`)
- `originalEvent: DOMEvent` — original `MouseEvent` or `PointerEvent`.
- `latlng: LatLng` — geographical point of pointer.
- `layerPoint: Point` — pixel coords relative to map layer.
- `containerPoint: Point` — pixel coords relative to map container.

### `LocationEvent` (inherits `Event`)
- `latlng: LatLng` — detected user location.
- `bounds: LatLngBounds` — accuracy area.
- `accuracy: Number` — accuracy in meters.
- `altitude: Number` — height above WGS84 ellipsoid (m).
- `altitudeAccuracy: Number` — altitude accuracy (m).
- `heading: Number` — direction of travel in degrees from true North.
- `speed: Number` — velocity in m/s.
- `timestamp: Number` — time position was acquired.

### `ErrorEvent` (inherits `Event`)
- `message: String` — error message.
- `code: Number` — error code (if applicable).

### `LayerEvent` (inherits `Event`)
- `layer: Layer` — the layer added or removed.

### `LayersControlEvent` (inherits `Event`)
- `layer: Layer` — the layer added or removed.
- `name: String` — the layer name.

### `TileEvent` (inherits `Event`)
- `tile: HTMLElement` — the tile element.
- `coords: Point` — `{x, y, z}` tile coordinates.

### `TileErrorEvent` (inherits `Event`)
- `tile: HTMLElement`
- `coords: Point`
- `error: *` — error passed to `done()`.

### `ResizeEvent` (inherits `Event`)
- `oldSize: Point`
- `newSize: Point`

### `GeoJSONEvent` (inherits `Event`)
- `layer: Layer` — the layer for the feature being added.
- `properties: Object` — GeoJSON properties.
- `geometryType: String` — GeoJSON geometry type.
- `id: String` — GeoJSON ID (if present).

### `PopupEvent` (inherits `Event`)
- `popup: Popup` — the popup opened/closed.

### `TooltipEvent` (inherits `Event`)
- `tooltip: Tooltip` — the tooltip opened/closed.

### `DragEndEvent` (inherits `Event`)
- `distance: Number` — distance in pixels the element was moved.

### `ZoomAnimEvent` (inherits `Event`)
- `center: LatLng` — current map center.
- `zoom: Number` — current zoom level.
- `noUpdate: Boolean` — whether layers should update due to this event.
