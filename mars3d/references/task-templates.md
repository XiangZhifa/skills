# Mars3D 任务代码模板

本文档提供 10+ 个常用的 Mars3D 任务代码模板，每个模板包含描述、代码示例和类引用。所有 API 名称均已通过 `mars3d-index.json` 索引验证。

---

## 模板 1：创建三维地图

初始化 Mars3D 三维地球地图，这是所有三维地球一切的开始起点。

**类引用：** `Map`

```js
// 创建三维地图
const map = new mars3d.Map("mars3d-container", {
  scene: {
    // 场景配置
    center: { lat: 31.83, lng: 117.22, alt: 50000, heading: 0, pitch: -45 }
  },
  terrain: {
    // 地形服务配置
    type: "cesium",
    url: "//cesium-supermap.github.io/SupermapS3DTiles/tileset1.json"
  },
  basemaps: [
    {
      // 底图配置
      name: "天地图",
      type: "tdt",
      layer: "img_d",
      key: "your_tdt_key"
    }
  ]
})
```

---

## 模板 2：添加底图图层

使用 XYZLayer 添加标准 XYZ 金字塔地图服务作为底图。

**类引用：** `XyzLayer`

```js
// 添加 XYZ 底图图层
const xyzLayer = new mars3d.layer.XyzLayer({
  name: "电子地图",
  url: "https://webst0{s}.tis.com/arcgis/rest/services/TI/DZZH_WGS84/MapServer/tile/{z}/{y}/{x}",
  subdomains: [1, 2, 3, 4],
  opacity: 1.0,
  proxy: "/proxy/"
})

map.addLayer(xyzLayer)

// 移除图层
map.removeLayer(xyzLayer)
```

---

## 模板 3：添加 GeoJSON 矢量数据

使用 GeoJsonLayer 加载展示 GeoJSON 格式的矢量数据。

**类引用：** `GeoJsonLayer`

```js
// 通过 URL 加载 GeoJSON
const geoJsonLayer = new mars3d.layer.GeoJsonLayer({
  name: "边界数据",
  url: "./data/region.geojson",
  crs: "EPSG:3857",
  chinaCRS: "ChinaCRS",
  symbol: {
    type: "polyline",
    style: {
      color: "#3388ff",
      width: 2,
      opacity: 0.8
    }
  },
  // 加载完成回调
  loaded: function() {
    console.log("GeoJSON 加载完成")
  }
})

map.addLayer(geoJsonLayer)

// 通过 data 直接加载 GeoJSON 对象
const geoJsonLayer2 = new mars3d.layer.GeoJsonLayer({
  name: "内嵌数据",
  data: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: { type: "Point", coordinates: [117.22, 31.83] },
        properties: { name: "合肥" }
      }
    ]
  }
})

map.addLayer(geoJsonLayer2)
```

---

## 模板 4：绘制矢量图形

使用 GraphicLayer 绘制点、线、面等矢量图形对象。

**类引用：** `GraphicLayer`

```js
// 创建矢量数据图层
const graphicLayer = new mars3d.layer.GraphicLayer()

map.addLayer(graphicLayer)

// 添加点图形
const point = new mars3d.graphic.Point({
  position: [117.22, 31.83, 100],
  style: {
    color: "#ff0000",
    pixelSize: 10,
    outlineColor: "#ffffff",
    outlineWidth: 2
  },
  attr: { name: "采样点A" }
})

graphicLayer.addGraphic(point)

// 添加线图形
const polyline = new mars3d.graphic.Polyline({
  positions: [[117.2, 31.8], [117.3, 31.9], [117.4, 31.85]],
  style: {
    color: "#00ff00",
    width: 3,
    closure: false
  },
  attr: { name: "路径线" }
})

graphicLayer.addGraphic(polyline)

// 添加面图形
const polygon = new mars3d.graphic.Polygon({
  positions: [
    [117.2, 31.8, 0],
    [117.3, 31.8, 0],
    [117.3, 31.9, 0],
    [117.2, 31.9, 0]
  ],
  style: {
    color: "#3388ff",
    opacity: 0.5,
    outline: true,
    outlineColor: "#0000ff",
    outlineWidth: 2
  },
  attr: { name: "区域面" }
})

graphicLayer.addGraphic(polygon)

// 批量添加
graphicLayer.addGraphics([point, polyline, polygon])
```

---

## 模板 5：地图飞行定位

使用 `flyTo` 和 `flyToPoint` 方法控制相机飞行到指定位置。

**类引用：** `Map`

```js
// 飞行至指定坐标点
map.flyToPoint([117.22, 31.83, 10000], {
  duration: 3.0,      // 飞行持续时间（秒）
  cameraHeading: 0,   // 航向角
  cameraPitch: -45,   // 俯仰角
  radius: 50000       // 距离中心的半径
})

// 飞行至已有图层或实体
map.flyTo(graphicLayer, {
  duration: 2.0,
  complete: function() {
    console.log("飞行定位完成")
  }
})

// 使用 LngLatPoint 对象飞行定位
const point = new mars3d.LngLatPoint(117.22, 31.83, 5000)

map.flyToPoint(point, {
  duration: 1.5,
  easingFunction: Cesium.EasingFunction.EasingFunctionType.CUBIC_IN_OUT
})
```

