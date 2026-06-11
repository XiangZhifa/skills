# § 10 Other Plugins / 其他插件索引

> 剩下 27 个插件分类的快速索引。每个一行：场景 + 文档 + 推荐插件。
> 详细使用请见 `../assets/docs/_plugins/<category>/` 或各插件 GitHub。

---

## Tile & Image Layers 底图与瓦片

- **Basemap providers 底图服务** — 即拿即用底图（OSM、Carto、Stamen、Mapbox）。 → https://leafletjs.com/plugins.html#basemap-providers
- **Basemap formats 底图格式** — 加载 WMS / WMTS / GeoJSON 切片。 → https://leafletjs.com/plugins.html#basemap-formats | `Leaflet.WMS`
- **Non-map base layers 非地图底图** — 室内图、平面图、超大自定义图（CRS.Simple）。 → https://leafletjs.com/plugins.html#non-map-base-layers
- **Tile/image display 瓦片显示** — 瓦片旋转、灰度、染色。 → https://leafletjs.com/plugins.html#tile-image-display | `Leaflet.TileLayer.ColorFilter`
- **Tile load 瓦片加载** — 自定义瓦片协议 / 缓存 / 离线。 → https://leafletjs.com/plugins.html#tile-load | `Leaflet.TileCache`

## Overlay Data 叠加数据

- **Overlay data formats 数据格式** — KML、GPX、TopoJSON、CSV。 → https://leafletjs.com/plugins.html#overlay-data-formats | `Leaflet.KML`, `Leaflet.GPX`, `togeojson`
- **Dynamic/custom data loading 动态数据** — WebSocket / SSE 实时点。 → https://leafletjs.com/plugins.html#dynamic-custom-data-loading
- **Synthetic overlays 合成叠加** — Heat canvas、Wind, 风向 / 等值线。 → https://leafletjs.com/plugins.html#synthetic-overlays
- **Data providers 数据源** — 第三方面状 / 线状数据。 → https://leafletjs.com/plugins.html#data-providers

## Overlay Display 叠加显示

- **Markers & renderers 标注与渲染** — 自定义 marker / 符号化器。 → https://leafletjs.com/plugins.html#markers-renderers | `Leaflet.MarkerCluster` (见核心)
- **Overlay animations 叠加动画** — 移动 marker / 沿线动画。 → https://leafletjs.com/plugins.html#overlay-animations | `Leaflet.MovingMarker`
- **Dataviz 数据可视化** — 复杂的几何 + 数值可视化。 → https://leafletjs.com/plugins.html#dataviz | `Leaflet.D3SvgOverlay`, `L7`

## Overlay Interaction 叠加交互

- **Edit geometries 编辑几何** — `leaflet-draw`（见核心），以及 `Leaflet.Editable`。
- **Time & elevation 时空维度** — 时间轴、高度剖面。 → https://leafletjs.com/plugins.html#time-elevation | `Leaflet.TimeDimension`
- **Search & popups 搜索与弹窗** — 在 layer 上模糊搜索、富文本弹窗。 → https://leafletjs.com/plugins.html#search-popups | `Leaflet.MarkerCluster` (组合使用)
- **Area/overlay selection 选区** — 框选 / 套索 / 区域统计。 → https://leafletjs.com/plugins.html#area-overlay-selection | `Leaflet.Polygon.Select`

## Map Interaction 地图交互

- **Layer switching controls 图层切换** — 增强版 LayersControl（搜索、过滤、缩略图）。 → https://leafletjs.com/plugins.html#layer-switching-controls
- **Interactive pan/zoom 自定义平移缩放** — 自定义滑块、键盘。 → https://leafletjs.com/plugins.html#interactive-pan-zoom
- **Bookmarked pan/zoom 书签跳转** — 收藏地点、定位 / 回放。 → https://leafletjs.com/plugins.html#bookmarked-pan-zoom
- **Minimap 鹰眼** — 已在核心 `Leaflet.MiniMap`。
- **Mouse coordinates 鼠标坐标** — 显示经纬度 + 投影坐标。 → https://leafletjs.com/plugins.html#mouse-coordinates | `Leaflet.MousePosition`
- **Events 事件扩展** — hook 内部事件。 → https://leafletjs.com/plugins.html#events
- **User interface UI 增强** — 侧边栏、工具条、按钮组。 → https://leafletjs.com/plugins.html#user-interface
- **Geolocation 定位** — 增强浏览器定位（IP 定位、回退）。 → https://leafletjs.com/plugins.html#geolocation | `Leaflet.Locate`

## Miscellaneous 杂项

- **Geoprocessing 地理处理** — 缓冲区 / 相交 / 合并（需 turf.js）。 → https://leafletjs.com/plugins.html#geoprocessing | `@turf/turf`
- **Geocoding 地理编码** — 已在核心。
- **Plugin collections 集合** — 一次安装多个常用插件的元包。 → https://leafletjs.com/plugins.html#plugin-collections

## Integration 集成

- **Frameworks & build systems 框架** — React/Vue/Angular 官方 / 社区包装（见 `tasks/08-frameworks.md`）。
- **3rd party integration 第三方** — CesiumJS / Three.js / D3 集成。 → https://leafletjs.com/plugins.html#3rd-party-integration | `Leaflet.D3SvgOverlay`, `Leaflet.Cesium`

---

**推荐策略：** 项目里 90% 的需求落在核心 10 个里。先把核心用熟，剩下按需翻 `../assets/docs/_plugins/<category>/`。
