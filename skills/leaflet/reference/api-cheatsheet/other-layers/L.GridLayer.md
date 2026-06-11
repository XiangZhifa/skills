# `L.GridLayer(options?) → GridLayer instance`

Generic class for handling a tiled grid of HTML elements. Base class for tile layers. Extends `Layer`.

**Options**:
- `tileSize: Number|Point` — default: `256`. Tile size in pixels.
- `opacity: Number` — default: `1.0`.
- `updateWhenIdle: Boolean` — default: `true` on mobile, `false` on desktop.
- `updateWhenZooming: Boolean` — default: `true`. Update during smooth zoom.
- `updateInterval: Number` — default: `200`. ms between updates during pan.
- `zIndex: Number` — default: `1`.
- `bounds: LatLngBounds` — default: `undefined`. Limit tile load to bounds.
- `minZoom: Number` — default: `0`.
- `maxZoom: Number` — default: `undefined`.
- `maxNativeZoom: Number` — default: `undefined`. Source's max zoom.
- `minNativeZoom: Number` — default: `undefined`. Source's min zoom.
- `noWrap: Boolean` — default: `false`. Don't wrap around antimeridian.
- `pane: String` — default: `'tilePane'`.
- `className: String` — default: `''`.
- `keepBuffer: Number` — default: `2`. Rows/cols of tiles to keep during pan.
- `attribution: String` — default: `null`.

**Events**:
- `loading` (`Event`) — starts loading tiles.
- `tileunload` (`TileEvent`) — tile removed.
- `tileloadstart` (`TileEvent`) — tile starts loading.
- `tileerror` (`TileErrorEvent`) — tile load error.
- `tileload` (`TileEvent`) — tile loaded.
- `load` (`Event`) — all visible tiles loaded.

**Methods**:
- `bringToFront() → this`
- `bringToBack() → this`
- `getContainer() → HTMLElement`
- `setOpacity(<Number> opacity) → this`
- `setZIndex(<Number> zIndex) → this`
- `isLoading() → Boolean`
- `redraw() → this` — clear and re-request tiles.
- `getTileSize() → Point`

**Extension point**:
- `createTile(<Object> coords, <Function> done?) → HTMLElement` — **must be overridden by subclasses**. `coords` has `{x, y, z}`. Call `done(error, tile)` for async.

---

> **See also**: [`../base-classes/L.Layer.md`](../base-classes/L.Layer.md) for inherited methods.
