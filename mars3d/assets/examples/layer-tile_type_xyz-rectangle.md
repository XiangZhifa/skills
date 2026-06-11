# xyz金字塔瓦片(区域影像)

> **分类路径**: 瓦片图层 > 标准瓦片服务  
> **Main 路径**: `layer-tile/type/xyz-rectangle`  
> **缩略图**: `layert-type-xyz-rectangle.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2868 |
| `index.tsx` | 308 |
| `index.vue` | 241 |
| `map.js` | 1985 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 25.845231, lng: 117.57678, alt: 488175, heading: 358, pitch: -42 },
    showSun: false,
    showMoon: false,
    showSkyBox: false,
    showSkyAtmosphere: false,
    fog: false,
    backgroundColor: "#363635", // 天空背景色
    globe: {
      baseColor: " #363635", // 地球地面背景色
      showGroundAtmosphere: false,
      enableLighting: false
    }
  },
  control: {
    baseLayerPicker: false
  },
  basemaps: [],
  layers: []
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map

  // 添加 安徽省边界线墙
  const anhuiWall = new mars3d.layer.GeoJsonLayer({
    name: "安徽省边界墙",
    url: "//data.mars3d.cn/file/geojson/areas/340000.json",
    symbol: {
      type: "wallP",
      styleOptions: {
        setHeight: -15000,
        diffHeight: 15000, // 墙高
        materialType: mars3d.MaterialType.Image2,
        materialOptions: {
          image: "./img/textures/fence-top.png",
          color: "rgba(0,255,255,0.6)"
        }
      }
    }
  })
  map.addLayer(anhuiWall)

  // 安徽省卫星底图
  const tileLayer = new mars3d.layer.XyzLayer({
    url: "//data.mars3d.cn/tile/anhui/{z}/{x}/{y}.png",
    minimumLevel: 0,
    maximumLevel: 12,
    rectangle: { xmin: 114.811691, xmax: 119.703609, ymin: 29.35597, ymax: 34.698585 }
  })
  map.addLayer(tileLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

```


## index.html

```html
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
  <meta name="author" content="火星科技 http://mars3d.cn " />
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
  <title>本地影像 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-slider,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
  <style>
    .flatTable {
      border: 1px solid rgba(255, 255, 255, 0.5);
    }

    .flatTable tr td,
    th {
      border: 1px solid rgba(255, 255, 255, 0.5);
      text-align: center;
    }

    .title {
      text-align: center;
      font-size: 14px;
    }
  </style>
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <!-- 面板 -->
  <!-- <div class="infoview"> </div> -->

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script src="/js/tile_layer_state.js"></script>

  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    let $table
    const tileLayerList = []
    let thisLayer = null // 选中的图层

    function initUI() {
      // 是否显示表格
      $("#showTable").change(function () {
        let val = $(this).is(":checked")
        // 隐藏显示表格
        if (val) {
          $("#layerTable").show()
        } else {
          $("#layerTable").hide()
        }
      })

      // initTable()
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"
import { TileLayerState } from "@mars/components/MarsSample/TileLayerState"

function UIComponent() {
  return (
    <MarsPannel visible={true} right={10} top={10}>
      <TileLayerState /> 
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <tile-layer-state />
  </mars-dialog>
</template>

<script lang="ts" setup>
import TileLayerState from "@mars/components/mars-sample/tile-layer-state.vue"
</script>

```

