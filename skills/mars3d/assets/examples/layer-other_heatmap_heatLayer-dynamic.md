# 动态热力图

> **分类路径**: 可视化 > 普通可视化  
> **Main 路径**: `layer-other/heatmap/heatLayer-dynamic`  
> **缩略图**: `layero-heatmap-heatLayer-dynamic.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-heatmap |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2700 |
| `index.tsx` | 613 |
| `index.vue` | 686 |
| `map.js` | 2991 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let heatLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.823087, lng: 117.236208, alt: 2383, heading: 3, pitch: -61 }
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
  map.basemap = 2017 // 蓝色底图

  showHeatMap()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function showHeatMap() {
  // 随机数据的生成
  const heatMapData0 = getRandomPoints()
  const heatMapData1 = getRandomPoints()
  const resultHeatMapData = getRandomPoints()

  // 热力图 图层
  heatLayer = new mars3d.layer.HeatLayer({
    positions: heatMapData0,
    rectangle: rectangle,
    // 以下为热力图本身的样式参数，可参阅api：https://www.patrick-wied.at/static/heatmapjs/docs.html
    heatStyle: {
      radius: 40,
      blur: 0.85
    },
    // 以下为矩形矢量对象的样式参数
    style: {
      // arc: true, // 是否为曲面
      height: 200.0
    }
  })
  map.addLayer(heatLayer)

  // 为了演示动态更新
  let ratio = 0
  map.on(mars3d.EventType.preUpdate, (e) => {
    if (!isDynamic) {
      return
    }

    ratio += 0.003
    if (ratio > 1.0) {
      ratio = 0.0
    }

    const gridData = new Array(100 * 100)
    gridData.fill(0)

    lerpHeatMapData(heatMapData0, heatMapData1, ratio, resultHeatMapData)

    // 更新数据
    heatLayer.setPositions(resultHeatMapData, true)
  })
}

let isDynamic = true
export function chkUnderground(enabled) {
  isDynamic = enabled
}

const rectangle = {
  xmin: 117.226189,
  xmax: 117.245831,
  ymin: 31.828858,
  ymax: 31.842967
}

const heatCount = 1000

// 获取bbox矩形区域内的count个随机点
function getRandomPoints() {
  const arr = []
  const arrPoint = turf.randomPoint(heatCount, { bbox: [rectangle.xmin, rectangle.ymin, rectangle.xmax, rectangle.ymax] }).features // 随机点
  for (let i = 0; i < arrPoint.length; i++) {
    const item = arrPoint[i].geometry.coordinates
    const val = Math.floor(Math.random() * 100) // 热力值
    arr.push({ lng: item[0], lat: item[1], value: val })
  }
  return arr
}

function lerpHeatMapData(startArr, endArr, ratio, result) {
  for (let i = 0; i < heatCount; i++) {
    const start = startArr[i]
    const end = endArr[i]
    result[i] = {
      lng: start.lng * (1 - ratio) + end.lng * ratio,
      lat: start.lat * (1 - ratio) + end.lat * ratio,
      value: start.value * (1 - ratio) + end.value * ratio
    }
  }
}

```


## index.html

```html
﻿<!DOCTYPE html>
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
    <title>立体曲面热力图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
    <div class="infoview">
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkHasEdit" class="styled" type="checkbox" checked />
        <label for="chkHasEdit"> 是否动态 </label>
      </div>
    </div>
    <!-- 图例面板 -->
    <div style="position: absolute; bottom: 30px; right: 10px">
      <img src="/img/legend/heatmap.png" height="200px" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式
      $("#chkHasEdit").change(function () {
        let val = $(this).is(":checked")
        chkUnderground(val) //启用动态
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsCheckbox, MarsPannel } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"

function UIComponent() {
  return (
    <>
      <MarsPannel visible={true} right={10} top={10} height="45">
        <MarsCheckbox onChange={(e) => mapWork.chkUnderground(e.target.checked)} defaultChecked={true}>
          是否动态
        </MarsCheckbox>
      </MarsPannel>
      <div style={{ position: "absolute", bottom: "40px", right: "20px" }}>
        <img style={{ height: "200px" }} src="/img/legend/heatmap.png" alt="" />
      </div>
    </>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <span>是否动态:</span>
      <mars-switch v-model:checked="enabled" @change="onChangeState" />
    </a-space>
  </mars-dialog>
  <div class="divPanel">
    <img src="/img/legend/heatmap.png" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const enabled = ref(true)

const onChangeState = () => {
  mapWork.chkUnderground(enabled.value)
}
</script>
<style scoped lang="less">
.divPanel {
  position: absolute;
  bottom: 40px;
  right: 20px;
}
.divPanel img {
  width: 40px;
  height: 180px;
}
</style>

```

