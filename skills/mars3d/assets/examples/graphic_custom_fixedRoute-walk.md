# 行人漫游

> **分类路径**: 矢量数据 > 漫游路线对象  
> **Main 路径**: `graphic/custom/fixedRoute-walk`  
> **缩略图**: `graphic-custom-fixedRoute-walk.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | /temp/css/divGraphic.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3369 |
| `index.tsx` | 1470 |
| `index.vue` | 1400 |
| `map.js` | 5322 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中
export let fixedRoute

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.824853, lng: 117.221414, alt: 1452, heading: 355, pitch: -54 }
  },
  control: {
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
    name: "步行路线",
    frameRate: 1,
    speed: 40,
    positions: [
      [117.220356, 31.833959, 43.67],
      [117.220361, 31.835111, 44.36],
      [117.213242, 31.835863, 42.31],
      [117.211926, 31.835738, 42.14],
      [117.183103, 31.833906, 47.17],
      [117.183136, 31.833586, 47.39],
      [117.183968, 31.833637, 47.05],
      [117.184038, 31.833134, 47.39],
      [117.184364, 31.833142, 47.26],
      [117.184519, 31.833375, 47.04]
    ],
    pauseTime: 0.5,
    camera: {
      type: "gs",
      radius: 300
    },
    model: {
      url: "//data.mars3d.cn/gltf/mars/man/walk.gltf",
      scale: 5,
      minimumPixelSize: 50,
      clampToGround: true
    },
    circle: {
      radius: 10,
      materialType: mars3d.MaterialType.CircleWave,
      materialOptions: {
        color: "#ffff00",
        opacity: 0.3,
        speed: 10,
        count: 3,
        gradient: 0.1
      },
      clampToGround: true
    }
  })
  graphicLayer.addGraphic(fixedRoute)

  // 绑定popup
  bindPopup(fixedRoute)

  // 显示popup
  fixedRoute.openPopup()

  // ui面板信息展示
  fixedRoute.on(mars3d.EventType.change, (event) => {
    eventTarget.fire("roamLineChange", event)
  })

  fixedRoute.on(mars3d.EventType.endItem, function (event) {
    console.log("已漫游过点：" + event.index, event)
  })
  fixedRoute.on(mars3d.EventType.end, function (event) {
    console.log("漫游结束", event)
  })

  // 不贴地时，直接开始
  // fixedRoute.start()

  // 贴地时，异步计算完成后开始
  // fixedRoute.clampToGround({ has3dtiles: true }).then(function () {//异步计算完成贴地后再启动
  //     //贴地后的路线值为flyLine.positions
  //    fixedRoute.start()
  // });
}

function bindPopup(fixedRoute) {
  fixedRoute.bindPopup(
    () => {
      const html = `<div id="popupContent"  class="marsBlackPanel animation-spaceInDown">
    <div class="marsBlackPanel-text">
      <div style="width: 200px;text-align:left;">
        <div>总 距 离：<span id="lblAllLen"> </span></div>
        <div>总 时 间：<span id="lblAllTime"> </span></div>
        <div>开始时间：<span id="lblStartTime"> </span></div>
        <div>剩余时间：<span id="lblRemainTime"> </span></div>
        <div>剩余距离：<span id="lblRemainLen"> </span></div>
      </div>
    </div>
    <span class="mars3d-popup-close-button closeButton" >×</span>
    </div>`
      return html
    },
    { offsetY: -40, template: false }
  )

  // 刷新局部DOM,不影响popup面板的其他控件操作
  fixedRoute.on(mars3d.EventType.postRender, function (event) {
    const container = event.container // popup对应的DOM

    const params = fixedRoute.info
    if (!params) {
      return
    }

    const lblAllLen = container.querySelector("#lblAllLen")
    if (lblAllLen) {
      lblAllLen.innerHTML = mars3d.MeasureUtil.formatDistance(params.distance_all)
    }

    const lblAllTime = container.querySelector("#lblAllTime")
    if (lblAllTime) {
      lblAllTime.innerHTML = mars3d.Util.formatTime(params.second_all / map.clock.multiplier)
    }

    const lblStartTime = container.querySelector("#lblStartTime")
    if (lblStartTime) {
      lblStartTime.innerHTML = mars3d.Util.formatDate(Cesium.JulianDate.toDate(fixedRoute.startTime), "yyyy-M-d HH:mm:ss")
    }

    const lblRemainTime = container.querySelector("#lblRemainTime")
    if (lblRemainTime) {
      lblRemainTime.innerHTML = mars3d.Util.formatTime((params.second_all - params.second) / map.clock.multiplier)
    }

    const lblRemainLen = container.querySelector("#lblRemainLen")
    if (lblRemainLen) {
      lblRemainLen.innerHTML = mars3d.MeasureUtil.formatDistance(params.distance_all - params.distance)
    }
  })
}

// ui层使用
export const formatDistance = mars3d.MeasureUtil.formatDistance
export const formatTime = mars3d.Util.formatTime

```


