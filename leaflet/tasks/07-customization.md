# § 7 Customization / 深度定制

> **level:** 高
> **目标：** 改坐标系、写自定义 Layer / Control / Handler。

---

### 7.1 CRS.Simple (image / game maps) / 自定义坐标系（图像 / 游戏地图）★

- **level:** 高
- **api:** `L.CRS.Simple` + `L.map('map', { crs, minZoom, maxZoom })`
- **depends:** § 3.5 ImageOverlay
- **snippet:**

```js
// 1) 简单图像地图：bounds = 图像像素坐标
const bounds = [[0, 0], [1000, 1000]];   // y=0 在上, x=0 在左
const map = L.map('map', {
  crs: L.CRS.Simple,
  minZoom: -2,                // 允许缩小
  maxZoom: 4,
  zoomSnap: 0.25
});

L.imageOverlay('/maps/floorplan.png', bounds).addTo(map);
map.fitBounds(bounds);

// 2) 游戏地图（D&D 风格）：先 y 反转，再 fitBounds
const gameBounds = L.latLngBounds([[0, 0], [1000, 1000]]);
const map2 = L.map('game', {
  crs: L.CRS.Simple,
  minZoom: -2,
  maxZoom: 3
});
L.imageOverlay('/maps/level1.png', [[1000, 0], [0, 1000]]).addTo(map2);  // 注意 y 反
map2.fitBounds([[0, 0], [1000, 1000]]);
```

- **pitfall:**
  - `L.CRS.Simple` 默认 y 轴向下；但 Leaflet 的 lat/lng y 向上。两个轴得反过来，否则地图上下颠倒。
  - `zoomSnap: 0.25` 让缩放粒度更细，对游戏地图友好。
- **related:** § 3.5 ImageOverlay、§ 7.2 Custom CRS
- **reference:** https://leafletjs.com/reference.html#crs-simple
- **example:** `examples/05-crs-simple.html`

---

### 7.2 Custom CRS / 自定义坐标参考系

- **level:** 高
- **api:** `L.CRS` 子类
- **depends:** § 7.1
- **snippet:**

```js
// 1) 切换到 EPSG:4326（地理坐标系，单位度，瓦片要 4326 切片）
const map = L.map('map', {
  crs: L.CRS.EPSG4326,        // 适合非 OSM 切片源
  center: [0, 0],
  zoom: 2
});

// 2) 完全自定义（扩展 L.CRS）
const MyCRS = L.extend({}, L.CRS, {
  code: 'MY:1234',
  projection: L.Projection.LonLat,    // 占位：经纬度等距
  transformation: new L.Transformation(1, 0, 1, 0),
  distance: (latlng1, latlng2) => latlng1.distanceTo(latlng2)
});

const map2 = L.map('map', { crs: MyCRS, ... });
```

- **pitfall:**
  - 切换 CRS 后，**已添加的 tile layer 必须用同 CRS 切片**；OSM 切片只能用 EPSG:3857。
  - `wrapLat` / `wrapLng` 控制世界环绕；自定义时如不环绕会卡在世界边缘。
- **related:** § 7.1、`reference/api-cheatsheet.md` § L.CRS
- **reference:** https://leafletjs.com/reference.html#crs

---

### 7.3 Custom L.Layer / 自定义图层 ★

- **level:** 高
- **api:** `L.Layer.extend({ initialize, onAdd, onRemove, ... })`
- **depends:** § 2 / § 3
- **snippet:**

```js
// 1) 最简自定义 layer：在 onAdd 里加 DOM，onRemove 里清
const HighlightBox = L.Layer.extend({
  initialize: function (bounds, options) {
    L.setOptions(this, options);
    this._bounds = bounds;
  },
  onAdd: function (map) {
    this._el = L.DomUtil.create('div', 'highlight-box', map.getPanes().overlayPane);
    this._update();
    map.on('moveend zoomend resize', this._update, this);
  },
  onRemove: function (map) {
    L.DomUtil.remove(this._el);
    map.off('moveend zoomend resize', this._update, this);
  },
  _update: function () {
    const nw = this._bounds.getNorthWest();
    const se = this._bounds.getSouthEast();
    const tl = map.latLngToLayerPoint(nw);
    const br = map.latLngToLayerPoint(se);
    L.DomUtil.setPosition(this._el, tl);
    this._el.style.width  = (br.x - tl.x) + 'px';
    this._el.style.height = (br.y - tl.y) + 'px';
  }
});

const box = new HighlightBox(bounds, {}).addTo(map);
```

- **pitfall:**
  - 事件订阅一定要在 `onRemove` 解绑，否则 layer 删了但事件还在触发（内存泄漏 + 报错）。
  - 涉及 `latLngToLayerPoint` 的 layer 必须监听 `moveend` / `zoomend` / `resize` 重算。
- **related:** § 7.4 Custom Control、§ 7.5 Custom Handler
- **reference:** https://leafletjs.com/reference.html#layer
- **example:** `examples/06-custom-layer.html`

---

### 7.4 Custom L.Control / 自定义控件

- **level:** 高
- **api:** `L.Control.extend({ onAdd, onRemove })`
- **depends:** § 3.2
- **snippet:**

```js
const PrintControl = L.Control.extend({
  options: { position: 'topleft' },
  onAdd: function (map) {
    const btn = L.DomUtil.create('button', 'leaflet-bar leaflet-control print-btn');
    btn.innerHTML = '🖨';
    btn.title = '打印';
    L.DomEvent.on(btn, 'click', L.DomEvent.stopPropagation)
              .on(btn, 'click', L.DomEvent.preventDefault)
              .on(btn, 'click', () => window.print());
    return btn;
  },
  onRemove: function (map) {
    // no-op
  }
});

map.addControl(new PrintControl({ position: 'topleft' }));
```

- **pitfall:**
  - 控件上的 `click` 必须 `stopPropagation` + `preventDefault`，否则会触发地图点击事件。
  - `L.Control` 默认被 `L.DomEvent.disableClickPropagation(container)` 保护，但你自定义的子元素仍需手动处理。
- **related:** § 7.3、§ 7.5
- **reference:** https://leafletjs.com/reference.html#control

---

### 7.5 Custom L.Handler / 自定义交互

- **level:** 高
- **api:** `L.Handler.extend({ addHooks, removeHooks })`
- **depends:** § 7.4
- **snippet:**

```js
// 一个简单的"双击地图随机加点"handler
const RandomPointHandler = L.Handler.extend({
  addHooks: function () {
    L.DomEvent.on(this._map, 'dblclick', this._onDblClick, this);
  },
  removeHooks: function () {
    L.DomEvent.off(this._map, 'dblclick', this._onDblClick, this);
  },
  _onDblClick: function (e) {
    L.DomEvent.stop(e);   // 阻止地图默认的 dblclick zoom
    const { lat, lng } = e.latlng;
    L.circleMarker([lat + (Math.random()-0.5)*0.01, lng + (Math.random()-0.5)*0.01], {
      radius: 6, color: 'orange'
    }).addTo(this._map);
  }
});

map.addHandler('randomPoint', RandomPointHandler);
map.randomPoint.enable();
```

- **pitfall:**
  - 想阻止默认行为必须 `L.DomEvent.stop(e)`，否则地图 dblclick 会同时放大。
  - 多个 handler 可并存；按 `addHandler(name, Class)` 注册，`map.<name>.enable()` 启用。
- **related:** § 7.3、§ 7.4
- **reference:** https://leafletjs.com/reference.html#handler
