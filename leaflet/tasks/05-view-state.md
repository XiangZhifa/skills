# § 5 View & State / 视图与状态

> **level:** 中
> **目标：** 控制地图视图、读取状态、做坐标转换。

---

### 5.1 setView / flyTo / fitBounds / panTo / 视图控制

- **level:** 中
- **api:** `map.setView(center, zoom, options?)` / `map.flyTo(...)` / `map.fitBounds(bounds, options?)` / `map.panTo(latlng, options?)`
- **depends:** § 1.4
- **snippet:**

```js
// 1) 直接跳转（无动画）
map.setView([51.505, -0.09], 13);

// 2) 平滑飞行（flyTo 带缩放+平移插值）
map.flyTo([48.8566, 2.3522], 12, {
  duration: 1.5,            // 秒
  easeLinearity: 0.25
});

// 3) 适配 bounds（包含所有目标）
map.fitBounds([
  [51.49, -0.10],
  [51.52, -0.07]
], {
  padding: [20, 20],        // 距边缘的内边距
  maxZoom: 15
});

// 4) 平移
map.panTo([51.5, -0.09], { animate: true, duration: 0.5 });

// 停止当前动画
map.stop();
```

- **pitfall:**
  - `fitBounds` 触发的 zoom 会被 `zoomSnap` 吸附为最近整数；想精确控缩放，调 `setView`。
  - `flyTo` 在低性能设备上会卡，可设 `duration: 0` 退化为 `setView`。
- **related:** § 5.2 geolocation、§ 6.1 渲染性能
- **reference:** https://leafletjs.com/reference.html#map-setview

---

### 5.2 Browser Geolocation / 浏览器定位

- **level:** 中
- **api:** `map.locate(options?)` + `'locationfound'` / `'locationerror'` 事件
- **depends:** § 1.4
- **snippet:**

```js
map.locate({
  setView: true,            // 找到后自动定位
  maxZoom: 16,
  watch: false,             // true = 持续追踪（移动端）
  enableHighAccuracy: true
});

map.on('locationfound', (e) => {
  L.marker(e.latlng).addTo(map)
    .bindPopup(`你在 ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)} (精度 ${e.accuracy} m)`)
    .openPopup();
  L.circle(e.latlng, { radius: e.accuracy }).addTo(map);
});

map.on('locationerror', (e) => {
  alert('定位失败：' + e.message);
});

// 停止追踪
map.stopLocate();
```

- **pitfall:**
  - **HTTP（非 HTTPS）下浏览器拒绝 Geolocation API**。生产必须 HTTPS。
  - 桌面无 GPS 时精度可能差几百米；`enableHighAccuracy: true` 在桌面反而慢。
- **related:** § 5.1 setView
- **reference:** https://leafletjs.com/reference.html#map-locate

---

### 5.3 Coordinate Transformations / 坐标转换

- **level:** 高
- **api:** `map.project(latlng, zoom?)` / `map.unproject(point, zoom?)` / `map.layerPointToLatLng(point)` / `map.latLngToLayerPoint(latlng)` / `map.wrapLatLng(latlng)`
- **depends:** § 1.4
- **snippet:**

```js
const latlng = L.latLng(51.5, -0.09);

// 经纬度 → 像素（CRS 投影 + 缩放）
const point = map.project(latlng, map.getZoom());
console.log('Pixel:', point);  // L.Point

// 像素 → 经纬度
const back = map.unproject(point, map.getZoom());

// "layer 坐标"（相对地图 pane 原点，用于自定义 layer 内部计算）
const layerPt = map.latLngToLayerPoint(latlng);
const backLatLng = map.layerPointToLatLng(layerPt);

// 跨越国际日期变更线时归一化
const wrapped = map.wrapLatLng(L.latLng(0, 200));   // → (0, -160)
```

- **pitfall:**
  - `project`/`unproject` 是 CRS 投影 + zoom 缩放两步；不同 CRS 下结果差很多。
  - 自定义 layer（继承 `L.Layer`）的 `_onZoom` / `_onMove` 里要重新计算像素坐标。
- **related:** § 7.3 Custom L.Layer
- **reference:** https://leafletjs.com/reference.html#map-project
