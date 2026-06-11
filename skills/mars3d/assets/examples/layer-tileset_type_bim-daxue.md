# 教学楼(BIM建模)

> **分类路径**: 3DTiles三维模型 > 各类3dtiles模型  
> **Main 路径**: `layer-tileset/type/bim-daxue`  
> **缩略图**: `layer3d-type-bim-daxue.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3350 |
| `index.tsx` | 1541 |
| `index.vue` | 1315 |
| `map.js` | 4132 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tilesetPlanClip
let terrainPlanClip

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.842658, lng: 117.251492, alt: 249, heading: 358, pitch: -59 },
    globe: {
      depthTestAgainstTerrain: true
    }
  },
  control: {
    infoBox: false
  },
  layers: [
    {
      id: 1987,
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
      popup: "all",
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

  // BIM模型处理
  const layerWorkBIM = map.getLayerById(1987)

  // 单击事件
  layerWorkBIM.on(mars3d.EventType.click, function (event) {
    console.log("单击了3dtiles图层", event)
  })


  // 遍历取出所有的feature，并查询其属性
  // layerWorkBIM.readyPromise.then(function (e) {
  //   const allTileObj = {}
  //   layerWorkBIM.tileset.tileVisible.addEventListener((tile) => {
  //     const content = tile.content
  //     const featuresLength = content.featuresLength
  //     for (let i = 0; i < featuresLength; i++) {
  //       const feature = content.getFeature(i)
  //       const attr = mars3d.Util.get3DTileFeatureAttr(feature)
  //       allTileObj[attr.id] = attr
  //     }
  //     // 后续使用allTileObj即可
  //     console.log(allTileObj)
  //   })
  // })

  // 键盘漫游
  map.keyboardRoam.setOptions({
    moveStep: 0.1, // 平移步长 (米)。
    dirStep: 50, // 相机原地旋转步长，值越大步长越小。
    rotateStep: 0.3, // 相机围绕目标点旋转速率，0.3-2.0
    minPitch: 0.1, // 最小仰角  0-1
    maxPitch: 0.95 // 最大仰角  0-1
  })
  map.keyboardRoam.enabled = true // 开启键盘漫游

  addPlaneClipThing(layerWorkBIM)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addPlaneClipThing(layerWorkBIM) {
  // 模型裁剪
  tilesetPlanClip = new mars3d.thing.TilesetPlanClip({
    layer: layerWorkBIM,
    type: mars3d.ClipType.ZR,
    distance: 100,
    clipOutSide: false,
    edgeColor: Cesium.Color.GREY,
    edgeWidth: 2.0
  })
  map.addThing(tilesetPlanClip)

  // 挖地区域---负一楼
  terrainPlanClip = new mars3d.thing.TerrainPlanClip({
    positions: [
      [117.251176, 31.843707, 28.24],
      [117.251877, 31.843707, 28.24],
      [117.251877, 31.844216, 28.24],
      [117.251176, 31.844216, 28.24]
    ],
    diffHeight: 10, // 高度
    image: "./img/textures/poly-stone.jpg", // 边界墙材质
    imageBottom: "./img/textures/poly-soil.jpg", // 底部区域材质
    splitNum: 50 // wall边界插值数
  })
  map.addThing(terrainPlanClip)
}

export function centerAtDX1() {
  map.setCameraView({ lat: 31.843703, lng: 117.251038, alt: 33, heading: 50, pitch: -6 })
}

export function centerAtDX2() {
  map.setCameraView({ lat: 31.843816, lng: 117.250978, alt: 34, heading: 308, pitch: -8 })
}

export function centerAtDX3() {
  map.setCameraView({ lat: 31.843789, lng: 117.251188, alt: 42, heading: 6, pitch: -31 })
}

// 通过控制distance的值  1~5以及全部显示
export function showModel(num) {
  terrainPlanClip.show = false
  tilesetPlanClip.distance = num
}

// D1层显示
export function showD1() {
  terrainPlanClip.show = true
  tilesetPlanClip.distance = -3.6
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
    <title>教学楼(BIM建模) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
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
      <button type="button" id="btnShowAll" class="btn btn-primary active" onclick="showModel(100)">整体</button>
      <button type="button" id="btnShowF5" class="btn btn-primary" onclick="showModel(16.4)">5F</button>
      <button type="button" id="btnShowF4" class="btn btn-primary" onclick="showModel(12.4)">4F</button>
      <button type="button" id="btnShowF3" class="btn btn-primary" onclick="showModel(8.4)">3F</button>
      <button type="button" id="btnShowF2" class="btn btn-primary" onclick="showModel(3.5)">2F</button>
      <button type="button" id="btnShowF1" class="btn btn-primary" onclick="showModel(0.4)">1F</button>
      <button type="button" id="btnShowD1" class="btn btn-primary" onclick="showD1()">-1F</button>
    </div>
    <div class="infoview">
      <div>
        室内演示视角：
        <input type="button" class="btn btn-primary" value="教室" onclick="centerAtDX1()" />
        <input type="button" class="btn btn-primary" value="走廊" onclick="centerAtDX2()" />
        <input type="button" class="btn btn-primary" value="楼梯间" onclick="centerAtDX3()" />
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsButton, MarsFormItem, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"

const list = {
  center: [
    { name: "教室", callback: () => mapWork.centerAtDX1() },
    { name: "走廊", callback: () => mapWork.centerAtDX2() },
    { name: "楼梯间", callback: () => mapWork.centerAtDX3() }
  ],
  floor: [
    { name: "-1F", callback: () => mapWork.showD1() },
    { name: "1F", callback: () => mapWork.showModel(0.4) },
    { name: "2F", callback: () => mapWork.showModel(3.5) },
    { name: "3F", callback: () => mapWork.showModel(8.4) },
    { name: "4F", callback: () => mapWork.showModel(12.4) },
    { name: "5F", callback: () => mapWork.showModel(16.4) },
    { name: "整体", callback: () => mapWork.showModel(100) }
  ]
}

function UIComponent(props) {
  return (
    <MarsPannel visible={true} right="10" top="10">
      <MarsFormItem label="室内演示视角">
        <Space>
          {list.center.map((item) => {
            return (
              <MarsButton key={item.name} onClick={item.callback}>
                {item.name}
              </MarsButton>
            )
          })}
        </Space>
      </MarsFormItem>

      <Space>
        {list.floor.map((item) => {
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
    <div class="f-mb">
      <a-space>
        <span>室内演示视角:</span>
        <mars-button @click="centerAtDX1">教室</mars-button>
        <mars-button @click="centerAtDX2">走廊</mars-button>
        <mars-button @click="centerAtDX3">楼梯间</mars-button>
      </a-space>
    </div>
    <div>
      <a-space>
        <mars-button @click="showD1">-1F</mars-button>
        <mars-button @click="show(0.4)">1F</mars-button>
        <mars-button @click="show(3.5)">2F</mars-button>
        <mars-button @click="show(8.4)">3F</mars-button>
        <mars-button @click="show(12.4)">4F</mars-button>
        <mars-button @click="show(16.4)">5F</mars-button>
        <mars-button @click="show(100)">整体</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

const showD1 = () => {
  mapWork.showD1()
}
const show = (item: any) => {
  mapWork.showModel(item)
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
<style scoped lang="less">
.mars-pannel-item-label {
  width: 85px;
}
</style>

```

