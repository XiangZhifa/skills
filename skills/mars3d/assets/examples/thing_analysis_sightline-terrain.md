# 通视地形精确分析

> **分类路径**: 空间分析 > 综合空间分析  
> **Main 路径**: `thing/analysis/sightline-terrain`  
> **缩略图**: `thing-analysis-sightline-terrain.jpg`  
> **状态**: 🔒 隐藏示例  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| hidden | 🔒 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6374 |
| `index.less` | 47 |
| `index.tsx` | 2654 |
| `index.vue` | 2180 |
| `map.js` | 4863 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let sightline

let positionSXT
let positionDM
let positionJD // 与地面的交点

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.841574, lng: 116.18792, alt: 6828, heading: 215, pitch: -28 }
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

  creatTestData()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 创建测试数据
function creatTestData() {
  sightline = new mars3d.thing.Sightline()
  map.addThing(sightline)

  sightline.on(mars3d.EventType.end, function (e) {
    positionJD = e.position
  })

  // 测试数据
  positionSXT = Cesium.Cartesian3.fromDegrees(116.144485, 30.744249, 1060)

  const graphicSXT = new mars3d.graphic.PointEntity({
    position: positionSXT,
    style: {
      color: "#ffff00",
      pixelSize: 8,
      label: {
        text: "摄像头",
        font_size: 20,
        color: "#ffffff",
        outline: true,
        outlineColor: "#000000",
        pixelOffsetY: -20
      }
    }
  })
  map.graphicLayer.addGraphic(graphicSXT)

  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 地面点
  const TargetGraphic = new mars3d.graphic.PointEntity({
    position: new Cesium.CallbackProperty(() => {
      return positionDM
    }, false),
    style: {
      color: "#0000ff",
      pixelSize: 7,
      outlineColor: "#ffffff",
      outlineWidth: 2,
      label: {
        text: "目标参考点",
        font_size: 18,
        color: "#ffffff",
        pixelOffsetY: -10,
        distanceDisplayCondition: true,
        distanceDisplayCondition_far: 500000,
        distanceDisplayCondition_near: 0
      }
    }
  })
  graphicLayer.addGraphic(TargetGraphic)

  const graphicJD = new mars3d.graphic.PointEntity({
    position: new Cesium.CallbackProperty(function (time) {
      return positionJD
    }, false),
    style: {
      color: "#00ff00",
      pixelSize: 8,
      outlineColor: "#ffffff",
      outlineWidth: 2
    }
  })
  graphicJD.bindTooltip("与地形地面的交点")
  graphicLayer.addGraphic(graphicJD)

  // 摄像头朝向的地面点连线
  const graphicLine = new mars3d.graphic.PolylineEntity({
    positions: new Cesium.CallbackProperty(function (time) {
      if (!positionSXT || !positionDM || positionJD != null) {
        return []
      }
      return [positionSXT, positionDM]
    }, false),
    style: {
      width: 2,
      arcType: Cesium.ArcType.NONE,
      color: "#ffff00"
    }
  })
  graphicLayer.addGraphic(graphicLine)

  map.on(mars3d.EventType.load, function (event) {
    analysisIntersection()
  })
}

// 计算与地面焦点
export function analysisIntersection() {
  if (!positionSXT || !positionDM) {
    return []
  }

  sightline.clear()
  sightline.addAsync(positionSXT, positionDM)
}

// 设置摄像头位置
export function sePoint() {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "point",
    style: {
      pixelSize: 8,
      color: "#ffff00",
      label: {
        text: "摄像头",
        font_size: 20,
        color: "#ffffff",
        outline: true,
        outlineColor: "#000000",
        pixelOffsetY: -20
      }
    },
    success: function (graphic) {
      positionSXT = graphic.positionShow
      positionSXT = mars3d.PointUtil.addPositionsHeight(positionSXT, 5.0) // 增加杆子高度
    }
  })
}

export function testTerrain(val) {
  map.scene.globe.depthTestAgainstTerrain = val
  if (val) {
    globalMsg("深度监测打开后，您将无法看到地下或被地形遮挡的对象")
  }
}

