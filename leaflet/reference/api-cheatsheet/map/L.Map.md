# `L.Map(id, options?) → Map instance`

The central class of the API — used to create a map on a page and manipulate it.

### Factories
- `L.map(id, options?)` — alias of `L.Map(id, options?)`. Instantiates a map object given the DOM ID of a `<div>` element.
- `L.map(el, options?)` — by `HTMLElement` reference.

### Constructor
- `new L.Map(<String> id, <Map options> options?)`
- `new L.Map(<HTMLElement> el, <Map options> options?)`

### Options

**Core**:
- `preferCanvas: Boolean` — default: `false`. Whether Paths should be rendered on a Canvas renderer (vs SVG).
- `attributionControl: Boolean` — default: `true`. Add AttributionControl by default.
- `zoomControl: Boolean` — default: `true`. Add ZoomControl by default.
- `closePopupOnClick: Boolean` — default: `true`. Close popups on map click.
- `boxZoom: Boolean` — default: `true`. Shift-drag zooms to a box.
- `doubleClickZoom: Boolean|String` — default: `true`. Double-click zoom; `'center'` zooms to center regardless of cursor.
- `dragging: Boolean` — default: `true`. Map is draggable.
- `zoomSnap: Number` — default: `1`. Zoom snaps to multiples of this (e.g. `0.5` for finer).
- `zoomDelta: Number` — default: `1`. Zoom step for `zoomIn`/`zoomOut`/+/− keys.
- `trackResize: Boolean` — default: `true`. Auto-handle window resize.
- `inertia: Boolean` — default: `true` (`*`). Panning has momentum/inertia.
- `inertiaDeceleration: Number` — default: `3000`. px/s².
- `inertiaMaxSpeed: Number` — default: `Infinity`. px/s.
- `easeLinearity: Number` — default: `0.2`. Easing linearity.
- `worldCopyJump: Boolean` — default: `false`. Track panning to other world copies.
- `maxBoundsViscosity: Number` — default: `0.0`. How solid `maxBounds` is (1.0 = fully solid).

**Keyboard**:
- `keyboard: Boolean` — default: `true`. Map focusable + arrow/+/- nav.
- `keyboardPanDelta: Number` — default: `80`. Pixels per arrow key.

**Touch**:
- `pinchZoom: Boolean|String` — default: `true` (`*`). Two-finger pinch zoom; `'center'` zooms to view center.
- `bounceAtZoomLimits: Boolean` — default: `true`. Bounce when zoom reaches min/max.
- `tapHold: Boolean` — default: browser-specific. Simulates `contextmenu`.
- `tapTolerance: Number` — default: `15`. Max px shift for valid tap.

**Mouse wheel**:
- `scrollWheelZoom: Boolean|String` — default: `true`. Wheel zoom; `'center'` zooms to view center.
- `wheelDebounceTime: Number` — default: `40`. ms between wheel events.
- `wheelPxPerZoomLevel: Number` — default: `60`. Pixels per zoom level.

**State**:
- `crs: CRS` — default: `L.CRS.EPSG3857`. Coordinate Reference System.
- `center: LatLng` — default: `undefined`. Initial center.
- `zoom: Number` — default: `undefined`. Initial zoom.
- `minZoom: Number` — default: `*` (auto from layers). Min zoom.
- `maxZoom: Number` — default: `*` (auto from layers). Max zoom.
- `layers: Layer[]` — default: `[]`. Layers added at init.
- `maxBounds: LatLngBounds` — default: `null`. Restrict view to bounds.
- `renderer: Renderer` — default: `*` (auto). Default vector renderer (SVG or Canvas).

**Animation**:
- `zoomAnimation: Boolean` — default: `true`. Animate zoom.
- `zoomAnimationThreshold: Number` — default: `4`. Skip animation if zoom diff > this.
- `fadeAnimation: Boolean` — default: `true`. Fade tile animation.
- `markerZoomAnimation: Boolean` — default: `true`. Animate markers during zoom.
- `transform3DLimit: Number` — default: `2^23`. Max CSS 3D translation size.

### Locate options (sub-options of `map.locate()`)
- `watch: Boolean` — default: `false`. Continuously watch location.
- `setView: Boolean` — default: `false`. Set view to user location.
- `maxZoom: Number` — default: `Infinity`. Max zoom when setView.
- `timeout: Number` — default: `10000`. ms before geolocation timeout.
- `maximumAge: Number` — default: `0`. ms cached position is acceptable.
- `enableHighAccuracy: Boolean` — default: `false`. Use high-accuracy GPS.

