# 卫星星下点计算

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/getRayEarthPosition`  
> **缩略图**: `graphic-space-getRayEarthPosition.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5768 |
| `index.less` | 454 |
| `index.tsx` | 3403 |
| `index.vue` | 4166 |
| `map.js` | 5445 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let weixin
let graphicLayer
let graphicTriangle

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    // 此处参数会覆盖config.json中的对应配置
    center: { lat: 5.459746, lng: 68.238291, alt: 36261079, heading: 143, pitch: -89 },
    cameraController: {
      zoomFactor: 3.0,
      minimumZoomDistance: 1000,
      maximumZoomDistance: 300000000,
      constrainedAxis: false // 解除在南北极区域鼠标操作限制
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
  map = mapInstance // 记录map
  map.toolbar.style.bottom = "55px" // 修改toolbar控件的样式

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  addSatellite()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addSatellite() {
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了卫星", event)
  })
  graphicLayer.bindPopup(function (event) {
    const attr = event.graphic.attr || {}
    attr["类型"] = event.graphic.type
    attr["备注"] = "我支持鼠标交互"

    return mars3d.Util.getTemplateHtml({ title: "卫星图层", template: "all", attr: attr })
  })

  weixin = new mars3d.graphic.Satellite({
    name: "GAOFEN 1",
    tle1: "1 39150U 13018A   21180.50843864  .00000088  00000-0  19781-4 0  9997",
    tle2: "2 39150  97.8300 252.9072 0018449 344.7422  15.3253 14.76581022440650",
    model: {
      url: "//data.mars3d.cn/gltf/mars/weixin.gltf",
      scale: 1,
      minimumPixelSize: 90
    },
    cone: {
      sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
      angle1: 10,
      angle2: 0.01,
      color: "rgba(0,255,255,0.5)",
      opacity: 0.5,
      show: false
    },
    path: {
      color: "#00ff00",
      opacity: 0.5,
      width: 1,
      show: true
    }
  })
  graphicLayer.addGraphic(weixin)

  // 卫星朝向的中线地面点
  const graphic = new mars3d.graphic.PolylineEntity({
    positions: new Cesium.CallbackProperty(() => {
      const pt1 = weixin.position
      const pt2 = weixin.groundPosition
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
  graphicLayer.addGraphic(graphic)

  setTimeout(() => {
    weixin.flyTo({
      radius: 900000, // 距离目标点的距离
      pitch: -60 // 相机方向
    })
  }, 3000)

  const weixinData = {}
  weixinData.name = weixin.name
  weixinData.tle1 = weixin.options.tle1
  weixinData.tle2 = weixin.options.tle2

  // 显示实时坐标和时间
  weixin.on(mars3d.EventType.change, (e) => {
    const date = Cesium.JulianDate.toDate(map.clock.currentTime)
    weixinData.time = mars3d.Util.formatDate(date, "yyyy-MM-dd HH:mm:ss")
    if (weixin.position) {
      const point = mars3d.LngLatPoint.fromCartesian(weixin.position)
      weixinData.td_jd = point.lng
      weixinData.td_wd = point.lat
      weixinData.td_gd = mars3d.MeasureUtil.formatDistance(point.alt)
      eventTarget.fire("satelliteChange", { weixinData })
    }
  })
}

export function centerPoint(angle1) {
  if (graphicTriangle) {
    graphicTriangle.show = false
  }
  graphicTriangle = new mars3d.graphic.PolylineEntity({
    positions: new Cesium.CallbackProperty(function (time) {
      const pt1 = weixin.position

      const hpr = new Cesium.HeadingPitchRoll(
        Cesium.Math.toRadians(weixin.heading),
        Cesium.Math.toRadians(weixin.pitch),
        Cesium.Math.toRadians(weixin.roll + angle1)
      )
      const ptLeft = mars3d.PointUtil.getRayEarthPosition(pt1, hpr, true)

      const hdr2 = new Cesium.HeadingPitchRoll(
        Cesium.Math.toRadians(weixin.heading),
        Cesium.Math.toRadians(weixin.pitch),
        Cesium.Math.toRadians(weixin.roll - angle1)
      )
      const ptRight = mars3d.PointUtil.getRayEarthPosition(pt1, hdr2, true)

      if (!ptRight || !ptLeft) {
        return []
      }

      return [ptLeft, pt1, ptRight, ptLeft]
    }, false),
    style: {
      width: 2,
      color: "#0000ff",
      arcType: Cesium.ArcType.NONE
    }
  })
  graphicLayer.addGraphic(graphicTriangle)
}

// 俯仰角
export function pitchChange(value) {
  weixin.pitch = value
}

// 左右角
export function rollChange(value) {
  weixin.roll = value
}

export function angle(value) {
  weixin.angle1 = value
  centerPoint(weixin.angle1)
}

export function chkShowModelMatrix(val) {
  weixin.coneShow = val // 显示关闭视锥体
}

export function locate() {
  weixin.flyTo()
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
    <title>卫星星下点计算 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d,mars3d-space"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <input id="btnCenter" type="button" class="btn btn-primary" value="定位至卫星" />

      <table class="mars-table">
        <tr>
          <td class="nametd">前后侧摆（pitch）</td>
          <td>
            <input id="model_pitch" title="前后侧摆pitch" />
          </td>
        </tr>
        <tr>
          <td class="nametd">左右侧摆（roll）</td>
          <td>
            <input id="model_roll" title="左右侧摆roll" />
          </td>
        </tr>

        <tr>
          <td class="nametd">夹角(半场角)</td>
          <td>
            <input id="model_angle1" />
          </td>
        </tr>

        <tr>
          <td class="nametd">显示椎体</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowModelMatrix" class="styled" type="checkbox" />
              <label for="chkShowModelMatrix"> 显示/隐藏 </label>
            </div>
          </td>
        </tr>
      </table>
    </div>

    <div class="infoview rightbottom">
      <table class="mars-table tb-border">
        <tr>
          <td class="nametd">名称</td>
          <td id="td_name"></td>
        </tr>
        <tr>
          <td class="nametd">TLE1</td>
          <td id="td_tle1"></td>
        </tr>
        <tr>
          <td class="nametd">TLE2</td>
          <td id="td_tle2"></td>
        </tr>
        <tr>
          <td class="nametd">时间</td>
          <td id="td_time"></td>
        </tr>

        <tr>
          <td class="nametd">经度</td>
          <td id="td_jd"></td>
        </tr>
        <tr>
          <td class="nametd">经度</td>
          <td id="td_wd"></td>
        </tr>
        <tr>
          <td class="nametd">高程</td>
          <td id="td_gd"></td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //卫星边线2点
        $("#model_angle1")
          .slider({ min: 1, max: 60, step: 0.01, value: 10 })
          .on("change", (e) => {
            if (e && e.value) {
              angle(e.value.newValue)
            }
          })

        //显示 坐标系参考轴
        $("#chkShowModelMatrix").change(function () {
          let val = $(this).is(":checked")
          chkShowModelMatrix(val) //显示关闭视锥体
        })

        $("#btnCenter").click(function () {
          locate()
        })

        //滑动条
        $("#model_pitch")
          .slider({ min: -180, max: 180, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              pitchChange(e.value.newValue)
            }
          })
        $("#model_roll")
          .slider({ min: -180, max: 180, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              rollChange(e.value.newValue)
            }
          })
      }

      //显示实时坐标和时间
      eventTarget.on("satelliteChange", (event) => {
        let angle1 = Number($("#model_angle1").val()) //设置在前，取值在后
        centerPoint(angle1)

        $("#td_time").html(event.weixinData.time)
        $("#td_name").html(event.weixinData.name)
        $("#td_tle1").html(event.weixinData.tle1)
        $("#td_tle2").html(event.weixinData.tle2)
        $("#td_jd").html(event.weixinData.td_jd)
        $("#td_wd").html(event.weixinData.td_wd)
        $("#td_gd").html(haoutil.str.formatLength(event.weixinData.td_gd))
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsGui, MarsCheckbox } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { Space } from "antd"
import type { GuiItem } from "@mars/components/MarsUI"
import { useEffect, useMemo, useState } from "react"
import "./index.less"

function UIComponent() {
  useEffect(() => {
    mapWork.centerPoint(10)
  })

  const options: GuiItem[] = [
    {
      type: "slider",
      field: "pitch",
      label: "前后侧摆:",
      step: 1,
      min: -180,
      max: 180,
      value: 0,
      extra: "当前值{pitch}",
      extraWidth: 90,
      change(pitch) {
        mapWork.pitchChange(pitch)
      }
    },

    {
      type: "slider",
      field: "roll",
      label: "左右侧摆:",
      step: 1,
      min: -180,
      max: 180,
      value: 0,
      extra: "当前值{roll}",
      extraWidth: 90,
      change(roll) {
        mapWork.rollChange(roll)
      }
    },

    {
      type: "slider",
      field: "angle1",
      label: "夹角:",
      step: 0.01,
      min: 1,
      max: 59,
      value: 10,
      extra: "当前值{angle1}",
      extraWidth: 90,
      change(angle) {
        mapWork.angle(angle)
      }
    }
  ]

  const [satelliteParams, setSatelliteParams] = useState({
    name: "",
    tle1: "",
    tle2: "",
    time: "",
    td_jd: 0,
    td_wd: 0,
    td_gd: "0公里"
  })

  useMemo(() => {
    mapWork.eventTarget.on("satelliteChange", function (event: any) {
      const nowData = event.weixinData
      setSatelliteParams({ ...nowData, td_gd: nowData.td_gd })
    })
  }, [])

  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <div className="f-mb">
          <Space>
            <span>视椎体状态:</span>
            <MarsCheckbox defaultChecked={false} onChange={(e) => mapWork.chkShowModelMatrix(e.target.checked)}>
              显示/隐藏
            </MarsCheckbox>
            <MarsButton onClick={() => mapWork.locate()}>定位至卫星</MarsButton>
          </Space>
        </div>

        <MarsGui options={options} formProps={{ labelCol: { span: 7 } }}></MarsGui>

        <table className="mars-table tb-border">
          <tbody>
            <tr>
              <td className="nametd">名称</td>
              <td id="td_name">{satelliteParams.name}</td>
            </tr>
            <tr>
              <td className="nametd">TLE1</td>
              <td id="td_tle1">{satelliteParams.tle1}</td>
            </tr>
            <tr>
              <td className="nametd">TLE2</td>
              <td id="td_tle2">{satelliteParams.tle2}</td>
            </tr>
            <tr>
              <td className="nametd">时间</td>
              <td id="td_time">{satelliteParams.time}</td>
            </tr>

            <tr>
              <td className="nametd">经度</td>
              <td id="td_jd">{satelliteParams.td_jd}</td>
            </tr>
            <tr>
              <td className="nametd">经度</td>
              <td id="td_wd">{satelliteParams.td_wd}</td>
            </tr>
            <tr>
              <td className="nametd">高程</td>
              <td id="td_gd">{satelliteParams.td_gd}</td>
            </tr>
          </tbody>
        </table>
      </MarsPannel>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="320">
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">视椎体状态:</span>
        <a-checkbox v-model:checked="formState.enabledShowHide" @change="chkShowModelMatrix">显示/隐藏</a-checkbox>

        <mars-button @click="locate">定位至卫星</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">前后侧摆:</span>
        <mars-slider @change="pitchChange" v-model:value="pitchValue" :min="-180" :max="180" :step="1" />当前值{{ pitchValue }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">左右侧摆:</span>
        <mars-slider @change="rollChange" v-model:value="rollValue" :min="-180" :max="180" :step="1" />当前值{{ rollValue }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;夹角:</span>
        <mars-slider @change="angle" v-model:value="angleValue" :min="1" :max="60" :step="0.01" />当前值{{ angleValue }}
      </a-space>
    </div>

    <table class="mars-table tb-border">
      <tr>
        <td class="nametd">名称</td>
        <td id="td_name">{{ formState.name }}</td>
      </tr>
      <tr>
        <td class="nametd">TLE1</td>
        <td id="td_tle1">{{ formState.tle1 }}</td>
      </tr>
      <tr>
        <td class="nametd">TLE2</td>
        <td id="td_tle2">{{ formState.tle2 }}</td>
      </tr>
      <tr>
        <td class="nametd">时间</td>
        <td id="td_time">{{ formState.time }}</td>
      </tr>

      <tr>
        <td class="nametd">经度</td>
        <td id="td_jd">{{ formState.td_jd }}</td>
      </tr>
      <tr>
        <td class="nametd">经度</td>
        <td id="td_wd">{{ formState.td_wd }}</td>
      </tr>
      <tr>
        <td class="nametd">高程</td>
        <td id="td_gd">{{ formState.td_gd }}</td>
      </tr>
    </table>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledShowHide: boolean // 参考轴系
  name: string
  tle1: string
  tle2: string
  time: string
  td_jd: number
  td_wd: number
  td_gd: number
}

// 角度
const angleValue = ref<number>(10)
const pitchValue = ref<number>(0) // 仰角
const rollValue = ref<number>(0) // 左右

const formState = reactive<FormState>({
  enabledShowHide: false,
  name: "",
  tle1: "",
  tle2: "",
  time: "",
  td_jd: 0,
  td_wd: 0,
  td_gd: 0
})

mapWork.eventTarget.on("satelliteChange", (event: any) => {
  mapWork.centerPoint(angleValue.value)
  formState.name = event.weixinData.name
  formState.tle1 = event.weixinData.tle1
  formState.tle2 = event.weixinData.tle2
  formState.time = event.weixinData.time
  formState.td_jd = event.weixinData.td_jd
  formState.td_wd = event.weixinData.td_wd
  formState.td_gd = event.weixinData.td_gd
})

// 俯仰角
const pitchChange = () => {
  mapWork.pitchChange(pitchValue.value)
}

// 左右角
const rollChange = () => {
  mapWork.rollChange(rollValue.value)
}

// 夹角
const angle = () => {
  mapWork.angle(angleValue.value)
}
// 定位至卫星
const locate = () => {
  mapWork.locate()
}

// 显示/隐藏
const chkShowModelMatrix = () => {
  mapWork.chkShowModelMatrix(formState.enabledShowHide)
}
</script>
<style scoped lang="less">
.inputNum {
  width: 70px !important;
}
th.column-money,
td.column-money {
  text-align: right !important;
}
.ant-slider {
  width: 110px;
}
.mars-table {
  width: 277px;
  border-collapse: collapse;
  border-spacing: 0;
}

.mars-table tr td {
  padding: 5px 10px;
  text-align: left;
}

.mars-table tr td:first-child {
  border-left: none;
}

.mars-table .nametd {
  padding: 5px 20px 5px 10px;
}
.tb-border {
  border: 1px solid #4db3ff70;
}

.tb-border tr td {
  border: 1px solid #4db3ff70;
}
</style>

```

