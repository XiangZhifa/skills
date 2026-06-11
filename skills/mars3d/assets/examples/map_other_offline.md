# 离线数据

> **分类路径**: 快速开始 > 场景基础控制  
> **Main 路径**: `map/other/offline`  
> **缩略图**: `map-other-offline.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2582 |
| `index.tsx` | 940 |
| `index.vue` | 732 |
| `map.js` | 1395 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 14.741847, lng: 108.420914, alt: 10003793, heading: 0, pitch: -83 }
  },
  basemaps: [
    {
      pid: 10,
      name: "卫星地图",
      type: "xyz",
      icon: "img/basemaps/mapboxSatellite.png",
      url: "//data.mars3d.cn/tile/googleImg/{z}/{x}/{y}.jpg",
      minimumLevel: 0,
      maximumLevel: 12,
      show: true
    },
    {
      pid: 10,
      name: "单张图片",
      icon: "img/basemaps/offline.png",
      type: "image",
      url: "//data.mars3d.cn/file/img/world/world.jpg"
    }
  ],
  layers: [
    {
      name: "卫星注记",
      type: "xyz",
      url: "//data.mars3d.cn/tile/tdtImgZj/{z}/{x}/{y}.png",
      minimumLevel: 0,
      maximumLevel: 12,
      show: true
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
  map = mapInstance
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
    <title>离线数据 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

    <div class="infoview">
      提示：该示例目的演示交付的离线数据的效果<br />
      1) 包括全国12.5米地形(当前页面效果)<br />
      2) 包括0-12级影像底图(当前页面效果)<br />
      3) 包括所有模型数据：
      <a href="/editor-es5.html?id=layer-tileset/type/list" target="_blank" class="btn btn-default">3dtiles模型</a>
      <a href="/editor-es5.html?id=layer-graphic/draw/draw-model-list" target="_blank" class="btn btn-default">gltf模型</a>
      <br />
      4) 包括其他所有示例的json等文件
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { Space } from "antd"
function UIComponent() {
  return (
    <MarsPannel visible={true} top={10} right={10} height={160} width={346}>
      <Space wrap>
        提示：该示例目的演示交付的离线数据的效果
        <br />
        1、 包括全国12.5米地形(当前页面效果)
        <br />
        2、 包括0-12级影像底图(当前页面效果)
        <br />
        3、 包括所有模型数据：
        <MarsButton href="editor-react.html?id=layer-tileset/type/list" target="_blank">
          3dtiles模型
        </MarsButton>
        <MarsButton href="editor-react.html?id=layer-graphic/draw/draw-model-list" target="_blank">
          gltf模型
        </MarsButton>
        <br />
        4、 包括其他所有示例的json等文件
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
    提示：该示例目的演示交付的离线数据的效果<br />
    1、 包括全国12.5米地形(当前页面效果)<br />
    2、 包括0-12级影像底图(当前页面效果)<br />
    3、包括所有模型数据：
    <a-space>
      <mars-button href="editor-vue.html?id=layer-tileset/type/list" target="_blank" class="noBorder">3dtiles模型</mars-button>
      <mars-button href="editor-vue.html?id=layer-graphic/draw/draw-model-list" target="_blank" class="noBorder">gltf模型</mars-button>
    </a-space>
    <br />
    4、 包括其他所有示例的json等文件
  </mars-dialog>
</template>

<script lang="ts" setup>
</script>

```

