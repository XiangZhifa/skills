# § 4 UI & Markers / 标注与界面元素

> **level:** 中
> **目标：** 自定义 marker 外观、tooltip、pane。

---

### 4.1 Custom Icon (image) / 自定义图标

- **level:** 中
- **api:** `L.icon(options)` + `L.marker(latlng, {icon})`
- **depends:** § 2.1
- **snippet:**

```js
// 1) 用 CDN 上的图
const greenIcon = L.icon({
  iconUrl: 'https://leafletjs.com/examples/custom-icons/leaf-green.png',
  iconSize: [38, 95],       // 图标大小（px）
  iconAnchor: [22, 94],     // 锚点（图标哪个点对应 latlng）
  popupAnchor: [-3, -76],   // popup 相对锚点的偏移
  shadowUrl: 'https://leafletjs.com/examples/custom-icons/leaf-shadow.png',
  shadowSize: [50, 64],
  shadowAnchor: [4, 62]
});

L.marker([51.5, -0.09], { icon: greenIcon })
  .addTo(map)
  .bindPopup('I am a green leaf.');

// 2) 修复 Vite/Webpack 打包后默认 icon 404（最常见坑！）
// 默认 icon 路径在 dist/ 下被打包工具重写。
// 解决：显式 import 图并删掉默认 getter：
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl, shadowUrl: iconShadow, iconRetinaUrl: iconRetina
});
```

- **pitfall:**
  - **打包后默认 marker 404** 是 v1 + 打包器的**头号坑**。必须用上面方式修复。
  - `iconAnchor` 决定 marker "脚"在哪里；要让"脚"指向坐标，`iconAnchor = [width/2, height]`。
- **related:** § 4.2 DivIcon、§ 1.2 npm 引导
- **reference:** https://leafletjs.com/reference.html#icon

---

### 4.2 DivIcon (HTML/CSS marker) / HTML/CSS 标注 ★

- **level:** 中
- **api:** `L.divIcon(options?)` + `L.marker(latlng, {icon: divIcon})`
- **depends:** § 4.1
- **snippet:**

```js
// 最简单的 DivIcon：纯文字气泡
const labelIcon = L.divIcon({
  className: 'my-label',                  // 容器 class，自带 leaflet-div-icon
  html: '<div style="background:#09c;color:#fff;padding:2px 6px;border-radius:3px">北京</div>',
  iconSize: [60, 20],
  iconAnchor: [30, 10]
});

L.marker([39.9, 116.4], { icon: labelIcon }).addTo(map);

// 进阶：CSS 伪元素做箭头
// .leaflet-div-icon.my-label::after {
//   content: '';
//   position: absolute; bottom: -6px; left: 50%;
//   margin-left: -6px; border: 6px solid transparent;
//   border-top-color: #09c;
// }
```

- **pitfall:**
  - `className` 一定要有自定义前缀（不能只用 `leaflet-div-icon`），否则 CSS 难定位。
  - `html` 内容也会被 XSS 风险影响，**用户输入用 `textContent`**。
- **related:** § 4.1、`examples/04-divicon.html`
- **reference:** https://leafletjs.com/reference.html#divicon
- **example:** `examples/04-divicon.html`

---

### 4.3 Tooltip / 提示气泡

- **level:** 中
- **api:** `layer.bindTooltip(content, options?)` / `layer.openTooltip()` / `layer.unbindTooltip()`
- **depends:** § 2.1
- **snippet:**

```js
L.marker([51.5, -0.09])
  .addTo(map)
  .bindTooltip('悬浮查看', { direction: 'top', offset: [0, -10], permanent: false, opacity: 0.9 });

// 永久显示
L.marker([51.51, -0.08])
  .addTo(map)
  .bindTooltip('永久显示', { permanent: true, className: 'my-tip' })
  .openTooltip();
```

- **pitfall:**
  - `permanent: true` 不响应鼠标悬浮；与 popup 冲突时 popup 优先。
  - 想 hover 多个 layer 时一个 tooltip：使用 `map.openTooltip(content, latlng, options)`。
- **related:** § 2.1 Popup
- **reference:** https://leafletjs.com/reference.html#tooltip

---

### 4.4 Custom Pane (z-index) / 自定义图层容器

- **level:** 中
- **api:** `map.createPane(name, container?)` / `map.getPane(name)`
- **depends:** § 3
- **snippet:**

```js
// 创建自定义 pane，控制 z-index
const labels = map.createPane('labels');
labels.style.zIndex = 650;       // 默认 overlayPane=400，markerPane=600
labels.style.pointerEvents = 'none';  // 透传点击

// 关键 overlay 放进去
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { pane: 'labels' }).addTo(map);
```

- **pitfall:**
  - pane 创建一次即可，重复 createPane 同名会**返回已有的**，不报错。
  - 自定义 pane 在创建容器之后才能 `.style.zIndex`；否则拿到 null。
- **related:** § 3.5 ImageOverlay（图片常放在自定义 pane 避免被瓦片覆盖）
- **reference:** https://leafletjs.com/reference.html#map-createpane
