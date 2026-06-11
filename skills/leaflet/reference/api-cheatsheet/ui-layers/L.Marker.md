# `L.Marker(latlng, options?) → Marker instance`

Used to display clickable/draggable icons on the map. Extends `Layer`.

**Constructor**:
- `new L.Marker(<LatLng> latlng, <Marker options> options?)`

**Options**:
- `icon: Icon` — default: `*` (DefaultIcon).
- `keyboard: Boolean` — default: `true`. Tab-focusable + Enter to click.
- `title: String` — default: `''`. Browser tooltip text on hover.
- `alt: String` — default: `'Marker'`. `alt` text of icon image.
- `zIndexOffset: Number` — default: `0`. Marker z-index adjustment.
- `opacity: Number` — default: `1.0`. Marker opacity.
- `riseOnHover: Boolean` — default: `false`. Bring marker to top on hover.
- `riseOffset: Number` — default: `250`. z-index offset for `riseOnHover`.
- `pane: String` — default: `'markerPane'`. Map pane.
- `shadowPane: String` — default: `'shadowPane'`. Shadow pane.
- `bubblingPointerEvents: Boolean` — default: `false`.
- `autoPanOnFocus: Boolean` — default: `true`. Pan map to ensure focused marker is visible.
- `draggable: Boolean` — default: `false`. Marker is draggable.
- `autoPan: Boolean` — default: `false`. Pan map when dragging near edge.
- `autoPanPadding: Point` — default: `Point(50, 50)`. Padding for auto-pan.
- `autoPanSpeed: Number` — default: `10`. Pixels per auto-pan step.
- (inherits `interactive`, `pane`, `attribution` from Layer)

**Events**:
- `move` (`Event`) — marker moved (via `setLatLng` or drag). Args: `oldLatLng`, `latlng`.

**Dragging events** (when `draggable: true`):
- `dragstart` (`Event`) — drag begins.
- `movestart` (`Event`) — marker starts moving.
- `drag` (`Event`) — fired repeatedly during drag.
- `dragend` (`DragEndEvent`) — drag ends.
- `moveend` (`Event`) — marker stops moving.

**Methods**:
- `getLatLng() → LatLng`
- `setLatLng(<LatLng> latlng) → this`
- `setZIndexOffset(<Number> offset) → this`
- `getIcon() → Icon`
- `setIcon(<Icon> icon) → this`
- `getElement() → HTMLElement`
- `setOpacity(<Number> opacity) → this`
- `toGeoJSON(<Number|false> precision?) → Object` — GeoJSON Point Feature.

**Properties**:
- `dragging: Handler` — drag handler (only valid when on map).

---

> **See also**: [`../base-classes/L.Layer.md`](../base-classes/L.Layer.md) for inherited methods (`addTo`, `bindPopup`, `bindTooltip`, etc.).
