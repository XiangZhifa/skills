# 近地天空盒

> **分类路径**: 地球场景控制 > 场景背景控制  
> **Main 路径**: `map/property/skybox-nearground`  
> **缩略图**: `map-property-skybox-nearground.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2437 |
| `index.tsx` | 936 |
| `index.vue` | 913 |
| `map.js` | 2825 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

let currSkyBox // 当前生效的Skybox
let defaultSkybox // cesium自带的Skybox

const qingtianSkybox = new mars3d.GroundSkyBox({
  sources: {
    positiveX: "img/skybox_near/qingtian/rightav9.jpg",
    negativeX: "img/skybox_near/qingtian/leftav9.jpg",
    positiveY: "img/skybox_near/qingtian/frontav9.jpg",
    negativeY: "img/skybox_near/qingtian/backav9.jpg",
    positiveZ: "img/skybox_near/qingtian/topav9.jpg",
    negativeZ: "img/skybox_near/qingtian/bottomav9.jpg"
  }
})

const wanxiaSkybox = new mars3d.GroundSkyBox({
  sources: {
    positiveX: "img/skybox_near/wanxia/SunSetRight.png",
    negativeX: "img/skybox_near/wanxia/SunSetLeft.png",
    positiveY: "img/skybox_near/wanxia/SunSetFront.png",
    negativeY: "img/skybox_near/wanxia/SunSetBack.png",
    positiveZ: "img/skybox_near/wanxia/SunSetUp.png",
    negativeZ: "img/skybox_near/wanxia/SunSetDown.png"
  }
})

const lantianSkybox = new mars3d.GroundSkyBox({
  sources: {
    positiveX: "img/skybox_near/lantian/Right.jpg",
    negativeX: "img/skybox_near/lantian/Left.jpg",
    positiveY: "img/skybox_near/lantian/Front.jpg",
    negativeY: "img/skybox_near/lantian/Back.jpg",
    positiveZ: "img/skybox_near/lantian/Up.jpg",
    negativeZ: "img/skybox_near/lantian/Down.jpg"
  }
})

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.830035, lng: 117.159801, alt: 409, heading: 41, pitch: 0 }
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

  defaultSkybox = map.scene.skyBox
  currSkyBox = qingtianSkybox

  map.on(mars3d.EventType.postRender, function () {
    const position = map.camera.position
    const height = Cesium.Cartographic.fromCartesian(position).height
    if (height < 230000) {
      if (currSkyBox) {
        map.scene.skyBox = currSkyBox
      }
      map.scene.skyAtmosphere.show = false
    } else {
      if (defaultSkybox) {
        map.scene.skyBox = defaultSkybox
      }
      map.scene.skyAtmosphere.show = true
    }
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function sunny() {
  currSkyBox = qingtianSkybox
}

export function sunsetGlow() {
  currSkyBox = wanxiaSkybox
}

export function blueSky() {
  currSkyBox = lantianSkybox
}

export function defaultSky() {
  currSkyBox = defaultSkybox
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
    <title>近地天空盒 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
      <div>
        <input type="button" class="btn btn-primary" value="晴天" onclick="sunny()" />
        <input type="button" class="btn btn-primary" value="晚霞" onclick="sunsetGlow()" />
        <input type="button" class="btn btn-primary" value="蓝天" onclick="blueSky()" />
        <input type="button" class="btn btn-primary" value="默认" onclick="defaultSky()" />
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
import { MarsRadioGroup, MarsPannel } from "@mars/components/MarsUI"

const options = [
  { label: "晴天", value: "1" },
  { label: "晚霞", value: "2" },
  { label: "蓝天", value: "3" },
  { label: "默认", value: "4" }
]

const changeBackground = (e) => {
  switch (e) {
    case "1":
      mapWork.sunny()
      break
    case "2":
      mapWork.sunsetGlow()
      break
    case "3":
      mapWork.blueSky()
      break
    case "4":
      mapWork.defaultSky()
      break
  }
}

function UIComponent(props) {
  return (
    <MarsPannel visible={true} right="10" top="10">
      <MarsRadioGroup
        optionType="button"
        buttonStyle="solid"
        options={options}
        defaultValue={"1"}
        onChange={(e) => {
          changeBackground(e.target.value)
        }}
      />
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-radio-group
      optionType="button"
      buttonStyle="solid"
      :options="options"
      v-model:value="radioValue"
      @change="
        (e) => {
          changeBackground(e.target.value)
        }
      "
    />
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"
const radioValue = ref("1")

const options = [
  { label: "晴天", value: "1" },
  { label: "晚霞", value: "2" },
  { label: "蓝天", value: "3" },
  { label: "默认", value: "4" }
]

const changeBackground = (e) => {
  switch (e) {
    case "1":
      mapWork.sunny()
      break
    case "2":
      mapWork.sunsetGlow()
      break
    case "3":
      mapWork.blueSky()
      break
    case "4":
      mapWork.defaultSky()
      break
  }
}
</script>

```