// 更新模型数据
export function updateModel(params) {
  if (!positionSXT) {
    return
  }

  const hpr = new Cesium.HeadingPitchRoll(
    Cesium.Math.toRadians(params.heading),
    Cesium.Math.toRadians(params.pitch),
    Cesium.Math.toRadians(params.roll)
  )
  positionDM = mars3d.PointUtil.getRayEarthPosition(positionSXT, hpr, true, map.scene.globe.ellipsoid)

  if (!positionDM) {
    // 与地面无交点时
    positionDM = mars3d.PointUtil.getPositionByHprAndLen(positionSXT, hpr, 5000)
  }

  sightline.clear()

  positionJD = null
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
    <title>三维地图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,toastr,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td class="nametd">轨迹方向（heading）</td>
          <td>
            <input id="model_heading" title="方向heading" />
          </td>
          <td>
            <input id="model_heading_2" readonly="readonly" type="number" min="0" max="360" step="0.01" value="220" title="方向heading" />
          </td>
        </tr>
        <tr>
          <td class="nametd">前后侧摆（pitch）</td>
          <td>
            <input id="model_pitch" title="前后侧摆pitch" />
          </td>
          <td>
            <input id="model_pitch_2" readonly="readonly" type="number" min="-180" max="180" step="0.01" value="75" title="前后侧摆pitch" />
          </td>
        </tr>
        <tr>
          <td class="nametd">左右侧摆（roll）</td>
          <td>
            <input id="model_roll" title="左右侧摆roll" />
          </td>
          <td>
            <input id="model_roll_2" readonly="readonly" type="number" min="-180" max="180" step="0.01" value="0" title="左右侧摆roll" />
          </td>
        </tr>

        <tr class="coneEntityAttr">
          <td colspan="2">
            <button id="btnSePoint" class="btn btn-primary">设置摄像头位置</button>
            <button id="btnGetCenter" class="btn btn-primary">计算与地面交点</button>
          </td>

          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkTestTerrain" class="styled" type="checkbox" />
              <label for="chkTestTerrain"> 深度检测 </label>
            </div>
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //滑动条
        $("#model_heading")
          .slider({ min: 0, max: 360, step: 0.01, value: 220 })
          .on("change", (e) => {
            if (e?.value) {
              $("#model_heading_2").val(e.value.newValue)

              modelObject.heading = Number(e.value.newValue)
              updateModel(modelObject)
            }
          })
        $("#model_heading_2").change(function () {
          let value = Number($(this).val())
          $("#model_heading").slider("setValue", value)

          modelObject.heading = value
          updateModel(modelObject)
        })

        $("#model_pitch")
          .slider({ min: -180, max: 180, step: 0.01, value: 75 })
          .on("change", (e) => {
            if (e?.value) {
              $("#model_pitch_2").val(e.value.newValue)

              modelObject.pitch = e.value.newValue
              updateModel(modelObject)
            }
          })
        $("#model_pitch_2").change(function () {
          let value = Number($(this).val())
          $("#model_pitch").slider("setValue", value)

          modelObject.pitch = value
          updateModel(modelObject)
        })

        $("#model_roll")
          .slider({ min: -180, max: 180, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e?.value) {
              $("#model_roll_2").val(e.value.newValue)

              modelObject.roll = e.value.newValue
              updateModel(modelObject)
            }
          })
        $("#model_roll_2").change(function () {
          let value = Number($(this).val())
          $("#model_roll").slider("setValue", value)

          modelObject.roll = value
          updateModel(modelObject)
        })

        // 在滑动条下面，否则获取不到val
        const modelObject = {
          heading: Number($("#model_heading").val()),
          pitch: Number($("#model_pitch").val()),
          roll: Number($("#model_roll").val())
        }

        updateModel(modelObject)

        $("#chkTestTerrain").change(function () {
          let val = $(this).is(":checked")
          testTerrain(val)
        })

        // 设置摄像头位置
        $("#btnSePoint").click(function (e) {
          sePoint()
        })

        // 计算与地面焦点
        $("#btnGetCenter").click(function () {
          analysisIntersection()
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsSlider, MarsCheckbox } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useCallback, useEffect, useMemo, useState } from "react"
import * as mapWork from "./map.js"
import "./index.less"
import _ from "lodash"

