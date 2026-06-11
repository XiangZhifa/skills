# 飞机路线

> **分类路径**: 矢量数据 > 漫游路线对象  
> **Main 路径**: `graphic/custom/fixedRoute-flight`  
> **缩略图**: `graphic-custom-fixedRoute-flight.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 11656 |
| `index.tsx` | 6016 |
| `index.vue` | 6400 |
| `map.js` | 8428 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.859438, lng: 116.304605, alt: 1515, heading: 301, pitch: -50 }
  },
  control: {
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true, // 是否显示时间线控件
    compass: { bottom: "380px", left: "5px" }
  }
}

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到组件中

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

export let fixedRoute

function addGraphicLayer() {
  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  const positions = [
    [116.295754, 30.859525, 418.5],
    [116.295699, 30.859754, 419.1],
    [116.295759, 30.860242, 422.2],
    [116.296109, 30.861108, 425.6],
    [116.296669, 30.862062, 428.8],
    [116.297105, 30.862978, 431.7],
    [116.297429, 30.863782, 432.2],
    [116.297829, 30.864648, 432.6],
    [116.298229, 30.865548, 432.7],
    [116.298639, 30.86646, 433.2],
    [116.299029, 30.867376, 433.8],
    [116.299369, 30.868276, 434.9],
    [116.299615, 30.869388, 438.5],
    [116.300039, 30.870338, 442.5],
    [116.300469, 30.871318, 445.5],
    [116.300904, 30.872262, 449.4],
    [116.301324, 30.873121, 454.2],
    [116.301599, 30.873975, 458.7],
    [116.301689, 30.875131, 463.9],
    [116.301579, 30.876368, 468.8],
    [116.301229, 30.877428, 473.7],
    [116.300774, 30.878442, 479.1],
    [116.300239, 30.879461, 486.1],
    [116.299729, 30.880532, 493.5],
    [116.299264, 30.881518, 500.9],
    [116.298709, 30.882543, 510],
    [116.284909, 30.885183, 1133.1],
    [116.283389, 30.884496, 1137.1],
    [116.282189, 30.883573, 1144.7],
    [116.281149, 30.882568, 1156.7],
    [116.280359, 30.881538, 1169.8],
    [116.279799, 30.880498, 1181.2],
    [116.279349, 30.879354, 1193.9],
    [116.279239, 30.878175, 1204.7],
    [116.279199, 30.877008, 1217.5],
    [116.278985, 30.875825, 1219.3],
    [116.278719, 30.874704, 1229.2],
    [116.278504, 30.873662, 1244],
    [116.278319, 30.872651, 1259.5],
    [116.278159, 30.871621, 1276.4],
    [116.278009, 30.870608, 1288.9],
    [116.277859, 30.869592, 1299.4],
    [116.277719, 30.868562, 1307.6],
    [116.277579, 30.867551, 1318.2],
    [116.277479, 30.866533, 1324.5],
    [116.277375, 30.865503, 1333.4],
    [116.277249, 30.864495, 1342.3],
    [116.277109, 30.863481, 1348.5],
    [116.276925, 30.862451, 1355.5],
    [116.276689, 30.861432, 1362.3],
    [116.276329, 30.860395, 1369.9],
    [116.275779, 30.859358, 1377.1],
    [116.274999, 30.858373, 1386.1],
    [116.274169, 30.857366, 1395.2],
    [116.273239, 30.856492, 1402.7],
    [116.272034, 30.855893, 1407.4],
    [116.270639, 30.855432, 1415.9],
    [116.269143, 30.855142, 1422.6],
    [116.267639, 30.85497, 1429.6],
    [116.266053, 30.855134, 1434.4],
    [116.264344, 30.855382, 1437.1],
    [116.262739, 30.855813, 1434.6],
    [116.261124, 30.856393, 1432.8],
    [116.259589, 30.856968, 1434.4],
    [116.258065, 30.857548, 1436.9],
    [116.258949, 30.864934, 1272.7],
    [116.259889, 30.865938, 1266.5],
    [116.260995, 30.866778, 1262],
    [116.262219, 30.867478, 1257.4],
    [116.263369, 30.868178, 1259.1],
    [116.264535, 30.868852, 1259.3],
    [116.265729, 30.86955, 1257.7],
    [116.266959, 30.870248, 1253.8],
    [116.268204, 30.870984, 1248.4],
    [116.269429, 30.871701, 1242.8],
    [116.270623, 30.872398, 1241.4],
    [116.271799, 30.873088, 1241.6],
    [116.272973, 30.873792, 1240.8],
    [116.274099, 30.874505, 1240.5],
    [116.275159, 30.875291, 1238.8],
    [116.276079, 30.876208, 1236.6],
    [116.276833, 30.877313, 1232.6],
    [116.277469, 30.878473, 1230.4],
    [116.278023, 30.879636, 1227.8],
    [116.278519, 30.880798, 1225.7],
    [116.279009, 30.881963, 1223.5],
    [116.279519, 30.883118, 1223.2],
    [116.280029, 30.884288, 1223.1],
    [116.280589, 30.885453, 1222.1],
    [116.281199, 30.886541, 1222.2],
    [116.281959, 30.887563, 1221.3],
    [116.282883, 30.88852, 1221.2],
    [116.283883, 30.889444, 1221.5],
    [116.284949, 30.89026, 1221.2]
  ]

  fixedRoute = new mars3d.graphic.FixedRoute({
    name: "飞机航线",
    speed: 100,
    startTime: "2017-08-25 09:00:00",
    positions: positions,
    // "clockLoop": true,      //是否循环播放
    clockRange: Cesium.ClockRange.CLAMPED, // CLAMPED 到达终止时间后停止
    camera: {
      type: "gs",
      heading: 30,
      radius: 500
    },
    model: {
      url: "//data.mars3d.cn/gltf/mars/MQ-9-Predator.glb",
      scale: 1,
      minimumPixelSize: 100
    },
    path: {
      color: "rgba(255,255,0,0.5)",
      width: 1,
      leadTime: 0
    },
    wall: {
      color: "rgba(0,255,255,0.5)",
      surface: true
    }
  })
  graphicLayer.addGraphic(fixedRoute)

  // 绑定popup
  bindPopup(fixedRoute)

  // ui面板信息展示
  fixedRoute.on(mars3d.EventType.change, (event) => {
    eventTarget.fire("roamLineChange", event)
  })

  // fixedRoute.start()
  // fixedRoute.openPopup()

  // 修改控件对应的时间
  map.clock.currentTime = fixedRoute.startTime
  if (map.controls.timeline) {
    map.controls.timeline.zoomTo(fixedRoute.startTime, fixedRoute.stopTime)
  }
}

// 改变视角模式
export function updateCameraSetting(data) {
  const cameraType = data.select
  const followedX = data.followedX
  const followedZ = data.followedZ
  const offsetZ = data.offsetZ
  const offsetY = data.offsetY
  const offsetX = data.offsetX

  fixedRoute.setCameraOptions({
    type: cameraType,
    radius: cameraType === "gs" ? followedX : 0,
    followedX: followedX,
    followedZ: followedZ,
    offsetZ: offsetZ,
    offsetY: offsetY,
    offsetX: offsetX
  })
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
    <title>飞行路线 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/lib/jquery/select/jqSelect.css" rel="stylesheet" />
    <script src="/lib/jquery/select/jqSelect.js"></script>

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

      .slider.slider-horizontal {
        width: 144px;
        height: 20px;
        margin-left: 10px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 控制 面板 -->
    <div class="infoview">
      <input id="btnStart" type="button" class="btn btn-primary" value="开始" />
      <input id="btnPause" type="button" class="btn btn-primary" value="暂停" />
      <input id="btnStop" type="button" class="btn btn-primary" value="停止" />

      <table class="mp_table">
        <tr>
          <td class="nametd">漫游视角</td>
          <td>
            <select id="cameraType" class="mp_select" data-value="2">
              <option value="">自由视角</option>
              <option value="gs">跟随视角</option>
              <option value="dy">锁定第一视角</option>
              <option value="sd">锁定上帝视角</option>
            </select>
          </td>
        </tr>
        <tr id="tr_followedX" title="距离漫游对象的水平距离，单位：米">
          <td class="nametd">视角距离</td>
          <td>
            <input id="followedX" type="number" min="0" max="99999" value="1" class="mp_input" />
          </td>
        </tr>
        <tr id="tr_followedZ" title="距离漫游对象的高度，单位：米">
          <td class="nametd">视角高度</td>
          <td>
            <input id="followedZ" type="number" min="0" max="99999" value="0" class="mp_input" />
          </td>
        </tr>

        <tr id="tr_offsetZ" title="偏离漫游对象的高度，单位：米">
          <td class="nametd">高度偏移值</td>
          <td>
            <input id="offsetZ" type="number" min="-9999" max="9999" value="0" step="0.1" class="mp_input" />
          </td>
        </tr>
        <tr id="tr_offsetY" title="偏离漫游对象的横向值，单位：米">
          <td class="nametd">横向偏移值</td>
          <td>
            <input id="offsetY" type="number" min="-9999" max="9999" value="0" step="0.1" class="mp_input" />
          </td>
        </tr>
        <tr id="tr_offsetX" title="偏离漫游对象的前后值，单位：米">
          <td class="nametd">前后偏移值</td>
          <td>
            <input id="offsetX" type="number" min="-9999" max="9999" value="0" step="0.1" class="mp_input" />
          </td>
        </tr>

        <tr>
          <td class="nametd">模型角度</td>
          <td style="min-width: 130px">
            <div class="radio radio-info radio-inline">
              <input type="radio" id="jiaodu_1" value="1" name="jiaodu" checked />
              <label for="jiaodu_1">自动</label>
            </div>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="jiaodu_2" value="2" name="jiaodu" />
              <label for="jiaodu_2">手动</label>
            </div>
          </td>
        </tr>
        <tr class="jiaodu_2_angele">
          <td class="nametd">heading值</td>
          <td>
            根据路线自动计算
            <!--<input id="model_heading" type="range" min="0" max="360" step="0.01" value="10" title="方向">-->
          </td>
        </tr>
        <tr class="jiaodu_2_angele">
          <td class="nametd">pitch值</td>
          <td>
            <input id="model_pitch" title="倾角pitch" />
          </td>
        </tr>
        <tr class="jiaodu_2_angele">
          <td class="nametd">roll值</td>
          <td>
            <input id="model_roll" title="滚动角roll" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <!-- 漫游的面板的代码，注意顺序 -->
    <script type="text/javascript" src="/js/fixedRoute_info.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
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

        init()

        const data = fixedRoute.options.camera

        $("#cameraType").attr("data-value", data.type)
        $("#followedX").val(data.followedX)
        $("#followedZ").val(data.followedZ)
        $("#offsetZ").val(data.offsetZ || 0)
        $("#offsetY").val(data.offsetY || 0)
        $("#offsetX").val(data.offsetX || 0)

        $("#cameraType").click()

        updateM(false)
      }

      function updateM(isAuto) {
        let pitch = Number($("#model_pitch").val())
        let roll = Number($("#model_roll").val())
        fixedRoute.model.setStyle({
          noPitchRoll: true, // 不使用路线自动的角度
          pitch,
          roll
        })
      }

      function init() {
        //改变视角模式
        $("#cameraType").select() //绑定样式

        $("#cameraType").change(function () {
          $("#tr_followedX").hide()
          $("#tr_followedZ").hide()

          let attrVal = $(this).attr("data-value")
          switch (attrVal) {
            default:
              break
            case "gs": //
              $("#tr_followedX").show()
              break
            case "dy": //锁定第一视角
              $("#tr_followedX").show()
              $("#tr_followedZ").show()

              $("#followedX").val(200)
              $("#followedZ").val(50)
              $("#offsetZ").val(0)
              $("#offsetY").val(0)
              $("#offsetX").val(0)

              break
            case "sd": //锁定上帝视角
              {
                $("#tr_followedZ").show()

                let followedZ = Number($("#followedZ").val())
                if (followedZ < 500) {
                  $("#followedZ").val(500)
                }
              }
              break
          }
          updateCameraSet()
        })
        $("#cameraType").change()

        //第一视角
        $("#followedX").change(function () {
          updateCameraSet()
        })
        $("#followedZ").change(function () {
          updateCameraSet()
        })
        $("#offsetY").change(function () {
          updateCameraSet()
        })
        $("#offsetZ").change(function () {
          updateCameraSet()
        })
        $("#offsetX").change(function () {
          updateCameraSet()
        })

        //模型方向
        $(".jiaodu_2_angele").hide()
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
          .slider({ min: 0, max: 360, step: 0.01, value: 0 })
          .on("change", (e) => {
            updateM(false)
          })
        $("#model_roll")
          .slider({ min: 0, max: 360, step: 0.01, value: 0 })
          .on("change", (e) => {
            updateM(false)
          })
      }

      //改变视角模式
      function updateCameraSet() {
        let cameraType = $("#cameraType").attr("data-value")
        let followedX = Number($("#followedX").val())
        let followedZ = Number($("#followedZ").val())
        let offsetZ = Number($("#offsetZ").val())
        let offsetY = Number($("#offsetY").val())
        let offsetX = Number($("#offsetX").val())
        updateCameraSetting({
          select: cameraType,
          radius: cameraType == "gs" ? followedX : 0,
          followedX: followedX,
          followedZ: followedZ,
          offsetZ: offsetZ,
          offsetY: offsetY,
          offsetX: offsetX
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
import { Space } from "antd"
import { useState } from "react"
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/MarsUI"

function UIComponent() {
  const [angle, setAngle] = useState(false)
  const [isStart, setIsStart] = useState(false)
  const [isPause, setPause] = useState(false)

  const options: GuiItem[] = [
    {
      type: "select",
      field: "select",
      label: "漫游视角",
      value: "gs",
      options: [
        {
          value: "",
          label: "自由视角"
        },
        {
          value: "gs",
          label: "跟随视角"
        },
        {
          value: "dy",
          label: "锁定第一视角"
        },
        {
          value: "sd",
          label: "锁定上帝视角"
        }
      ],
      change(value, data) {
        changeSelect(data)
      }
    },
    {
      type: "number",
      field: "followedX",
      label: "视角距离:",
      step: 1,
      value: 50,
      show(data) {
        return data.select === "gs" || data.select === "dy"
      },
      change(followedX, data) {
        mapWork.updateCameraSetting(data)
      }
    },
    {
      type: "number",
      field: "followedZ",
      label: "视角高度:",
      step: 1,
      value: 0,
      show(data) {
        return data.select === "sd" || data.select === "dy"
      },
      change(followedZ, data) {
        mapWork.updateCameraSetting(data)
      }
    },
    {
      type: "number",
      field: "offsetZ",
      label: "高度偏移值:",
      step: 1,
      value: 0,
      show(data) {
        return data.select === "dy"
      },
      change(offsetZ, data) {
        mapWork.updateCameraSetting(data)
      }
    },
    {
      type: "number",
      field: "offsetY",
      label: "横向偏移值:",
      step: 1,
      value: 0,
      show(data) {
        return data.select === "dy"
      },
      change(offsetY, data) {
        mapWork.updateCameraSetting(data)
      }
    },
    {
      type: "number",
      field: "offsetX",
      label: "前后偏移值:",
      step: 1,
      value: 0,
      show(data) {
        return data.select === "dy"
      },
      change(offsetX, data) {
        mapWork.updateCameraSetting(data)
      }
    },
    {
      type: "switch",
      field: "isHand",
      label: "模型角度",
      value: false,
      change(value) {
        setAngle(value)
      }
    },
    {
      type: "slider",
      field: "slidePitchStep",
      label: "pitch值(前后):",
      step: 0.01,
      min: 0,
      max: 360,
      value: 0,
      show(data) {
        return data.isHand
      },
      change(slidePitchStep, data) {
        mapWork.fixedRoute.model.setStyle({
          noPitchRoll: true, // 不使用路线自动的角度
          pitch: Number(slidePitchStep)
        })
      }
    },
    {
      type: "slider",
      field: "slideRollStep",
      label: "roll值(左右):",
      step: 0.01,
      min: 0,
      max: 360,
      value: 0,
      show(data) {
        return data.isHand
      },
      change(slideRollStep, data) {
        mapWork.fixedRoute.model.setStyle({
          noPitchRoll: true, // 不使用路线自动的角度
          roll: Number(slideRollStep)
        })
      }
    }
  ]

  // 启动漫游
  const btnStart = () => {
    mapWork.fixedRoute.start() // 启动漫游
    udpateState()
  }

  // 暂停漫游
  const btnPause = () => {
    mapWork.fixedRoute.pause()
    udpateState()
  }

  // 继续漫游
  const btnProceed = () => {
    mapWork.fixedRoute.proceed()
    udpateState()
  }

  // 停止漫游
  const btnStop = () => {
    mapWork.fixedRoute.stop()
    udpateState()
  }

  const udpateState = () => {
    setTimeout(() => {
      setIsStart(mapWork.fixedRoute.isStart)
      setPause(mapWork.fixedRoute.isPause)
    }, 100)
  }

  const changeSelect = (data: any) => {
    let params: any = {}
    switch (data.select) {
      case "gs": //
        params = data
        break
      case "dy": // 锁定第一视角
        params = {
          followedX: 200,
          followedZ: 50,
          offsetZ: 0,
          offsetY: 0,
          offsetX: 0,
          select: data.select
        }
        break
      case "sd": {
        // 锁定上帝视角
        if (data.followedZ < 500) {
          params = {
            followedX: data.followedX,
            followedZ: 500,
            offsetZ: data.offsetZ,
            offsetY: data.offsetY,
            offsetX: data.offsetX,
            select: data.select
          }
        } else {
          params = data
        }
        break
      }
      default:
        break
    }
    mapWork.updateCameraSetting(params)
  }

  return (
    <>
      <MarsPannel visible={true} width={280} right={10} top={10}>
        <div className="f-mb f-tac">
          {!isStart ? (
            <MarsButton onClick={btnStart}>开始</MarsButton>
          ) : (
            <Space>
              {!isPause ? <MarsButton onClick={btnPause}>暂停</MarsButton> : <MarsButton onClick={btnProceed}>继续</MarsButton>}
              <MarsButton onClick={btnStop}>停止</MarsButton>
            </Space>
          )}
        </div>

        <MarsGui
          options={options}
          formProps={{
            labelCol: { span: 8 },
            wrapperCol: { span: 16 }
          }}
        ></MarsGui>
        {angle ? (
          <Space>
            <span>heading值:</span>
            <span>根据路线自动计算</span>
          </Space>
        ) : (
          ""
        )}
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
  <mars-dialog :visible="true" width="300" right="10" top="10">
    <div class="f-mb f-tac">
      <a-space>
        <mars-button v-show="!formState.isStart" @click="btnStart">开始</mars-button>
        <mars-button v-show="formState.isStart && !formState.isPause" @click="btnPause">暂停</mars-button>
        <mars-button v-show="formState.isStart && formState.isPause" @click="btnProceed">继续</mars-button>
        <mars-button v-show="formState.isStart" @click="btnStop">停止</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-row :gutter="[0, 10]">
        <a-col :span="8">漫游视角:</a-col>
        <a-col :span="11">
          <mars-select @change="changeSelect" v-model:value="formState.select" :options="selectOptions"> </mars-select>
        </a-col>

        <a-col v-show="formState.showFollowedX === '1'" :span="8" title="距离漫游对象的水平距离，单位：米">视角距离:</a-col>
        <a-col v-show="formState.showFollowedX === '1'" :span="11">
          <mars-input-number @change="changeFollowed" v-model:value="formState.followedX" :step="1" />
        </a-col>

        <a-col v-show="formState.showFollowedZ === '1'" :span="8" title="距离漫游对象的高度，单位：米">视角高度:</a-col>
        <a-col v-show="formState.showFollowedZ === '1'" :span="11">
          <mars-input-number @change="changeFollowed" v-model:value="formState.followedZ" :step="1" />
        </a-col>

        <a-col v-show="formState.select === 'dy'" :span="8" title="偏离漫游对象的高度，单位：米">高度偏移值:</a-col>
        <a-col v-show="formState.select === 'dy'" :span="11">
          <mars-input-number @change="changeFollowed" v-model:value="formState.offsetZ" :step="1" />
        </a-col>

        <a-col v-show="formState.select === 'dy'" :span="8" title="偏离漫游对象的横向值，单位：米">横向偏移值:</a-col>
        <a-col v-show="formState.select === 'dy'" :span="11">
          <mars-input-number @change="changeFollowed" v-model:value="formState.offsetY" :step="1" />
        </a-col>

        <a-col v-show="formState.select === 'dy'" :span="8" title="偏离漫游对象的前后值，单位：米">前后偏移值:</a-col>
        <a-col v-show="formState.select === 'dy'" :span="11">
          <mars-input-number @change="changeFollowed" v-model:value="formState.offsetX" :step="1" />
        </a-col>
      </a-row>
    </div>

    <div class="f-mb">
      <a-row :gutter="[0, 10]">
        <a-col :span="8">调整模型角度:</a-col>
        <a-col :span="11">
          <mars-switch v-model:checked="formState.isHand" />
        </a-col>
      </a-row>
    </div>

    <div v-show="formState.isHand === true">
      <a-row :gutter="[0, 10]">
        <a-col :span="8">heading值:</a-col>
        <a-col :span="11">根据路线自动计算</a-col>

        <a-col :span="8">pitch值(前后):</a-col>
        <a-col :span="11">
          <mars-slider @change="updatePitch" v-model:value="formState.slidePitchStep" :min="0" :max="360" :step="0.01" />
        </a-col>

        <a-col :span="8">roll值(左右):</a-col>
        <a-col :span="11">
          <mars-slider @change="updateRoll" v-model:value="formState.slideRollStep" :min="0" :max="360" :step="0.01" />
        </a-col>
      </a-row>
    </div>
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
  showFollowedX: string
  showFollowedZ: string
  select: string
  followedX: number
  followedZ: number
  offsetZ: number
  offsetY: number
  offsetX: number
  isHand: boolean
  slidePitchStep: number
  slideRollStep: number
}

const formState = reactive<FormState>({
  isStart: false,
  isPause: false,
  select: "gs",
  showFollowedX: "1",
  showFollowedZ: "",
  followedX: 0,
  followedZ: 0,
  offsetZ: 0,
  offsetY: 0,
  offsetX: 0,
  isHand: false,
  slidePitchStep: 0,
  slideRollStep: 0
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

// 下拉菜单
const selectOptions = ref([
  {
    value: "",
    label: "自由视角"
  },
  {
    value: "gs",
    label: "跟随视角"
  },
  {
    value: "dy",
    label: "锁定第一视角"
  },
  {
    value: "sd",
    label: "锁定上帝视角"
  }
])
const changeSelect = () => {
  formState.showFollowedX = ""
  formState.showFollowedZ = ""

  switch (formState.select) {
    case "gs": //
      formState.showFollowedX = "1"
      break
    case "dy": // 锁定第一视角
      formState.showFollowedX = "1"
      formState.showFollowedZ = "1"

      formState.followedX = 200
      formState.followedZ = 50
      formState.offsetZ = 0
      formState.offsetY = 0
      formState.offsetX = 0

      break
    case "sd": {
      // 锁定上帝视角
      formState.showFollowedZ = "1"
      const followedZ = Number(formState.followedZ)
      if (followedZ < 500) {
        formState.followedZ = 500
      }
      break
    }

    default:
      break
  }
  mapWork.updateCameraSetting(formState)
}
const changeFollowed = () => {
  mapWork.updateCameraSetting(formState)
}

const updatePitch = () => {
  mapWork.fixedRoute.model.setStyle({
    noPitchRoll: true, // 不使用路线自动的角度
    pitch: formState.slidePitchStep
  })
}
const updateRoll = () => {
  mapWork.fixedRoute.model.setStyle({
    noPitchRoll: true, // 不使用路线自动的角度
    roll: formState.slideRollStep
  })
}
</script>

<style scoped lang="less">
.roamLinePanel {
  width: 290px;
}
.ant-form-item .ant-select,
.ant-input-number {
  width: 120px;
}
</style>

```

