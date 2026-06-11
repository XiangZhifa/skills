# `L.Icon(options) → Icon instance`

Represents an icon to provide when creating a marker.

**Options**:
- `iconUrl: String` — default: `null` **(required)**. Image URL.
- `iconRetinaUrl: String` — default: `null`. Retina version URL.
- `iconSize: Point` — default: `null`. Image size in pixels.
- `iconAnchor: Point` — default: `null`. Tip of icon (relative to top-left).
- `popupAnchor: Point` — default: `[0, 0]`. Popup anchor (relative to icon anchor).
- `tooltipAnchor: Point` — default: `[0, 0]`. Tooltip anchor.
- `shadowUrl: String` — default: `null`. Shadow image URL.
- `shadowRetinaUrl: String` — default: `null`. Retina shadow URL.
- `shadowSize: Point` — default: `null`. Shadow size.
- `shadowAnchor: Point` — default: `null`. Shadow tip.
- `className: String` — default: `''`. CSS class for icon and shadow.
- `crossOrigin: Boolean|String` — default: `false`. CORS attribute.

**Methods**:
- `createIcon(<HTMLElement> oldIcon?) → HTMLElement` — returns `<img>`.
- `createShadow(<HTMLElement> oldIcon?) → HTMLElement` — returns shadow element.

### `L.Icon.Default` — the blue default marker

Subclass of `Icon`. To customize globally, set `L.Icon.Default.prototype.options`. To fully replace, override `Marker.prototype.options.icon`.

- `imagePath: String` — auto-detection of icon path (if non-standard layout).
