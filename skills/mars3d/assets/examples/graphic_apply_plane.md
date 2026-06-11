# 无人机航拍过程

> **分类路径**: 可视化 > 虚拟仿真  
> **Main 路径**: `graphic/apply/plane`  
> **缩略图**: `graphic-apply-plane.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2002 |
| `map.js` | 4378 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = function (option) {
  option.scene.center = { lat: 31.265081, lng: 116.103599, alt: 6178, heading: 348, pitch: -54 }
  delete option.terrain
  return option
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

  // 飞行区域边界线
  const graphic = new mars3d.graphic.PolygonEntity({
    positions: [
      [116.069898, 31.303655],
      [116.098708, 31.322126],
      [116.108063, 31.311256],
      [116.079317, 31.292959],
      [116.069898, 31.303655]
    ],
    style: {
      color: "#ffff00",
      outline: true,
      outlineWidth: 3,
      outlineColor: "#00ff00"
    }
  })
  graphicLayer.addGraphic(graphic)

  graphic.startFlicker({
    time: 3, // 闪烁时长（秒）
    onEnd: function () {
      // 结束后自动移除
      graphic.style = { fill: false }
      startRoam()
    }
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

const arrColor = [new Cesium.Color(1.0, 0.0, 0.0, 0.3), new Cesium.Color(0.0, 1.0, 0, 0.3), new Cesium.Color(0.0, 0.0, 1, 0.3)]

function startRoam() {
  // 视角切换（分步执行）
  map.setCameraViewList([
    {
      lat: 31.261244,
      lng: 116.087805,
      alt: 4571.19,
      heading: 2.3,
      pitch: -45.4,
      roll: 357.6,
      stop: 4
    },
    {
      lat: 31.299649,
      lng: 116.129938,
      alt: 2725.83,
      heading: 290.2,
      pitch: -34,
      roll: 358.1,
      stop: 4
    },
    {
      lat: 31.288891,
      lng: 116.106146,
      alt: 4268.26,
      heading: 325.4,
      pitch: -55.7,
      roll: 357.5
    }
  ])

  // 飞行路线
  const fixedRoute = new mars3d.graphic.FixedRoute({
    name: "无人机航拍",
    speed: 600,
    positions: [
      [116.077374, 31.294215, 1000],
      [116.107153, 31.312963, 1000],
      [116.103816, 31.316868, 1000],
      [116.074092, 31.297972, 1000],
      [116.07068, 31.301908, 1000],
      [116.100465, 31.320893, 1000]
    ],
    autoStop: true,
    model: {
      url: "//data.mars3d.cn/gltf/mars/wrj.glb",
      scale: 0.02,
      minimumPixelSize: 50
    },
    path: {
      color: "#ffff00",
      width: 3,
      leadTime: 0
    }
  })
  graphicLayer.addGraphic(fixedRoute)

  fixedRoute.start()

  let frameNum = -1
  let graphicFrustum

  fixedRoute.on(mars3d.EventType.change, function () {
    if (!map.clock.shouldAnimate) {
      return
    }

    // 当前的路线中的点位
    const currIndex = fixedRoute.currIndex
    if (currIndex % 2 === 0) {
      return
    }

    frameNum = ++frameNum % 400
    if (frameNum !== 0) {
      if (frameNum === 10 && graphicFrustum) {
        graphicLayer.removeGraphic(graphicFrustum)
        graphicFrustum = null
      }
      return
    }

    // 添加四棱锥体线
    graphicFrustum = new mars3d.graphic.FrustumPrimitive({
      position: fixedRoute.position,
      style: {
        angle: 15,
        angle2: 12,
        heading: fixedRoute.model.heading,
        length: Cesium.Cartographic.fromCartesian(fixedRoute.position).height,
        fill: false,
        outline: true,
        outlineColor: "#ffffff",
        outlineOpacity: 1.0
      },
      asynchronous: false,
      flat: true
    })
    graphicLayer.addGraphic(graphicFrustum)

    // 地面的4个顶点坐标
    const positions = graphicFrustum.getRayEarthPositions()

    // 添加地面矩形
    const graphic = new mars3d.graphic.PolygonPrimitive({
      positions: positions,
      style: {
        color: arrColor[graphicLayer.length % arrColor.length],
        zIndex: graphicLayer.length
      }
    })
    graphicLayer.addGraphic(graphic)
  })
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
    <title>无人机航拍过程 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```

