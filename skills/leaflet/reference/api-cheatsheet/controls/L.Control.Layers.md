# `L.Control.Layers(baseLayers?, overlays?, options?) → LayersControl instance`

Switches base layers (radio) and overlays (checkboxes). Extends `Control`.

**Options**:
- `collapsed: Boolean` — default: `true`. Collapse into icon.
- `collapseDelay: Number` — default: `0`. ms to keep open.
- `autoZIndex: Boolean` — default: `true`. Assign increasing zIndex to layers.
- `hideSingleBase: Boolean` — default: `false`. Hide if only one base layer.
- `sortLayers: Boolean` — default: `false`. Sort layer entries.
- `sortFunction: Function` — default: alphabetical by name. Signature: `sortFunction(layerA, layerB, nameA, nameB)`.
- `position: String` — default: `'topright'` (inherited).

**Methods**:
- `addBaseLayer(<Layer> layer, <String> name) → this`
- `addOverlay(<Layer> layer, <String> name) → this`
- `removeLayer(<Layer> layer) → this`
- `expand() → this`
- `collapse() → this`

**Events fired on the map** (data: `LayersControlEvent`):
- `baselayerchange` — base layer changed.
- `overlayadd` — overlay selected.
- `overlayremove` — overlay deselected.

---

> **See also**: [`L.Control.md`](L.Control.md) for inherited methods.
