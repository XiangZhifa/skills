# 模型热力图

> **分类路径**: 3DTiles三维模型 > 模型相关分析  
> **Main 路径**: `layer-other/heatmap/heatLayer-tileset`  
> **缩略图**: `layero-heatmap-heatLayer-tileset.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-heatmap |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2372 |
| `index.tsx` | 258 |
| `index.vue` | 286 |
| `map.js` | 2507 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.654436, lng: 117.083883, alt: 759, heading: 316, pitch: -50 }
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
  addLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addLayer() {
  map.fixedLight = true // 固定光照，避免gltf模型随时间存在亮度不一致。

  const tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "石化工厂",
    url: "//data.mars3d.cn/3dtiles/max-shihua/tileset.json",
    position: { lng: 117.077158, lat: 31.659116, alt: 24.6 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    center: {
      lat: 31.654436,
      lng: 117.083883,
      alt: 758.53,
      heading: 316.4,
      pitch: -50.1,
      roll: 359.8
    },
    popup: "all"
  })
  map.addLayer(tilesetLayer)

  // 测试点数据，实际开发时换掉
  const arrPoints = getRandomPoints(900)

  // 热力图 图层
  const heatLayer = new mars3d.layer.HeatLayer({
    positions: arrPoints,
    // 以下为热力图本身的样式参数，可参阅api：https://www.patrick-wied.at/static/heatmapjs/docs.html
    heatStyle: {
      radius: 40,
      blur: 0.8
    },
    // 以下为矩形矢量对象的样式参数
    style: {
      opacity: 0.6,
      classificationType: Cesium.ClassificationType.CESIUM_3D_TILE,
      clampToGround: true
    }
  })
  map.addLayer(heatLayer)
}

// 获取bbox矩形区域内的count个随机点
function getRandomPoints(count) {
  const xmin = 117.075718
  const xmax = 117.083508
  const ymin = 31.654645
  const ymax = 31.661744

  const arr = []
  const arrPoint = turf.randomPoint(count, { bbox: [xmin, ymin, xmax, ymax] }).features // 随机点
  for (let i = 0; i < arrPoint.length; i++) {
    const item = arrPoint[i].geometry.coordinates
    const val = Math.floor(Math.random() * 100) // 热力值

    arr.push({ lng: item[0], lat: item[1], value: val })
  }
  return arr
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
    <title>模型热力图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d,mars3d-heatmap"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 图例面板 -->
    <div style="position: absolute; bottom: 30px; right: 10px">
      <img src="/img//legend/heatmap.png" height="200px" />
    </div>

    <div class="heatmap" style="overflow: hidden; width: 840px; height: 400px; display: none">
      <div class="heatmap-canvas" width="800" height="400"></div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
function UIComponent() {
  return (
    <div style={{ position: "absolute", bottom: "40px", right: "20px" }}>
      <img style={{ width: "40px", height: "180px" }} src="/img/legend/heatmap.png" alt="" />
    </div>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <div class="divPanel">
    <img style="width: 40px; height: 180px" src="/img/legend/heatmap.png" />
  </div>
</template>

<script lang="ts" setup></script>
<style scoped lang="less">
.divPanel {
  position: absolute;
  bottom: 40px;
  right: 20px;
}
</style>

```

