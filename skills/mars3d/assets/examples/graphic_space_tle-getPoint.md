# 成像范围计算

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/tle-getPoint`  
> **缩略图**: `graphic-space-tle-getPoint.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 7262 |
| `index.less` | 36 |
| `index.tsx` | 3736 |
| `index.vue` | 2809 |
| `map.js` | 8378 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    // 此处参数会覆盖config.json中的对应配置
    center: { lat: 6.148021, lng: 58.982029, alt: 42278441, heading: 220, pitch: -85 },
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
  graphicLayer.bindPopup(function (event) {
    const points = event.graphic.attr?.points
    if (!points) {
      return
    }
    // 单击轨迹连线上的点后，求该点对应的时间
    const positionDM = event.cartesian
    const val1 = points[0]
    const val2 = points[points.length - 1]

    const startTime = Cesium.JulianDate.toDate(val1.time)
    const endTime = Cesium.JulianDate.toDate(val2.time)

    const len1 = Math.abs(Cesium.Cartesian3.distance(positionDM, val1.position))
    const len2 = Math.abs(Cesium.Cartesian3.distance(positionDM, val2.position))

    const adds = (len1 / (len1 + len2)) * (endTime.getTime() - startTime.getTime()) // 求按距离比例的时间增加值
    const currentTime = new Date(startTime.getTime() + adds)

    const inthtml = "单击处时间：" + mars3d.Util.formatDate(currentTime, "yyyy-MM-dd HH:mm:ss")
    return inthtml
  })

  const weixin = new mars3d.graphic.Satellite({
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
      color: "#6ef500",
      show: true
    },
    path: {
      show: true,
      color: "#00ff00",
      opacity: 0.5,
      width: 1
    }
  })
  map.graphicLayer.addGraphic(weixin)

  setTimeout(() => {
    weixin.flyTo({
      radius: 900000, // 距离目标点的距离
      pitch: -60 // 相机方向
    })
  }, 1000)

  const now = Cesium.JulianDate.toDate(map.clock.currentTime)
  const startTime = mars3d.Util.formatDate(now, "yyyy-MM-dd HH:mm:ss")

  now.setMinutes(now.getMinutes() + 60)
  const endTime = mars3d.Util.formatDate(now, "yyyy-MM-dd HH:mm:ss")

  eventTarget.fire("loadStatellite", { startTime, endTime })
}

export function btnAdd(data) {
  const weixin = map.graphicLayer.getGraphicByAttr("GAOFEN 1", "name")
  const startTime = data.startTime
  const endTime = data.endTime
  const areaColor = data.areaColor
  const slideOpacity = data.slideOpacity
  const slideAngle = data.slideAngle

  addTimeShading(weixin, {
    startTime: startTime,
    endTime: endTime,
    color: areaColor,
    opacity: slideOpacity,
    angle: slideAngle
  })
}
export function btnRemoveAll() {
  graphicLayer.clear()
}

export function changeColorOpacity(data) {
  graphicLayer.eachGraphic(function (graphic) {
    graphic.setColorStyle({ color: data.areaColor, opacity: data.slideOpacity })
  })
}

export function changeAngle(val) {
  const weixin = map.graphicLayer.getGraphicByAttr("GAOFEN 1", "name")
  if (val) {
    weixin.angle1 = val
  }
}

export function changeGuidaoS(valS) {
  updateVisibleForFaceNouth(true, valS)
}

export function changeGuidaoJ(valJ) {
  updateVisibleForFaceNouth(false, valJ)
}

