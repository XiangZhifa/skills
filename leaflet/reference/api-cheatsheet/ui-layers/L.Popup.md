# `L.Popup(options?, source?) → Popup instance` / `L.Popup(latlng, options?) → Popup instance`

Used to open popups in certain places of the map. Extends `DivOverlay`.

**Options** (inherits from `DivOverlay`):
- `pane: String` — default: `'popupPane'`.
- `offset: Point` — default: `Point(0, 7)`.
- `maxWidth: Number` — default: `300`. Max width in px.
- `minWidth: Number` — default: `50`. Min width in px.
- `maxHeight: Number` — default: `null`. Creates scrollable container if content exceeds.
- `autoPan: Boolean` — default: `true`. Animate panning to fit popup.
- `autoPanPaddingTopLeft: Point` — default: `null`. Top-left margin after autopan.
- `autoPanPaddingBottomRight: Point` — default: `null`. Bottom-right margin after autopan.
- `autoPanPadding: Point` — default: `Point(5, 5)`. Sets both autopan paddings.
- `keepInView: Boolean` — default: `false`. Prevent panning popup off-screen.
- `closeButton: Boolean` — default: `true`. Show close button.
- `closeButtonLabel: String` — default: `'Close popup'`. Aria-label for close button.
- `autoClose: Boolean` — default: `true`. Close when another popup opens.
- `closeOnEscapeKey: Boolean` — default: `true`. Close on ESC.
- `closeOnClick: Boolean` — default: `*` (inherits map's `closePopupOnClick`).
- `className: String` — default: `''`. Custom CSS class.
- `trackResize: Boolean` — default: `true`. Reposition on content resize.

**Methods**:
- `openOn(<Map> map) → this` — open and replace any existing popup (alternative to `map.openPopup(popup)`).

---

> **See also**: [`L.DivOverlay.md`](L.DivOverlay.md) for inherited options/events/methods.
