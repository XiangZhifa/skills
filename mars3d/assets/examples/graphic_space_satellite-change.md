# 卫星过境动态展示(Satellite应用案例)

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/satellite-change`  
> **缩略图**: `graphic-space-satellite-change.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5303 |
| `index.less` | 861 |
| `index.tsx` | 1685 |
| `index.vue` | 2637 |
| `map.js` | 5091 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let drawGraphic
let graphicLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: -13.151771, lng: 55.60413, alt: 30233027, heading: 154, pitch: -89 },
    cameraController: {
      zoomFactor: 3.0,
      minimumZoomDistance: 1,
      maximumZoomDistance: 300000000,
      constrainedAxis: false // 解除在南北极区域鼠标操作限制
    },
    clock: {
      multiplier: 10 // 速度
    }
  },
  control: {
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true, // 是否显示时间线控件
    compass: { top: "10px", left: "5px" }
  }
}
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map  map.toolbar.style.bottom = "55px"// 修改toolbar控件的样式

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了卫星", event)
  })
  // graphicLayer.on(mars3d.EventType.change, function (event) {
  //   console.log("卫星位置变化", event)
  // })

  graphicLayer.bindPopup(function (event) {
    const attr = event.graphic.attr || {}
    attr["类型"] = event.graphic.type
    attr["备注"] = "我支持鼠标交互"

    return mars3d.Util.getTemplateHtml({ title: "卫星图层", template: "all", attr: attr })
  })

  creatSatellite()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function creatSatellite() {
  const weixin = new mars3d.graphic.Satellite({
    name: "GAOFEN 1",
    tle1: "1 39150U 13018A   21180.50843864  .00000088  00000-0  19781-4 0  9997",
    tle2: "2 39150  97.8300 252.9072 0018449 344.7422  15.3253 14.76581022440650",
    model: {
      url: "//data.mars3d.cn/gltf/mars/weixin.gltf",
      show: true
    },
    cone: {
      angle1: 40,
      show: false
    },
    label: {
      font_family: "楷体",
      font_size: 30,
      show: true
    },
    path: {
      show: true
    }
  })

  graphicLayer.addGraphic(weixin)

  weixin._lastInPoly = false

  setTimeout(() => {
    const position = weixin.position
    if (position) {
      map.flyToPoint(position, {
        radius: 900000, // 距离目标点的距离
        pitch: -60 // 相机方向
      })
    }
  }, 3000)

  // 位置变化事件
  graphicLayer.on(mars3d.EventType.change, function (event) {
    // 判断卫星是否在面内
    const weixin = event.graphic
    if (!drawGraphic) {
      weixin._lastInPoly = false
      weixin.coneShow = false // 关闭视锥体
      return
    }

    const position = weixin.position
    if (!position) {
      return
    }
    let openVideo = false
    const thisIsInPoly = drawGraphic.isInPoly(position)
    if (thisIsInPoly !== weixin._lastInPoly) {
      if (thisIsInPoly) {
        // 开始进入区域内
        console.log("卫星开始进入区域内", weixin.name)

        weixin.coneShow = true // 打开视锥体
        openVideo = true // 打开视频面板
      } else {
        // 离开区域
        console.log("卫星离开区域", weixin.name)

        weixin.coneShow = false // 关闭视锥体
        openVideo = false // 关闭视频面板
      }

      eventTarget.fire("video", { openVideo })
      weixin._lastInPoly = thisIsInPoly
    }
  })
}

// 框选查询 矩形
export function drawRectangle() {
  drawClear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#ffff00",
      opacity: 0.2,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}
