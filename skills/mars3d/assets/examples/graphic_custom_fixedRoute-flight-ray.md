# 飞机路线(带投射)

> **分类路径**: 矢量数据 > 漫游路线对象  
> **Main 路径**: `graphic/custom/fixedRoute-flight-ray`  
> **缩略图**: `graphic-custom-fixedRoute-flight-ray.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 8551 |
| `index.tsx` | 2440 |
| `index.vue` | 2199 |
| `map.js` | 8290 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.344715, lng: 115.783073, alt: 10056, heading: 158, pitch: -55 },
    globe: {
      // depthTestAgainstTerrain: true,
    }
  },
  control: {
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true // 是否显示时间线控件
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
  map.hasTerrain = false

  globalNotify("已知问题提示", `不支持对地形的求交，目前仅对椭球体做投射。 `)

  addGraphicLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

let fixedRoute

function addGraphicLayer() {
  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  fixedRoute = new mars3d.graphic.FixedRoute({
    name: "飞机航线",
    speed: 200,
    positions: [
      [115.833866, 31.311451, 4000],
      [115.785116, 31.293944, 4000],
      [115.748115, 31.266263, 4000],
      [115.711031, 31.216472, 4000]
    ],
    clockLoop: true, // 是否循环播放
    camera: {
      type: "zy",
      followedX: 50,
      followedZ: 10
    },
    label: {
      text: "火星号",
      color: "#0081c2",
      font_size: 20,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2,
      pixelOffsetX: 0,
      pixelOffsetY: -20
    },
    model: {
      url: "//data.mars3d.cn/gltf/mars/zhanji.glb",
      scale: 0.01,
      minimumPixelSize: 100
    },
    path: {
      color: "rgba(255,255,0,0.5)",
      width: 1,
      leadTime: 0
    }
    // wall: {
    //   color: "rgba(0,255,255,0.5)",
    //   surface: true
    // }
  })
  graphicLayer.addGraphic(fixedRoute)

  // 绑定popup
  bindPopup(fixedRoute)

  // ui面板信息展示
  fixedRoute.on(mars3d.EventType.change, (event) => {
    eventTarget.fire("roamLineChange", event)
  })

  // 启动漫游
  fixedRoute.start()

  testShading()

  if (map.controls.timeline) {
    map.controls.timeline.zoomTo(fixedRoute.startTime, fixedRoute.stopTime)
  }
}

export function setMoelStyle(style) {
  fixedRoute.model.setStyle(style)
}

export function clearGroundLayer() {
  groundLayer.clear()
}

let groundLayer // 地面投影图层

function testShading() {
  // 卫星朝向的中线地面点
  const line1 = new mars3d.graphic.PolylineEntity({
    positions: new Cesium.CallbackProperty(function (time) {
      const pt1 = fixedRoute.position
      const pt2 = centerPosion
      if (!pt1 || !pt2) {
        return []
      }

      return [pt1, pt2]
    }, false),
    style: {
      width: 2,
      color: "#ff0000",
      arcType: Cesium.ArcType.NONE
    }
  })
  map.graphicLayer.addGraphic(line1)

  // 卫星边线2点
  const graphicTriangle = new mars3d.graphic.PolylineEntity({
    positions: new Cesium.CallbackProperty(function (time) {
      const positions = getFourShadingPosition({
        angle: 2.4,
        angle2: 1.4
      })
      return positions
    }, false),
    style: {
      width: 2,
      color: "#0000ff",
      clampToGround: true
    }
  })
  map.graphicLayer.addGraphic(graphicTriangle)

  // 创建矢量数据图层
  groundLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(groundLayer)

  setInterval(function () {
    if (!map.clock.shouldAnimate || !thisPositions) {
      return
    }
    addPolygon()
  }, 1500)
}

// 获取地面的四棱台投影面
let thisPositions
let centerPosion
let lastPositions

function getFourShadingPosition(opts) {
  // 位置
  const pt1 = fixedRoute.position
  if (!pt1) {
    return
  }

  const ellipsoid = map.scene.globe.ellipsoid

  // 张角
  const angle1 = Cesium.Math.toRadians(opts.angle) / 2

  const heading = Cesium.Math.toRadians(Cesium.defaultValue(opts.heading, fixedRoute.model.heading))
  const pitch = Cesium.Math.toRadians(Cesium.defaultValue(opts.pitch, fixedRoute.model.pitch))
  const roll = Cesium.Math.toRadians(Cesium.defaultValue(opts.heading, fixedRoute.model.roll))

  // 张角
  const angle2 = Cesium.Math.toRadians(opts.angle2) / 2

  const ptLeft1 = mars3d.PointUtil.getRayEarthPosition(pt1, new Cesium.HeadingPitchRoll(heading, pitch + angle2, roll + angle1), true, ellipsoid)
  if (!ptLeft1) {
    return
  }

  const ptRight1 = mars3d.PointUtil.getRayEarthPosition(pt1, new Cesium.HeadingPitchRoll(heading, pitch + angle2, roll - angle1), true, ellipsoid)
  if (!ptRight1) {
    return
  }

  const ptRight2 = mars3d.PointUtil.getRayEarthPosition(pt1, new Cesium.HeadingPitchRoll(heading, pitch - angle2, roll - angle1), true, ellipsoid)
  if (!ptRight2) {
    return
  }

  const ptLeft2 = mars3d.PointUtil.getRayEarthPosition(pt1, new Cesium.HeadingPitchRoll(heading, pitch - angle2, roll + angle1), true, ellipsoid)
  if (!ptLeft2) {
    return
  }

  const ptLeft = Cesium.Cartesian3.midpoint(ptLeft1, ptLeft2, new Cesium.Cartesian3())
  const ptRight = Cesium.Cartesian3.midpoint(ptRight1, ptRight2, new Cesium.Cartesian3())
  thisPositions = [ptLeft, ptRight]

  centerPosion = Cesium.Cartesian3.midpoint(ptLeft, ptRight, new Cesium.Cartesian3())

  return [ptLeft1, ptRight1, ptRight2, ptLeft2, ptLeft1]
}

function addPolygon() {
  if (lastPositions == null) {
    lastPositions = thisPositions
    return
  }
  const positions = [lastPositions[0], lastPositions[1], thisPositions[1], thisPositions[0]]
  lastPositions = thisPositions

  const graphic = new mars3d.graphic.PolygonPrimitive({
    positions: positions,
    style: {
      color: "#ff0000",
      opacity: 0.3
    }
  })
  groundLayer.addGraphic(graphic)

  if (groundLayer.length > 2000) {
    groundLayer.clear()
  }
}

function bindPopup(fixedRoute) {
  fixedRoute.bindPopup(
    `<div style="width: 200px">
      <div>总 距 离：<span id="lblAllLen"> </span></div>
      <div>总 时 间：<span id="lblAllTime"> </span></div>
      <div>开始时间：<span id="lblStartTime"> </span></div>
      <div>剩余时间：<span id="lblRemainTime"> </span></div>
      <div>剩余距离：<span id="lblRemainLen"> </span></div>
    </div>`,
    { closeOnClick: false }
  )

  // 刷新局部DOM,不影响popup面板的其他控件操作
  fixedRoute.on(mars3d.EventType.postRender, function (event) {
    const container = event.container // popup对应的DOM

    const params = fixedRoute?.info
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
      lblRemainLen.innerHTML = mars3d.MeasureUtil.formatDistance(params.distance_all - params.distance) || "完成"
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
    <title>路线漫游及控制 卫星示例 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .mp_table {
        width: 100%;
        border: #cde1de 1px solid;
        font-size: 12px;
        border-collapse: collapse;
        border-spacing: 0;
      }

      .mp_table tr td {
        padding: 5px 5px;
        text-align: left;
        border: #cde1de 1px solid;
      }

      .mp_table tr td:first-child {
        border-left: none;
      }

      .nametd {
        width: 40%;
      }

      .mp_input {
        height: 28px;
        line-height: 22px;
        padding: 3px 5px;
        box-sizing: border-box;
        font-size: 12px;
        border: 1px solid #e6e6e6;
        background-color: #fff;
        border-radius: 3px;
        display: block;
        width: 100%;
        outline: 0;
        box-sizing: border-box;
      }

      .mp_input:hover {
        border-color: #c9c9c9 !important;
      }

      .mp_input:focus {
        border-color: #3374e0 !important;
      }

      /*select*/
      .mp_select {
        height: 28px;
        line-height: 22px;
        padding: 0 5px;
        box-sizing: border-box;
        font-size: 12px;
        border: 1px solid #e6e6e6;
        background-color: #fff;
        border-radius: 3px;
        outline: 0;
        box-sizing: border-box;
        position: relative;
      }

      .mp_select:after {
        content: "";
        width: 0;
        height: 0;
        overflow: hidden;
        cursor: pointer;
        transition: all 0.2s;
        position: absolute;
        border-width: 6px;
        display: inline-block;
        top: 10px;
        right: 5px;
        border-style: solid dashed dashed;
        border-color: #c2c2c2 transparent transparent;
      }

      .mp_selected:after {
        top: 4px;
        border-style: dashed dashed solid;
        border-color: transparent transparent #c2c2c2;
      }

      .mp_select .mp_select_text {
        padding: 0 20px 0 0;
        height: 28px;
        line-height: 26px;
        overflow: hidden;
      }

      .mp_select_ul {
        background: #fff;
        border: #d6d6d6 1px solid;
        border-radius: 3px;
        padding: 5px 0;
        box-shadow: 1px 2px 1px rgba(0, 0, 0, 0.15);
        position: absolute;
        left: 0;
        z-index: 1000;
        color: #333;
        text-align: center;
        width: 100%;
        display: none;
      }

      .mp_select_ul li {
        margin: 0 5px;
        border-radius: 3px;
        text-align: left;
        height: 28px;
        line-height: 28px;
        text-indent: 5px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .mp_select_ul li:hover {
        background: #ecf1f8;
      }

      .mp_select_ul .selecton,
      .mp_select_ul .selecton:hover {
        background: #3374e0 !important;
        color: #fff !important;
      }

      /*dark*/
      .dark .mp_select {
        background-color: rgba(63, 72, 84, 0.6);
      }

      .dark .mp_select_ul {
        color: #ffffff;
        background-color: rgba(63, 72, 84, 0.8);
      }

      .dark .mp_select_ul li:hover {
        background-color: rgba(63, 72, 84, 1);
      }

      .dark .mp_select_ul .selecton,
      .mp_select_ul .selecton:hover {
        background: rgba(63, 72, 84, 1) !important;
        color: #fff !important;
      }

      .mp_head2 {
        width: 100%;
        height: 45px;
        line-height: 45px;
        text-align: center;
      }

      .dark .progress {
        margin: 0;
        background-color: #0b2931;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 控制 面板 -->
    <div class="infoview">
      <table class="mp_table">
        <tr>
          <td class="nametd">模型角度</td>
          <td>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="jiaodu_1" value="1" name="jiaodu" />
              <label for="jiaodu_1">自动</label>
            </div>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="jiaodu_2" value="2" name="jiaodu" checked />
              <label for="jiaodu_2">手动</label>
            </div>
          </td>
        </tr>
        <tr class="jiaodu_2_angele">
          <td class="nametd">heading值</td>
          <td>
            根据路线自动计算
            <!-- <input id="model_heading" type="range" min="0" max="360" step="0.01" value="10" title="方向"> -->
          </td>
        </tr>
        <tr class="jiaodu_2_angele">
          <td class="nametd">pitch值（前后）</td>
          <td>
            <input id="model_pitch" title="倾角pitch" />
          </td>
        </tr>
        <tr class="jiaodu_2_angele">
          <td class="nametd">roll值（左右）</td>
          <td>
            <input id="model_roll" title="滚动角roll" />
          </td>
        </tr>
      </table>

      <input type="button" class="btn btn-primary" id="btnClear" value="清除地面投影" onclick="clearGroundLayer()" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <!-- 漫游的面板的代码，注意顺序 -->
    <script type="text/javascript" src="/js/fixedRoute_info.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        init()
        updateM(false)
      }

      function init() {
        //模型方向
        // $(".jiaodu_2_angele").hide();
        $('input:radio[name="jiaodu"]').change(function () {
          let isAuto = $(this).val() === "1"
          if (isAuto) {
            $(".jiaodu_2_angele").hide()
          } else {
            $(".jiaodu_2_angele").show()
          }

          updateM(isAuto)
        })
        //滑动条
        $("#model_pitch")
          .slider({ min: -90, max: 90, step: 0.01, value: 0 })
          .on("change", (e) => {
            updateM()
          })
        $("#model_roll")
          .slider({ min: -90, max: 90, step: 0.01, value: 10 })
          .on("change", (e) => {
            updateM()
          })

        updateM(false)
      }

      function updateM(isAuto) {
        let pitch = Number($("#model_pitch").val())
        let roll = Number($("#model_roll").val())
        setMoelStyle({
          noPitchRoll: true, // 不使用路线自动的角度
          pitch,
          roll
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { FixedRouteInfo } from "@mars/components/MarsSample/FixedRouteInfo/index"
import { MarsButton, MarsGui, MarsPannel } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useState, useRef } from "react"

function UIComponent() {
  const marsGuiRef = useRef<any>()
  const [radio, setRadio] = useState("1")

  const options: GuiItem[] = [
    {
      type: "radio",
      field: "type",
      label: "模型角度",
      value: "1",
      options: [
        {
          label: "自动",
          value: "1"
        },
        {
          label: "手动",
          value: "2"
        }
      ],
      change(data) {
        setRadio(data)
      }
    },
    {
      type: "slider",
      field: "slidePitchStep",
      label: "pitch值(前后):",
      step: 0.01,
      min: -90,
      max: 90,
      value: 0,
      show(data) {
        return data.type !== "1"
      },
      change(pitch, data) {
        updateModel()
      }
    },
    {
      type: "slider",
      field: "slideRollStep",
      label: "roll值(左右):",
      step: 0.01,
      min: -90,
      max: 90,
      value: 10,
      show(data) {
        return data.type !== "1"
      },
      change(roll, data) {
        updateModel()
      }
    }
  ]

  const updateModel = () => {
    const data = marsGuiRef.current.getValues()
    mapWork.setMoelStyle({
      noPitchRoll: data.type !== "1", // 不使用路线自动的角度
      pitch: data.slidePitchStep,
      roll: data.slideRollStep
    })
  }

  return (
    <>
      <MarsPannel visible={true} width={260} right={10} top={10}>
        <MarsGui
          options={options}
          ref={marsGuiRef}
          formProps={{
            labelCol: { span: 9 },
            wrapperCol: { span: 15 }
          }}
        ></MarsGui>

        {radio !== "1" ? (
          <div className="f-mb">
            <Space>
              <span>heading值:</span>
              <span>根据路线自动计算</span>
            </Space>
          </div>
        ) : null}

        <div className="f-tac">
          <MarsButton onClick={() => mapWork.clearGroundLayer()}>清除地面投影</MarsButton>
        </div>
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
  <mars-dialog :visible="true" right="10" top="10" width="320">
    <a-form>
      <a-form-item>
        <a-row :gutter="[0, 10]">
          <a-col :span="7">模型角度:</a-col>
          <a-col :span="16">
            <a-radio-group v-model:value="formState.noPitchRoll">
              <a-radio value="0">自动</a-radio>
              <a-radio value="1">手动</a-radio>
            </a-radio-group>
          </a-col>
        </a-row>
      </a-form-item>
      <a-form-item v-show="formState.noPitchRoll === '1'">
        <a-row :gutter="[0, 10]">
          <a-col :span="7">heading值:</a-col>
          <a-col :span="16">根据路线自动计算</a-col>

          <a-col :span="7">pitch值(前后):</a-col>
          <a-col :span="16">
            <mars-slider @change="updateModel" v-model:value="formState.slidePitchStep" :min="-90" :max="90" :step="0.01" />
          </a-col>

          <a-col :span="7">roll值(左右):</a-col>
          <a-col :span="16">
            <mars-slider @change="updateModel" v-model:value="formState.slideRollStep" :min="-90" :max="90" :step="0.01" />
          </a-col>
        </a-row>
      </a-form-item>
      <a-form-item>
        <mars-button @click="onClickClear"> 清除地面投影</mars-button>
      </a-form-item>
    </a-form>
  </mars-dialog>
  <fixedRoute-info />
</template>

<script setup lang="ts">
import { reactive } from "vue"
import fixedRouteInfo from "@mars/components/mars-sample/fixedRoute-info.vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  noPitchRoll: string
  slidePitchStep: number
  slideRollStep: number
}

const formState: UnwrapRef<FormState> = reactive({
  noPitchRoll: "0",
  slidePitchStep: 0,
  slideRollStep: 10
})


const updateModel = () => {
  mapWork.setMoelStyle({
    noPitchRoll: formState.noPitchRoll === "1", // 不使用路线自动的角度
    pitch: formState.slidePitchStep,
    roll: formState.slideRollStep
  })
}

const onClickClear = () => {
  mapWork.clearGroundLayer()
}
</script>

<style scoped lang="less">
.roamLinePanel {
  width: 300px;
}
</style>

```

