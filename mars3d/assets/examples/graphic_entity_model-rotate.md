# 模型自旋转

> **分类路径**: gLTF小模型 > gLTF编辑控制  
> **Main 路径**: `graphic/entity/model-rotate`  
> **缩略图**: `graphic-entity-model-rotate.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 1996 |
| `map.js` | 2648 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.820398, lng: 116.218603, alt: 6483, heading: 22, pitch: -40 }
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

  map.fixedLight = true // 固定光照，避免gltf模型随时间存在亮度不一致。

  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  addDemoGraphic1(graphicLayer)
  addDemoGraphic2(graphicLayer)
  addDemoGraphic3(graphicLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addDemoGraphic1(graphicLayer) {
  const graphic = new mars3d.graphic.ModelEntity({
    name: "飞机",
    position: [116.239918, 30.879709, 1208],
    style: {
      url: "//data.mars3d.cn/gltf/mars/feiji.glb",
      scale: 2
    }
  })
  graphicLayer.addGraphic(graphic)

  // 开始 自旋转效果
  graphic.rotateStart({
    direction: false, // 控制方向, true逆时针，false顺时针
    time: 20 // time：给定飞行一周所需时间(单位 秒)，控制速度
  })

  // setTimeout(() => {
  //   graphic.rotateStop()
  // }, 3000)
}

function addDemoGraphic2(graphicLayer) {
  const graphic = new mars3d.graphic.ModelEntity({
    name: "四凌锥体",
    position: [116.257665, 30.869372, 1500],
    style: {
      url: "//data.mars3d.cn/gltf/mars/zhui.glb",
      scale: 200
    }
  })
  graphicLayer.addGraphic(graphic)

  // 开始 自旋转效果
  graphic.rotateStart({
    direction: true, // 控制方向, true逆时针，false顺时针
    time: 6 // time：给定飞行一周所需时间(单位 秒)，控制速度
  })
}

function addDemoGraphic3(graphicLayer) {
  const graphicCar = new mars3d.graphic.ModelEntity({
    name: "汽车",
    position: [116.210938, 30.87518, 613.1],
    style: {
      url: "//data.mars3d.cn/gltf/mars/qiche.gltf",
      scale: 0.5,
      heading: 30,
      minimumPixelSize: 100
    }
  })
  graphicLayer.addGraphic(graphicCar)

  // 移动模型
  graphicCar.moveTo({
    position: [116.259138, 30.855247, 562],
    time: 8 // 移动的时长(单位 秒)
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
    <title>模型自旋转 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

