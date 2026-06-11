# § 3 Layer Management / 图层管理

> **level:** 中
> **目标：** 组织多个图层，让用户能切换底图、显示/隐藏叠加层。

---

### 3.1 LayerGroup & FeatureGroup / 图层组与要素组

- **level:** 中
- **api:** `L.layerGroup(layers?)` / `L.featureGroup(layers?)`
- **depends:** § 2
- **snippet:**

```js
// LayerGroup: 单纯聚合
const cities = L.layerGroup([
  L.marker([51.5, -0.09]),
  L.marker([51.51, -0.08])
]).addTo(map);

// FeatureGroup: 继承 LayerGroup，额外支持 getBounds() 和触发 'click' 事件冒泡
const parks = L.featureGroup([
  L.polygon([[[51.49, -0.10], [51.49, -0.08], [51.50, -0.08], [51.50, -0.10]]])
]).addTo(map);

// 一键清空
cities.clearLayers();
parks.eachLayer((layer) => console.log(layer));
```

- **pitfall:**
  - `LayerGroup` 不参与 GeoJSON 的 `getBounds()`，但 `FeatureGroup` 会。
  - `addLayer`/`removeLayer` 后如希望重排 z-index 需用 `bringToFront()` / `bringToBack()`。
- **related:** § 3.2 LayersControl、§ 3.3 GeoJSON
- **reference:** https://leafletjs.com/reference.html#layergroup

---

### 3.2 LayersControl / 底图与叠加层切换控件

- **level:** 中
- **api:** `L.control.layers(baseLayers, overlays, options?)`
- **depends:** § 3.1
- **snippet:**

```js
const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19, attribution: '© OSM'
});
const carto = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
  maxZoom: 19, attribution: '© CARTO'
});

const cities = L.layerGroup([/* markers */]);
const parks  = L.featureGroup([/* polygons */]);

const overlayMaps = { 'Cities': cities, 'Parks': parks };
const baseMaps    = { 'OSM': osm, 'Carto Light': carto };

L.control.layers(baseMaps, overlayMaps, { collapsed: true, position: 'topright' })
  .addTo(map);

// 默认添加一个底图
osm.addTo(map);
```

- **pitfall:**
  - LayersControl 只追踪**已创建**的 Layer 实例。`baseMaps`/`overlays` 里所有图层必须在 `addTo(map)` 之前创建。
  - 想默认勾选多个 overlay，直接 `.addTo(map)` 它们。
- **related:** § 3.1、§ 4.4 Custom Pane
- **reference:** https://leafletjs.com/reference.html#control-layers

---

### 3.3 GeoJSON Load + Style + bindPopup / 加载 GeoJSON ★

- **level:** 中
- **api:** `L.geoJSON(data, options?)` / `pointToLayer` / `onEachFeature` / `style`
- **depends:** § 2
- **snippet:**

```js
// 1) 直接渲染（内联 GeoJSON）
const geo = L.geoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: {name: 'A', mag: 3.2}, geometry: { type: 'Point', coordinates: [-0.09, 51.5] } },
    { type: 'Feature', properties: {name: 'B', mag: 5.4}, geometry: { type: 'Point', coordinates: [-0.08, 51.51] } }
  ]
}, {
  pointToLayer: (feature, latlng) => L.circleMarker(latlng, {
    radius: feature.properties.mag * 2,
    color: feature.properties.mag > 5 ? 'red' : 'blue',
    fillOpacity: 0.7
  }),
  onEachFeature: (feature, layer) => {
    layer.bindPopup(`<b>${feature.properties.name}</b><br>mag: ${feature.properties.mag}`);
  }
}).addTo(map);

// 2) 从 URL 加载
fetch('/data/points.geojson')
  .then(r => r.json())
  .then(data => L.geoJSON(data, { /* 同上 options */ }).addTo(map));
```

- **pitfall:**
  - GeoJSON 坐标顺序是 `[lng, lat]`，但 Leaflet API 全部用 `[lat, lng]`，**千万别写反**。
  - 大量点（>500）务必加聚合（见 `plugins/10-core.md` § MarkerCluster）或切到 Canvas 渲染（§ 6.1）。
  - 想让 popup 点击聚焦：`layer.openPopup()`。
- **related:** § 2.2（path 系列 API）、§ 6.1（性能）、`plugins/10-core.md` § MarkerCluster
- **reference:** https://leafletjs.com/reference.html#geojson
- **example:** `examples/03-geojson.html`

---

### 3.4 WMS Tile Layer / WMS 瓦片图层

- **level:** 中
- **api:** `L.tileLayer.wms(url, options)`
- **depends:** § 1.4
- **snippet:**

```js
L.tileLayer.wms('https://ahocevar.com/geoserver/wms', {
  layers: 'usa:states',
  format: 'image/png',
  transparent: true,
  version: '1.1.0',
  attribution: 'GeoServer'
}).addTo(map);
```

- **pitfall:**
  - 一些 WMS 服务需要 CORS 允许；Leaflet 端无能为力，WMS 服务端要支持。
  - `transparent: true` 让 WMS 不带底色，叠在底图上。
  - 旧版 WMS 1.1.0 用 `srs`，新版 1.3.0 用 `crs`，二者不可混。
- **related:** § 3.3 GeoJSON、`plugins/10-core.md` § Vector tiles
- **reference:** https://leafletjs.com/reference.html#tilelayer-wms

---

### 3.5 ImageOverlay / VideoOverlay / 图像 / 视频叠加

- **level:** 中
- **api:** `L.imageOverlay(url, bounds, options?)` / `L.videoOverlay(url, bounds, options?)`
- **depends:** § 1.4
- **snippet:**

```js
// 静态图叠加（CRS 任意，例如 CRS.Simple 时是图层坐标系）
const bounds = [[40.712, -74.227], [40.774, -74.125]];
L.imageOverlay('https://placehold.co/600x400', bounds, {
  opacity: 0.8,
  alt: 'NYC map',
  interactive: true   // 可点击 / 拖动
}).addTo(map);

// 视频叠加（mp4/webm）
L.videoOverlay('https://example.com/clip.mp4', bounds, {
  autoplay: true, loop: true, muted: true
}).addTo(map);
```

- **pitfall:**
  - 视频叠加消耗大，移动端慎用。
  - `interactive: true` 让图参与点击事件，否则鼠标穿透。
- **related:** § 7.1 CRS.Simple（最常配合 image overlay 用来显示室内图 / 游戏地图）
- **reference:** https://leafletjs.com/reference.html#imageoverlay