---

## 模板 6：地图鼠标单击事件

使用 `on` 方法监听地图上的图形单击事件，获取选中对象。

**类引用：** `Map`, `GraphicLayer`

```js
// 监听地图单击事件
map.on(mars3d.EventType.click, function(event) {
  const { surface, windowPosition } = event

  console.log("单击位置:", surface?.lng, surface?.lat)

  // 判断是否点击到图形
  if (surface && graphicLayer) {
    const graphic = graphicLayer.getGraphicById(surface.id)
    if (graphic) {
      console.log("点击的图形:", graphic.attr?.name)
    }
  }
})

// 监听矢量图形的点击事件
graphicLayer.on(mars3d.EventType.click, function(event) {
  const graphic = event.graphic

  console.log("点击图形类型:", graphic.type)
  console.log("图形属性:", graphic.attr)

  // 弹出信息窗口
  map.openPopup({
    position: graphic.position,
    content: `<div class="info-window">
      <h3>${graphic.attr?.name || "未命名"}</h3>
      <p>类型: ${graphic.type}</p>
    </div>`
  })
})
```

---

## 模板 7：添加地图控件

使用 `addControl` 方法将控件添加到地图，如导航、比例尺、坐标显示等。

**类引用：** `Map`, `Compass`, `LocationBar`, `DistanceLegend`, `BaseLayerPicker`

```js
// 添加导航罗盘控件
const navCtrl = new mars3d.control.Compass({
  position: "top-right"
})

map.addControl(navCtrl)

// 添加坐标位置显示控件
const mouseCtrl = new mars3d.control.LocationBar({
  position: "bottom-left",
  formatCoords: function(lng, lat) {
    return `经度:${lng.toFixed(6)} 纬度:${lat.toFixed(6)}`
  }
})

map.addControl(mouseCtrl)

// 添加比例尺控件
const scaleCtrl = new mars3d.control.DistanceLegend({
  position: "bottom-left"
})

map.addControl(scaleCtrl)

// 添加图层切换控件
const layerCtrl = new mars3d.control.BaseLayerPicker({
  position: "top-left"
})

map.addControl(layerCtrl)

// 移除控件
map.removeControl(navCtrl)
```

---

## 模板 8：热力图可视化

使用 HeatLayer 在地图上渲染基于热力值的数据可视化。

**类引用：** `HeatLayer`

```js
// 创建热力图图层
const heatLayer = new mars3d.layer.HeatLayer({
  name: "热力图",
  positions: [
    { lat: 31.83, lng: 117.22, value: 1.2 },
    { lat: 31.85, lng: 117.25, value: 2.3 },
    { lat: 31.80, lng: 117.20, value: 0.8 },
    { lat: 31.88, lng: 117.28, value: 1.5 }
  ],
  valueColumn: "value",  // 热力值字段名
  heatmap: {
    radius: 30,
    blur: 15,
    maxZoom: 17,
    minZoom: 3,
    max: 2.5,
    gradient: {
      0.0: "blue",
      0.5: "lime",
      1.0: "red"
    }
  },
  opacity: 0.8
})

map.addLayer(heatLayer)

// 更新热力图数据
heatLayer.setPositions([
  { lat: 31.83, lng: 117.22, value: 3.0 },
  { lat: 31.85, lng: 117.25, value: 1.8 }
])

// 获取或设置透明度
heatLayer.opacity = 0.6
```

---

## 模板 9：信息弹窗 Popup

使用 Popup 在地图上显示可交互的信息弹窗面板。

**类引用：** `Popup`

```js
// 创建弹窗
const popup = new mars3d.graphic.Popup({
  position: [117.22, 31.83, 0],
  style: {
    title: "信息面板",
    content: "这是示例内容",
    width: 300,
    height: 200
  },
  attr: {
    id: 1,
    type: "monitor"
  },
  closeOnClick: true,
  autoClose: false
})

map.addGraphic(popup)

// 动态更新弹窗内容
popup.setContent("<h3>更新后的标题</h3><p>新内容</p>")

// 打开弹窗（如果之前关闭了）
map.openPopup(popup)

// 关闭弹窗
map.closePopup()

// 带表单的弹窗示例
const formPopup = new mars3d.graphic.Popup({
  position: point,
  style: {
    title: "设备信息",
    content: `
      <form id="deviceForm">
        <label>设备名称:</label>
        <input type="text" name="name" value="${graphic.attr?.name || ""}"/>
        <label>状态:</label>
        <select name="status">
          <option value="online">在线</option>
          <option value="offline">离线</option>
        </select>
        <button type="submit">保存</button>
      </form>
    `
  }
})

map.addGraphic(formPopup)
```

---

## 模板 10：加载 GeoJSON 文件并飞行定位

