# `L.PosAnimation() → PosAnimation instance`

Internal: smooth panning animation via CSS Transitions.

**Events** (data: `Event`):
- `start` — animation starts.
- `step` — fires continuously.
- `end` — animation ends.

**Methods**:
- `run(<HTMLElement> el, <Point> newPos, <Number> duration?, <Number> easeLinearity?)` — animate to position. Defaults: `duration=0.25`, `easeLinearity=0.5` (cubic-bezier 3rd arg).
- `stop()` — cancel.
