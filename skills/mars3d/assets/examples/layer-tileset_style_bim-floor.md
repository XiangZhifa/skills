# BIM分层展示

> **分类路径**: 3DTiles三维模型 > 样式及效果设置  
> **Main 路径**: `layer-tileset/style/bim-floor`  
> **缩略图**: `layer3d-style-bim-floor.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2943 |
| `index.tsx` | 926 |
| `index.vue` | 834 |
| `map.js` | 1981 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tiles3dLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.842449, lng: 117.251173, alt: 144, heading: 4, pitch: -35 }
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

  // 模型
  tiles3dLayer = new mars3d.layer.TilesetLayer({
    name: "教学楼",
    type: "3dtiles",
    url: "//data.mars3d.cn/3dtiles/bim-daxue/tileset.json",
    position: { lng: 117.251229, lat: 31.844015, alt: 31.2 },
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 1024,
    highlight: {
      type: mars3d.EventType.click, // 默认为鼠标移入高亮，也可以指定click单击高亮
      color: "#00FF00"
    },
    flyTo: true
  })
  map.addLayer(tiles3dLayer)
  showCengByStyle("F5")
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 显示整栋楼
export function showAll() {
  tiles3dLayer.style = undefined
}
// 负一层
export function minusOne() {
  showCengByStyle("B1")
}

// 1~5层
export function show(num) {
  const floor = "F" + num
  showCengByStyle(floor)
}

// API: http://mars3d.cn/api/TilesetLayer.html#style
// 说明：https://github.com/CesiumGS/3d-tiles/tree/master/specification/Styling

function showCengByStyle(ceng) {
  tiles3dLayer.style = new Cesium.Cesium3DTileStyle({
    color: {
      conditions: [
        ["${标高} ==='" + ceng + "' || ${底部约束} ==='" + ceng + "'", "rgb(255, 255, 255)"],
        ["true", "rgba(255, 255, 255,0.03)"]
      ]
    }
  })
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
    <title>BIM分层展示 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,admui,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .btn-primary {
        margin: 2px;
        width: 60px;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview" style="top: 30%; width: 100px; text-align: center">
      <button type="button" id="btnShowAll" onclick="showAll()" class="btn btn-primary active">整体</button>
      <button type="button" id="btnShowF5" onclick="show(5)" class="btn btn-primary">5F</button>
      <button type="button" id="btnShowF4" onclick="show(4)" class="btn btn-primary">4F</button>
      <button type="button" id="btnShowF3" onclick="show(3)" class="btn btn-primary">3F</button>
      <button type="button" id="btnShowF2" onclick="show(2)" class="btn btn-primary">2F</button>
      <button type="button" id="btnShowF1" onclick="show(1)" class="btn btn-primary">1F</button>
      <button type="button" id="btnShowD1" onclick="minusOne()" class="btn btn-primary">-1F</button>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { Space } from "antd"

const list = [
  { name: "5F", callback: () => mapWork.show(5) },
  { name: "4F", callback: () => mapWork.show(4) },
  { name: "3F", callback: () => mapWork.show(3) },
  { name: "2F", callback: () => mapWork.show(2) },
  { name: "1F", callback: () => mapWork.show(1) },
  { name: "-1F", callback: () => mapWork.minusOne() },
  { name: "整体", callback: () => mapWork.showAll() }
]

function UIComponent(props) {
  return (
    <MarsPannel visible={true} right="10" top="10" width={74}>
      <Space wrap>
        {list.map((item) => {
          return (
            <MarsButton key={item.name} onClick={item.callback}>
              {item.name}
            </MarsButton>
          )
        })}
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
      <mars-button @click="show(5)">5F</mars-button>
      <mars-button @click="show(4)">4F</mars-button>
      <mars-button @click="show(3)">3F</mars-button>
      <mars-button @click="show(2)">2F</mars-button>
      <mars-button @click="show(1)">1F</mars-button>
      <mars-button @click="minusOne()">-1F</mars-button>
      <mars-button @click="showAll">整体</mars-button>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

// 负一层
const minusOne = () => {
  mapWork.minusOne()
}
const showAll = () => {
  mapWork.showAll()
}
const show = (item: any) => {
  mapWork.show(item)
}
</script>
<style scoped lang="less">
.ant-space {
  display: grid;
}
</style>

```

