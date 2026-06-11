# 全国温度图(image应用案例)

> **分类路径**: 瓦片图层 > 标准瓦片服务  
> **Main 路径**: `layer-tile/type/image-kriging`  
> **缩略图**: `layert-type-image-kriging.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, kriging |
| resources | krigingConfig.js |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4926 |
| `index.tsx` | 308 |
| `index.vue` | 253 |
| `krigingConfig.js` | 24872 |
| `map.js` | 2791 |

## map.js

```javascript
import * as mars3d from "mars3d"
import kriging from "./krigingConfig"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 24.018309, lng: 109.414236, alt: 8607884, heading: 0, pitch: -82 }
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
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 叠加的图层
let tileLayer
export function addTileLayer() {
  removeTileLayer()

  queryTemperatureData()
    .then(function (geojson) {
      // eslint-disable-next-line no-undef
      const image = loadkriging(geojson.features, kriging_bounds, kriging_colors)
      tileLayer = new mars3d.layer.ImageLayer({
        url: image,
        rectangle: {
          xmin: 73.4766,
          xmax: 135.088,
          ymin: 18.1055,
          ymax: 53.5693
        },
        alpha: 0.4
      })
      map.addLayer(tileLayer)
    })
    .catch(function (error) {
      console.log("构造出错了", error)
    })
}

export function removeTileLayer() {
  if (tileLayer) {
    map.removeLayer(tileLayer, true)
    tileLayer = null
  }
}

// 数据获取
function queryTemperatureData() {
  return mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/geojson/temperature.json" })
}

// 根据 克里金法 插值绘制图片
function loadkriging(tempture, bounds, colors) {
  // let canvas = document.createElement("canvas")
  const canvas = mars3d.DomUtil.create("canvas")
  canvas.width = 2000
  canvas.height = 2000

  const t = []
  const x = []
  const y = []
  for (let i = 0, len = tempture.length; i < len; i++) {
    t.push(tempture[i].properties.Temperatur) // 权重值
    x.push(tempture[i].geometry.coordinates[0]) // x
    y.push(tempture[i].geometry.coordinates[1]) // y
  }
  // 1.用克里金训练一个variogram对象

  const variogram = kriging.train(t, x, y, "exponential", 0, 100)

  // 2.使用刚才的variogram对象使polygons描述的地理位置内的格网元素具备不一样的预测值；
  // bounds:普通的geojson格式的面的格式的coordinates。

  const grid = kriging.grid(bounds, variogram, 0.05)
  // 3.将得到的格网预测值渲染到canvas画布上

  kriging.plot(canvas, grid, [73.4766, 135.088], [18.1055, 53.5693], colors)

  const image = canvas.toDataURL("image/png")
  return image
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
  <title>全国温度图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-slider,layer,haoutil,mars3d,kriging"></script>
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

  <div class="infoview">
    <input id="btnAddLayer" type="button" class="btn btn-primary" value="叠加图层" onclick="addTileLayer()" />
    <input id="btnRemoveLayer" type="button" class="btn btn-primary" value="移除图层" onclick="removeTileLayer()" />

    <input id="showTable" class="styled" type="checkbox" checked value="显示列表">显示列表</input>

    <!-- 操作单个记录 -->
    <div id="layerTable">
      <table class="mars-table flatTable">
        <thead>
          <th>名称</th>
          <th>编辑</th>
        </thead>
        <tbody id="tbPoly"></tbody>
      </table>

      <div id="showEditor">
        <h4 class="title" id="layerName">底图参数</h4>
        <table class="mars-table">
          <tbody>
            <tr>
              <td>状态</td>
              <td>
                <input id="show" class="styled" type="checkbox" checked value="显示">显示</input>
              </td>
            </tr>
            <tr>
              <td>亮度</td>
              <td>
                <input id="brightness" title="亮度" />
              </td>
            </tr>
            <tr>
              <td>对比度</td>
              <td>
                <input id="contrast" title="对比度" />
              </td>
            </tr>
            <tr>
              <td>色彩</td>
              <td>
                <input id="hue" title="色彩" />
              </td>
            </tr>
            <tr>
              <td>饱和度</td>
              <td>
                <input id="saturation" title="饱和度" />
              </td>
            </tr>
            <tr>
              <td>伽马值</td>
              <td>
                <input id="gamma" title="伽马值" />
              </td>
            </tr>
            <tr>
              <td>透明度</td>
              <td>
                <input id="opacity" title="透明度" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <script src="./krigingConfig.js"></script>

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

      initTable()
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
  <mars-dialog :visible="true" right="10" top="10" width="300">
    <tile-layer-state />
  </mars-dialog>
</template>

<script setup lang="ts">
import TileLayerState from "@mars/components/mars-sample/tile-layer-state.vue"
</script>

```

