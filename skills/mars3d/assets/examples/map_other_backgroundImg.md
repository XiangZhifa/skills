# 自定义空间背景图

> **分类路径**: 地球场景控制 > 场景背景控制  
> **Main 路径**: `map/other/backgroundImg`  
> **缩略图**: `map-other-backgroundImg.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | background.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `background.css` | 144 |
| `index.html` | 4310 |
| `index.tsx` | 923 |
| `index.vue` | 922 |
| `map.js` | 1517 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 36.873519, lng: 106.863496, alt: 19999205, heading: 354, pitch: -89 },
    orderIndependentTranslucency: false,
    contextOptions: { webgl: { alpha: true } }, // 允许透明，只能Map初始化传入 [关键代码]
    showMoon: false,
    showSkyBox: false,
    showSkyAtmosphere: false,
    fog: false,
    globe: {
      baseColor: "rgba(0,0,0,0)",
      showGroundAtmosphere: false,
      enableLighting: false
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
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function show() {
  map.container.style.backgroundImage = "none"
}

export function show1() {
  map.container.style.backgroundImage = "url(/img/tietu/backGroundImg.jpg)"
}

export function show2() {
  map.container.style.backgroundImage = "url(//data.mars3d.cn/file/img/world/world.jpg)"
}

export function show3() {
  map.container.style.backgroundImage = "url(/img/tietu/bg4.jpg)"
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
    <title>自定义空间背景图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <link href="/example/map/other/backgroundImg/background.css" rel="stylesheet" />
    <style>
      .mars3d-container {
        background-image: url(img/tietu/backGroundImg.jpg);
        background-repeat: no-repeat;
        background-size: 100% 100%;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div>
        <div class="btn-group" role="group">
          <input type="button" class="btn btn-primary" value="无" id="bntShow0" />
          <input type="button" class="btn btn-primary active" value="背景1" id="bntShow1" />
          <input type="button" class="btn btn-primary" value="背景2" id="bntShow2" />
          <input type="button" class="btn btn-primary" value="背景3" id="bntShow3" />
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#bntShow0").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")

          // 第一种方式
          $(".mars3d-container").css({
            "background-image": "none"
          })

          // 第二种方式
          // show()
        })

        $("#bntShow1").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")

          // 第一种方式
          $(".mars3d-container").css({
            "background-image": "url(img/tietu/backGroundImg.jpg)"
          })

          // 第二种方式
          // show1()
        })

        $("#bntShow2").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")

          // 第一种方式
          $(".mars3d-container").css({
            "background-image": "url(//data.mars3d.cn/file/img/world/world.jpg)"
          })

          // 第二种方式
          // show2()
        })

        $("#bntShow3").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")

          // 第一种方式
          $(".mars3d-container").css({
            "background-image": "url(img/tietu/bg4.jpg)"
          })

          // 第二种方式
          // show3()
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsPannel, MarsRadioGroup } from "@mars/components/MarsUI"

const options = [
  { label: "无", value: "1" },
  { label: "背景1", value: "2" },
  { label: "背景2", value: "3" },
  { label: "背景3", value: "4" }
]

const changeBackground = (e) => {
  switch (e) {
    case "1":
      mapWork.show()
      break
    case "2":
      mapWork.show1()
      break
    case "3":
      mapWork.show2()
      break
    case "4":
      mapWork.show3()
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
        defaultValue={"2"}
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
const radioValue = ref("2")
const options = [
  { label: "无", value: "1" },
  { label: "背景1", value: "2" },
  { label: "背景2", value: "3" },
  { label: "背景3", value: "4" }
]

const changeBackground = (e) => {
  radioValue.value = e
  switch (e) {
    case "1":
      mapWork.show()
      break
    case "2":
      mapWork.show1()
      break
    case "3":
      mapWork.show2()
      break
    case "4":
      mapWork.show3()
      break
  }
}
</script>

```

