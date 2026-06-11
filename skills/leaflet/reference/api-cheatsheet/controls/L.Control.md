# `L.Control` (abstract base)

Base class for all controls. Extends `L.Class` (no `Layer`).

**Options**:
- `position: String` — default: `'topright'`. One of `'topleft'|'topright'|'bottomleft'|'bottomright'`.

**Methods**:
- `getPosition() → String`
- `setPosition(<String> position) → this`
- `getContainer() → HTMLElement`
- `addTo(<Map> map) → this`
- `remove() → this`

**Extension methods** (subclasses must implement):
- `onAdd(<Map> map) → HTMLElement` — return the container element, attach listeners.
- `onRemove(<Map> map)` — clean up listeners added in `onAdd`.

---

> All controls inherit from `L.Control`. See individual control pages for specific options.