## index.html

```html
<!-- 2017-12-7 14:56:03 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
<!DOCTYPE html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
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
    <title>行人漫游 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,jquery.range,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <link href="/css/divGraphic.css" rel="stylesheet" />
    <style></style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 控制 面板 -->
    <div class="infoview">
      <input id="btnStart" type="button" class="btn btn-primary" value="开始" />
      <input id="btnPause" type="button" class="btn btn-primary" value="暂停" />
      <input id="btnStop" type="button" class="btn btn-primary" value="停止" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <!-- 漫游的面板的代码，注意顺序 -->
    <script type="text/javascript" src="/js/fixedRoute_info.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI() {
        $("#btnPause").hide()

        $("#btnStart").click(function () {
          fixedRoute.start() // 启动漫游

          $("#btnPause").show()
          $("#btnPause").val("暂停")
        })

        $("#btnPause").click(function () {
          if (fixedRoute.isStart) {
            if (!fixedRoute.isPause) {
              $("#btnPause").val("继续")
              fixedRoute.pause()
            } else {
              $("#btnPause").val("暂停")
              fixedRoute.proceed()
            }
          }
        })

        $("#btnStop").click(function () {
          fixedRoute.stop()
          $("#btnPause").hide()
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { FixedRouteInfo } from "@mars/components/MarsSample/FixedRouteInfo/index"
import { MarsButton, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useState } from "react"
import * as mapWork from "./map.js"

function UIComponent() {
  const [isStart, setIsStart] = useState(false)
  const [isPause, setIsPause] = useState(false)

  // 按钮事件
  const btnStart = () => {
    mapWork.fixedRoute.start() // 启动漫游

    udpateState()
  }

  const btnPause = () => {
    mapWork.fixedRoute.pause()
    udpateState()
  }

  const btnProceed = () => {
    mapWork.fixedRoute.proceed()
    udpateState()
  }

  const btnStop = () => {
    mapWork.fixedRoute.stop()
    udpateState()
  }

  function udpateState() {
    setTimeout(() => {
      setIsStart(mapWork.fixedRoute.isStart)
      setIsPause(mapWork.fixedRoute.isPause)
    }, 100)
  }

  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <Space>
          {!isStart ? <MarsButton onClick={btnStart}>开始</MarsButton> : ""}
          {isStart && !isPause ? <MarsButton onClick={btnPause}>暂停</MarsButton> : ""}
          {isStart && isPause ? <MarsButton onClick={btnProceed}>继续</MarsButton> : ""}
          {isStart ? <MarsButton onClick={btnStop}>停止</MarsButton> : ""}
        </Space>
      </MarsPannel>
      <FixedRouteInfo />
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <mars-button v-show="!formState.isStart" @click="btnStart">开始</mars-button>
      <mars-button v-show="formState.isStart && !formState.isPause" @click="btnPause">暂停</mars-button>
      <mars-button v-show="formState.isStart && formState.isPause" @click="btnProceed">继续</mars-button>
      <mars-button v-show="formState.isStart" @click="btnStop">停止</mars-button>
    </a-space>
  </mars-dialog>

  <fixedRoute-info />
</template>

<script setup lang="ts">
import fixedRouteInfo from "@mars/components/mars-sample/fixedRoute-info.vue"
import { reactive, ref } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  isStart: boolean
  isPause: boolean
}

const formState = reactive<FormState>({
  isStart: false,
  isPause: false
})

// 按钮事件
const btnStart = () => {
  mapWork.fixedRoute.start() // 启动漫游
  udpateState()
}

const btnPause = () => {
  mapWork.fixedRoute.pause()
  udpateState()
}

const btnProceed = () => {
  mapWork.fixedRoute.proceed()
  udpateState()
}

const btnStop = () => {
  mapWork.fixedRoute.stop()
  udpateState()
}

function udpateState() {
  setTimeout(() => {
    formState.isStart = mapWork.fixedRoute.isStart
    formState.isPause = mapWork.fixedRoute.isPause
  }, 100)
}
</script>

```

