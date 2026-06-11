# Installation, Security & Platform Notes

> CDN setup, security considerations, browser support, and TypeScript integration.

---

## Installation / Loading (CDN)

```html
<!-- CSS -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
      crossorigin="" />

<!-- JavaScript -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
        crossorigin=""></script>
```

ESM:
```js
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
```

---

## Security Note Summary

Anywhere the docs say **`String|HTMLElement`** content (Popup, Tooltip, DivIcon, bindPopup, bindTooltip, onEachFeature, etc.):
- If the string comes from user input or external data, **sanitize it** (e.g. with [DOMPurify](https://github.com/cure53/DOMPurify)).
- Or use an `HTMLElement` with `textContent` set, which is automatically safe.
- This is a real XSS vector in production maps.

---

## Browser support

- Modern Chrome, Firefox, Safari, Edge (last 2 versions).
- Mobile: iOS Safari 9+, Chrome Android (current).
- IE 11 has known limitations (no CSS animations in IE9, etc.).
- Pointer events preferred (with touch fallback via `L.Browser.touch`).

---

## TypeScript users

Leaflet 1.x is plain JavaScript. For TypeScript types, use the community-maintained:
- `@types/leaflet` on DefinitelyTyped.

Leaflet 2.x will ship official TypeScript types (alpha/beta in current v2.0.0-alpha.1).

```ts
import * as L from 'leaflet';

const map: L.Map = L.map('map').setView([51.505, -0.09], 13);
const marker: L.Marker = L.marker([51.5, -0.09]).addTo(map);
```
