# TileLayer URL Templates — Reference

The URL template supports placeholders:
- `{z}` — zoom level
- `{x}`, `{y}` — tile coordinates
- `{s}` — subdomain (rotates through `subdomains` option)
- `{r}` — `@2x` for retina (when `detectRetina: true`)
- Custom keys — replaced from options:

```js
L.tileLayer('https://{s}.example.com/{foo}/{z}/{x}/{y}.png', {
  foo: 'tiles',           // → /tiles/ in URL
  subdomains: 'abcd',     // → a, b, c, or d
  attribution: '...',
});
```

For non-standard tile servers (TMS, etc.):
- `tms: true` — flips Y axis.
- `zoomOffset: N` — adds `N` to zoom in URL.
- `zoomReverse: true` — uses `maxZoom - zoom` instead of `zoom`.

### Tile coordinate origin
- Web mercator: origin at top-left, Y increases downward.
- TMS (tms: true): origin at bottom-left, Y increases upward.
- EPSG:4326 tiles: origin at (-180, 90) (or (-180, -90) with `tms: true`).
