# § 1 Setup & Integration / 安装与集成

> **level:** 初
> **目标：** 把 Leaflet 1.9.4 装进项目并跑起第一个地图。

---

### 1.1 Bootstrap via CDN / 通过 CDN 引导

- **level:** 初
- **api:** `<script>` / `<link>` 标签
- **depends:** 无
- **snippet:**

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>My first Leaflet map</title>
  <!-- 1) CSS 必须先引入，否则控件位置错乱 -->
  <link rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossorigin="">
</head>
<body>
  <div id="map" style="height: 400px"></div>
  <!-- 2) JS 在 body 末尾；UMD 版本会自动挂到 window.L -->
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
          integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
          crossorigin=""></script>
  <script>
    const map = L.map('map').setView([51.505, -0.09], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);
  </script>
</body>
</html>
```

- **pitfall:**
  - 一定要带 `attribution`，否则违反 OSM 使用条款（其他瓦片商同理）。
  - `integrity` hash 见 `docs/download.md`；生产环境务必带上，防 CDN 投毒。
  - `<div id="map">` 必须显式设置高度（CSS 或 inline `style`），否则地图容器为 0 高度，看不到内容。
- **related:** § 1.2 npm 引导
- **reference:** https://leafletjs.com/download.html

---

### 1.2 Bootstrap via npm + Bundler / npm 与打包器

- **level:** 初
- **api:** `import 'leaflet/dist/leaflet.css'` + UMD 全局 `L`
- **depends:** 无
- **snippet:**

```bash
npm install leaflet@1.9.4
```

```js
// main.js (Vite / Webpack / Rollup 等通用)
import 'leaflet/dist/leaflet.css';   // CSS 必引
import L from 'leaflet';              // v1 仍挂在 window.L，本句只是给打包器一个入口

const map = L.map('map').setView([51.505, -0.09], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19, attribution: '© OpenStreetMap'
}).addTo(map);
```

- **pitfall:**
  - **Vite/Webpack 打包后默认 marker icon 404**——因为默认 icon 通过 `require()` 加载相对路径。修复见 `tasks/04-ui-markers.md` § 4.1。
  - v1 没有官方 ESM named exports，**不要**写 `import { Map } from 'leaflet'`（那是 v2）。
- **related:** § 4.1 自定义 icon（修复打包 icon 丢失）、§ 8.1 React
- **reference:** https://leafletjs.com/download.html

---

### 1.3 TypeScript Types / TypeScript 类型

- **level:** 中
- **api:** `@types/leaflet`
- **depends:** § 1.2
- **snippet:**

```bash
npm install --save-dev @types/leaflet
```

```ts
import L from 'leaflet';

const map: L.Map = L.map('map').setView([51.505, -0.09], 13);
const marker: L.Marker = L.marker([51.5, -0.09]).addTo(map);
const tile: L.TileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
```

- **pitfall:** 早期 `@types/leaflet` 滞后于 v1.9.4 的小特性。极少数新 option 无类型，需 `// @ts-expect-error` 或本地 `.d.ts` 扩展。
- **related:** § 1.2
- **reference:** https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/leaflet

---

### 1.4 First Map: L.map + OSM Tile / 第一个地图 ★

- **level:** 初
- **api:** `L.map(id, options)` + `L.tileLayer(url, options)` + `.addTo(map)`
- **depends:** § 1.1 或 § 1.2
- **snippet:**

```js
// 1) 创建 map 实例
// 第二个参数 options 可省略 center/zoom，也可在创建后用 setView
const map = L.map('map', {
  center: [51.505, -0.09],
  zoom: 13,
  zoomControl: true,           // 默认 true：左上加 + / - 控件
  attributionControl: true     // 默认 true：右下 attribution 控件
});

// 2) 加底图
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// 3) 加一个 marker
L.marker([51.5, -0.09])
  .addTo(map)
  .bindPopup('A pretty CSS3 popup.<br> Easily customizable.')
  .openPopup();
```

- **pitfall:**
  - `L.map('map')` 第一个参数是元素 **id 字符串**（会自动查 DOM）或直接传 HTMLElement。
  - 如果容器在 `display: none` 状态下初始化，再次显示时需调 `map.invalidateSize()`。
- **related:** § 2.1（marker + popup 详解）、§ 5.1（setView / fitBounds）
- **reference:** https://leafletjs.com/reference.html#map-example
- **example:** `examples/01-first-map.html`（完整可运行）
