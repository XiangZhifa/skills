# § 2 Map Basics / 地图基础

> **level:** 初
> **目标：** 在已有地图实例上添加标注、矢量图形与事件。

---

### 2.1 Add Marker + Popup / 加标注与弹窗 ★

- **level:** 初
- **api:** `L.marker(latlng, options?)` + `marker.bindPopup(content)` + `marker.openPopup()`
- **depends:** § 1.4
- **snippet:**

```js
// 单个 marker
L.marker([51.5, -0.09])
  .addTo(map)
  .bindPopup('<b>Hello!</b><br>I am a popup.')
  .openPopup();

// 也可传 HTMLElement 而不是 HTML 字符串（推荐用于用户输入，防 XSS）
const el = document.createElement('div');
el.textContent = '来自 textContent 的安全弹窗';
L.marker([51.51, -0.08]).addTo(map).bindPopup(el);

// 关闭弹窗：marker.closePopup() / map.closePopup()
```

- **pitfall:**
  - `bindPopup` 默认传入 HTML 字符串，会被渲染。**用户输入必须用 `textContent` 或先 sanitize**。
  - 同一时刻地图上只会有一个 `map.openPopup()` 自动打开的 popup，新开旧的会关。
- **related:** § 4.1 自定义 icon、§ 4.3 Tooltip
- **reference:** https://leafletjs.com/reference.html#marker
- **example:** `examples/02-marker-popup.html`

---

### 2.2 Polyline / Polygon / Circle / Rectangle / 画线 / 多边形 / 圆 / 矩形

- **level:** 初
- **api:** `L.polyline(latlngs, options?)` / `L.polygon(...)` / `L.circle(center, options?)` / `L.rectangle(bounds, options?)`
- **depends:** § 1.4
- **snippet:**

```js
// 折线
L.polyline([[51.5, -0.09], [51.51, -0.08], [51.52, -0.07]], {
  color: 'red', weight: 3, opacity: 0.7
}).addTo(map);

// 多边形（latlngs[0] !== latlngs[last]，自动闭合）
L.polygon([[[51.5, -0.09], [51.5, -0.08], [51.51, -0.08], [51.51, -0.09]]], {
  color: 'blue', fillColor: 'lightblue', fillOpacity: 0.5
}).addTo(map);

// 圆（单位：米，CRS.EPSG3857 下精确）
L.circle([51.508, -0.11], {
  radius: 200, color: 'green', fillColor: 'green', fillOpacity: 0.3
}).addTo(map);

// 矩形（LatLngBounds）
const bounds = L.latLngBounds([[51.49, -0.10], [51.50, -0.08]]);
L.rectangle(bounds, {color: 'purple', weight: 2}).addTo(map);
```

- **pitfall:**
  - `L.circle` 的 `radius` 单位是**米**（取决于 `map.options.crs`），不是像素。
  - 想要像素固定大小的圆，用 `L.circleMarker`（见 API cheatsheet）。
- **related:** § 3.3 GeoJSON（多要素批量）、§ 6.1 Canvas 渲染（>100 个要素时）
- **reference:** https://leafletjs.com/reference.html#polyline

---

### 2.3 Map Events / 地图事件

- **level:** 初
- **api:** `map.on(event, handler)` / `map.off(event, handler)` / `map.once(event, handler)`
- **depends:** § 1.4
- **snippet:**

```js
// 常用事件
map.on('click', (e) => {
  console.log('Clicked at', e.latlng);  // L.LatLng
  L.marker(e.latlng).addTo(map);
});

map.on('zoomend', () => {
  console.log('Zoom now:', map.getZoom());
});

map.on('moveend', () => {
  console.log('Center now:', map.getCenter());
});

map.on('mousemove', (e) => {
  document.getElementById('coord').textContent = `${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;
});

// 一次性事件
map.once('load', () => console.log('Map loaded'));
```

- **pitfall:**
  - 移动端没有 `dblclick`；`tap` 替代，Leaflet 自动模拟 300ms 延迟内的双击。
  - 频繁事件（`mousemove` / `move`）要做节流，否则性能崩。
- **related:** § 5.1 setView 触发 moveend、§ 7.5 自定义 Handler
- **reference:** https://leafletjs.com/reference.html#map-event
