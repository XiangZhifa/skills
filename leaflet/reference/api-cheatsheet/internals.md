# Internal Implementation Details

> Class system hooks, renderer internals, and BlanketOverlay — for plugin authors and advanced customization.

---

## Class System — Internal Hooks

The `L.Class` system supports lifecycle hooks via `addInitHook`. These run on instance construction.

**Available hooks**:
- `L.Class.addInitHook(<Function> fn)` — runs `fn.call(this)` after `initialize()`.
- `L.Class.addInitHook(<String> methodName, ...args)` — runs `this[methodName](...args)` after `initialize()`.

**Built-in hooks used internally**:
- `beforeInit` — called before `initialize`.
- `initialize` — the constructor body.
- `afterInit` — called after `initialize`.

Example:
```js
const MyLayer = L.Layer.extend({
  initialize(latlng, options) {
    L.setOptions(this, options);
    this._latlng = latlng;
  },
});

// Add a hook to all Layer instances:
L.Layer.addInitHook(function () {
  if (this._latlng) {
    this._latlng = L.latLng(this._latlng); // normalize
  }
});
```

**Static class methods** (called on the class, not instances):
- `MyClass.include(Mixin)` — copies `Mixin`'s properties/methods onto `MyClass.prototype`.
- `MyClass.extend(Properties)` — creates a subclass.
- `MyClass.setDefaultOptions(Options)` — set defaults (merged up the inheritance chain).
- `MyClass.addInitHook(...)` — register init hook.
- `MyClass.include(Mixin)` is **the** way to compose behavior in Leaflet.

**Mixin example**:
```js
const MyMixin = {
  myMethod() { return this.options.foo; },
};

L.Marker.include(MyMixin);
// Now every Marker has .myMethod()
```

---

## `L.Renderer` (abstract) — internal details

`L.SVG` and `L.Canvas` extend `L.Renderer`. Renderers are **implicit layer groups** for all `Path`s.

### How paths find a renderer
1. If a `Path` has `renderer` option set, it uses that instance.
2. Otherwise, the map's default renderer is used (auto-created `SVG` or `Canvas` based on `Map.preferCanvas`).
3. If the path's `pane` differs from the renderer's pane, the renderer takes precedence.

### Renderer vs custom pane
- Setting `renderer` on a path **overrides** its `pane` option.
- To control ordering, use `pane` + `bringToFront`/`bringToBack` on paths.

### Difference: `SVG` vs `Canvas`
| Feature              | `SVG`                | `Canvas`                |
|----------------------|----------------------|-------------------------|
| Renderer             | `L.SVG`              | `L.Canvas`              |
| Best for             | < few thousand paths | many paths / animated   |
| Hit testing          | Per-element DOM      | Manual (r.hitTest)      |
| Style updates        | Cheap                | Must re-render scene    |
| Pixel-perfect zoom   | Yes                  | Possible blur at zoom   |

Both extend `L.Renderer` and have the same options:
- `padding: Number` — default: `0.1`
- `continuous: Boolean` — default: `false`. **Cannot be `true`** for renderers.

---

## `L.BlanketOverlay` — internal details

Used internally by `Renderer`. Subclasses define a single HTML element that "blankets" the entire map surface.

### Default implementation
The base `BlanketOverlay` already provides:
- `addTo(map)` / `remove()` lifecycle (inherited from `Layer`).
- Clip area calculation (using `padding`).
- Tracking of map's `move`/`zoom`/`viewreset`/`zoomanim`/`moveend` events.

### Subclassing example (custom blanket)
```js
const MyBlanket = L.BlanketOverlay.extend({
  _initContainer() {
    const div = L.DomUtil.create('div', 'my-blanket');
    this._container = div;
  },
  _destroyContainer() {
    L.DomUtil.remove(this._container);
    this._container = null;
  },
  _resizeContainer() {
    const size = this._map.getSize();
    return L.point(size.x, size.y); // CSS px
  },
  _onSettled() {
    // main render work
  },
});
```

**Events** (from `Layer`):
- `add`, `remove`, `popupopen`, `popupclose`, `tooltipopen`, `tooltipclose`.