### Zoom/pan option bundles
- **Pan options** (used by `panTo`/`panInside`):
  - `duration: Number` — default: `0.25`. Animation duration in seconds.
  - `easeLinearity: Number` — default: `0.25`. Easing curvature.
  - `noMoveStart: Boolean` — default: `false`. Suppress `movestart` (for inertia).
- **Zoom options** (used by `setZoom` etc.):
  - `animate: Boolean` — default: `undefined` (auto). Animate if zoom origin inside current view.
- **FitBounds options** (used by `fitBounds`/`fitWorld`/`flyToBounds`):
  - `paddingTopLeft: Point` — default: `[0, 0]`. Top-left padding.
  - `paddingBottomRight: Point` — default: `[0, 0]`. Bottom-right padding.
  - `padding: Point` — default: `[0, 0]`. Sets both paddings.
  - `maxZoom: Number` — default: `null`. Max zoom.
  - (inherits Pan/Zoom options above)
- **InvalidateSize options** (used by `invalidateSize`):
  - `pan: Boolean` — default: `true`. Animate pan.
  - `debounceMoveend: Boolean` — default: `false`. Debounce `moveend`.
  - (inherits Zoom option)

### Events

**Layer events** (data: `LayerEvent`):
- `baselayerchange` — fired when base layer changes.
- `overlayadd` — overlay selected in layers control.
- `overlayremove` — overlay deselected in layers control.
- `layeradd` (`LayerEvent`) — layer added to map.
- `layerremove` (`LayerEvent`) — layer removed from map.

**Map state change events** (data: `Event` unless noted):
- `zoomlevelschange` — min/max zoom changed.
- `resize` (`ResizeEvent`) — map resized.
- `unload` — map destroyed via `remove()`.
- `viewreset` — map needs redraw (zoom/load).
- `load` — map initialized (center+zoom set first time).
- `zoomstart` — zoom about to change.
- `movestart` — view starts changing.
- `zoom` — fired repeatedly during zoom.
- `move` — fired repeatedly during movement.
- `zoomend` — zoom changed.
- `moveend` — center stopped changing.

**Popup events** (data: `PopupEvent`):
- `popupopen` — popup opened.
- `popupclose` — popup closed.
- `autopanstart` (`Event`) — autopan started on popup.

**Tooltip events** (data: `TooltipEvent`):
- `tooltipopen` — tooltip opened.
- `tooltipclose` — tooltip closed.

**Location events**:
- `locationerror` (`ErrorEvent`) — geolocation failed.
- `locationfound` (`LocationEvent`) — geolocation succeeded.

**Interaction events** (data: `PointerEvent` unless noted):
- `click` — user clicked/tapped the map.
- `dblclick` — user double-clicked/tapped.
- `pointerdown`, `pointerup`, `pointerover`, `pointerout`, `pointermove` — pointer events.
- `contextmenu` — right-click (or long-press on mobile). Prevents default context menu.
- `keypress` (`KeyboardEvent`) — character key pressed.
- `keydown` (`KeyboardEvent`) — any key pressed down.
- `keyup` (`KeyboardEvent`) — key released.
- `preclick` — fires before `click` (sometimes useful).

**Other**:
- `zoomanim` (`ZoomAnimEvent`) — fires during zoom animation (per-frame for continuous).

### Methods

**Layers & controls**:
- `getRenderer(<Path> layer) → Renderer` — get renderer for a path.
- `addControl(<Control> control) → this`
- `removeControl(<Control> control) → this`
- `addLayer(<Layer> layer) → this`
- `removeLayer(<Layer> layer) → this`
- `hasLayer(<Layer> layer) → Boolean`
- `eachLayer(<Function> fn, <Object> context?) → this` — iterate all layers.
- `openPopup(<Popup> popup) → this`
- `openPopup(<String|HTMLElement> content, <LatLng> latlng, <Popup options> options?) → this`
- `closePopup(<Popup> popup?) → this`
- `openTooltip(<Tooltip> tooltip) → this`
- `openTooltip(<String|HTMLElement> content, <LatLng> latlng, <Tooltip options> options?) → this`
- `closeTooltip(<Tooltip> tooltip) → this`

