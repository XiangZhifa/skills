# 多卫星视锥体案例

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/satelliteSensor-multi`  
> **缩略图**: `graphic-space-satelliteSensor-multi.jpg`  
> **状态**: 🔒 隐藏示例  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |
| hidden | 🔒 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 11032 |
| `index.less` | 140 |
| `index.tsx` | 4360 |
| `index.vue` | 6594 |
| `map.js` | 6852 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let graphicLayer

let satelliteSensor
let satelliteSensor2
let modelGraphic

const reverse = true // z轴方向，true朝向空中，false朝向地心
const converter = Cesium.Transforms.eastNorthUpToFixedFrame
// let converter = Cesium.Transforms.localFrameToFixedFrameGenerator('east', 'south')

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 0.072832, lng: 151.409367, alt: 29330818, heading: 10, pitch: -90 },
    globe: { enableLighting: true }
  },
  cameraController: {
    maximumZoomDistance: 9000000000,
    constrainedAxis: false // 解除在南北极区域鼠标操作限制
  },
  layers: [
    {
      name: "夜晚图片",
      icon: "img/basemaps/blackMarble.png",
      type: "image",
      url: "//data.mars3d.cn/file/img/world/night2.jpg",
      dayAlpha: 0.1,
      nightAlpha: 1.0,
      brightness: 3.5,
      show: true
    }
  ]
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

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 初始化创建一个卫星视锥体

export function addModelGraphic(sensorParams) {
  const position = Cesium.Cartesian3.fromDegrees(sensorParams.model_x, sensorParams.model_y, sensorParams.model_z)

  // 加个模型
  modelGraphic = new mars3d.graphic.ModelEntity({
    name: "卫星模型",
    position: position,
    style: {
      url: "//data.mars3d.cn/gltf/mars/weixin.gltf",
      scale: 1,
      minimumPixelSize: 150,
      heading: sensorParams.headingValue,
      pitch: sensorParams.pitchValue,
      roll: sensorParams.rollValue
    }
  })
  graphicLayer.addGraphic(modelGraphic)

  // 打开3个轴进行显示对比
  modelGraphic.debugAxis = true
  // 视锥体
  satelliteSensor = new mars3d.graphic.SatelliteSensor({
    position: position,
    style: {
      sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
      angle1: sensorParams.angleValue1,
      angle2: sensorParams.angleValue2,
      heading: sensorParams.headingValue,
      pitch: sensorParams.pitchValue,
      roll: sensorParams.rollValue,
      color: "rgba(0,255,255,0.7)"
    },
    fixedFrameTransform: converter,
    reverse: reverse
  })
  graphicLayer.addGraphic(satelliteSensor)

  // 视锥体
  satelliteSensor2 = new mars3d.graphic.SatelliteSensor({
    position: position,
    style: {
      angle1: sensorParams.angleValue1,
      angle2: sensorParams.angleValue2,
      sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
      heading: sensorParams.headingValue,
      pitch: -sensorParams.pitchValue,
      roll: sensorParams.rollValue,
      color: "rgba(255,255,0,0.7)"
    },
    fixedFrameTransform: converter,
    reverse: reverse
  })
  graphicLayer.addGraphic(satelliteSensor2)
}

/**
 *
 * @export
 * @param {*} x 经度
 * @param {*} y 纬度
 * @param {*} z 高度
 * @returns {void}
 */
export function updatePosition(x, y, z) {
  const position = Cesium.Cartesian3.fromDegrees(x, y, z)
  modelGraphic.position = position
  satelliteSensor.position = position
  satelliteSensor2.position = position
}

export function locate() {
  map.flyToGraphic(modelGraphic, { radius: modelGraphic.height * 2 })
}

// 方向角改变
export function headingChange(value) {
  modelGraphic.heading = value
  satelliteSensor.heading = value
  satelliteSensor2.heading = satelliteSensor.heading
}

// 俯仰角
export function pitchChange(value) {
  modelGraphic.pitch = value
  satelliteSensor.pitch = value
  satelliteSensor2.pitch = -satelliteSensor.pitch
}
// 左右角

export function rollChange(value) {
  modelGraphic.roll = value
  satelliteSensor.roll = value
  satelliteSensor2.roll = satelliteSensor.roll
}

// 夹角1
export function angle1(value) {
  satelliteSensor.angle1 = value
  satelliteSensor2.angle1 = value
}

// 夹角2
export function angle2(value) {
  satelliteSensor.angle2 = value
  satelliteSensor2.angle2 = value
}

// 参考轴系显示与隐藏
export function chkShowModelMatrix(val) {
  modelGraphic.debugAxis = val
}

// 视椎体状态
export function sensorShowHide(val) {
  satelliteSensor.show = val
  satelliteSensor2.show = val
}
// 是否与地球相交
export function chkUnderground(val) {
  satelliteSensor.rayEllipsoid = val
  satelliteSensor2.rayEllipsoid = val
}

// 类型选择
export function chkSensorType(value) {
  let sensorType
  if (value === "1") {
    sensorType = mars3d.graphic.SatelliteSensor.Type.Conic
  } else {
    sensorType = mars3d.graphic.SatelliteSensor.Type.Rect
  }
  satelliteSensor.sensorType = sensorType
  satelliteSensor2.sensorType = sensorType
}

export function lengthChange(value) {
  modelGraphic.debugAxisLength = value * 1000
}

export function clearAll() {
  map.graphicLayer.clear()
}

// 获取边界值
export function getRegion() {
  map.graphicLayer.clear()

  const coords = satelliteSensor.getAreaCoords() // 导出成像区边界坐标
  if (!coords || coords.length === 0) {
    globalMsg("当前与地球无成像区边")
    return
  }
  // 显示边界点，测试
  map.graphicLayer.clear()

  coords.forEach((position) => {
    const graphic = new mars3d.graphic.PointPrimitive({
      position: position,
      style: {
        color: "#ff0000",
        pixelSize: 8,
        outline: true,
        outlineColor: "#ffffff",
        outlineWidth: 2,
        clampToGround: true
      }
    })
    map.graphicLayer.addGraphic(graphic)
  })
}

export function getCenter() {
  map.graphicLayer.clear()

  const groundPosition = satelliteSensor.groundPosition
  if (!groundPosition) {
    globalMsg("当前与地球无交点")
    return
  }

  const graphic = new mars3d.graphic.PointPrimitive({
    position: groundPosition,
    style: {
      color: "#ff0000",
      pixelSize: 8,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2,
      clampToGround: true
    }
  })
  map.graphicLayer.addGraphic(graphic)

  const point = mars3d.LngLatPoint.fromCartesian(groundPosition)
  globalMsg(point.toString())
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
    <title>卫星侦察视锥体 示例 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
      <input type="button" class="btn btn-primary" value="定位至卫星" onclick="locate()" />
      <table class="mars-table">
        <tr>
          <td>位置</td>
          <td colspan="2">
            经度
            <input id="model_x" type="number" step="0.000001" value="117.169969" style="width: 90px" />
            纬度
            <input id="model_y" type="number" step="0.000001" value="31.840886" style="width: 90px" />
            高度
            <input id="model_z" type="number" step="0.1" value="5000000" style="width: 90px" />
          </td>
        </tr>

        <tr>
          <td class="nametd">轨迹方向（heading）</td>
          <td>
            <input id="model_heading" title="方向heading" />
          </td>
          <td>
            <input id="model_heading_2" readonly="readonly" type="number" min="0" max="360" step="0.001" value="0" title="方向heading" />
          </td>
        </tr>
        <tr>
          <td class="nametd">前后侧摆（pitch）</td>
          <td>
            <input id="model_pitch" title="前后侧摆pitch" />
          </td>
          <td>
            <input id="model_pitch_2" readonly="readonly" type="number" min="-180" max="180" step="0.001" value="9" title="前后侧摆pitch" />
          </td>
        </tr>
        <tr>
          <td class="nametd">左右侧摆（roll）</td>
          <td>
            <input id="model_roll" title="左右侧摆roll" />
          </td>
          <td>
            <input id="model_roll_2" readonly="readonly" type="number" min="-180" max="180" step="0.001" value="0" title="左右侧摆roll" />
          </td>
        </tr>

        <tr>
          <td class="nametd">参考系轴</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowModelMatrix" class="styled" type="checkbox" checked />
              <label for="chkShowModelMatrix"> 显示/隐藏 </label>
            </div>
          </td>
          <td><input id="modelMatrixLength" type="number" min="1" max="10000" step="1" value="30" />(轴长度)</td>
        </tr>

        <tr>
          <td class="nametd">视锥体状态</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowCone" class="styled" type="checkbox" checked />
              <label for="chkShowCone"> 显示/隐藏 </label>
            </div>
          </td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline coneEntityAttr">
              <input id="chkUnderground" class="styled" type="checkbox" />
              <label for="chkUnderground"> 求交地球 </label>
            </div>
          </td>
        </tr>
        <tr class="coneEntityAttr">
          <td class="nametd">类型</td>
          <td colspan="2">
            <div class="radio radio-info radio-inline">
              <input type="radio" id="shadingMaterials1" name="shadingMaterials" value="1" />
              <label for="shadingMaterials1">圆锥体</label>
            </div>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="shadingMaterials2" name="shadingMaterials" value="2" checked="checked" />
              <label for="shadingMaterials2">四棱锥体</label>
            </div>
          </td>
        </tr>
        <tr class="coneEntityAttr">
          <td class="nametd">夹角1(半场角)</td>
          <td>
            <input id="model_angle1" />
          </td>
          <td>
            <input id="model_angle1_2" readonly="readonly" type="number" min="0" max="89" step="0.001" value="9" />
          </td>
        </tr>
        <tr id="tr_angle2" class="coneEntityAttr">
          <td class="nametd">夹角2(半场角)</td>
          <td>
            <input id="model_angle2" />
          </td>
          <td>
            <input id="model_angle2_2" readonly="readonly" type="number" min="0" max="89" step="0.001" value="9" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式
      let sensorParams = {
        enabledShowHide: true,
        enabledIntersect: false,
        enabledShowMatrix: true,

        model_x: 117.169969, // 经度
        model_y: 31.840886, // 纬度
        model_z: 9980000, // 高度
        matrixLength: 30,
        // 角度
        angleValue1: 5, // 夹角1
        angleValue2: 10, // 夹角2
        headingValue: 0, // 轨迹方向
        pitchValue: 9, //  前后侧摆
        rollValue: 0 // 左右侧摆
      }
      function initUI(options) {
        addModelGraphic(sensorParams)

        //滑动条需要先设置，后才能取值
        $("#model_heading")
          .slider({ min: 0, max: 360, step: 1, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_heading_2").val(e.value.newValue)
              headingChange(e.value.newValue)
            }
          })
        $("#model_heading_2").change(function () {
          let value = Number($(this).val())
          $("#model_heading").slider("setValue", value)
          headingChange(value)
        })

        $("#model_pitch")
          .slider({ min: -180, max: 180, step: 1, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_pitch_2").val(e.value.newValue)
              pitchChange(e.value.newValue)
            }
          })
        $("#model_pitch_2").change(function () {
          let value = Number($(this).val())
          $("#model_pitch").slider("setValue", value)
          pitchChange(value)
        })

        $("#model_roll")
          .slider({ min: -180, max: 180, step: 1, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_roll_2").val(e.value.newValue)
              rollChange(e.value.newValue)
            }
          })
        $("#model_roll_2").change(function () {
          let value = Number($(this).val())
          $("#model_roll").slider("setValue", value)
          rollChange(value)
        })

        $("#model_angle1")
          .slider({ min: 0, max: 89, step: 0.001, value: 5 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_angle1_2").val(e.value.newValue)
              angle1(e.value.newValue)
            }
          })
        $("#model_angle1_2").change(function () {
          let value = Number($(this).val())
          $("#model_angle1").slider("setValue", value)
          angle1(value)
        })

        $("#model_angle2")
          .slider({ min: 0, max: 89, step: 0.001, value: 10 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_angle2_2").val(e.value.newValue)
              angle2(e.value.newValue)
            }
          })
        $("#model_angle2_2").change(function () {
          let value = Number($(this).val())
          $("#model_angle2").slider("setValue", value)
          angle2(value)
        })

        $("#chkShowModelMatrix").change(function () {
          let val = $(this).is(":checked")
          chkShowModelMatrix(val)
        })
        $("#modelMatrixLength").change(function () {
          let value = Number($(this).val())
          lengthChange(value)
        })

        $("#chkShowCone").change(function () {
          let val = $(this).is(":checked")

          if (val) {
            $(".coneEntityAttr").show()
          } else {
            $(".coneEntityAttr").hide()
          }
        })

        $("#chkUnderground").click(function () {
          let val = $(this).is(":checked")
          chkUnderground(val)
        })

        $("#model_x").change(function () {
          updatePoi()
        })

        $("#model_y").change(function () {
          updatePoi()
        })

        $("#model_z").change(function () {
          updatePoi()
        })

        $("input[type=radio][name=shadingMaterials]").change(function () {
          chkSensorType(this.value)
          if (this.value === "1") {
            $("#tr_angle2").hide()
          } else {
            $("#tr_angle2").show()
          }
        })

        $("#btnGetRegion").click(function () {
          getCenter()
        })
        $("#btnRemoveAll").click(function () {
          clearAll()
        })

        $("#btnGetCenter").click(function () {
          getCenter()
        })
      }

      function updatePoi() {
        let x = Number($("#model_x").val())
        let y = Number($("#model_y").val())
        let z = Number($("#model_z").val())
        updatePosition(x, y, z)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsCheckbox, MarsGui, MarsPannel } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useEffect } from "react"
import "./index.less"

const sensorParams = {
  model_x: 117.169969, // 经度
  model_y: 31.840886, // 纬度
  model_z: 9980000, // 高度
  matrixLength: 30,
  // 角度
  angleValue1: 5, // 夹角1
  angleValue2: 10, // 夹角2
  headingValue: 0, // 轨迹方向
  pitchValue: 9, //  前后侧摆
  rollValue: 0 // 左右侧摆
}

function UIComponent() {
  useEffect(() => {
    mapWork.addModelGraphic(sensorParams)
  }, [])

  const options: GuiItem[] = [
    {
      type: "number",
      field: "lng",
      label: "经  度:",
      value: 117.169969,
      change(lng, data) {
        mapWork.updatePosition(lng, data.lat, data.alt)
      }
    },
    {
      type: "number",
      field: "lat",
      label: "纬  度:",
      value: 31.840886,
      change(lat, data) {
        mapWork.updatePosition(data.lng, lat, data.alt)
      }
    },
    {
      type: "number",
      field: "alt",
      label: "高  度:",
      value: 9980000,
      change(alt, data) {
        mapWork.updatePosition(data.lng, data.lat, alt)
      }
    },
    {
      type: "slider",
      field: "heading",
      label: "轨迹方向:",
      step: 1,
      min: 0,
      max: 360,
      value: 0,
      change(heading) {
        mapWork.headingChange(heading)
      }
    },
    {
      type: "slider",
      field: "pitch",
      label: "前后侧摆:",
      step: 1,
      min: -180,
      max: 180,
      value: 9,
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
      change(roll) {
        mapWork.rollChange(roll)
      }
    }
  ]

  const options1: GuiItem[] = [
    {
      type: "slider",
      field: "matrixLength",
      label: "轴长度:",
      step: 1,
      min: 1,
      max: 10000,
      value: 30,
      change(matrixLength) {
        mapWork.lengthChange(matrixLength)
      }
    },

    {
      type: "radio",
      field: "type",
      label: "类 型:",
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
      field: "angle1",
      label: "夹角1:",
      step: 0.001,
      min: 0,
      max: 89,
      value: 5,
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
      value: 10,
      show(data) {
        return data.type !== "1"
      },
      change(angle2) {
        mapWork.angle1(angle2)
      }
    }
  ]

  return (
    <MarsPannel visible={true} right={10} top={10}>
      <div className="f-mb">
        <Space>
          <span className="mars-pannel-item-label">视椎体:</span>
          <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.sensorShowHide(e.target.checked)}>
            显示/隐藏
          </MarsCheckbox>
          <MarsButton onClick={() => mapWork.locate()}>定位至卫星</MarsButton>
        </Space>
      </div>
      <MarsGui options={options} formProps={{ labelCol: { span: 7 } }}></MarsGui>

      <div className="f-mb">
        <span className="mars-pannel-item-label">参考系轴:</span>
        <Space>
          <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.chkShowModelMatrix(e.target.checked)}>
            显示/隐藏
          </MarsCheckbox>
          <MarsCheckbox defaultChecked={false} onChange={(e) => mapWork.chkUnderground(e.target.checked)}>
            求交地球
          </MarsCheckbox>
        </Space>
      </div>
      <MarsGui options={options1} formProps={{ labelCol: { span: 7 } }}></MarsGui>
    </MarsPannel>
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
        <span>视椎体状态:</span>
        <a-checkbox v-model:checked="sensorParams.enabledShowHide" @change="sensorShowHide">显示/隐藏</a-checkbox>
        <mars-button @click="locate">定位至卫星</mars-button>
      </a-space>
    </div>

    <!-- <div class="f-mb">
      <a-space>
        <span>位置:</span>
        经度 <mars-input-number @change="xChange" v-model:value="model_x"></mars-input-number> 纬度<mars-input-number
          @change="yChange"
          v-model:value="model_y"
          class="inputNum"
        ></mars-input-number>
        高度<mars-input-number @change="zChange" v-model:value="model_z"></mars-input-number>
      </a-space>
    </div> -->

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">经度:</span>
        <mars-input-number @change="positionChange" v-model:value="sensorParams.model_x" class="inputNum"></mars-input-number>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">经度:</span>
        <mars-input-number @change="positionChange" v-model:value="sensorParams.model_y" class="inputNum"></mars-input-number>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">高度:</span>
        <mars-input-number @change="positionChange" v-model:value="sensorParams.model_z" class="inputNum"></mars-input-number
      ></a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>轨迹方向:</span>
        <mars-slider @change="headingChange" v-model:value="sensorParams.headingValue" :min="0" :max="360" :step="1" />当前值{{
          sensorParams.headingValue
        }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>前后侧摆:</span>
        <mars-slider @change="pitchChange" v-model:value="sensorParams.pitchValue" :min="-180" :max="180" :step="1" />当前值{{
          sensorParams.pitchValue
        }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>左右侧摆:</span>
        <mars-slider @change="rollChange" v-model:value="sensorParams.rollValue" :min="-180" :max="180" :step="1" />当前值{{ sensorParams.rollValue }}
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span>参考系轴:</span>
        <a-checkbox v-model:checked="sensorParams.enabledShowMatrix" @change="chkShowModelMatrix">显示/隐藏</a-checkbox>
        <a-checkbox v-show="sensorParams.enabledShowHide" v-model:checked="sensorParams.enabledIntersect" @change="chkUnderground"
          >求交地球</a-checkbox
        >
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>轴长度:</span>
        <mars-slider @change="lengthChange" v-model:value="sensorParams.matrixLength" :min="1" :max="10000" :step="1" />当前值{{
          sensorParams.matrixLength
        }}
      </a-space>
    </div>

    <div class="showHide" v-show="sensorParams.enabledShowHide">
      <div class="f-mb">
        <a-space>
          <span>类型:</span>
          <a-radio-group v-model:value="sensorType" name="radioGroup" @change="chkSensorType">
            <a-radio value="1">圆锥体</a-radio>
            <a-radio value="2">四棱锥体</a-radio>
          </a-radio-group>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span>夹角1:</span>
          <mars-slider @change="angle1" v-model:value="sensorParams.angleValue1" :min="0" :max="89" :step="0.001" />当前值{{
            sensorParams.angleValue1
          }}
        </a-space>
      </div>

      <div v-if="sensorType === '2'">
        <a-space>
          <span>夹角2:</span>
          <mars-slider @change="angle2" v-model:value="sensorParams.angleValue2" :min="0" :max="89" :step="0.001" />当前值{{
            sensorParams.angleValue2
          }}
        </a-space>
      </div>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from "vue"
import * as mapWork from "./map.js"

const sensorType = ref<string>("2")

interface SatelliteSensor {
  enabledShowHide: boolean
  enabledIntersect: boolean
  enabledShowMatrix: boolean // 参考轴系

  model_x: number
  model_y: number
  model_z: number
  matrixLength: number
  angleValue1: number // 角度
  angleValue2: number
  headingValue: number // 方向
  pitchValue: number // 仰角s
  rollValue: number // 左右
}

const sensorParams = reactive<SatelliteSensor>({
  enabledShowHide: true,
  enabledIntersect: false,
  enabledShowMatrix: true,

  model_x: 117.169969, // 经度
  model_y: 31.840886, // 纬度
  model_z: 9980000, // 高度
  matrixLength: 30,
  // 角度
  angleValue1: 5, // 夹角1
  angleValue2: 10, // 夹角2
  headingValue: 0, // 轨迹方向
  pitchValue: 9, //  前后侧摆
  rollValue: 0 // 左右侧摆
})

onMounted(() => {
  mapWork.addModelGraphic(sensorParams)
})

// 显示/隐藏
const sensorShowHide = () => {
  mapWork.sensorShowHide(sensorParams.enabledShowHide)
}

// 方向角
const headingChange = () => {
  mapWork.headingChange(sensorParams.headingValue)
}

// 俯仰角
const pitchChange = () => {
  mapWork.pitchChange(sensorParams.pitchValue)
}

// 左右角
const rollChange = () => {
  mapWork.rollChange(sensorParams.rollValue)
}
const lengthChange = () => {
  mapWork.lengthChange(sensorParams.matrixLength)
}

// 夹角
const angle1 = () => {
  mapWork.angle1(sensorParams.angleValue1)
}
const angle2 = () => {
  mapWork.angle2(sensorParams.angleValue2)
}
// 定位至模型
const locate = () => {
  mapWork.locate()
}

const positionChange = () => {
  mapWork.updatePosition(sensorParams.model_x, sensorParams.model_y, sensorParams.model_z)
}

// 参考轴系显示与隐藏
const chkShowModelMatrix = () => {
  mapWork.chkShowModelMatrix(sensorParams.enabledShowMatrix)
}

// 是否与地球相交
const chkUnderground = () => {
  mapWork.chkUnderground(sensorParams.enabledIntersect)
}

// 类型选择
const chkSensorType = () => {
  mapWork.chkSensorType(sensorType.value)
}
</script>
<style scoped lang="less">
.inputNum {
  width: 140px !important;
}

.ant-slider {
  width: 110px;
}
.mars-pannel-item-label {
  width: 64px;
}
</style>

```

