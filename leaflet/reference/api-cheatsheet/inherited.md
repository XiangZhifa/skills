# Shared Inherited API (Reference)

Almost every Layer/Control subclass inherits the following from `L.Layer` + `L.Evented`. They are listed once here rather than repeated under every class.

### From `L.Evented`
- `.on(type, fn, context?) → this`
- `.on(eventMap) → this`
- `.off(type, fn?, context?) → this`
- `.off(eventMap) → this`
- `.off() → this`
- `.fire(type, data?, propagate?) → this`
- `.listens(type, propagate?) → Boolean`
- `.once(...args) → this`
- `.addEventParent(obj) → this`
- `.removeEventParent(obj) → this`

### From `L.Layer` (lifecycle)
- `.addTo(map) → this`
- `.remove() → this`
- `.removeFrom(map) → this`
- `.removeFrom(group) → this`
- `.getPane(name?) → HTMLElement`
- `.getAttribution() → String`

### From `L.Layer` (popup)
- `.bindPopup(content, options?) → this`
- `.unbindPopup() → this`
- `.openPopup(latlng?) → this`
- `.closePopup() → this`
- `.togglePopup() → this`
- `.isPopupOpen() → Boolean`
- `.setPopupContent(content) → this`
- `.getPopup() → Popup`

### From `L.Layer` (tooltip)
- `.bindTooltip(content, options?) → this`
- `.unbindTooltip() → this`
- `.openTooltip(latlng?) → this`
- `.closeTooltip() → this`
- `.toggleTooltip() → this`
- `.isTooltipOpen() → Boolean`
- `.setTooltipContent(content) → this`
- `.getTooltip() → Tooltip`

### From `L.Layer` (events)
- `add` (`Event`)
- `remove` (`Event`)
- `popupopen` (`PopupEvent`)
- `popupclose` (`PopupEvent`)
- `tooltipopen` (`TooltipEvent`)
- `tooltipclose` (`TooltipEvent`)

### From `L.InteractiveLayer` (pointer events)
- `click` (`PointerEvent`)
- `dblclick` (`PointerEvent`)
- `pointerdown`, `pointerup`, `pointerover`, `pointerout` (`PointerEvent`)
- `contextmenu` (`PointerEvent`)

### From `L.Control` (base)
- `.getPosition() → String`
- `.setPosition(position) → this`
- `.getContainer() → HTMLElement`
- `.addTo(map) → this`
- `.remove() → this`

### Inherited options (most layers/controls)
- `pane: String` — default: `'overlayPane'` (Layer) or `'tilePane'` (GridLayer) or specific.
- `attribution: String` — default: `null`.
- `interactive: Boolean` — default: `true`.
- `bubblingPointerEvents: Boolean` — default: `true`.
