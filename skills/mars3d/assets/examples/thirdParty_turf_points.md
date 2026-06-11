# 点相关计算

> **分类路径**: 空间分析 > GIS客户端分析  
> **Main 路径**: `thirdParty/turf/points`  
> **缩略图**: `thirdParty-turf-points.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2680 |
| `index.tsx` | 913 |
| `index.vue` | 1096 |
| `map.js` | 4027 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let graphicLayer // 矢量图层对象
let pointsLayer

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

  // 点矢量数据图层
  pointsLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(pointsLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

const bbox = [116.984788, 31.625909, 117.484068, 32.021504]
// 生成50个随机点
export function randomPoints() {
  clearlayer()

  const points = turf.randomPoint(50, { bbox: bbox }) // 50个随机点

  points.features.forEach((e, index) => {
    const position = e.geometry.coordinates
    const graphic = new mars3d.graphic.BillboardPrimitive({
      position: position,
      style: {
        image: "img/marker/mark-blue.png",
        scale: 1,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        scaleByDistance: new Cesium.NearFarScalar(10000, 1.0, 500000, 0.1),
        clampToGround: false
      },
      popup: "第" + index + "个"
    })
    pointsLayer.addGraphic(graphic)
  })
}

// 计算包围面
export function convexPolygon() {
  graphicLayer.clear()

  const points = pointsLayer.toGeoJSON()

  if (points.features.length === 0) {
    globalMsg("请先创建原始数据")
    return
  }

  const hull = turf.convex(points)

  const convexPoints = hull.geometry.coordinates
  // 外包围面;
  const polygonGraphic = new mars3d.graphic.PolygonEntity({
    positions: convexPoints,
    style: {
      color: "#00ffff",
      opacity: 0.2,
      clampToGround: false
    }
  })
  graphicLayer.addGraphic(polygonGraphic)
}

// 泰森多边形
export function voronoiPolygon() {
  graphicLayer.clear()

  const points = pointsLayer.toGeoJSON()

  if (points.features.length === 0) {
    globalMsg("请先创建原始数据")
    return
  }

  const options = {
    bbox: bbox
  }
  const voronoiPolygons = turf.voronoi(points, options)

  voronoiPolygons.features.forEach((e, index) => {
    const position = e.geometry.coordinates

    const voronoiPolygon = new mars3d.graphic.PolygonEntity({
      positions: position,
      style: {
        randomColor: true, // 随机色
        opacity: 0.5,
        clampToGround: false
      },
      popup: "第" + index + "个"
    })
    graphicLayer.addGraphic(voronoiPolygon)
  })
}

// 计算TIN多边形
export function tinPolygon() {
  graphicLayer.clear()

  const points = pointsLayer.toGeoJSON()

  if (points.features.length === 0) {
    globalMsg("请先创建原始数据")
    return
  }

  for (let i = 0; i < points.features.length; i++) {
    points.features[i].properties.z = ~~(Math.random() * 9)
  }
  const tin = turf.tin(points, "z")

  tin.features.forEach((e, index) => {
    const position = e.geometry.coordinates

    // TIN多边形
    const tinPolygon = new mars3d.graphic.PolygonEntity({
      positions: position,
      style: {
        randomColor: true, // 随机色
        opacity: 0.5,
        outline: true,
        outlineColor: "rgb(3, 4, 5,0.2)",
        outlineWidth: 2,
        clampToGround: false
      },
      popup: "第" + index + "个"
    })
    graphicLayer.addGraphic(tinPolygon)
  })
}

// 清除所有矢量图层
export function clearlayer() {
  graphicLayer.clear()
  pointsLayer.clear()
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
    <title>点相关计算 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
      <div>
        原始数据：
        <button class="btn btn-primary" onclick="randomPoints()" type="button">随机点</button>
        <button class="btn btn-danger" onclick="clearlayer()" type="button">清除</button>
      </div>
      <div>
        相关计算：
        <button class="btn btn-primary" onclick="convexPolygon()" type="button">计算包围面</button>
        <button class="btn btn-primary" onclick="voronoiPolygon()" type="button">计算泰森多边形</button>
        <button class="btn btn-primary" onclick="tinPolygon()" type="button">计算TIN多边形</button>
      </div>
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
        <span>原始数据:</span>
        <MarsButton onClick={() => mapWork.randomPoints()}>随机点</MarsButton>
        <MarsButton onClick={() => mapWork.clearlayer()}>清除</MarsButton>
      </Space>

      <div className="f-pt">
        <Space>
          <span>相关计算:</span>
          <MarsButton onClick={() => mapWork.convexPolygon()}>计算包围面</MarsButton>
          <MarsButton onClick={() => mapWork.voronoiPolygon()}>计算泰森多边形</MarsButton>
          <MarsButton onClick={() => mapWork.tinPolygon()}>计算TIN多边形</MarsButton>
        </Space>
      </div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div class="f-mb">
      <a-space>
        <span>原始数据:</span>
        <mars-button @click="randomPoints">随机点</mars-button>
        <mars-button @click="clearAll">清除</mars-button>
      </a-space>
    </div>

    <a-space>
      <span>相关计算:</span>
      <mars-button @click="convexPolygon">计算包围面</mars-button>
      <mars-button @click="voronoiPolygon">计算泰森多边形</mars-button>
      <mars-button @click="tinPolygon">计算TIN多边形</mars-button>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

// 随机点
const randomPoints = () => {
  mapWork.randomPoints()
}

// 清除
const clearAll = () => {
  mapWork.clearlayer()
}

// 计算包围面
const convexPolygon = () => {
  mapWork.convexPolygon()
}

// 计算泰森多边形
const voronoiPolygon = () => {
  mapWork.voronoiPolygon()
}

// 计算TIN多边形
const tinPolygon = () => {
  mapWork.tinPolygon()
}
</script>

```

