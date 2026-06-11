# 生成随机数据(点线面)

> **分类路径**: 空间分析 > GIS客户端分析  
> **Main 路径**: `thirdParty/turf/random`  
> **缩略图**: `thirdParty-turf-random.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2459 |
| `index.tsx` | 644 |
| `index.vue` | 758 |
| `map.js` | 3325 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

export const mapOptions = {
  scene: {
    center: { lat: 31.255881, lng: 117.271026, alt: 60133, heading: 0, pitch: -46 }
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

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  randomPoints()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 颜色
let index = 0
const colors = ["#99CCCC", "#66FF66", "#FF6666", "#00CCFF", "#00FF33", "#CC0000", "#CC00CC", "#CCFF00", "#0000FF"]
function getColor() {
  const i = index++ % colors.length
  return colors[i]
}

const bbox = [116.984788, 31.625909, 117.484068, 32.021504]

export function randomPoints() {
  graphicLayer.clear()

  const points = turf.randomPoint(100, { bbox: bbox })

  points.features.forEach((e, index) => {
    const position = e.geometry.coordinates

    const graphic = new mars3d.graphic.BillboardPrimitive({
      position: position,
      style: {
        image: "img/marker/mark-blue.png",
        scale: 1,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        scaleByDistance: new Cesium.NearFarScalar(10000, 1.0, 500000, 0.1)
      },
      popup: "第" + index + "个"
    })
    graphicLayer.addGraphic(graphic)
  })
}

export function randomPolylines() {
  graphicLayer.clear()

  let numVertices = parseInt(Math.random() * 10)
  numVertices = numVertices < 3 ? 3 : numVertices

  const polylines = turf.randomLineString(100, {
    bbox: bbox,
    num_vertices: numVertices, // 每个 LineString 将包含多少个坐标。
    max_length: 0.01 // 大小
  })

  polylines.features.forEach((e, index) => {
    const positions = e.geometry.coordinates

    const graphic = new mars3d.graphic.PolylinePrimitive({
      positions: positions,
      style: {
        width: 4,
        color: getColor(),
        opacity: 0.8,
        clampToGround: true
      },
      popup: "第" + index + "个"
    })
    graphicLayer.addGraphic(graphic)
  })
}

export function randomPolygons() {
  graphicLayer.clear()

  let numVertices = parseInt(Math.random() * 10)
  numVertices = numVertices < 3 ? 3 : numVertices

  const polygons = turf.randomPolygon(100, {
    bbox: bbox,
    num_vertices: numVertices, // 坐标个数,必须多于或等于四个
    max_radial_length: 0.01 // 大小
  })

  polygons.features.forEach((e, index) => {
    const positions = e.geometry.coordinates
    const graphic = new mars3d.graphic.PolygonPrimitive({
      positions: positions,
      style: {
        color: getColor(),
        opacity: 0.6,
        clampToGround: true
      },
      popup: "第" + index + "个"
    })
    graphicLayer.addGraphic(graphic)
  })
}

export function clearAll() {
  graphicLayer.clear()
}

```


## index.html

```html
<!DOCTYPE html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
    <meta name="author" content="火星科技 http://mars3d.cn " />
    <meta name="apple-touch-fullscreen" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black" />
    <meta name="format-detection" content="telephone=no" />
    <meta name="x5-fullscreen" content="true" />
    <meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />
    <!-- 标题及搜索关键字 -->
    <meta name="keywords" content="火星科技,cesium,3D,GIS,marsgis,三维,地球,地图,开发,框架,系统,示例,资料,模型,离线,外包,合肥,安徽,中国" />
    <meta
      name="description"
      content="火星科技 合肥火星 合肥火星科技 合肥火星科技有限公司 leaflet leaflet框架 leaflet开发 cesium cesium开发 cesium框架 三维 地球 模型  gis marsgis 地图离线 地图开发 地图框架 地图外包 框架 开发 外包  地图离线 二维地图 三维地图 全景漫游 地理信息系统 云GIS 三维GIS GIS平台 WebGIS"
    />

    <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
    <title>生成随机数据(点线面) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <button class="btn btn-primary" onclick="randomPoints()" type="button">随机点</button>
      <button class="btn btn-primary" onclick="randomPolylines()" type="button">随机线</button>
      <button class="btn btn-primary" onclick="randomPolygons()" type="button">随机面</button>
      <button class="btn btn-primary" onclick="clearAll()" type="button">清除</button>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"

function UIComponent() {
  return (
    <MarsPannel visible={true} top={10} right={10}>
      <Space>
        <MarsButton onClick={() => mapWork.randomPoints()}>随机点</MarsButton>
        <MarsButton onClick={() => mapWork.randomPolylines()}>随机线</MarsButton>
        <MarsButton onClick={() => mapWork.randomPolygons()}>随机面</MarsButton>
        <MarsButton onClick={() => mapWork.clearAll()}>清除</MarsButton>
      </Space>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <mars-button @click="randomPoints">随机点</mars-button>
      <mars-button @click="randomPolylines">随机线</mars-button>
      <mars-button @click="randomPolygons">随机面</mars-button>
      <mars-button @click="clearAll">清除</mars-button>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

// 随机点
const randomPoints = () => {
  mapWork.randomPoints()
}
// 随机线
const randomPolylines = () => {
  mapWork.randomPolylines()
}
// 随机面
const randomPolygons = () => {
  mapWork.randomPolygons()
}
// 清除
const clearAll = () => {
  mapWork.clearAll()
}
</script>

```

