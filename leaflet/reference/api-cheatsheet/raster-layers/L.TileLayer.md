# `L.TileLayer(urlTemplate, options?) → TileLayer instance`

Used to load and display tile layers on the map. Extends `GridLayer`.

**URL template**: `https://{s}.somedomain.com/blabla/{z}/{x}/{y}{r}.png` where `{s}` = subdomain, `{z}` = zoom, `{x}`/`{y}` = tile coords, `{r}` = `@2x` for retina.

**Options**:
- `minZoom: Number` — default: `0`.
- `maxZoom: Number` — default: `18`.
- `subdomains: String|String[]` — default: `'abc'`. Tile service subdomains.
- `errorTileUrl: String` — default: `''`. Fallback image for failed tiles.
- `zoomOffset: Number` — default: `0`. Zoom number offset in URL.
- `tms: Boolean` — default: `false`. Inverse Y axis (TMS).
- `zoomReverse: Boolean` — default: `false`. `maxZoom - zoom` instead of `zoom`.
- `detectRetina: Boolean` — default: `false`. Load retina tiles.
- `crossOrigin: Boolean|String` — default: `false`. CORS attribute for tiles.
- `referrerPolicy: String` — default: `'strict-origin-when-cross-origin'`. `referrerPolicy` attribute.
- (inherits all `GridLayer` options)

**URL template custom keys**: Custom `{key}` in template are replaced from options. Example: `new TileLayer('https://{s}.example.com/{foo}/{z}/{x}/{y}.png', {foo: 'bar'})`.

**Events** (inherits from `GridLayer`):
- `tileabort` (`TileEvent`) — tile loading aborted.

**Methods** (inherits from `GridLayer`):
- `setUrl(<String> url, <Boolean> noRedraw?) → this` — update URL template.
- `createTile(<Object> coords, <Function> done?) → HTMLElement` — returns `<img>` element.
- `getTileUrl(<Object> coords) → String` — extension point for subclasses.

---

> **See also**: [`../other-layers/L.GridLayer.md`](../other-layers/L.GridLayer.md) for inherited options/events/methods.
