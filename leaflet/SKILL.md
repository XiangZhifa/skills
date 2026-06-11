---
name: leaflet
description: |
  WebGIS with Leaflet 1.9.4 stable (L.* global API). Covers setup, map basics,
  layer management, GeoJSON, custom CRS (CRS.Simple for game/image maps),
  custom layers/controls/handlers, React/Vue/Angular integration, MarkerCluster,
  heatmap, draw, routing, geocoding, vector tiles, and ~30 other plugin categories.
  Task-driven with beginner/intermediate/advanced tags.
  Trigger keywords: leaflet, L.map, L.tileLayer, L.marker, L.geoJSON, L.divIcon,
  react-leaflet, vue-leaflet, WebGIS, 地图, 地图开发, 聚合, 绘制, 热力图.
license: MIT  
metadata:
  author: Jeffrey Xiang
  version: "1.0.0"
---

# Leaflet Skill（基于 leaflet v1.9.4 stable）

## When to use / 何时使用

- 用户提到 leaflet / L.map / 地图 / WebGIS / react-leaflet 等
- 需要在 web 端嵌入交互式地图
- 加载 GeoJSON / WMS / 矢量瓦片 / 自定义底图
- 自定义坐标系、图层、控件、交互
- 集成 Leaflet 到 React / Vue / Angular / SSR 项目
- 选择或集成 leaflet 插件

## NOT for / 不适用

- Leaflet 2.0.0-alpha (ESM + 命名导入) — 这是另一个 Skill
- 纯服务端 GIS 引擎
- 不写 JS 只想用 no-code 工具的开发者

## Task index / 任务索引

| §  | Section                       | Level   | File                              |
|----|-------------------------------|---------|-----------------------------------|
| 1  | Setup & Integration           | 初      | `tasks/01-setup.md`               |
| 2  | Map Basics                    | 初      | `tasks/02-basics.md`              |
| 3  | Layer Management              | 中      | `tasks/03-layers.md`              |
| 4  | UI & Markers                  | 中      | `tasks/04-ui-markers.md`          |
| 5  | View & State                  | 中      | `tasks/05-view-state.md`          |
| 6  | Performance & Rendering       | 高      | `tasks/06-performance.md`         |
| 7  | Customization                 | 高      | `tasks/07-customization.md`       |
| 8  | Framework Integration         | 中-高   | `tasks/08-frameworks.md`          |
| 9  | Core Plugins (10)             | 中-高   | `plugins/10-core.md`              |
| 10 | Other Plugins (27)            | 索引    | `plugins/11-others.md`            |
| 11 | Best Practices                | 全      | `tasks/09-best-practices.md`      |

## Quick start / 快速上手

最小可运行地图（完整版见 `examples/01-first-map.html`）：

```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<div id="map" style="height: 400px"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
  const map = L.map('map').setView([51.505, -0.09], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
  }).addTo(map);
</script>
```

## Common pitfalls / 常见踩坑

- **Marker icon 404** → 见 `tasks/04-ui-markers.md` § 4.1（webpack/vite 打包后默认 icon 路径丢失，需显式指定）
- **SSR `window is not defined`** → 见 `tasks/08-frameworks.md` § 8.4
- **不写 `attribution` 违反 OSM / 瓦片提供方条款** → 见 `tasks/01-setup.md` § 1.1
- **忘记 `leaflet.css` 导致控件位置错乱** → 始终先引入 CSS
- **`.addTo(map)` 漏写** → 图层不会显示，但不会报错，最常见的 silent failure
- 更多见 `tasks/09-best-practices.md`

## Where to go next / 下一步

- 想做热力图？→ `plugins/10-core.md` § Heatmap
- 想加聚合？→ `plugins/10-core.md` § MarkerCluster
- 想画线 / 多边形 / 圆？→ `tasks/02-basics.md` § 2.2
- 加载 GeoJSON？→ `tasks/03-layers.md` § 3.3（含 `examples/03-geojson.html`）
- 坐标系不对（游戏地图 / 室内图）？→ `tasks/07-customization.md` § 7.1 CRS.Simple（含 `examples/05-crs-simple.html`）
- 写自定义 Layer / Control / Handler？→ `tasks/07-customization.md` § 7.3–7.5
- 接 React / Vue / Angular？→ `tasks/08-frameworks.md`
- 需要 API 速查？→ `reference/api-cheatsheet/index.md`（按需加载，不进默认上下文）
