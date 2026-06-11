# 天地图

> **分类路径**: 瓦片图层 > 在线地图服务  
> **Main 路径**: `layer-tile/online/tdt`  
> **缩略图**: `layert-online-tdt.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5178 |
| `index.tsx` | 463 |
| `index.vue` | 472 |
| `map.js` | 4365 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.675177, lng: 117.323257, alt: 81193, heading: 359, pitch: -79 }
  },
  // 方式1：在创建地球前的参数中配置
  basemaps: [
    {
      name: "天地图影像(EPSG:3857)",
      icon: "img/basemaps/tdt_img.png",
      type: "tdt",
      layer: "img_d",
      key: mars3d.Token.tiandituArr,
      show: true
    },
    {
      name: "天地图电子(EPSG:3857)",
      icon: "img/basemaps/tdt_vec.png",
      type: "group",
      layers: [
        { name: "底图", type: "tdt", layer: "vec_d", key: mars3d.Token.tiandituArr },
        { name: "注记", type: "tdt", layer: "vec_z", key: mars3d.Token.tiandituArr }
      ]
    },
    {
      name: "天地图地形(EPSG:3857)",
      icon: "img/basemaps/tdt_ter.png",
      type: "group",
      layers: [
        { name: "底图", type: "tdt", layer: "ter_d", key: mars3d.Token.tiandituArr },
        { name: "注记", type: "tdt", layer: "ter_z", key: mars3d.Token.tiandituArr }
      ]
    },
    {
      name: "天地图影像(EPSG:4326)",
      icon: "img/basemaps/tdt_img.png",
      type: "group",
      layers: [
        {
          name: "底图",
          type: "tdt",
          layer: "img_d",
          crs: "EPSG:4326",
          key: mars3d.Token.tiandituArr
        },
        {
          name: "注记",
          type: "tdt",
          layer: "img_z",
          crs: "EPSG:4326",
          key: mars3d.Token.tiandituArr
        }
      ]
    },
    {
      name: "天地图电子(EPSG:4326)",
      icon: "img/basemaps/tdt_vec.png",
      type: "group",
      layers: [
        {
          name: "底图",
          type: "tdt",
          layer: "vec_d",
          crs: "EPSG:4326",
          key: mars3d.Token.tiandituArr
        },
        {
          name: "注记",
          type: "tdt",
          layer: "vec_z",
          crs: "EPSG:4326",
          key: mars3d.Token.tiandituArr
        }
      ]
    },
    {
      name: "天地图地形(EPSG:4326)",
      icon: "img/basemaps/tdt_ter.png",
      type: "group",
      layers: [
        {
          name: "底图",
          type: "tdt",
          layer: "ter_d",
          crs: "EPSG:4326",
          key: mars3d.Token.tiandituArr
        },
        {
          name: "注记",
          type: "tdt",
          layer: "ter_z",
          crs: "EPSG:4326",
          key: mars3d.Token.tiandituArr
        }
      ]
    },

    {
      name: "天地图影像(英文)",
      icon: "img/basemaps/tdt_img.png",
      type: "group",
      layers: [
        { name: "底图", type: "tdt", layer: "img_d", key: mars3d.Token.tiandituArr },
        { name: "底图", type: "tdt", layer: "img_e", key: mars3d.Token.tiandituArr }
      ]
    },
    {
      name: "天地图电子(英文)",
      icon: "img/basemaps/tdt_vec.png",
      type: "group",
      layers: [
        { name: "底图", type: "tdt", layer: "vec_d", key: mars3d.Token.tiandituArr },
        { name: "底图", type: "tdt", layer: "vec_e", key: mars3d.Token.tiandituArr }
      ]
    }
  ]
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

  // 方式2：在创建地球后调用addLayer添加图层(直接new对应type类型的图层类)
  tileLayer = new mars3d.layer.TdtLayer({
    name: "天地图影像注记",
    layer: "img_z",
    key: mars3d.Token.tiandituArr
  })
  map.addLayer(tileLayer)
}

export function removeTileLayer() {
  if (tileLayer) {
    map.removeLayer(tileLayer, true)
    tileLayer = null
  }
}

```


## index.html

```html
<!-- 2017-12-4 14:24:10 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
  <title>天地图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-slider,localforage,layer,haoutil,mars3d,mars3d-widget"></script>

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
      activatePOIQuery(map)
    }

    //附加：激活POI查询widget，用于在底图上叠加显示数据
    function activatePOIQuery(map) {
      mars3d.widget.activate({
        map: map,
        name: "POI查询",
        uri: "widgets/queryBaiduPOI/widget.js"
      })
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"
import { TileLayerState } from "@mars/components/MarsSample/TileLayerState"
import { activate } from "@mars/widgets/common/store/widget"
import { useEffect } from "react"

function UIComponent() {
  useEffect(() => {
    activate("SearchPoi")
  }, [])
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
import { onMounted } from "vue"
import { useWidget } from "@mars/widgets/common/store/widget"
import * as mapWork from "./map.js"

const { activate } = useWidget()

onMounted(() => {
  activate("query-poi")
})
</script>

```

