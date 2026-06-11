# 自定义天空盒

> **分类路径**: 地球场景控制 > 场景背景控制  
> **Main 路径**: `map/property/skybox`  
> **缩略图**: `map-property-skybox.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3768 |
| `index.tsx` | 1120 |
| `index.vue` | 1117 |
| `map.js` | 3390 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 36.873519, lng: 106.863496, alt: 19999205, heading: 354, pitch: -89 },
    cameraController: {
      maximumZoomDistance: 50000000
    }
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

  show6()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function show1() {
  // 修改天空盒
  map.scene.skyBox = new Cesium.SkyBox({
    sources: {
      negativeX: "img/skybox/1/tycho2t3_80_mx.jpg",
      negativeY: "img/skybox/1/tycho2t3_80_my.jpg",
      negativeZ: "img/skybox/1/tycho2t3_80_mz.jpg",
      positiveX: "img/skybox/1/tycho2t3_80_px.jpg",
      positiveY: "img/skybox/1/tycho2t3_80_py.jpg",
      positiveZ: "img/skybox/1/tycho2t3_80_pz.jpg"
    }
  })
}

export function show2() {
  // 修改天空盒
  map.scene.skyBox = new Cesium.SkyBox({
    sources: {
      negativeX: "img/skybox/2/tycho2t3_80_mx.jpg",
      negativeY: "img/skybox/2/tycho2t3_80_my.jpg",
      negativeZ: "img/skybox/2/tycho2t3_80_mz.jpg",
      positiveX: "img/skybox/2/tycho2t3_80_px.jpg",
      positiveY: "img/skybox/2/tycho2t3_80_py.jpg",
      positiveZ: "img/skybox/2/tycho2t3_80_pz.jpg"
    }
  })
}

export function show3() {
  map.scene.skyBox = new Cesium.SkyBox({
    sources: {
      negativeX: "img/skybox/3/tycho2t3_80_mx.jpg",
      negativeY: "img/skybox/3/tycho2t3_80_my.jpg",
      negativeZ: "img/skybox/3/tycho2t3_80_mz.jpg",
      positiveX: "img/skybox/3/tycho2t3_80_px.jpg",
      positiveY: "img/skybox/3/tycho2t3_80_py.jpg",
      positiveZ: "img/skybox/3/tycho2t3_80_pz.jpg"
    }
  })
}

export function show4() {
  map.scene.skyBox = new Cesium.SkyBox({
    sources: {
      negativeX: "img/skybox/4/tycho2t3_80_mx.jpg",
      negativeY: "img/skybox/4/tycho2t3_80_my.jpg",
      negativeZ: "img/skybox/4/tycho2t3_80_mz.jpg",
      positiveX: "img/skybox/4/tycho2t3_80_px.jpg",
      positiveY: "img/skybox/4/tycho2t3_80_py.jpg",
      positiveZ: "img/skybox/4/tycho2t3_80_pz.jpg"
    }
  })
}

export function show5() {
  map.scene.skyBox = new Cesium.SkyBox({
    sources: {
      negativeX: "img/skybox/5/tycho2t3_80_mx.jpg",
      negativeY: "img/skybox/5/tycho2t3_80_my.jpg",
      negativeZ: "img/skybox/5/tycho2t3_80_mz.jpg",
      positiveX: "img/skybox/5/tycho2t3_80_px.jpg",
      positiveY: "img/skybox/5/tycho2t3_80_py.jpg",
      positiveZ: "img/skybox/5/tycho2t3_80_pz.jpg"
    }
  })
}

export function show6() {
  map.scene.skyBox = new Cesium.SkyBox({
    sources: {
      negativeX: "img/skybox/6/tycho2t3_80_mx.jpg",
      negativeY: "img/skybox/6/tycho2t3_80_my.jpg",
      negativeZ: "img/skybox/6/tycho2t3_80_mz.jpg",
      positiveX: "img/skybox/6/tycho2t3_80_px.jpg",
      positiveY: "img/skybox/6/tycho2t3_80_py.jpg",
      positiveZ: "img/skybox/6/tycho2t3_80_pz.jpg"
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
    <title>自定义天空盒 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
        <div class="btn-group" role="group">
          <input id="first" type="button" class="btn btn-primary" value="背景1" onclick="show1()" />
          <input id="second" type="button" class="btn btn-primary" value="背景2" onclick="show2()" />
          <input id="third" type="button" class="btn btn-primary" value="背景3" onclick="show3()" />
          <input id="four" type="button" class="btn btn-primary" value="背景4" onclick="show4()" />
          <input id="five" type="button" class="btn btn-primary" value="背景5" onclick="show5()" />
          <input id="six" type="button" class="btn btn-primary active" value="背景6" onclick="show6()" />
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 按钮切换效果
        $("#first").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")
        })
        $("#second").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")
        })
        $("#third").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")
        })

        $("#four").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")
        })

        $("#five").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")
        })

        $("#six").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsRadioGroup, MarsPannel } from "@mars/components/MarsUI"

const options = [
  { label: "背景1", value: "1" },
  { label: "背景2", value: "2" },
  { label: "背景3", value: "3" },
  { label: "背景4", value: "4" },
  { label: "背景5", value: "5" },
  { label: "背景6", value: "6" }
]

const changeBackground = (e) => {
  switch (e) {
    case "1":
      mapWork.show1()
      break
    case "2":
      mapWork.show2()
      break
    case "3":
      mapWork.show3()
      break
    case "4":
      mapWork.show4()
      break
    case "5":
      mapWork.show5()
      break
    case "6":
      mapWork.show6()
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
        defaultValue={"6"}
        onChange={(e) => {
          changeBackground(e.target.value)
        }}
      ></MarsRadioGroup>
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
const radioValue = ref("6")

const options = [
  { label: "背景1", value: "1" },
  { label: "背景2", value: "2" },
  { label: "背景3", value: "3" },
  { label: "背景4", value: "4" },
  { label: "背景5", value: "5" },
  { label: "背景6", value: "6" }
]

const changeBackground = (e) => {
  switch (e) {
    case "1":
      mapWork.show1()
      break
    case "2":
      mapWork.show2()
      break
    case "3":
      mapWork.show3()
      break
    case "4":
      mapWork.show4()
      break
    case "5":
      mapWork.show5()
      break
    case "6":
      mapWork.show6()
      break
  }
}
</script>
<style scoped lang="less"></style>

```

