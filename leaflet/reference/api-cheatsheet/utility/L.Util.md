# `L.Util` (namespace)

**Static functions**:
- `L.Util.stamp(<Object> obj) → Number` — unique ID (assigns if missing).
- `L.Util.throttle(<Function> fn, <Number> time, <Object> context) → Function` — rate-limit `fn` to one call per `time` ms.
- `L.Util.wrapNum(<Number> num, <Number[]> range, <Boolean> includeMax?) → Number` — wrap into `[range[0], range[1]]`.
- `L.Util.falseFn() → Function` — always returns `false`.
- `L.Util.formatNum(<Number> num, <Number|false> precision?) → Number` — round to `precision` (default 6). `false` skips.
- `L.Util.splitWords(<String> str) → String[]` — split on whitespace.
- `L.Util.setOptions(<Object> obj, <Object> options) → Object` — merge options.
- `L.Util.template(<String> str, <Object> data) → String` — `{a}` placeholders.

**Properties**:
- `lastId: Number` — last ID used by `stamp()`.
