# AQI空气质量指数(Billboard案例)

> **分类路径**: 矢量数据 > Primitive基础对象  
> **Main 路径**: `graphic/primitive/billboard-worker`  
> **缩略图**: `graphic-primitive-billboard-worker.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `aqiWorker.js` | 4095 |
| `index.html` | 1968 |
| `map.js` | 4792 |

## map.js

```javascript
// AQI来源：https://aqicn.org

import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

let imgData = null
let lastExtent = null
let bWorking = false
let currentData

let startTimestamp, endTimestamp
let timeout = 1000
let worker

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 25.251743, lng: 107.045599, alt: 553192, heading: 0, pitch: -51 }
  }
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  imgData = getImageData()

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 在layer上绑定Popup单击弹窗
  graphicLayer.bindPopup(function (event, callback) {
    const item = event.graphic.attr
    if (!item) {
      return false
    }
    return mars3d.Util.getTemplateHtml({
      title: "AQI",
      template: [
        { field: "city", name: "城市" },
        { field: "utime", name: "时间" },
        { field: "aqi", name: "AQI" },
        { field: "level", name: "质量" },
        { field: "influence", name: "影响" },
        { field: "suggestion", name: "建议" }
      ],
      attr: item
    })
  })

  map.on(mars3d.EventType.cameraChanged, onMap_cameraChanged)
  onMap_cameraChanged()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function onMap_cameraChanged() {
  endTimestamp = new Date().getTime()
  if (bWorking === false) {
    const extent = map.getExtent()
    const bbox = extent.ymin + "," + extent.xmin + "," + extent.ymax + "," + extent.xmax
    if (bbox !== lastExtent) {
      startWorker(bbox)
      lastExtent = bbox
    }
  } else if (endTimestamp - startTimestamp > timeout) {
    bWorking = false
    timeout += 1000
    worker.terminate() // 终止 web worker
  }
}

function startWorker(strBounds) {
  startTimestamp = endTimestamp = new Date().getTime()
  worker = new Worker(window.currentPath + `aqiWorker.js`) // currentPath为当前目录，内置在示例框架中

  // 主线程调用worker.postMessage()方法，向 Worker 发消息。
  worker.postMessage({
    bounds: strBounds
  })
  bWorking = true

  worker.onmessage = function (event) {
    // Worker返回的结果。
    currentData = event.data.entityTable
    const currTime = event.data.currTime
    if (currentData.length !== 0 && currTime > startTimestamp) {
      createGraphics(currentData)
    }

    bWorking = false
    worker.terminate() // 终止 web worker
  }
}

function createGraphics(currentData) {
  graphicLayer.clear()
  console.log("加载数据", currentData)

  for (let i = currentData.length - 1; i >= 0; i--) {
    const item = currentData[i]

    const graphic = new mars3d.graphic.BillboardPrimitive({
      id: item.x,
      name: item.city,
      position: [item.lon, item.lat],
      style: {
        image: mars3d.Util.getCircleImage(item.aqi, {
          color: getColor(item.aqi),
          radius: 25
        }),
        scale: 1,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.CENTER,
        scaleByDistance: new Cesium.NearFarScalar(10000, 1.0, 900000, 0.3)
      },
      attr: item
    })
    graphicLayer.addGraphic(graphic)
  }
}

// 获取色带
function getImageData() {
  const nWidth = 500
  const canvas = document.createElement("canvas")
  canvas.width = nWidth
  canvas.height = nWidth
  const ctx = canvas.getContext("2d")
  ctx.beginPath()
  /* 指定渐变区域 */
  const grad = ctx.createLinearGradient(0, 0, nWidth, 0)
  /* 指定几个颜色 */
  grad.addColorStop(0.05, "rgb(0, 228, 0)") // green
  grad.addColorStop(0.15, "rgb(256, 256, 0)") // yellow
  grad.addColorStop(0.25, "rgb(256, 126, 0)") // orange
  grad.addColorStop(0.35, "rgb(256, 0, 0)") // red
  grad.addColorStop(0.5, "rgb(153, 0, 76)") // purple
  grad.addColorStop(0.8, "rgb(126, 0, 35)") // maroon
  /* 将这个渐变设置为fillStyle */
  ctx.fillStyle = grad
  /* 绘制矩形 */
  ctx.rect(0, 0, nWidth, nWidth)
  ctx.fill()
  return ctx.getImageData(0, 0, nWidth, 1).data
}

function getColor(aqi) {
  if (aqi > 500) {
    return "rgba(126,0,35,0.8)"
  } else {
    return `rgba(${imgData[aqi * 4]},${imgData[aqi * 4 + 1]},${imgData[aqi * 4 + 2]},0.8)`
  }
}

```


## index.html

```html
<!-- 2017-12-4 14:24:12 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
  <meta name="apple-touch-fullscreen" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black" />
  <meta name="format-detection" content="telephone=no" />
  <meta name="x5-fullscreen" content="true" />
  <meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />

  <!-- 标题及搜索关键字 -->
  <meta name="keywords" content="火星科技,cesium,3D,GIS,marsgis,三维,地球,地图,开发,框架,系统,示例,资料,模型,离线,外包,合肥,安徽,中国" />
  <meta name="description"
    content="火星科技 合肥火星 合肥火星科技 合肥火星科技有限公司 leaflet leaflet框架 leaflet开发 cesium cesium开发 cesium框架 三维 地球 模型  gis marsgis 地图离线 地图开发 地图框架 地图外包 框架 开发 外包  地图离线 二维地图 三维地图 全景漫游 地理信息系统 云GIS 三维GIS GIS平台 WebGIS" />

  <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
  <title>AQI空气质量指数 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <script src="/js/common.js"></script>

  <script src="./aqiWorker.js"></script>
  <script src="./map.js"></script>

</body>

</html>

```