**State modifiers** (returning `this`):
- `setView(<LatLng> center, <Number> zoom?, <Zoom/pan options> options?) → this`
- `setZoom(<Number> zoom, <Zoom options> options?) → this`
- `zoomIn(<Number> delta?, <Zoom options> options?) → this`
- `zoomOut(<Number> delta?, <Zoom options> options?) → this`
- `setZoomAround(<LatLng> latlng, <Number> zoom, <Zoom options> options) → this`
- `setZoomAround(<Point> offset, <Number> zoom, <Zoom options> options) → this`
- `fitBounds(<LatLngBounds> bounds, <FitBounds options> options?) → this`
- `fitWorld(<FitBounds options> options?) → this`
- `panTo(<LatLng> latlng, <Pan options> options?) → this`
- `panBy(<Point> offset, <Pan options> options?) → this`
- `flyTo(<LatLng> latlng, <Number> zoom?, <Zoom/pan options> options?) → this`
- `flyToBounds(<LatLngBounds> bounds, <FitBounds options> options?) → this`
- `setMaxBounds(<LatLngBounds> bounds) → this`
- `setMinZoom(<Number> zoom) → this`
- `setMaxZoom(<Number> zoom) → this`
- `panInsideBounds(<LatLngBounds> bounds, <Pan options> options?) → this`
- `panInside(<LatLng> latlng, <Padding options> options?) → this`
- `invalidateSize(<InvalidateSize options> options) → this`
- `invalidateSize(<Boolean> animate) → this` — legacy
- `stop() → this` — stops `panTo`/`flyTo` animations.

**Geolocation**:
- `locate(<Locate options> options?) → this` — fires `locationfound`/`locationerror`.
- `stopLocate() → this`

**Other**:
- `addHandler(<String> name, <Function> HandlerClass) → this`
- `remove() → this` — destroys map, clears listeners.
- `createPane(<String> name, <HTMLElement> container?) → HTMLElement`
- `getPane(<String|HTMLElement> pane) → HTMLElement`
- `getPanes() → Object` — all panes as `{name: HTMLElement}`.
- `getContainer() → HTMLElement`
- `whenReady(<Function> fn, <Object> context?) → this`

**Getters (state)**:
- `getCenter() → LatLng`
- `getZoom() → Number`
- `getBounds() → LatLngBounds`
- `getMinZoom() → Number`
- `getMaxZoom() → Number`
- `getBoundsZoom(<LatLngBounds> bounds, <Boolean> inside?, <Point> padding?) → Number`
- `getSize() → Point` — map container size in pixels.
- `getPixelBounds(<LatLng> center?, <Number> zoom?) → Bounds`
- `getPixelOrigin() → Point`
- `getPixelWorldBounds(<Number> zoom?) → Bounds`
- `getZoomScale(<Number> toZoom, <Number> fromZoom?) → Number`
- `getScaleZoom(<Number> scale, <Number> fromZoom?) → Number`
- `project(<LatLng> latlng, <Number> zoom?) → Point`
- `unproject(<Point> point, <Number> zoom?) → LatLng`
- `layerPointToLatLng(<Point> point) → LatLng`
- `latLngToLayerPoint(<LatLng> latlng) → Point`
- `wrapLatLng(<LatLng> latlng) → LatLng`
- `wrapLatLngBounds(<LatLngBounds> bounds) → LatLngBounds`
- `distance(<LatLng> latlng1, <LatLng> latlng2) → Number` — meters.
- `containerPointToLayerPoint(<Point> point) → Point`
- `layerPointToContainerPoint(<Point> point) → Point`
- `containerPointToLatLng(<Point> point) → LatLng`
- `latLngToContainerPoint(<LatLng> latlng) → Point`
- `pointerEventToContainerPoint(<PointerEvent> ev) → Point`
- `pointerEventToLayerPoint(<PointerEvent> ev) → Point`
- `pointerEventToLatLng(<PointerEvent> ev) → LatLng`

### Properties

**Controls**:
- `zoomControl: ZoomControl` — default zoom control (if `zoomControl: true`).

**Handlers** (all `Handler` instances):
- `boxZoom: Handler`
- `doubleClickZoom: Handler`
- `dragging: Handler`
- `keyboard: Handler`
- `pinchZoom: Handler`
- `scrollWheelZoom: Handler`
- `tapHold: Handler`

### Map panes (DOM containers, in z-order)

| Pane          | Type          | z-index | Description                              |
|---------------|---------------|---------|------------------------------------------|
| `mapPane`     | `HTMLElement` | `auto`  | Container of all other panes             |
| `tilePane`    | `HTMLElement` | `200`   | GridLayers and TileLayers                |
| `overlayPane` | `HTMLElement` | `400`   | Vectors (Paths), ImageOverlay, VideoOverlay |
| `shadowPane`  | `HTMLElement` | `500`   | Marker shadows                            |
| `markerPane`  | `HTMLElement` | `600`   | Marker icons                             |
| `tooltipPane` | `HTMLElement` | `650`   | Tooltips                                  |
| `popupPane`   | `HTMLElement` | `700`   | Popups                                    |

---

> **See also**: [`../inherited.md`](inherited.md) for shared inherited API from `L.Evented` and `L.Layer`.
