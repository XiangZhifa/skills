# OGC WMS服务

> **分类路径**: 瓦片图层 > 标准瓦片服务  
> **Main 路径**: `layer-tile/type/wms`  
> **缩略图**: `layert-type-wms.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4866 |
| `index.tsx` | 308 |
| `index.vue` | 273 |
| `map.js` | 4934 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 19.171756, lng: 107.215418, alt: 9274074, heading: 0, pitch: -85 }
  },
  // 方式1：在创建地球前的参数中配置
  basemaps: [
    {
      name: "光污染图层",
      icon: "img/basemaps/blackMarble.png",
      type: "wms",
      url: "//www.lightpollutionmap.info/geoserver/gwc/service/wms",
      layers: "PostGIS:VIIRS_2019",
      crs: "EPSG:3857",
      parameters: {
        transparent: true,
        format: "image/png"
      },
      alpha: 0.6, // 透明度
      proxy: "//server.mars3d.cn/proxy/", // 代理服务，解决跨域问题
      show: true
    },
    {
      // wms也可以换一种xyz的直接写法
      name: "光污染图层(XYZ方式)",
      icon: "img/basemaps/blackMarble.png",
      type: "xyz",
      url: "//www.lightpollutionmap.info/geoserver/gwc/service/wms?transparent=true&format=image%2Fpng&service=WMS&version=1.1.1&request=GetMap&styles=&layers=PostGIS%3AVIIRS_2019&bbox={westProjected},{southProjected},{eastProjected},{northProjected}&width={width}&height={height}&srs=EPSG%3A3857",
      alpha: 0.6, // 透明度
      proxy: "//server.mars3d.cn/proxy/" // 代理服务，解决跨域问题
    },
    {
      name: "单张图片",
      icon: "img/basemaps/offline.png",
      type: "image",
      url: "//data.mars3d.cn/file/img/world/world.jpg"
    }
  ]
}
/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map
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
  tileLayer = new mars3d.layer.WmsLayer({
    url: "//server.mars3d.cn/geoserver/mars/wms",
    layers: "mars:hf",
    parameters: {
      transparent: true,
      format: "image/png"
    },
    getFeatureInfoParameters: {
      feature_count: 10
    },
    // 单击高亮及其样式
    highlight: {
      type: "wallP",
      diffHeight: 100,
      materialType: mars3d.MaterialType.LineFlow,
      materialOptions: {
        image: "img/textures/fence.png",
        color: "#ffff00",
        speed: 10, // 速度，建议取值范围1-100
        axisY: true
      }
    },
    popup: "all",
    flyTo: true
  })
  map.addLayer(tileLayer)

  // 单击事件
  tileLayer.on(mars3d.EventType.loadConfig, function (event) {
    console.log("加载了GetCapabilities", event)
  })
  tileLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了矢量数据，共" + event.features.length + "条", event)
  })
}

export function addTileLayer2() {
  removeTileLayer()

  // 方式2：在创建地球后调用addLayer添加图层(直接new对应type类型的图层类)
  tileLayer = new mars3d.layer.WmsLayer({
    url: "https://localhost/geoserver/wms",
    layers: "sz_building:building_plat",
    parameters: {
      tiled: true,
      VERSION: "1.1.1",
      transparent: true,
      FORMAT: "image/png"
    },
    getFeatureInfoParameters: {
      feature_count: 10,
      INFO_FORMAT: "text/plain"
    },
    // 不支持json格式的wms服务时，可以自定义方法解析数据
    featureToGraphic: (feature, event) => {
      const data = feature.data

      // 自行加解析data的代码，下面是测试演示
      const attr = {}
      attr["名称"] = "皇岗村文化广场及音乐喷水泉"
      attr["街道名称"] = "福田街道"
      attr["社区名称"] = "皇岗社区"

      // 返回graphic对应的构造参数
      return {
        type: "point",
        position: event.cartesian,
        style: {
          color: "#ff0000",
          pixelSize: 10,
          outlineColor: "#ffffff",
          outlineWidth: 2
        },
        attr: attr
      }
    },
    popup: "all",
    flyTo: true,
    show: true
  })
  map.addLayer(tileLayer)

  // 单击事件
  tileLayer.on(mars3d.EventType.loadConfig, function (event) {
    console.log("加载了GetCapabilities", event)
  })
  tileLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了矢量数据，共" + event.features.length + "条", event)
  })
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
  <title>OGC WMS服务 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
    <tile-layer-state :interaction="true" />
  </mars-dialog>
</template>

<script setup lang="ts">
import TileLayerState from "@mars/components/mars-sample/tile-layer-state.vue"
</script>

```