// 设置摄像头位置
const setPoint = () => {
  mapWork.sePoint()
}

// 计算与地面焦点
const getCenter = () => {
  mapWork.analysisIntersection()
}

function UIComponent() {
  const [params, setValue] = useState({
    heading: 220,
    pitch: 75,
    roll: 0
  })

  const [isChecked, setTerrain] = useState(false) // 是否开启地形检测

  useEffect(() => {
    mapWork.updateModel(params)
  }, [params])

  const headingChange = useCallback(
    (value: number) => {
      setValue({ ...params, heading: value })
      mapWork.updateModel(params)
    },
    [params]
  )

  const pitchChange = useCallback(
    (value: number) => {
      setValue({ ...params, pitch: value })
      mapWork.updateModel(params)
    },
    [params]
  )

  const rollChange = useCallback(
    (value: number) => {
      setValue({ ...params, roll: value })
      mapWork.updateModel(params)
    },
    [params]
  )

  // 深度检测
  const testTerrain = useCallback((e: any) => {
    setTerrain(e.target.checked)
    mapWork.testTerrain(e.target.checked)
  }, [])

  return (
    <MarsPannel visible={true} top={10} right={10}>
      <div className="f-mb">
        <Space>
          <span className="mars-pannel-item-label">轨迹方向</span>
          <MarsSlider value={params.heading} min={0} max={360} step={0.01} onChange={headingChange}></MarsSlider>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span className="mars-pannel-item-label">前后侧摆</span>
          <MarsSlider value={params.pitch} min={-180} max={180} step={0.01} onChange={pitchChange}></MarsSlider>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span className="mars-pannel-item-label">左右侧摆</span>
          <MarsSlider value={params.roll} min={-180} max={180} step={0.01} onChange={rollChange}></MarsSlider>
        </Space>
      </div>

      <div>
        <Space>
          <MarsButton onClick={setPoint}>设置摄像头位置</MarsButton>
          <MarsButton onClick={getCenter}>计算与地面交点</MarsButton>
          <MarsCheckbox checked={isChecked} onChange={testTerrain}>
            深度检测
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
  <mars-dialog :visible="true" right="10" top="10">
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">轨迹方向</span>
        <mars-slider @change="headingChange" v-model:value="modelParams.heading" :min="0" :max="360" :step="0.01" />值{{ modelParams.heading }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">前后侧摆</span>
        <mars-slider @change="pitchChange" v-model:value="modelParams.pitch" :min="-180" :max="180" :step="0.01" />值{{ modelParams.pitch }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">左右侧摆</span>
        <mars-slider @change="rollChange" v-model:value="modelParams.roll" :min="-180" :max="180" :step="0.01" />值{{ modelParams.roll }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <mars-button @click="setPoint">设置摄像头位置</mars-button>
        <mars-button @click="getCenter">计算与地面交点</mars-button>
        <a-checkbox @change="testTerrain" v-model:checked="isChecked">深度检测</a-checkbox>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from "vue"
import * as mapWork from "./map.js"

interface params {
  heading: number
  pitch: number
  roll: number
}

const modelParams = reactive<params>({
  heading: 220,
  pitch: 75,
  roll: 0
})

const isChecked = ref<boolean>(false)

onMounted(() => {
  mapWork.updateModel(modelParams)
})

const headingChange = () => {
  mapWork.updateModel(modelParams)
}
const pitchChange = () => {
  mapWork.updateModel(modelParams)
}

const rollChange = () => {
  mapWork.updateModel(modelParams)
}

const testTerrain = () => {
  mapWork.testTerrain(isChecked.value)
}

// 设置摄像头位置
const setPoint = () => {
  mapWork.sePoint()
}

// 计算与地面焦点
const getCenter = () => {
  mapWork.analysisIntersection()
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 160px;
}
</style>

```

