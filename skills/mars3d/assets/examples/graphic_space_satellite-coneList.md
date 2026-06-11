# Satellite 卫星综合对象(多相机)

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/satellite-coneList`  
> **缩略图**: `graphic-space-satellite-coneList.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4310 |
| `index.less` | 489 |
| `index.tsx` | 2276 |
| `index.vue` | 2822 |
| `map.js` | 5765 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let weixin

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 12.845055, lng: 112.931363, alt: 24286797, heading: 3, pitch: -90 },
    globe: { enableLighting: true },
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
  map = mapInstance // 记录map  map.toolbar.style.bottom = "55px"// 修改toolbar控件的样式

  map.clock.shouldAnimate = true
  map.clock.multiplier = 1 // 速度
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
    name: "BEIDOU M6",
    tle1: "1 38775U 12050B   19233.58396017  .00000002  00000-0  00000+0 0  9996",
    tle2: "2 38775  54.9682 146.4459 0022572 250.3518 274.6095  1.86232229 47268",
    fixedFrameTransform: Cesium.Transforms.localFrameToFixedFrameGenerator("east", "south"),
    model: {
      url: "//data.mars3d.cn/gltf/mars/weixin.gltf",
      autoHeading: false,
      show: true
    },
    path: {
      color: "#36d9ec",
      show: true
    },
    cone: {
      sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
      reverse: false,
      rayEllipsoid: true,
      show: true,
      list: [
        {
          name: "高分相机A",
          angle1: 4.03, // 视场张角1(度)
          angle2: 4.03, // 视场张角2(度)
          pitchOffset: 3.7, // 安装偏转角(度)
          color: "#ff0000",
          show: true
        },
        {
          name: "高分相机B",
          angle1: 3.1, // 视场张角1(度)
          angle2: 3.1, // 视场张角2(度)
          pitchOffset: -3.7, // 安装偏转角(度)
          color: "#0000ff",
          show: true
        },
        {
          name: "多光谱相机A",
          angle1: 4.5, // 视场张角1(度)
          angle2: 4.5, // 视场张角2(度)
          pitchOffset: 4.35, // 安装偏转角(度)
          color: "#ffff00",
          show: true
        },
        {
          name: "多光谱相机B",
          angle1: 4.5, // 视场张角1(度)
          angle2: 4.5, // 视场张角2(度)
          pitchOffset: -4.35, // 安装偏转角(度)
          color: "#00ffff",
          show: true
        }
      ]
    }
  })
  graphicLayer.addGraphic(weixin)

  const weixinData = {}
  weixinData.name = weixin.name
  weixinData.tle1 = weixin.options.tle1
  weixinData.tle2 = weixin.options.tle2

  // 显示实时坐标和时间
  weixin.on(mars3d.EventType.change, function (event) {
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

  // 动态扫描视锥体
  const saomiaoSensor = new mars3d.graphic.SatelliteSensor({
    position: weixin.property,
    autoHeading: true,
    style: {
      sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
      angle1: 4.5,
      angle2: 0.01,
      heading: weixin.heading,
      roll: weixin.roll,
      pitch: 0,
      color: "rgba(255,0,0,0.4)"
    }
  })
  graphicLayer.addGraphic(saomiaoSensor)

  // 动态pitch角
  const maxHeight = 9
  const step = 0.1
  let currPitch = maxHeight
  let isUp = -1

  const update_old = saomiaoSensor.update
  saomiaoSensor.update = function(frameState) {
    if (currPitch <= -maxHeight && isUp !== 1) {
      isUp = 1
    } else if (currPitch >= maxHeight && isUp !== -1) {
      isUp = -1
    }
    currPitch += step * isUp
    saomiaoSensor.pitch = currPitch

   return update_old.bind(this)(frameState)
  }
}

// 定位至卫星
export function locate() {
  weixin.flyTo()
}

// 参考轴系显示与隐藏
export function chkShowModelMatrix(val) {
  weixin.debugAxis = val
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
    <title>Satellite TLE实时展示(多相机) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d,mars3d-space"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 信息 面板 -->
    <div class="infoview">
      <input id="btnCenter" type="button" class="btn btn-primary" value="定位至卫星" />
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

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //显示 坐标系参考轴
        $("#chkShowModelMatrix").change(function () {
          let val = $(this).is(":checked")
          chkShowModelMatrix(val)
        })

        $("#btnCenter").click(function () {
          locate()
        })
      }

      //显示实时坐标和时间
      eventTarget.on("satelliteChange", (event) => {
        let angle1 = Number($("#model_angle1").val()) //设置在前，取值在后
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
import { MarsPannel, MarsButton, MarsCheckbox } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useMemo, useState } from "react"
import { Space } from "antd"
import "./index.less"

function UIComponent() {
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
      <MarsPannel visible={true} top={10} right={10} width={290}>
        <Space>
          <MarsButton onClick={() => mapWork.locate()}>定位至卫星</MarsButton>

          <span>参考系:</span>
          <MarsCheckbox defaultChecked={false} onChange={(e) => mapWork.chkShowModelMatrix(e.target.checked)}>
            显示/隐藏
          </MarsCheckbox>
        </Space>

        <table className="mars-table tb-border" style={{ marginTop: "10px" }}>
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
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <mars-button @click="locate">定位至卫星</mars-button>
      <span class="mars-pannel-item-label">参考系</span>
      <a-checkbox v-model:checked="formState.enabledShowMatrix" @change="chkShowModelMatrix">显示/隐藏</a-checkbox>
    </a-space>
    <table class="mars-table tb-border f-mt">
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
import { reactive } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledShowMatrix: boolean // 参考轴系
  name: string
  tle1: string
  tle2: string
  time: string
  td_jd: number
  td_wd: number
  td_gd: number
}

const formState: UnwrapRef<FormState> = reactive({
  enabledShowMatrix: false,
  name: "",
  tle1: "",
  tle2: "",
  time: "",
  td_jd: 0,
  td_wd: 0,
  td_gd: 0
})

mapWork.eventTarget.on("satelliteChange", (e: any) => {
  const nowData = e.weixinData
  formState.name = nowData.name
  formState.tle1 = nowData.tle1
  formState.tle2 = nowData.tle2
  formState.time = nowData.time
  formState.td_jd = nowData.td_jd
  formState.td_wd = nowData.td_wd
  formState.td_gd = nowData.td_gd
})

// 定位至卫星
const locate = () => {
  mapWork.locate()
}

// 参考轴系显示与隐藏
const chkShowModelMatrix = () => {
  mapWork.chkShowModelMatrix(formState.enabledShowMatrix)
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
  width: 280px;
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

