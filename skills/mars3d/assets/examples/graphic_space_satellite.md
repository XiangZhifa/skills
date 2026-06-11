# Satellite 卫星综合对象

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/satellite`  
> **缩略图**: `graphic-space-satellite.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6917 |
| `index.tsx` | 3103 |
| `index.vue` | 5490 |
| `map.js` | 5462 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中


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
    timeline: true // 是否显示时间线控件
  }
}

let weixin

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map  map.toolbar.style.bottom = "55px"// 修改toolbar控件的样式

  // 指定时间
  // map.clock.currentTime = Cesium.JulianDate.fromDate(new Date('2020-11-27 10:48:28'))
  map.clock.shouldAnimate = true
  map.clock.multiplier = 1 // 速度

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
      minimumPixelSize: 90,
      autoHeading: true,
      show: true
    },
    label: {
      color: "#ffffff",
      opacity: 1,
      font_family: "楷体",
      font_size: 30,
      outline: true,
      outlineColor: "#000000",
      outlineWidth: 3,
      background: true,
      backgroundColor: "#000000",
      backgroundOpacity: 0.5,
      font_weight: "normal",
      font_style: "normal",
      pixelOffsetX: 0,
      pixelOffsetY: -20,
      scaleByDistance: true,
      scaleByDistance_far: 10000000,
      scaleByDistance_farValue: 0.4,
      scaleByDistance_near: 100000,
      scaleByDistance_nearValue: 1,
      show: true
    },
    cone: {
      sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
      angle1: 10,
      angle2: 5,
      color: "rgba(0,255,255,0.5)",
      reverse: false,
      show: true
    },
    path: {
      show: true,
      color: "#00ff00",
      opacity: 0.5,
      width: 1
    },
    fixedFrameTransform: Cesium.Transforms.localFrameToFixedFrameGenerator("east", "south"),
    attr: { name: "高分1号" }
  })
  graphicLayer.addGraphic(weixin)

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

// 定位至卫星
export function locate() {
  weixin.flyTo()
}

// 参考轴系显示与隐藏
export function chkShowModelMatrix(val) {
  weixin.debugAxis = val
}
// 凝视目标
export function selPoint() {
  if (weixin.lookAt) {
    weixin.lookAt = null
  } else {
    map.graphicLayer.startDraw({
      type: "point",
      style: {
        pixelSize: 12,
        color: "#ffff00"
      },
      success: function (graphic) {
        const position = graphic.positionShow
        map.graphicLayer.clear()

        weixin.lookAt = position
      }
    })
  }
}

// 类型选择
export function chkSensorType(value) {
  if (value === "1") {
    weixin.setOptions({
      cone: {
        sensorType: mars3d.graphic.SatelliteSensor.Type.Conic
      }
    })
  } else {
    weixin.setOptions({
      cone: {
        sensorType: mars3d.graphic.SatelliteSensor.Type.Rect
      }
    })
  }
}

// 俯仰角
export function pitchChange(value) {
  weixin.pitch = value
}

// 左右角
export function rollChange(value) {
  weixin.roll = value
}

// 夹角1
export function angle1(value) {
  weixin.angle1 = value
}

// 夹角2
export function angle2(value) {
  weixin.angle2 = value
}

