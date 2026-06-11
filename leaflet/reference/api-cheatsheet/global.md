# Global Switches

### `L.Icon.Default` (the blue marker)

Trivial subclass of `Icon` representing the default marker image. To customize:

```js
L.Icon.Default.prototype.options = { /* Icon options */ };
// or
L.Icon.Default.imagePath = '...'; // custom path
```

To **completely replace** the default icon, override `Marker.prototype.options.icon`.

---

### `L.version` (string constant)

Current Leaflet version (e.g. `'1.9.4'`).

```js
import { version } from 'leaflet';
console.log(version); // "1.9.4"
```

---

### `L.noConflict()` (UMD only — not available with ESM imports)

Restores the `L` global to its original value and returns the Leaflet namespace:

```html
<script src="other-lib.js"></script> <!-- L = other lib -->
<script src="leaflet.js"></script>   <!-- L = Leaflet -->
<script>
  const Leaflet = L.noConflict();
  // L is other lib again; use Leaflet.Map etc.
</script>
```
