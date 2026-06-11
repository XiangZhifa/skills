# § 9 Core Plugins / 核心插件

> **level:** 中-高
> **目标：** 覆盖 90% 真实项目会用到的 10 个高优先级插件。每个卡片含「适用场景 + 安装 + 骨架 + 踩坑」。

---

### MarkerCluster / 标注聚合 ★

- **level:** 中
- **repo:** https://github.com/Leaflet/Leaflet.markercluster
- **use case:** 几百到几十万个点位显示，自动按缩放级别聚合。
- **install:**
  ```sh
  npm install leaflet.markercluster
  ```
  ```html
  <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css">
  <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css">
  <script src="https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"></script>
  ```
- **skeleton:**
  ```js
  const cluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 80,
    chunkedLoading: true   // 1000+ 点必开
  });
  // 添加 1000 个随机点
  for (let i = 0; i < 1000; i++) {
    cluster.addLayer(L.marker([
      51.5 + (Math.random() - 0.5) * 0.5,
      -0.09 + (Math.random() - 0.5) * 0.5
    ]));
  }
  map.addLayer(cluster);
  ```
- **pitfall:**
  - **必须配合 MarkerCluster CSS**，否则 cluster 圆圈是错位的。
  - `chunkedLoading: true` 分批加 layer，UI 不卡死；点位数 > 1000 时**必开**。
  - GeoJSON + Cluster：`L.geoJSON(data).eachLayer(l => cluster.addLayer(l))`，或直接 `L.geoJSON(data, { pointToLayer }).addTo(cluster)`。
- **related:** § 3.3 GeoJSON、`examples/07-markercluster.html`
- **source:** `../assets/docs/_plugins/clustering-decluttering/`

---

### Heatmap / 热力图

- **level:** 中
- **repo:** https://github.com/Leaflet/Leaflet.heat
- **use case:** 把点数据按密度上色，适合犯罪率、温度、人流。
- **install:**
  ```sh
  npm install leaflet.heat
  ```
  ```html
  <script src="https://unpkg.com/leaflet.heat@0.2.0/dist/leaflet-heat.js"></script>
  ```
- **skeleton:**
  ```js
  const points = [
    [51.5, -0.09, 0.5],   // [lat, lng, intensity 0-1]
    [51.51, -0.08, 0.8],
    // ...
  ];
  const heat = L.heatLayer(points, {
    radius: 25,
    blur: 15,
    maxZoom: 17,
    gradient: { 0.4: 'blue', 0.65: 'lime', 0.9: 'red' }
  }).addTo(map);
  ```
- **pitfall:**
  - **不是真热力图，是加权圆叠加**。数据点少时效果差。
  - 移动数据要 `heat.setLatLngs(newPoints)`，不要 `remove + add`。
- **related:** § 3.3 GeoJSON
- **source:** `../assets/docs/_plugins/heatmaps/`

---

### Draw & Edit / 绘制与编辑 ★

- **level:** 中
- **repo:** https://github.com/Leaflet/Leaflet.draw
- **use case:** 让用户在地图上画 / 改 / 删点线面（GIS 编辑器、标注工具）。
- **install:**
  ```sh
  npm install leaflet-draw
  ```
  ```html
  <link rel="stylesheet" href="https://unpkg.com/leaflet-draw@1.0.4/dist/leaflet.draw.css">
  <script src="https://unpkg.com/leaflet-draw@1.0.4/dist/leaflet.draw.js"></script>
  ```
- **skeleton:**
  ```js
  const drawnItems = new L.FeatureGroup().addTo(map);
  const drawControl = new L.Control.Draw({
    edit: { featureGroup: drawnItems },
    draw: { polygon: true, polyline: true, rectangle: true, circle: true, marker: true }
  });
  map.addControl(drawControl);

  map.on(L.Draw.Event.CREATED, (e) => {
    drawnItems.addLayer(e.layer);
  });
  ```
