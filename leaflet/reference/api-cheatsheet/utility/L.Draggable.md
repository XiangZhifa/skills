# `L.Draggable(el, dragHandle?, preventOutline?, options?) → Draggable instance`

Makes a DOM element draggable. Works on any DOM element.

**Options**:
- `clickTolerance: Number` — default: `3`. Max px shift during click.

**Events**:
- `down` (`Event`) — drag about to start.
- `dragstart` (`Event`) — drag starts.
- `predrag` (`Event`) — fires before each position update.
- `drag` (`Event`) — fires continuously during drag.
- `dragend` (`DragEndEvent`) — drag ends.

**Methods**:
- `enable()` — enable dragging.
- `disable()` — disable dragging.
