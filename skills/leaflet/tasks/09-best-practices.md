# § 11 Best Practices / 最佳实践

> **level:** 全（初 / 中 / 高 都适用）
> **目标：** 规避常见踩坑，提升性能与可访问性。

---

### 11.1 Common Pitfalls / 常见踩坑

| 坑 | 触发场景 | 解决 |
|---|---|---|
| Marker icon 404 | Vite/Webpack/Rollup 打包 | 见 `tasks/04-ui-markers.md` § 4.1 方案 2（显式 import 图 + `delete L.Icon.Default.prototype._getIconUrl`） |
| `window is not defined` | Next.js / Nuxt SSR | 见 `tasks/08-frameworks.md` § 8.4 动态 import |
| 瓦片 404 但控制台安静 | URL `{s}` 拼写错 / 切片源宕机 | DevTools Network 看实际请求 |
| `.addTo(map)` 漏写 | 图层创建了但没显示 | 立刻加 `.addTo()` 或检查 `map.hasLayer(layer)` |
| 控件位置错乱 / 重叠 | 缺 `leaflet.css` | 永远先引 CSS |
| `fitBounds` zoom 不准 | `zoomSnap` 整数吸附 | 用 `setView` 替代或 `zoomSnap: 0` |
| `preferCanvas` 后已加图层不重绘 | 改 map option | `map.eachLayer(l => l.redraw())` |
| 循环里创建 layer 内存泄漏 | `mousemove` 频繁触发 | 节流（lodash `_.throttle`） |
| `noConflict` 后 `L is not defined` | 多个 leaflet 版本同时加载 | 用最新版的 `L`，或保留对老实例的引用 |
| 移动端 `click` 触发 `dblclick` | tap 误判 | 调小 `tapTolerance` 或监听 `tap` 事件 |
| 投影后圆变形 | CRS 切换后 `L.circle` 半径单位 | `L.circle` 单位是米；其他 CRS 下用 `L.circleMarker` 像素 |

---

### 11.2 Performance Tips / 性能建议

1. **路径数 > 100：** `preferCanvas: true` 或单 layer 指定 `renderer: L.canvas()`（见 § 6.1）。
2. **点位数 > 500：** 用 `leaflet.markercluster` 聚合（见 `plugins/10-core.md`）。
3. **大量 GeoJSON：** 先用 `turf.js` 在 web worker 简化；或切矢量瓦片 MVT（`Leaflet.VectorGrid`）。
4. **频繁 `mousemove` / `move`：** 节流到 60 fps（≈16ms）。
5. **图片过大的 marker：** 用 `L.divIcon` 替代位图（矢量缩放，DOM 缓存）。
6. **瓦片来自不同源：** 预连接到 host（`<link rel="preconnect">`），减少 DNS / TLS 延迟。
7. **多个独立地图：** 共享 `L.Icon.Default`，避免重复合并选项。
8. **`map.invalidateSize()` 之后** 调 `fitBounds` 一次，避免初次渲染错位。

---

### 11.3 Accessibility (a11y) / 无障碍

- `<div id="map">` 加 `role="application"` + `aria-label="地图"`。
- popup 默认键盘可达；自定义 HTML 注意 tab 顺序。
- marker 加 `title` 属性或 `bindTooltip` 永久显示关键信息。
- 颜色对比：选色时考虑色盲；choropleth 别只靠颜色，加 pattern / icon 区分。
- 键盘导航：Leaflet 自带 `keyboard: true`（默认）支持箭头键平移、+/- 缩放。

```js
// 让 marker 对屏幕阅读器可读
L.marker([51.5, -0.09], {
  title: '北京',
  alt: '北京天安门',
  keyboard: true
}).addTo(map);
```

---

### 11.4 Mobile / 移动端

- 始终加 `<meta name="viewport" content="width=device-width, initial-scale=1">`。
- `tap: true`（默认）：把 click 模拟为 tap。`tapHold: true` 模拟长按为 contextmenu。
- 防止页面整体滚动冲突：地图容器加 `touch-action: pan-x pan-y;`。
- `zoomControl: false` 隐藏 +/- 控件，改用 `pinchZoom`（移动默认开）。
- 想禁用惯性：`inertia: false`。
- 测移动端用 Chrome DevTools `Toggle device toolbar`（iPhone 12 等预设）。
