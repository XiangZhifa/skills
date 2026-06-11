# 高德POI图层

> **分类路径**: 矢量图层 > WFS矢量数据服务  
> **Main 路径**: `layer-graphic/wfs/gaodePOI`  
> **缩略图**: `layerg-wfs-gaodePOI.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3819 |
| `index.tsx` | 333 |
| `index.vue` | 227 |
| `map.js` | 2170 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.783013, lng: 117.221851, alt: 2307, heading: 1, pitch: -29 }
  },
  terrain: false
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map

  GeodePoiLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

let geodePoiLayer

function GeodePoiLayer() {
  // 高德POI图层，演示大数据的分块加载
  geodePoiLayer = new mars3d.layer.GeodePoiLayer({
    minimumLevel: 13,
    debuggerTileInfo: false, // 是否显示网格信息（测试用）
    key: mars3d.Token.gaodeArr, // 请在实际项目中将下面高德KEY换为自己申请的，因为该key不保证长期有效。
    filter: {
      types: "120000|130000|190000"
    },
    height: 5,
    symbol: {
      styleOptions: {
        image: "img/marker/mark-blue.png",
        scaleByDistance: true,
        scaleByDistance_far: 20000,
        scaleByDistance_farValue: 0.6,
        scaleByDistance_near: 1000,
        scaleByDistance_nearValue: 1,
        label: {
          text: "{name}",
          font_size: 15,
          color: "#ffffff",
          outline: true,
          outlineColor: "#000000",
          pixelOffsetY: -30,
          distanceDisplayCondition: true,
          distanceDisplayCondition_far: 4000,
          distanceDisplayCondition_near: 0
        }
      }
    }
    // 当是entity类型时，点的聚合配置
    // clustering: {
    //   enabled: true,
    //   pixelRange: 20,
    // },
  })
  map.addLayer(geodePoiLayer)
}

// 图层状态 在组件中进行管理的图层
export function getManagerLayer() {
  return geodePoiLayer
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
  <title>高德POI图层 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
  <link href="/css/divGraphic.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <div class="infoview">
    <div>
      图层状态：
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkShow" class="styled" type="checkbox" checked />
        <label for="chkShow"> 显示隐藏 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkPopup" class="styled" type="checkbox" />
        <label for="chkPopup"> Popup绑定 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkTooltip" class="styled" type="checkbox" />
        <label for="chkTooltip"> Tooltip绑定 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkContextMenu" class="styled" type="checkbox" />
        <label for="chkContextMenu"> 右键菜单绑定 </label>
      </div>
    </div>
  </div>

  <script src="/js/common.js"></script>
  <script src="/js/layer_state.js"></script>
  <script src="./map.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    function initUI(options) {
      $("#chkShow").change(function () {
        let val = $(this).is(":checked")
        isShowLayer(geodePoiLayer, val)
      })

      $("#chkPopup").change(function () {
        let val = $(this).is(":checked")
        bindPopup(geodePoiLayer, val)
      })

      //可在图层上绑定tooltip,对所有加到这个图层的矢量数据都生效
      $("#chkTooltip").change(function () {
        bindTooltip(geodePoiLayer, val)
      })

      //可在图层绑定右键菜单,对所有加到这个图层的矢量数据都生效
      // bindLayerContextMenu(graphicLayer);
      $("#chkContextMenu").change(function () {
        let val = $(this).is(":checked")
        bindRinghtMenu(geodePoiLayer, val)
      })
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { LayerState } from "@mars/components/MarsSample/LayerState.jsx"
import { MarsPannel } from "@mars/components/MarsUI"

function UIComponent() {
  return (
    <MarsPannel visible={true} right="10" top="10">
      <LayerState direction="horizontal"></LayerState>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <layer-state />
  </mars-dialog>
</template>

<script lang="ts" setup>
import LayerState from "@mars/components/mars-sample/layer-state.vue"
</script>

```

