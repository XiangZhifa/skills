# `L.TileLayer.WMS(baseUrl, options) → TileLayer instance`

Used to display WMS services as tile layers. Extends `TileLayer`.

**Options**:
- `layers: String` — default: `''` **(required)**. Comma-separated WMS layers.
- `styles: String` — default: `''`. Comma-separated WMS styles.
- `format: String` — default: `'image/jpeg'`. Use `'image/png'` for transparency.
- `transparent: Boolean` — default: `false`.
- `version: String` — default: `'1.1.1'`. WMS version.
- `crs: CRS` — default: `null` (uses map's CRS).
- `uppercase: Boolean` — default: `false`. Uppercase WMS request param keys.

Any other custom options are sent as WMS request params (vendor params).

**Methods**:
- `setParams(<Object> params, <Boolean> noRedraw?) → this` — merge params, re-request tiles.

---

> **See also**: [`L.TileLayer.md`](L.TileLayer.md), [`../other-layers/L.GridLayer.md`](../other-layers/L.GridLayer.md)