- **pitfall:**
  - 必须把绘制的 layer 加进 `FeatureGroup`，否则编辑模式看不到。
  - `L.Draw.Event.CREATED` 才是事件名（不是字符串 `'draw:created'`，那是 v2 之前）。
- **related:** § 7.3 Custom L.Layer、`examples/08-draw-edit.html`
- **source:** `../assets/docs/_plugins/edit-geometries/`

---

### Routing / 路径规划

- **level:** 中
- **repo:** https://github.com/perliedman/leaflet-routing-machine
- **use case:** 在地图上展示驾车 / 步行 / 骑行路线。
- **install:**
  ```sh
  npm install leaflet-routing-machine
  ```
  ```html
  <link rel="stylesheet" href="https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.css">
  <script src="https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.js"></script>
  ```
- **skeleton:**
  ```js
  L.Routing.control({
    waypoints: [L.latLng(51.5, -0.09), L.latLng(51.51, -0.08)],
    router: L.Routing.osrmv1({ serviceUrl: 'https://router.project-osrm.org/route/v1' }),
    formatter: new L.Routing.Formatter.Simple(),
    addWaypoints: true
  }).addTo(map);
  ```
- **pitfall:**
  - **默认 OSRM demo 服务有 rate limit**，生产换自己的 OSRM / GraphHopper / Mapbox Directions。
  - 离线场景需本地 OSRM .mmap。
- **related:** `../assets/docs/_plugins/routing/`
- **source:** `../assets/docs/_plugins/routing/`

---

### Geocoding / 地理编码

- **level:** 中
- **repo:** Nominatim（公共） / `Leaflet.GeoSearch`（封装）
- **use case:** 地址 ↔ 经纬度互转；输入"北京天安门"显示位置。
- **install:**
  ```sh
  # 选项 1：直接用 Nominatim（无需安装）
  # 选项 2：用社区封装（带 UI 控件）
  npm install leaflet-geosearch
  ```
- **skeleton:**
  ```js
  // 选项 A：直接调 Nominatim
  async function geocode(query) {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
    const data = await r.json();
    return data[0] ? L.latLng(data[0].lat, data[0].lon) : null;
  }
  geocode('Beijing').then((ll) => map.setView(ll, 12));

  // 选项 B：装好 leaflet-geosearch 后挂搜索控件
  import { GeoSearchControl, OpenStreetMapProvider } from 'leaflet-geosearch';
  map.addControl(new GeoSearchControl({ provider: new OpenStreetMapProvider() }));
  ```
- **pitfall:**
  - **Nominatim 使用政策**：每秒 ≤ 1 请求，必须带 `User-Agent` 或 `Referer`。
  - 商业场景用 Mapbox / Google Geocoding API（限流更宽松，但收费）。
- **related:** `tasks/05-view-state.md` § 5.1 setView
- **source:** `../assets/docs/_plugins/geocoding/`

---

### Vector Tiles / 矢量瓦片

- **level:** 高
- **repo:** https://github.com/Leaflet/Leaflet.VectorGrid
- **use case:** 显示 MVT（Mapbox Vector Tile）数据；大要素量（百万级）不卡。
- **install:**
  ```sh
  npm install leaflet.vectorgrid
  ```
- **skeleton:**
  ```js
  const vectorLayer = new L.VectorGrid.Protobuf('https://tile.example.com/{z}/{x}/{y}.pbf', {
    vectorTileLayerStyles: {
      buildings: { color: 'gray', weight: 0.5, fill: true, fillColor: 'lightgray' },
      roads:     { color: 'red',   weight: 2 }
    }
  }).addTo(map);
  ```
- **pitfall:**
  - **切片源必须支持 CORS**。自托管 tileserver-gl 可控。
  - Protobuf 切片需要 `.pbf` 端点，不是 GeoJSON URL。
  - 想 hover 要素高亮：用 `interactive: true` + 自定义 `getFeatureId`。
