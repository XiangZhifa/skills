# `L.FeatureGroup(layers?, options?) → FeatureGroup instance`

Extended `LayerGroup`:
- `bindPopup`/`bindTooltip` apply to all members.
- Events from members propagate to the group.
- Has `layeradd` and `layerremove` events. Extends `LayerGroup`.

**Events** (data: `LayerEvent`):
- `layeradd` — layer added to this FeatureGroup.
- `layerremove` — layer removed from this FeatureGroup.

**Methods**:
- `setStyle(<Path options> style) → this` — applies to all members with `setStyle`.
- `bringToFront() → this`
- `bringToBack() → this`
- `getBounds() → LatLngBounds`

---

> **See also**: [`L.LayerGroup.md`](L.LayerGroup.md), [`../base-classes/L.Layer.md`](../base-classes/L.Layer.md)