// 框选查询   圆
export function drawCircle() {
  drawClear()
  map.graphicLayer.startDraw({
    type: "circle",
    style: {
      color: "#ffff00",
      opacity: 0.2,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}
// 框选查询   多边
export function drawPolygon() {
  drawClear()
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#ffff00",
      opacity: 0.2,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}
// 清除
export function drawClear() {
  map.graphicLayer.clear()
  drawGraphic = null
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
    <title>卫星过境动态展示 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d,mars3d-space"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .videoWrap {
        position: absolute;
        bottom: 45px;
        left: 2px;
        border: 1px solid gray;
        z-index: 9;
        background-color: #3f4854;
        padding: 4px 8px;
      }

      .closeAction {
        position: absolute;
        top: -25px;
        left: 0;
        background-color: #3f4854;
        padding: 2px 6px;
        cursor: pointer;
      }

      .closeAction:after {
        content: "";
        position: absolute;
        right: -28px;
        top: 0;
        border-left: 14px solid #3f4854;
        border-right: 14px solid transparent;
        border-bottom: 14px solid #3f4854;
        border-top: 14px solid transparent;
      }

      .videoWrap .title {
        margin-bottom: 8px;
      }

      /* 视频的收缩展开状态 */
      .videoWrap .openPanel {
        display: block;
      }

      .videoWrap .closePanel {
        display: block;
        cursor: pointer;
        display: none;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 视频 面板 -->
    <div id="videoView" class="videoWrap" style="display: none">
      <div class="openPanel">
        <div class="closeAction" onclick="openPanel()">&lt; 收缩</div>
        <video id="trailer" class="video" width="420" muted="muted" autoplay="autoplay">
          <source src="//data.mars3d.cn/file/video/lukou.mp4" type="video/mp4" />
        </video>
      </div>
      <div class="closePanel" onclick="closePannel()">
        <i class="fa fa-play"></i>
        查看视频&nbsp;&gt;
      </div>
    </div>

    <!-- 信息 面板 -->
    <div class="infoview">
      <input type="button" class="btn btn-primary" value="框选" id="drawRectangle" />
      <input type="button" class="btn btn-primary" value="圆形" id="drawCircle" />
      <input type="button" class="btn btn-primary" value="多边形" id="drawPolygon" />
      <input type="button" class="btn btn-primary" value="清除" id="drawClear" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $(".closePanel").click(function () {
          $(this).hide(300)
          $(".openPanel").show(300)
        })

        $(".closeAction").click(function () {
          $(".openPanel").hide(300)
          $(".closePanel").show()
        })

        //框选查询 矩形
        $("#drawRectangle").click(function () {
          drawRectangle()
        })
        //框选查询   多边
        $("#drawPolygon").click(function () {
          drawPolygon()
        })
        //框选查询   圆
        $("#drawCircle").click(function () {
          drawCircle()
        })

        $("#drawClear").click(function () {
          drawClear()
        })
      }

      // 视屏面板的控制
      const openPanel = () => {
        $("#videoView").show() //打开视频面板
      }
      const closePannel = () => {
        $("#videoView").hide() //关闭视频面板
      }

      eventTarget.on("video", (item) => {
        if (item.openVideo) {
          $("#videoView").show()
        } else {
          $("#videoView").hide()
        }
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import "./index.less"
import { useMemo, useState } from "react"
function UIComponent() {
  const [openVideo, setOpenVideo] = useState(false)
  const [openPannel, setOpenPannel] = useState(true)
  useMemo(() => {
    mapWork.eventTarget.on("video", (item: any) => {
      setOpenVideo(item.openVideo)
    })
  }, [])

  const closePannel = () => {
    setOpenPannel(false)
  }

  const openPanel = () => {
    setOpenPannel(true)
  }

  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <Space>
          <MarsButton onClick={() => mapWork.drawRectangle()}>框选</MarsButton>
          <MarsButton onClick={() => mapWork.drawCircle()}>圆形</MarsButton>
          <MarsButton onClick={() => mapWork.drawPolygon()}>多边形</MarsButton>
          <MarsButton>清除</MarsButton>
        </Space>
      </MarsPannel>

      {openVideo ? (
        <div className="videoWrap">
          {openPannel ? (
            <div className="openPanel">
              <div className="closeAction" onClick={closePannel}>
                收缩&gt;
              </div>
              <video width="420" muted={true}>
                <source src="//data.mars3d.cn/file/video/lukou.mp4" type="video/mp4" />
              </video>
            </div>
          ) : (
            ""
          )}

          <div>
            <MarsButton onClick={openPanel}>查看视频</MarsButton>
          </div>
        </div>
      ) : (
        ""
      )}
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
      <mars-button @click="drawRectangle">框选</mars-button>
      <mars-button @click="drawCircle">圆形</mars-button>
      <mars-button @click="drawPolygon">多边形</mars-button>
      <mars-button @click="drawClear">清除</mars-button>
    </a-space>
  </mars-dialog>

  <!-- 视频 面板 -->
  <div class="videoWrap" v-show="satelliteParams.openVideo == true">
    <div class="openPanel" v-show="satelliteParams.openPannel === true">
      <div class="closeAction" @click="closePannel">收缩&gt;</div>
      <video width="420" :muted="true" :autoplay="true">
        <source src="//data.mars3d.cn/file/video/lukou.mp4" type="video/mp4" />
      </video>
    </div>
    <div v-show="satelliteParams.openPannel === false">
      <mars-button @click="openPanel">查看视频</mars-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue"
import * as mapWork from "./map.js"

interface Satellite {
  openVideo: boolean
  openPannel: boolean
}
const satelliteParams = reactive<Satellite>({
  openVideo: false,
  openPannel: true
})

mapWork.eventTarget.on("video", (item: any) => {
  satelliteParams.openVideo = item.openVideo
})

// 框选查询 矩形
const drawRectangle = () => {
  mapWork.drawRectangle()
}
// 框选查询   圆
const drawCircle = () => {
  mapWork.drawCircle()
}
// 框选查询   多边
const drawPolygon = () => {
  mapWork.drawPolygon()
}
// 清除
const drawClear = () => {
  mapWork.drawClear()
  satelliteParams.openVideo = false
}

// 视屏面板的控制
const openPanel = () => {
  satelliteParams.openPannel = true
}
const closePannel = () => {
  satelliteParams.openPannel = false
}
</script>

<style scoped lang="less">
.videoWrap {
  position: absolute;
  bottom: 60px;
  right: 10px;
  padding: 4px 8px;
  border: 1px solid gray;
  background-color: #3f4854;
  z-index: 9;
}

.closeAction {
  position: absolute;
  top: -25px;
  left: 0;
  background-color: #3f4854;
  padding: 2px 6px;
  cursor: pointer;
}

.closeAction:after {
  content: "";
  position: absolute;
  right: -28px;
  top: 0;
  border-left: 14px solid #3f4854;
  border-right: 14px solid transparent;
  border-bottom: 14px solid #3f4854;
  border-top: 14px solid transparent;
}

.videoWrap .title {
  margin-bottom: 8px;
}

/* 视频的收缩展开状态 */
.videoWrap .openPanel {
  display: block;
}

.videoWrap .closePanel {
  display: block;
  cursor: pointer;
  display: none;
}
</style>

```

