# `L.Handler` (abstract)

Base class for map interaction handlers.

**Methods**:
- `enable() → this`
- `disable() → this`
- `enabled() → Boolean`

**Extension methods** (subclasses must implement):
- `addHooks()` — called when enabled, attach event hooks.
- `removeHooks()` — called when disabled, remove event hooks.

**Static functions**:
- `L.Handler.addTo(<Map> map, <String> name) → this` — adds handler to map by name.
