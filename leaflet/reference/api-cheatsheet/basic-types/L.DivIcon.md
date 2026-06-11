# `L.DivIcon(options) → DivIcon instance`

Lightweight icon using a `<div>` instead of an image. Inherits from `Icon` (ignores `iconUrl` and shadow).

**Options** (inherits from `Icon`):
- `html: String|HTMLElement` — default: `''`. Inner HTML.
- `bgPos: Point` — default: `[0, 0]`. Background position offset.

**Methods**:
- `createIcon(<HTMLElement> oldIcon?) → HTMLElement`
- `createShadow(<HTMLElement> oldIcon?) → HTMLElement`

---

> **See also**: [`L.Icon.md`](L.Icon.md)