// options参数包含：startTime开始时间，endTime结束时间，angle张开角度，color颜色，opacity透明度
function addTimeShading(weixin, options) {
  graphicLayer.clear()

  const bt = new Date(options.startTime).getTime()
  const et = new Date(options.endTime).getTime()
  if (bt >= et) {
    globalMsg("开始时间需要小于结束时间。")
    return
  }

  const step = 2 * 60000

  const points = []
  const positions = []

  let temp_t = bt
  while (temp_t <= et) {
    const point = weixin.tle.getPoint(temp_t)
    if (!point) {
      break
    }

    const ground_pos = Cesium.Cartesian3.fromDegrees(point.lng, point.lat)
    positions.push(ground_pos)

    const time = Cesium.JulianDate.fromDate(new Date(temp_t))
    points.push({
      position: ground_pos,
      time: time,
      height: point.alt
    })

    temp_t += step
  }

  if (positions.length < 2) {
    globalMsg("没有该时间段内的轨迹数据。")
    return
  }

  let clr = Cesium.Color.fromCssColorString(options.color || "#ff0000").withAlpha(Number(options.opacity || 1.0))
  clr = Cesium.ColorGeometryInstanceAttribute.fromColor(clr)

  const geometryInstancesSG = [] // 升轨
  const geometryInstancesJG = [] // 降轨
  for (let i = 1; i < positions.length; i++) {
    const position1 = positions[i - 1]
    const position2 = positions[i]

    const height = points[i].height // 也可以取position2的高度
    const shadingWidth = height * Math.tan(Cesium.Math.toRadians(options.angle)) * 2 // 根据卫星角度求其带宽度

    const instance = new Cesium.GeometryInstance({
      geometry: new Cesium.CorridorGeometry({
        vertexFormat: Cesium.VertexFormat.POSITION_ONLY,
        positions: [position1, position2],
        width: shadingWidth,
        cornerType: Cesium.CornerType.MITERED // 指定转角处样式
      }),
      attributes: {
        color: clr
      }
    })
    // 重要：绑定相关属性
    instance.attr = {
      points: [points[i - 1], points[i]]
    }

    const hp = mars3d.PointUtil.getHeadingPitchRollForLine(position1, position2)

    if (hp.heading > 0) {
      geometryInstancesSG.push(instance)
    } else {
      geometryInstancesJG.push(instance)
    }
  }

  // 升轨
  if (geometryInstancesSG.length > 0) {
    const primitiveSG = new mars3d.graphic.BaseCombine({
      instances: geometryInstancesSG
    })
    primitiveSG.isFaceNouth = true
    graphicLayer.addGraphic(primitiveSG)
  }

  // 降轨
  if (geometryInstancesJG.length > 0) {
    const primitiveJG = new mars3d.graphic.BaseCombine({
      instances: geometryInstancesJG
    })
    primitiveJG.isFaceNouth = false
    graphicLayer.addGraphic(primitiveJG)
  }
}

