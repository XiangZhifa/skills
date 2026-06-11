# 立体户型图(自定义扩展)

> **分类路径**: 矢量图层 > GeoJson矢量图层  
> **Main 路径**: `layer-graphic/geojson/huxing`  
> **缩略图**: `layerg-geojson-huxing.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | HuxingLayer.js |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `HuxingLayer.js` | 4779 |
| `index.html` | 1975 |
| `index.tsx` | 333 |
| `index.vue` | 227 |
| `map.js` | 1533 |

## map.js

```javascript
import * as mars3d from "mars3d"
import { HuxingLayer } from "./HuxingLayer.js"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.820474, lng: 117.178655, alt: 326, heading: 24, pitch: -45 }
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

  // HuxingLayer类定义在HuxingLayer.js
  graphicLayer = new HuxingLayer({
    url: "//data.mars3d.cn/file/geojson/huxing.json"
  })
  map.addLayer(graphicLayer)

  // 可以绑定Popup弹窗，回调方法中任意处理
  // layer.bindPopup(function (event) {
  //   let item = event.graphic.attr;
  //   if (!item) {
  //     return false;
  //   }
  //   return mars3d.Util.getTemplateHtml({
  //     title: "楼栋",
  //     attr: item,
  //     template: [
  //       { field: "CH", name: "层号" },
  //       { field: "DYH", name: "单元" },
  //       { field: "FH", name: "房号" },
  //       { field: "WZ", name: "位置" },
  //     ],
  //   });
  // });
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
  <title>立体户型图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">
  <div id="mars3dContainer" class="mars3d-container"></div>

  <script src="/js/common.js"></script>

  <script src="./HuxingLayer.js"></script>
  <script src="./map.js"></script>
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

