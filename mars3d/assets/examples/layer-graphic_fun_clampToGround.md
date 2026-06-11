# 图层内数据贴地高度计算

> **分类路径**: 矢量数据 > 编辑及控制  
> **Main 路径**: `layer-graphic/fun/clampToGround`  
> **缩略图**: `layerg-fun-clampToGround.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2950 |
| `index.tsx` | 1085 |
| `index.vue` | 889 |
| `map.js` | 3020 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let geoJsonLayer

export const mapOptions = {
  scene: {
    center: { lat: 31.722018, lng: 117.251926, alt: 8378, heading: 0, pitch: -33 }
  }
}

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map
  map.basemap = 2017 // 切换到蓝色底图

  addLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

/**
 * 添加合肥市建筑物和体育设施点
 * @returns {void}
 *
 */
function addLayer() {
  const tiles3dLayer = new mars3d.layer.TilesetLayer({
    name: "合肥市建筑物",
    url: "//data.mars3d.cn/3dtiles/jzw-hefei/tileset.json",
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    marsJzwStyle: true, // 打开建筑物特效（内置Shader代码）
    popup: [
      { field: "objectid", name: "编号" },
      { field: "name", name: "名称" },
      { field: "height", name: "楼高", unit: "米" }
    ],
    center: { lat: 31.841018, lng: 117.252932, alt: 1346, heading: 38, pitch: -26 },
    flyTo: true
  })
  map.addLayer(tiles3dLayer)

  geoJsonLayer = new mars3d.layer.GeoJsonLayer({
    name: "体育设施点",
    url: "//data.mars3d.cn/file/geojson/hfty-point.json",
    symbol: {
      type: "billboard",
      styleOptions: {
        image: "img/marker/mark-red.png",
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM
      }
    },
    popup: "all",
    flyTo: true
  })
  map.addLayer(geoJsonLayer)

  // 绑定事件
  geoJsonLayer.on(mars3d.EventType.load, function (event) {
    const geojsonLength = geoJsonLayer.length
    eventTarget.fire("geoJsonLayerLoad", { geojsonLength })
    console.log("数据加载完成", event)
  })
}

// 保存为Geojson文件
export function toGeojson() {
  const geojson = geoJsonLayer.toGeoJSON()
  mars3d.Util.downloadFile("hfty-point-含高度值.json", JSON.stringify(geojson))
}

// 计算贴地高度示例代码，可以将获取到的高度更新到数据库内，后续不用重复计算。
export function getDataSurfaceHeight() {
  if (geoJsonLayer.length === 0) {
    globalMsg("数据尚未加载成功！")
    return
  }
  showLoading()

  // 对图层内的数据做贴地运算,自动得到贴地高度
  geoJsonLayer
    .autoSurfaceHeight({
      endItem: function (result) {
        const resultData = {
          percent: result.index + 1,
          percentAll: result.count
        }
        eventTarget.fire("computedResult", { resultData })
      }
    })
    .then(() => {
      hideLoading()
    })
}

```


## index.html

```html
<!-- 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
  <title>图层数据贴地高度 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,ztree,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <div class="infoview">
    <button id="btn_start" type="button" class="btn btn-primary" title="贴地属性性能较低，建议异步计算后将高度值存放数据库内，后期直接加载此高度值">
      异步计算贴地高度 <span id="lblTip">0/0</span>
    </button>
    <button id="btnSave" type="button" class="btn btn-primary" onclick="toGeojson()">保存GeoJSON</button>
  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    function initUI(options) {
      let percentAll = 0
      //绑定事件
      eventTarget.on("geoJsonLayerLoad", function (event) {
        percentAll = event.geojsonLength
        $("#lblTip").html(`0/${percentAll}`)
      })

      eventTarget.on("computedResult", function (event) {
        console.log(event.resultData.percent)
        $("#lblTip").html(`${event.resultData.percent}/${percentAll}`)
      })

      $("#btn_start").click(function () {
        getDataSurfaceHeight()
      })
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useMemo, useState } from "react"
import * as mapWork from "./map.js"

function UIComponent() {
  const [percent, setPercent] = useState(0)
  const [percentAll, setPercentAll] = useState()

  useMemo(() => {
    mapWork.eventTarget.on("geoJsonLayerLoad", function (event: any) {
      setPercentAll(event.geojsonLength)
    })

    mapWork.eventTarget.on("computedResult", function (event: any) {
      setPercent(event.resultData.percent)
    })
  }, [])

  return (
    <MarsPannel visible={true} right="10" top="10">
      <Space>
        <MarsButton
          onClick={() => {
            mapWork.getDataSurfaceHeight()
          }}
        >
          异步计算贴地高度{percent}/{percentAll}
        </MarsButton>
        <MarsButton
          onClick={() => {
            mapWork.toGeojson()
          }}
        >
          保存GeoJSON
        </MarsButton>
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
      <mars-button @click="getDataSurfaceHeight">异步计算贴地高度{{ percent }}/{{ percentAll }}</mars-button>
      <mars-button @click="toGeojson">保存GeoJSON</mars-button>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const percent = ref(0)
const percentAll = ref(0)

mapWork.eventTarget.on("geoJsonLayerLoad", function (event: any) {
  percentAll.value = event.geojsonLength
})

mapWork.eventTarget.on("computedResult", function (event: any) {
  percent.value = event.resultData.percent
})

// 保存为Geojson文件
const toGeojson = () => {
  mapWork.toGeojson()
}

// 异步计算贴地高度
const getDataSurfaceHeight = () => {
  mapWork.getDataSurfaceHeight()
}
</script>

```

