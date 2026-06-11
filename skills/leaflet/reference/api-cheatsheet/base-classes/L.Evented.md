# `L.Evented` (abstract — never instantiated)

Base class providing event methods. Used by `Map`, `Marker`, etc.

**Methods**:
- `on(<String> type, <Function> fn, <Object> context?) → this` — space-separated types allowed.
- `on(<Object> eventMap) → this`
- `off(<String> type, <Function> fn?, <Object> context?) → this` — omit `fn` to remove all of type.
- `off(<Object> eventMap) → this`
- `off() → this` — remove all listeners.
- `fire(<String> type, <Object> data?, <Boolean> propagate?) → this`
- `listens(<String> type, <Boolean> propagate?) → Boolean`
- `once(...args) → this` — same as `on` but listener fires once.
- `addEventParent(<Evented> obj) → this` — receive propagated events.
- `removeEventParent(<Evented> obj) → this`
