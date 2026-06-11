# 控件控制(显示及关闭)

> **分类路径**: 控件 > 支持的控件  
> **Main 路径**: `control/other/display`  
> **缩略图**: `control-other-display.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 7313 |
| `index.tsx` | 2988 |
| `index.vue` | 2791 |
| `map.js` | 2604 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  control: {
    homeButton: true,
    sceneModePicker: true,
    navigationHelpButton: true,
    infoBox: false,
    vrButton: true,
    fullscreenButton: true,
    geocoder: true,
    baseLayerPicker: true,
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true, // 是否显示时间线控件
    compass: { top: "10px", left: "5px" }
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
  map.toolbar.style.bottom = "55px" // 修改toolbar控件的样式
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 按钮
export function bindPOI(val) {
  map.controls.geocoder.show = val
}

// 视角复位
export function bindView(val) {
  map.controls.homeButton.show = val
}

// 基础的地图切换
export function bindBaseLayerPicker(val) {
  map.controls.baseLayerPicker.show = val
}

// 全屏切换
export function bindFullScreen(val) {
  map.controls.fullscreenButton.show = val
}

// VR
export function bindVR(val) {
  map.controls.vrButton.show = val
}

// 帮助按钮
export function bindHelpButton(val) {
  map.controls.navigationHelpButton.show = val
}

// 二三维切换
export function bindSceneModePicker(val) {
  map.controls.sceneModePicker.show = val
}

export function bindZoom(val) {
  map.controls.zoom.show = val
}

// 面板：
// 信息状态栏
export function bindLocation(val) {
  map.controls.locationBar.show = val
}

// 时钟
export function bindClock(val) {
  map.controls.clockAnimate.show = val
}

// 时间刻度线
export function bindTimeLine(val) {
  if (map.controls.timeline) {
    map.controls.timeline.show = val
  }

  map.controls.locationBar.setStyle({
    bottom: val ? "25px" : "0px"
  })
}

// 导航球
export function bindNav(val) {
  map.controls.compass.show = val
}

// 比例尺
export function bindLegend(val) {
  map.controls.distanceLegend.show = val
}

// 图层
export function bindLayer(val) {
  document.getElementById("mars-manage-layer-btn").style.display = val ? "inline-block" : "none"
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
    <title>控件控制(显示及关闭) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div>
        按钮：
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showLocationSearch" class="styled" type="checkbox" checked />
          <label for="showLocationSearch"> POI搜索 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showGoHome" class="styled" type="checkbox" checked />
          <label for="showGoHome"> 视角复位 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showSceneModePicker" class="styled" type="checkbox" checked />
          <label for="showSceneModePicker"> 二三维切换 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showBaseLayerPicker" class="styled" type="checkbox" checked />
          <label for="showBaseLayerPicker"> 底图切换 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showFullScreen" class="styled" type="checkbox" checked />
          <label for="showFullScreen"> 全屏切换 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showVR" class="styled" type="checkbox" checked />
          <label for="showVR"> VR模式 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showHelpButton" class="styled" type="checkbox" checked />
          <label for="showHelpButton"> 帮助 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="zoomButton" class="styled" type="checkbox" checked />
          <label for="zoomButton"> 地图缩放 </label>
        </div>
      </div>
      <div>
        面板：
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showLocation" class="styled" type="checkbox" checked />
          <label for="showLocation"> 位置信息状态栏 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showClock" class="styled" type="checkbox" checked />
          <label for="showClock"> 时钟面板（左下角） </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showTimeLine" class="styled" type="checkbox" checked />
          <label for="showTimeLine"> 时间刻度线 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showNav" class="styled" type="checkbox" checked />
          <label for="showNav"> 导航球 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="showLegend" class="styled" type="checkbox" checked />
          <label for="showLegend"> 比例尺 </label>
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //显示clock
        $("#showClock").change(function () {
          let val = $(this).is(":checked")
          bindClock(val)
        })

        //显示刻度线
        $("#showTimeLine").change(function () {
          let val = $(this).is(":checked")
          bindTimeLine(val)
        })

        //位置信息状态栏
        $("#showLocation").change(function () {
          let val = $(this).is(":checked")
          bindLocation(val)
        })

        //导航球
        $("#showNav").change(function () {
          let val = $(this).is(":checked")
          bindNav(val)
        })

        // 显示地图缩放
        $("#zoomButton").change(function () {
          let val = $(this).is(":checked")
          bindZoom(val)
        })

        //比例尺
        $("#showLegend").change(function () {
          let val = $(this).is(":checked")
          bindLegend(val)
        })

        //显示位置搜索
        $("#showLocationSearch").change(function () {
          let val = $(this).is(":checked")
          bindPOI(val)
        })

        //显示回主页
        $("#showGoHome").change(function () {
          let val = $(this).is(":checked")
          bindView(val)
        })

        //显示三维视图切换
        $("#showSceneModePicker").change(function () {
          let val = $(this).is(":checked")
          bindSceneModePicker(val)
        })

        //显示基础图层切换
        $("#showBaseLayerPicker").change(function () {
          let val = $(this).is(":checked")
          bindBaseLayerPicker(val)
        })

        //全屏切换
        $("#showFullScreen").change(function () {
          let val = $(this).is(":checked")
          bindFullScreen(val)
        })

        //VR
        $("#showVR").change(function () {
          let val = $(this).is(":checked")
          bindVR(val)
        })

        //显示帮助
        $("#showHelpButton").change(function () {
          let val = $(this).is(":checked")
          bindHelpButton(val)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsGui } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"

import * as mapWork from "./map.js"
import { activate, disable } from "@mars/widgets/common/store/widget"

// 按钮
const chooseButton = (data) => {
  mapWork.bindPOI(findValue(data, "1"))
  mapWork.bindView(findValue(data, "2"))
  mapWork.bindSceneModePicker(findValue(data, "3"))
  mapWork.bindBaseLayerPicker(findValue(data, "4"))
  mapWork.bindFullScreen(findValue(data, "5"))
  mapWork.bindVR(findValue(data, "6"))
  mapWork.bindHelpButton(findValue(data, "7"))
  mapWork.bindZoom(findValue(data, "8"))
  mapWork.bindLayer(findValue(data, "9"))
}

// 面板
const choosePannel = (data) => {
  mapWork.bindLocation(findValue(data, "1"))
  mapWork.bindClock(findValue(data, "2"))
  mapWork.bindNav(findValue(data, "3"))
  mapWork.bindTimeLine(findValue(data, "4"))
  mapWork.bindLegend(findValue(data, "5"))
}

const findValue = (data, index) => {
  return data.find((item) => {
    return item === index
  })
}

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "checkbox",
      field: "button",
      label: "按钮",
      value: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
      change(data) {
        chooseButton(data)
      },
      options: [
        {
          label: "POI搜索",
          value: "1"
        },
        {
          label: "视角复位",
          value: "2"
        },
        {
          label: "二三维切换",
          value: "3"
        },
        {
          label: "地图切换",
          value: "4"
        },
        {
          label: "全屏切换",
          value: "5"
        },
        {
          label: "VR模式",
          value: "6"
        },
        {
          label: "帮助",
          value: "7"
        },
        {
          label: "地图缩放",
          value: "8"
        },
        {
          label: "图层控制",
          value: "9"
        }
      ]
    },
    {
      type: "checkbox",
      field: "pannel",
      label: "面板",
      value: ["1", "2", "3", "4", "5"],
      change(data) {
        choosePannel(data)
      },
      options: [
        {
          label: "位置信息状态栏",
          value: "1"
        },
        {
          label: "时钟面板（左下角）",
          value: "2"
        },
        {
          label: "导航球",
          value: "3"
        },
        {
          label: "时间刻度线",
          value: "4"
        },
        {
          label: "比例尺",
          value: "5"
        }
      ]
    }
  ]

  return (
    <MarsPannel visible={true} top={10} right={10}>
      <MarsGui
        options={options}
        formProps={{
          labelCol: { span: 1 },
          wrapperCol: { span: 23 }
        }}
      ></MarsGui>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="200">
      <mars-gui :options="options" labelCol="6" ></mars-gui>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"
import { useWidget } from "@mars/widgets/common/store/widget"
import type { GuiItem } from "@mars/components/mars-ui/mars-gui"
const { activate, disable } = useWidget()

const options: GuiItem[] = [
  {
    type: "checkbox",
    field: "button",
    label: "按钮",
    value: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
    change(data) {
      chooseButton(data)
    },
    data: [
      {
        label: "POI搜索",
        value: "1"
      },
      {
        label: "视角复位",
        value: "2"
      },
      {
        label: "二三维切换",
        value: "3"
      },
      {
        label: "地图切换",
        value: "4"
      },
      {
        label: "全屏切换",
        value: "5"
      },
      {
        label: "VR模式",
        value: "6"
      },
      {
        label: "帮助",
        value: "7"
      },
      {
        label: "地图缩放",
        value: "8"
      },
      {
        label: "图层控制",
        value: "9"
      }
    ]
  },
  {
    type: "checkbox",
    field: "pannel",
    label: "面板",
    value: ["1", "2", "3", "4", "5"],
    change(data) {
      choosePannel(data)
    },
    data: [
      {
        label: "状态信息栏",
        value: "1"
      },
      {
        label: "时钟面板",
        value: "2"
      },
      {
        label: "导航球",
        value: "3"
      },
      {
        label: "时间刻度线",
        value: "4"
      },
      {
        label: "比例尺",
        value: "5"
      }
    ]
  }
]

// 按钮
const chooseButton = (data) => {
  mapWork.bindPOI(findValue(data, "1"))
  mapWork.bindView(findValue(data, "2"))
  mapWork.bindSceneModePicker(findValue(data, "3"))
  mapWork.bindBaseLayerPicker(findValue(data, "4"))
  mapWork.bindFullScreen(findValue(data, "5"))
  mapWork.bindVR(findValue(data, "6"))
  mapWork.bindHelpButton(findValue(data, "7"))
  mapWork.bindZoom(findValue(data, "8"))
  onBindLayer(findValue(data, "9"))
}

// 面板
const choosePannel = (data) => {
  mapWork.bindLocation(findValue(data, "1"))
  mapWork.bindClock(findValue(data, "2"))
  mapWork.bindNav(findValue(data, "3"))
  mapWork.bindTimeLine(findValue(data, "4"))
  mapWork.bindLegend(findValue(data, "5"))
}

const findValue = (data, index) => {
  return data.find((item) => {
    return item === index
  })
}

const onBindLayer = (e) => {
  if (e) {
    activate("tools-button")
  } else {
    disable("tools-button")
  }
}
</script>

```