// 升降轨类型筛选
function updateVisibleForFaceNouth(isFaceNouth, show) {
  graphicLayer.eachGraphic(function (graphic) {
    if (isFaceNouth && graphic.isFaceNouth) {
      graphic.show = show
    }
    if (!isFaceNouth && !graphic.isFaceNouth) {
      graphic.show = show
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
    <title>成像范围计算 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.minicolors,layer,font-awesome,jedate,bootstrap,bootstrap-checkbox,bootstrap-slider,admui-frame,haoutil,mars3d,mars3d-space"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .slider.slider-horizontal {
        width: 186px;
        height: 20px;
        margin-top: 5px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td class="nametd">卫星张角：</td>
          <td>
            <input id="txtAngle" />
          </td>
        </tr>
        <tr>
          <td class="nametd">开始时间：</td>
          <td>
            <input type="text" class="form-control" id="txtStartTime" placeholder="YYYY-MM-DD" />
          </td>
        </tr>

        <tr>
          <td class="nametd">结束时间：</td>
          <td>
            <input type="text" class="form-control" id="txtEndTime" placeholder="YYYY-MM-DD" />
          </td>
        </tr>

        <tr>
          <td class="nametd">区域颜色：</td>
          <td>
            <input type="text" id="txtColor" class="form-control" style="width: 100%" value="#ff0000" />
          </td>
        </tr>

        <tr>
          <td class="nametd">区域透明度:</td>
          <td>
            <input type="text" id="txtColor" class="form-control" style="width: 100%" value="#ff0000" />
          </td>
        </tr>
      </table>

      <form class="form-horizontal">
        <div class="form-group" style="text-align: center">
          <input id="btnAdd" type="button" class="btn btn-primary" value="计算成像区域" />
          <input id="btnRemoveAll" type="button" class="btn btn-danger" value="清除所有" />
        </div>

        <div class="form-group" style="text-align: center">
          <div class="col-xs-offset-3 col-sm-offset-3 col-xs-9 col-sm-9">
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkAngleS" class="styled" type="checkbox" checked />
              <label for="chkAngleS"> 升轨 </label>
            </div>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkAngleJ" class="styled" type="checkbox" checked />
              <label for="chkAngleJ"> 降轨 </label>
            </div>
          </div>
        </div>
      </form>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let formState = {
        slideAngle: 10,
        slideOpacity: 0.4,
        startTime: null,
        endTime: null,
        areaColor: "red",
        guidaoS: true,
        guidaoJ: true
      }

      function initUI(options) {
        //ui相关
        // eslint-disable-next-line no-undef
        jeDate("#txtStartTime", {
          theme: {
            bgcolor: "#135b91",
            pnColor: "#00CCFF"
          },
          format: "YYYY-MM-DD hh:mm:ss",
          zIndex: 20210825
        })
        // eslint-disable-next-line no-undef
        jeDate("#txtEndTime", {
          theme: {
            bgcolor: "#135b91",
            pnColor: "#00CCFF"
          },
          format: "YYYY-MM-DD hh:mm:ss",
          zIndex: 20210825
        })

        let now = Cesium.JulianDate.toDate(map.clock.currentTime)
        $("#txtStartTime").val(now.format("yyyy-MM-dd HH:mm:ss"))

        now.setMinutes(now.getMinutes() + 60)
        $("#txtEndTime").val(now.format("yyyy-MM-dd HH:mm:ss"))

        $("#txtColor").minicolors({
          position: "bottom left",
          control: "saturation",
          change: function (hex) {
            let opacity = Number($("#txtOpacity").val())
            formState.areaColor = hex
            changeColorOpacity(formState)
          }
        })

        map.on(mars3d.EventType.click, function (e) {
          $("#txtColor").minicolors("hide")
        })

        $("#txtOpacity")
          .slider({ min: 0.01, max: 1.0, step: 0.01, value: 0.4 })
          .on("change", (e) => {
            if (e && e.value) {
              formState.slideOpacity = e.value.newValue
              changeColorOpacity(formState)
            }
          })

        $("#txtAngle")
          .slider({ min: 1, max: 70, step: 1, value: 10 })
          .on("change", (e) => {
            if (e && e.value) {
              formState.slideAngle = e.value.newValue
              changeAngle(e.value.newValue)
            }
          })

        $("#chkAngleS").change(function () {
          let val = $(this).is(":checked")
          formState.guidaoS = val
          changeGuidaoS(val)
        })

        $("#chkAngleJ").change(function () {
          let val = $(this).is(":checked")
          formState.guidaoJ = val
          changeGuidaoJ(val)
        })

        $("#btnAdd").click(function () {
          btnAdd(formState)
          console.log(formState)
        })

        $("#btnRemoveAll").click(function () {
          btnRemoveAll()
        })
      }

      eventTarget.on("loadStatellite", (event) => {
        formState.startTime = event.startTime
        $("#txtStartTime").val(formState.startTime)
        formState.endTime = event.endTime
        $("#txtEndTime").val(formState.endTime)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsCheckbox, MarsColor, MarsDatePicker, MarsPannel, MarsSlider, MarsTable } from "@mars/components/MarsUI"
import { Space } from "antd"
import moment from "moment"
import dayjs, { Dayjs } from "dayjs"
import { useMemo, useState } from "react"
import * as mapWork from "./map.js"
import "./index.less"
let areaColor: any
let slideOpacity = 0.4
let slideAngle = 10
function UIComponent() {
  const [startTime, setStartTime] = useState(null) // 开始时间
  const [endTime, setEndTime] = useState(null) // 结束时间

  useMemo(() => {
    mapWork.eventTarget.on("loadStatellite", (event: any) => {
      setStartTime(event.startTime)
      setEndTime(event.endTime)
    })
  }, [])

  // 计算成像区域
  const computerRegion = () => {
    mapWork.btnAdd({
      startTime: startTime,
      endTime: endTime,
      areaColor: areaColor,
      slideOpacity: slideOpacity,
      slideAngle: slideAngle
    })
  }

  const onChangeStartTime = (time: any) => {
    setStartTime(time)
  }

  const onChangeEndTime = (time: any) => {
    setEndTime(time)
  }

  // 颜色改变
  const onChangeColor = (areaColor) => {
    mapWork.changeColorOpacity({
      areaColor: areaColor,
      slideOpacity: slideOpacity
    })
  }

  // 透明度改变
  const onChangeOpacity = (opacity: number) => {
    slideOpacity = opacity
    mapWork.changeColorOpacity({
      areaColor: areaColor,
      slideOpacity: slideOpacity
    })
  }

  // 张角改变
  const onChangeAngle = (angle: number) => {
    slideAngle = angle
    mapWork.changeAngle(angle)
  }

  return (
    <MarsPannel visible={true} top={10} right={10} height={300}>
      <div className="f-mb">
        <Space>
          <span>卫星张角:</span>
          <MarsSlider min={1} max={70} defaultValue={10} onChange={onChangeAngle}></MarsSlider>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>开始时间:</span>
          <MarsDatePicker
            value={startTime ? moment(startTime, "YYYY-MM-DD HH:mm:ss") : null}
            format="YYYY-MM-DD HH:mm:ss"
            onChange={onChangeStartTime}
          ></MarsDatePicker>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>结束时间:</span>
          <MarsDatePicker
            value={endTime ? moment(endTime, "YYYY-MM-DD HH:mm:ss") : null}
            format="YYYY-MM-DD HH:mm:ss"
            onChange={onChangeEndTime}
          ></MarsDatePicker>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>区域颜色:</span>
          <MarsColor value={"#FF1900"} onChange={onChangeColor}></MarsColor>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>区域透明度:</span>
          <MarsSlider min={0.01} max={1.0} step={0.01} defaultValue={0.4} onChange={onChangeOpacity}></MarsSlider>
        </Space>
      </div>

      <div className="f-tac f-mb">
        <Space>
          <MarsButton onClick={computerRegion}>计算成像区域</MarsButton>
          <MarsButton onClick={() => mapWork.btnRemoveAll()}>清除所有</MarsButton>
        </Space>
      </div>

      <div className="f-tac">
        <Space>
          <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.changeGuidaoS(e.target.checked)}>
            升轨
          </MarsCheckbox>
          <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.changeGuidaoJ(e.target.checked)}>
            降轨
          </MarsCheckbox>
        </Space>
      </div>
    </MarsPannel>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="300">
    <a-form>
      <a-form-item label="卫星张角:">
        <mars-slider @change="changeAngle" v-model:value="formState.slideAngle" :min="1" :max="70" :step="1" />
      </a-form-item>

      <a-form-item label="开始时间:">
        <mars-date-picker v-model:value="formState.startTime" format="YYYY-MM-DD HH:mm:ss"
          :show-time="{ defaultValue: dayjs('00:00:00', 'HH:mm:ss') }" />
      </a-form-item>
      <a-form-item label="结束时间:">
        <mars-date-picker v-model:value="formState.endTime" format="YYYY-MM-DD HH:mm:ss"
          :show-time="{ defaultValue: dayjs('00:00:00', 'HH:mm:ss') }" />
      </a-form-item>

      <a-form-item label="区域颜色:">
        <mars-color-picker @change="changeColorOpacity" v-model:value="formState.areaColor" />
      </a-form-item>

      <a-form-item label="区域透明度:">
        <mars-slider @change="changeColorOpacity" v-model:value="formState.slideOpacity" :min="0.01" :max="1.0"
          :step="0.01" />
      </a-form-item>

      <div class="f-mb f-tac">
        <a-space>
          <mars-button @click="btnAdd">计算成像区域</mars-button>
          <mars-button @click="btnRemoveAll">清除所有</mars-button>
        </a-space>
      </div>

      <div class="f-tac">
        <a-checkbox v-model:checked="formState.guidaoS" @change="changeGuidaoS">升轨</a-checkbox>
        <a-checkbox v-model:checked="formState.guidaoJ" @change="changeGuidaoJ">降轨</a-checkbox>
      </div>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue"
import dayjs, { Dayjs } from "dayjs"
import * as mapWork from "./map.js"

interface FormState {
  slideAngle: number
  slideOpacity: number
  startTime: Dayjs | null
  endTime: Dayjs | null
  areaColor: string
  guidaoS: boolean
  guidaoJ: boolean
}

const formState = reactive<FormState>({
  slideAngle: 10,
  slideOpacity: 0.4,
  startTime: null,
  endTime: null,
  areaColor: "red",
  guidaoS: true,
  guidaoJ: true
})

mapWork.eventTarget.on("loadStatellite", (event: any) => {
  formState.startTime = dayjs(event.startTime, "YYYY-MM-DD HH:mm:ss")
  formState.endTime = dayjs(event.endTime, "YYYY-MM-DD HH:mm:ss")
})

const changeAngle = () => {
  mapWork.changeAngle(formState.slideAngle)
}
// 升轨
const changeGuidaoS = () => {
  mapWork.changeGuidaoS(formState.guidaoS)
}
// 降轨
const changeGuidaoJ = () => {
  mapWork.changeGuidaoJ(formState.guidaoJ)
}
const changeColorOpacity = (e) => {
  mapWork.changeColorOpacity(formState)
}

const btnAdd = () => {
  mapWork.btnAdd(formState)
}
const btnRemoveAll = () => {
  mapWork.btnRemoveAll()
}
</script>

```