- **related:** § 6.1 Canvas、`../assets/docs/_plugins/vector-tiles/`
- **source:** `../assets/docs/_plugins/vector-tiles/`

---

### MiniMap / 鹰眼地图

- **level:** 中
- **repo:** https://github.com/Leaflet/Leaflet.MiniMap
- **use case:** 右下角小地图显示当前位置在世界的哪儿。
- **install:**
  ```sh
  npm install leaflet-minimap
  ```
- **skeleton:**
  ```js
  const mini = new L.Control.MiniMap(L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'), {
    position: 'bottomright',
    width: 150, height: 150,
    zoomLevelOffset: -5
  }).addTo(map);
  ```
- **pitfall:** 鹰眼图用主图同一瓦片源会增加瓦片请求数（但浏览器缓存会 hit）。
- **related:** `../assets/docs/_plugins/minimaps-synced-maps/`
- **source:** `../assets/docs/_plugins/minimaps-synced-maps/`

---

### Measure / 量测

- **level:** 中
- **repo:** https://github.com/ljagis/leaflet-measure
- **use case:** 测距、测面积。
- **install:**
  ```sh
  npm install leaflet-measure
  ```
  ```html
  <link rel="stylesheet" href="https://unpkg.com/leaflet-measure@3.1.0/dist/leaflet-measure.css">
  <script src="https://unpkg.com/leaflet-measure@3.1.0/dist/leaflet-measure.js"></script>
  ```
- **skeleton:**
  ```js
  L.control.measure({
    primaryLengthUnit: 'meters',
    secondaryLengthUnit: 'kilometers',
    primaryAreaUnit: 'sqmeters',
    activeColor: '#09c',
    completedColor: '#09c'
  }).addTo(map);
  ```
- **pitfall:** 单位取决于 CRS。EPSG:3857 下 m / km 精确；其他 CRS 慎用。
- **related:** `../assets/docs/_plugins/measurement/`
- **source:** `../assets/docs/_plugins/measurement/`

---

### Print / Export / 打印导出

- **level:** 中
- **repo:** https://github.com/rowanwins/leaflet-easyPrint
- **use case:** 把当前地图视图导出为 PNG / PDF。
- **install:**
  ```sh
  npm install leaflet-easyprint
  ```
- **skeleton:**
  ```js
  L.easyPrint({
    title: '打印',
    position: 'topleft',
    sizeModes: ['Current', 'A4Portrait', 'A4Landscape'],
    filename: 'my-map',
    exportOnly: true
  }).addTo(map);
  ```
- **pitfall:**
  - **Canvas 渲染的 layer 导出可能丢**——easyPrint 默认 SVG-friendly。复杂图先 `preferCanvas: false`。
  - 矢量瓦片 / video overlay 导出有兼容问题，需测试。
- **related:** `../assets/docs/_plugins/print-export/`
- **source:** `../assets/docs/_plugins/print-export/`

---

### Fullscreen / 全屏

- **level:** 初
- **repo:** https://github.com/Leaflet/Leaflet.fullscreen
- **use case:** 地图全屏按钮。
- **install:**
  ```sh
  npm install leaflet-fullscreen
  ```
  ```html
  <link rel="stylesheet" href="https://unpkg.com/leaflet-fullscreen@1.0.2/Control.FullScreen.css">
  <script src="https://unpkg.com/leaflet-fullscreen@1.0.2/Control.FullScreen.js"></script>
  ```
- **skeleton:**
  ```js
  L.control.fullscreen({ position: 'topleft' }).addTo(map);
  ```
- **pitfall:** 全屏 API 在 iOS Safari 上有兼容问题（小屏），可能需要 polyfill。
- **related:** `../assets/docs/_plugins/fullscreen-controls/`
- **source:** `../assets/docs/_plugins/fullscreen-controls/`