组合 GeoJsonLayer 和 flyToPoint，实现加载外部数据后自动飞行到数据范围。

**类引用：** `GeoJsonLayer`, `Map`

```js
// 加载 GeoJSON 后飞行到数据范围
const dataLayer = new mars3d.layer.GeoJsonLayer({
  name: "区域边界",
  url: "./data/boundary.geojson",
  symbol: {
    type: "polygon",
    style: {
      color: "#3388ff",
      opacity: 0.3,
      outline: true,
      outlineColor: "#ff6600",
      outlineWidth: 3
    }
  },
  loaded: function() {
    // 获取绑定的图形
    const graphics = dataLayer.graphics
    if (graphics.length > 0) {
      // 飞行到第一个图形的范围
      const firstGraphic = graphics[0]
      map.flyToGraphic(firstGraphic, {
        duration: 2.0,
        radius: 50000
      })
    }
  }
})

map.addLayer(dataLayer)

// 飞行到graphic的方法扩展
map.flyToGraphic = function(graphic, options) {
  const bbox = graphic.boundingSphere
  if (bbox) {
    this.viewer.camera.flyToBoundingSphere(bbox, {
      duration: options?.duration || 3.0,
      offset: new Cesium.HeadingPitchRange(
        options?.heading || 0,
        options?.pitch || Cesium.Math.PI_OVER_FOUR,
        options?.radius || bbox.radius * 2
      )
    })
  }
}
```

---

## 模板 11：时间轴动态可视化

使用 Task 类管理时序任务执行，结合 Entity 实现动态轨迹动画。

**类引用：** `Task`

```js
// 创建时序任务控制器
const task = new mars3d.Task({
  delay: 1000,    // 任务间隔（毫秒）
  loop: true,     // 是否循环
  onStart: function() {
    console.log("任务开始")
  },
  onEach: function(index, total) {
    console.log(`进度: ${index + 1}/${total}`)

    // 更新标记位置
    markerGraphic.position = trajectoryPositions[index]
  },
  onEnd: function() {
    console.log("任务结束")
  }
})

// 轨迹点数据
const trajectoryPositions = [
  [117.20, 31.80, 1000],
  [117.22, 31.82, 1100],
  [117.24, 31.84, 1200],
  [117.26, 31.86, 1300],
  [117.28, 31.88, 1400]
]

// 添加移动标记
const markerGraphic = new mars3d.graphic.Billboard({
  position: trajectoryPositions[0],
  style: {
    image: "data:image/png;base64,...",
    width: 32,
    height: 32
  }
})

task.addTask(function() {
  return new Promise(function(resolve) {
    setTimeout(function() {
      // 更新位置逻辑
      resolve(true)
    }, 500)
  })
})

// 启动任务
task.start()

// 暂停任务
task.pause()

// 停止任务
task.stop()
```

---

## 模板 12：图层面板管理

使用 getLayerById 和 getLayers 方法实现图层的显示控制和面板管理。

**类引用：** `Map`, `BaseLayer`

```js
// 获取所有图层
const allLayers = map.getLayers()

console.log("图层数量:", allLayers.length)

// 获取指定 ID 的图层
const targetLayer = map.getLayerById("layer-001")

if (targetLayer) {
  // 设置图层显隐
  targetLayer.show = true
  targetLayer.opacity = 0.8

  // 设置图层不可选中
  targetLayer.pickable = false
}

// 图层面板示例
function createLayerPanel() {
  const layers = map.getLayers()

  const panel = document.createElement("div")
  panel.className = "layer-panel"
  panel.innerHTML = "<h3>图层管理</h3>"

  layers.forEach(function(layer) {
    const item = document.createElement("div")
    item.className = "layer-item"

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.checked = layer.show
    checkbox.onchange = function() {
      layer.show = checkbox.checked
    }

    const label = document.createElement("span")
    label.textContent = layer.name || layer.type

    item.appendChild(checkbox)
    item.appendChild(label)
    panel.appendChild(item)
  })

  document.body.appendChild(panel)
}

createLayerPanel()
```

---

## 附录：类名索引

| 类名 | 说明 | 文档链接 |
|------|------|----------|
| `Map` | 地图主类，三维地球起点 | `Map.html` |
| `GraphicLayer` | 矢量数据图层 | `GraphicLayer.html` |
| `GeoJsonLayer` | GeoJSON 数据图层 | `GeoJsonLayer.html` |
| `XyzLayer` | 标准 XYZ 金字塔图层 | `XyzLayer.html` |
| `HeatLayer` | 热力图图层 | `HeatLayer.html` |
| `Popup` | 弹窗面板 | `Popup.html` |
| `LngLatPoint` | 坐标点类 | `LngLatPoint.html` |
| `BaseLayer` | 图层基类 | `BaseLayer.html` |
| `BaseControl` | 控件基类 | `BaseControl.html` |
| `Task` | 时序任务管理 | `Task.html` |

---

*本文档基于 Mars3D V3.11.3 API 文档生成*