```


## index.html

```html
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
  <meta name="author" content="火星科技 http://mars3d.cn " />
  <meta name="apple-touch-fullscreen" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black" />
  <meta name="format-detection" content="telephone=no" />
  <meta name="x5-fullscreen" content="true" />
  <meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />
  <!-- 标题及搜索关键字 -->
  <meta name="keywords" content="火星科技,cesium,3D,GIS,marsgis,三维,地球,地图,开发,框架,系统,示例,资料,模型,离线,外包,合肥,安徽,中国" />
  <meta name="description"
    content="火星科技 合肥火星 合肥火星科技 合肥火星科技有限公司 leaflet leaflet框架 leaflet开发 cesium cesium开发 cesium框架 三维 地球 模型  gis marsgis 地图离线 地图开发 地图框架 地图外包 框架 开发 外包  地图离线 二维地图 三维地图 全景漫游 地理信息系统 云GIS 三维GIS GIS平台 WebGIS" />

  <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
  <title>Satellite TLE实时展示 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d,mars3d-space"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <!-- 面板 -->
  <div class="infoview">
    <input id="btnCenter" type="button" class="btn btn-primary" value="定位至卫星" />
    <input id="btnSelPoint" type="button" class="btn btn-primary" value="凝视目标" />
    <table class="mars-table">
      <tr>
        <td class="nametd">类型</td>
        <td>
          <div class="radio radio-info radio-inline">
            <input type="radio" id="sensorType1" name="sensorType" value="1" />
            <label for="sensorType1">圆锥体</label>
          </div>
          <div class="radio radio-info radio-inline">
            <input type="radio" id="sensorType2" name="sensorType" value="2" checked="checked" />
            <label for="sensorType2">四棱锥体</label>
          </div>
        </td>
      </tr>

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
        <td class="nametd">夹角1</td>
        <td>
          <input id="model_angle1" />
        </td>
      </tr>
      <tr id="tr_angle2">
        <td class="nametd">夹角2</td>
        <td>
          <input id="model_angle2" />
        </td>
      </tr>
      <tr>
        <td class="nametd">参考系轴</td>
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
    let enabledSee = false
    function initUI(options) {
      //显示 坐标系参考轴
      $("#chkShowModelMatrix").change(function () {
        let val = $(this).is(":checked")
        chkShowModelMatrix(val)
      })

      $("#btnCenter").click(function () {
        locate()
      })
      $("#btnSelPoint").click(function () {
        selPoint()
        if (enabledSee == false) {
          $("#btnSelPoint").val("取消凝视目标")
        } else {
          $("#btnSelPoint").val("凝视目标")
        }
        enabledSee = !enabledSee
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
      $("#model_angle1")
        .slider({ min: 1, max: 89, step: 0.01, value: 30 })
        .on("change", (e) => {
          if (e && e.value) {
            angle1(e.value.newValue)
          }
        })
      $("#model_angle2")
        .slider({ min: 1, max: 89, step: 0.01, value: 20 })
        .on("change", (e) => {
          if (e && e.value) {
            angle2(e.value.newValue)
          }
        })

      $("input[type=radio][name=sensorType]").change(function () {
        chkSensorType(this.value)
        if (this.value === "1") {
          $("#tr_angle2").hide()
        } else {
          $("#tr_angle2").show()
        }
      })
    }

    //显示实时坐标和时间
    eventTarget.on("satelliteChange", (event) => {
      let angle1 = Number($("#model_angle1").val()) //设置在前，取值在后
      // centerPoint(angle1)

      $("#td_time").html(event.weixinData.time)
      $("#td_name").html(event.weixinData.name)
      $("#td_tle1").html(event.weixinData.tle1)
      $("#td_tle2").html(event.weixinData.tle2)
      $("#td_jd").html(event.weixinData.td_jd)
      $("#td_wd").html(event.weixinData.td_wd)
      $("#td_gd").html(event.weixinData.td_gd)
    })
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { SateliteMessage } from "@mars/components/MarsSample/SateliteMessage/index"
import { MarsPannel, MarsButton, MarsGui, MarsCheckbox } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { Space } from "antd"
import type { GuiItem } from "@mars/components/MarsUI"
import { useState } from "react"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "radio",
      field: "type",
      label: "类型:",
      value: "2",
      options: [
        {
          label: "圆锥体",
          value: "1"
        },
        {
          label: "四棱锥体",
          value: "2"
        }
      ],
      change(sensorType) {
        mapWork.chkSensorType(sensorType)
      }
    },
    {
      type: "slider",
      field: "pitch",
      label: "前后侧摆:",
      step: 1,
      min: -180,
      max: 180,
      value: 0,
      extra: "值{pitch}",
      extraWidth: 60,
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
      extra: "值{roll}",
      extraWidth: 60,
      change(roll) {
        mapWork.rollChange(roll)
      }
    },
    {
      type: "slider",
      field: "angle1",
      label: "夹角1:",
      step: 0.001,
      min: 0,
      max: 89,
      value: 30,
      extra: "值{angle1}",
      extraWidth: 60,
      change(angle1) {
        mapWork.angle1(angle1)
      }
    },
    {
      type: "slider",
      field: "angle2",
      label: "夹角2:",
      step: 0.001,
      min: 0,
      max: 89,
      value: 20,
      extra: "值{angle2}",
      extraWidth: 60,
      show(data) {
        return data.type !== "1"
      },
      change(angle2) {
        mapWork.angle2(angle2)
      }
    }
  ]

  const [viewType, setViewType] = useState(false)

  const selPoint = (texShow: boolean) => {
    setViewType(!texShow)
    if (!texShow) {
      mapWork.selPoint()
    }
    mapWork.selPoint()
  }

  return (
    <>
      <MarsPannel visible={true} top={10} right={10} width={290}>
        <div className="f-mb">
          <Space>
            <span className="mars-pannel-item-label">视椎体状态:</span>
            <MarsButton onClick={() => mapWork.locate()}>定位至卫星</MarsButton>
            <MarsButton onClick={() => selPoint(viewType)}> {viewType ? "取消凝视" : "凝视"} </MarsButton>
          </Space>
        </div>
        <MarsGui options={options} formProps={{ labelCol: { span: 7 } }}></MarsGui>

        <div className="f-mb">
          <span className="mars-pannel-item-label">参考系轴:</span>
          <Space>
            <MarsCheckbox defaultChecked={false} onChange={(e) => mapWork.chkShowModelMatrix(e.target.checked)}>
              显示/隐藏
            </MarsCheckbox>
          </Space>
        </div>
      </MarsPannel>
      <SateliteMessage />
    </>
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
        <span class="mars-pannel-item-label">视椎体状态:</span>
        <mars-button @click="locate">定位至卫星</mars-button>
        <mars-button @click="selPoint(formState.enabledSee)">{{ formState.enabledSee ? "取消凝视" : "凝视" }}</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">类型:</span>
        <a-radio-group v-model:value="value" name="radioGroup" @change="chkSensorType">
          <a-radio value="1">圆锥体</a-radio>
          <a-radio value="2">四棱锥体</a-radio>
        </a-radio-group>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">前后侧摆:</span>
        <mars-slider @change="pitchChange" v-model:value="pitchValue" :min="-180" :max="180" :step="1" />值{{ pitchValue }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">左右侧摆:</span>
        <mars-slider @change="rollChange" v-model:value="rollValue" :min="-180" :max="180" :step="1" />值{{ rollValue }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">夹角1:</span>
        <mars-slider @change="angle1" v-model:value="angleValue1" :min="1" :max="89" :step="0.01" />值{{ angleValue1 }}
      </a-space>
    </div>

    <div class="f-mb" v-if="value === '2'">
      <a-space>
        <span class="mars-pannel-item-label">夹角2:</span>
        <mars-slider @change="angle2" v-model:value="angleValue2" :min="1" :max="89" :step="0.01" />值{{ angleValue2 }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">参考系轴:</span>
        <a-checkbox v-model:checked="formState.enabledShowMatrix" @change="chkShowModelMatrix">显示/隐藏</a-checkbox>
      </a-space>
    </div>
  </mars-dialog>

  <mars-dialog :visible="true" right="10" bottom="60px">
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
import { onMounted, reactive, ref } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledShowMatrix: boolean // 参考轴系
  enabledSee: boolean
  name: string
  tle1: string
  tle2: string
  time: string
  td_jd: number
  td_wd: number
  td_gd: string
}

const value = ref<string>("2")
const angleValue1 = ref<number>(30)
const angleValue2 = ref<number>(20)
const pitchValue = ref<number>(0) // 仰角
const rollValue = ref<number>(0) // 左右

const formState: UnwrapRef<FormState> = reactive({
  enabledShowMatrix: false,
  enabledSee: false,
  name: "",
  tle1: "",
  tle2: "",
  time: "",
  td_jd: 0,
  td_wd: 0,
  td_gd: "0米"
})

mapWork.eventTarget.on("satelliteChange", function (event: any) {
  const nowData = event.weixinData
  formState.name = nowData.name
  formState.tle1 = nowData.tle1
  formState.tle2 = nowData.tle2
  formState.time = nowData.time
  formState.td_jd = nowData.td_jd
  formState.td_wd = nowData.td_wd
  formState.td_gd = nowData.td_gd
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
const angle1 = () => {
  mapWork.angle1(angleValue1.value)
}

const angle2 = () => {
  mapWork.angle2(angleValue2.value)
}

// 定位至卫星
const locate = () => {
  mapWork.locate()
}

// 凝视目标
const selPoint = (texShow: boolean) => {
  formState.enabledSee = !texShow
  if (!texShow) {
    mapWork.selPoint()
  }
  mapWork.selPoint()
}

// 参考轴系显示与隐藏
const chkShowModelMatrix = () => {
  mapWork.chkShowModelMatrix(formState.enabledShowMatrix)
}

// 类型选择
const chkSensorType = () => {
  mapWork.chkSensorType(value.value)
}
</script>
<style scoped lang="less">
th.column-money,
td.column-money {
  text-align: right !important;
}
.ant-slider {
  width: 110px;
}
.mars-table {
  width: 270px;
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

