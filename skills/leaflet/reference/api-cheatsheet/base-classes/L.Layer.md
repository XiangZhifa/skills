# `L.Layer` (abstract — never instantiated directly)

Base class for all layers. Inherits from `Evented`.

**Options**:
- `pane: String` — default: `'overlayPane'`. Map pane.
- `attribution: String` — default: `null`. Attribution text.

**Events**:
- `add` (`Event`) — layer added to map.
- `remove` (`Event`) — layer removed from map.
- `popupopen` (`PopupEvent`) — popup bound to layer opened.
- `popupclose` (`PopupEvent`) — popup closed.
- `tooltipopen` (`TooltipEvent`) — tooltip opened.
- `tooltipclose` (`TooltipEvent`) — tooltip closed.

**Methods** (inherited by all layers):
- `addTo(<Map|LayerGroup> map) → this`
- `remove() → this`
- `removeFrom(<Map> map) → this`
- `removeFrom(<LayerGroup> group) → this`
- `getPane(<String> name?) → HTMLElement`
- `getAttribution() → String`
- `bindPopup(<String|HTMLElement|Function|Popup> content, <Popup options> options?) → this`
- `unbindPopup() → this`
- `openPopup(<LatLng> latlng?) → this`
- `closePopup() → this`
- `togglePopup() → this`
- `isPopupOpen() → Boolean`
- `setPopupContent(<String|HTMLElement|Popup> content) → this`
- `getPopup() → Popup`
- `bindTooltip(<String|HTMLElement|Function|Tooltip> content, <Tooltip options> options?) → this`
- `unbindTooltip() → this`
- `openTooltip(<LatLng> latlng?) → this`
- `closeTooltip() → this`
- `toggleTooltip() → this`
- `isTooltipOpen() → Boolean`
- `setTooltipContent(<String|HTMLElement|Tooltip> content) → this`
- `getTooltip() → Tooltip`

**Extension methods** (subclasses must implement):
- `onAdd(<Map> map) → this` — create DOM, add listeners.
- `onRemove(<Map> map) → this` — cleanup.
- `getEvents() → Object` — `{eventName: handler}` — optional, auto-attached.
- `getAttribution() → String` — optional, attribution text.
- `beforeAdd(<Map> map) → this` — optional, called before `onAdd`.

---

> **See also**: [`L.Evented.md`](L.Evented.md) for inherited event methods.
