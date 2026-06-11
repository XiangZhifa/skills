# 室内漫游

> **分类路径**: 矢量数据 > 漫游路线对象  
> **Main 路径**: `graphic/custom/fixedRoute-indoor`  
> **缩略图**: `graphic-custom-fixedRoute-indoor.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2565 |
| `index.tsx` | 1086 |
| `index.vue` | 941 |
| `map.js` | 3087 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let fixedRoute

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.843773, lng: 117.251509, alt: 34, heading: 270, pitch: -11 }
  },
  control: {
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true, // 是否显示时间线控件
    infoBox: false
  },
  layers: [
    {
      name: "教学楼",
      type: "3dtiles",
      url: "//data.mars3d.cn/3dtiles/bim-daxue/tileset.json",
      position: { lng: 117.251229, lat: 31.844015, alt: 31.2 },
      maximumScreenSpaceError: 8,
      maximumMemoryUsage: 1024,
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
  map = mapInstance // 记录map

  // 键盘漫游
  map.keyboardRoam.setOptions({
    moveStep: 0.1, // 平移步长 (米)。
    dirStep: 50, // 相机原地旋转步长，值越大步长越小。
    rotateStep: 0.3, // 相机围绕目标点旋转速率，0.3-2.0
    minPitch: 0.1, // 最小仰角  0-1
    maxPitch: 0.95 // 最大仰角  0-1
  })
  map.keyboardRoam.enabled = true // 开启键盘漫游

  addGraphicLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addGraphicLayer() {
  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  fixedRoute = new mars3d.graphic.FixedRoute({
    name: "室内路线",
    speed: 5,
    offsetHeight: 1.6,
    positions: [
      [117.25164, 31.843773, 32.0],
      [117.251042, 31.843772, 32.0],
      [117.250613, 31.844058, 32.0],
      [117.250677, 31.844146, 32.0],
      [117.250696, 31.844134, 32.0],
      [117.250657, 31.844098, 36.0],
      [117.250611, 31.84406, 36.0],
      [117.251039, 31.843773, 36.0]
    ],
    camera: {
      type: "dy",
      followedX: 1,
      followedZ: 0.2
    }
  })
  graphicLayer.addGraphic(fixedRoute)

  fixedRoute.start() // 启动漫游
}

export function startFly() {
  fixedRoute.start() // 启动漫游
}

export function stopFly() {
  fixedRoute.stop()
  globalMsg("请鼠标单击地图任意区域后，您再可以键盘按A S D W Q E键控制前后左右, 上下左右键控制旋转, 进行手动漫游。")
}

export function centerAtDX1() {
  stopFly()
  map.setCameraView({ lat: 31.843703, lng: 117.251038, alt: 33, heading: 50, pitch: -6 })
}

export function centerAtDX2() {
  stopFly()
  map.setCameraView({ lat: 31.843816, lng: 117.250978, alt: 34, heading: 308, pitch: -8 })
}

export function centerAtDX3() {
  stopFly()
  map.setCameraView({ lat: 31.843789, lng: 117.251188, alt: 42, heading: 6, pitch: -31 })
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
    <title>室内漫游 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

    <!-- 面板 -->
    <div class="infoview">
      <input type="button" class="btn btn-primary" value="开始漫游" onclick="startFly()" />
      <input type="button" class="btn btn-primary" value="停止漫游" onclick="stopFly()" />

      其他室内视角：
      <input type="button" class="btn btn-primary" value="教室" onclick="centerAtDX1()" />
      <input type="button" class="btn btn-primary" value="走廊" onclick="centerAtDX2()" />
      <input type="button" class="btn btn-primary" value="楼梯间" onclick="centerAtDX3()" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsGui, MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"

const startFly = () => {
  mapWork.startFly()
}

const stopFly = () => {
  mapWork.stopFly()
}

const centerAtDX1 = () => {
  mapWork.centerAtDX1()
}

const centerAtDX2 = () => {
  mapWork.centerAtDX2()
}

const centerAtDX3 = () => {
  mapWork.centerAtDX3()
}

function UIComponent() {
  return (
    <MarsPannel visible={true} right={10} top={10}>
      <div className="f-mb">
        <Space>
          <span>漫游控制:</span>
          <MarsButton onClick={startFly}>开始漫游</MarsButton>
          <MarsButton onClick={stopFly}>停止漫游</MarsButton>
        </Space>
      </div>

      <Space>
        <span>室内视角:</span>
        <MarsButton onClick={centerAtDX1}>教室</MarsButton>
        <MarsButton onClick={centerAtDX2}>走廊</MarsButton>
        <MarsButton onClick={centerAtDX3}>楼梯间</MarsButton>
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
    <div class="f-mb">
      <a-space>
        <span>漫游控制:</span>
        <mars-button @click="startFly">开始漫游</mars-button>
        <mars-button @click="stopFly">停止漫游</mars-button>
      </a-space>
    </div>

    <a-space>
      <span>室内视角:</span>
      <mars-button @click="centerAtDX1">教室</mars-button>
      <mars-button @click="centerAtDX2">走廊</mars-button>
      <mars-button @click="centerAtDX3">楼梯间</mars-button>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

const startFly = () => {
  mapWork.startFly()
}
const stopFly = () => {
  mapWork.stopFly()
}
const centerAtDX1 = () => {
  mapWork.centerAtDX1()
}
const centerAtDX2 = () => {
  mapWork.centerAtDX2()
}
const centerAtDX3 = () => {
  mapWork.centerAtDX3()
}
</script>

```

