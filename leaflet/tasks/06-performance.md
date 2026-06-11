# § 6 Performance & Rendering / 性能与渲染

> **level:** 高
> **目标：** 大量矢量要素时正确选 SVG / Canvas。

---

### 6.1 Canvas vs SVG Renderer / Canvas vs SVG 渲染

- **level:** 高
- **api:** `L.canvas(options?)` / `L.svg(options?)` + map 初始化 `preferCanvas`
- **depends:** § 2.2 / § 3
- **snippet:**

```js
// 方案 A：地图初始化时全用 Canvas
const map = L.map('map', { preferCanvas: true }).setView([0, 0], 2);

// 方案 B：逐个 layer 选 renderer
const canvasRenderer = L.canvas({ padding: 0.5 });
const svgRenderer    = L.svg();

L.polygon(polyline1, { renderer: canvasRenderer }).addTo(map);  // 大量 → canvas
L.polygon(polyline2, { renderer: svgRenderer    }).addTo(map);  // 少量 → svg（DOM 调试友好）
```

- **何时选谁：**

| 要素数量 | 渲染器 | 原因 |
|---|---|---|
| < 100 paths | SVG (默认) | 每个 path 是 DOM 节点，可单独样式、点击、调试 |
| 100–1000 | Canvas 更快 | 单个 `<canvas>` 元素，重绘快，但点击需 hit detection |
| > 1000 | Canvas + 聚合 / 矢量瓦片 | 不然 hit detection 慢到不可用 |

- **pitfall:**
  - Canvas 渲染时 **每个 layer 自带一份 hit detection 区域**；事件可正常触发但 devtools 看不到元素。
  - SVG layer 之间可 `bringToFront()`；Canvas layer 只能重排 zIndex。
- **related:** § 6.2 preferCanvas、`plugins/10-core.md` § MarkerCluster
- **reference:** https://leafletjs.com/reference.html#renderer

---

### 6.2 preferCanvas Option / preferCanvas 选项

- **level:** 中
- **api:** `L.map(id, { preferCanvas: true })`
- **depends:** § 1.4
- **snippet:**

```js
// 全局默认
const map = L.map('map', { preferCanvas: true, /* 其他 */ });
```

- **pitfall:**
  - 改完 `preferCanvas` 后**已存在的 layer 不会重渲染**。要遍历 `map.eachLayer(layer => layer.redraw())`。
  - 若只用 SVG 调试少量 layer，可以 `preferCanvas: true` 但给具体 layer 传 `{ renderer: L.svg() }` 覆盖。
- **related:** § 6.1
- **reference:** https://leafletjs.com/reference.html#map-prefercanvas
