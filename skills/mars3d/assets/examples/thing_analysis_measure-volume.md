# 方量分析(体积)

> **分类路径**: 空间分析 > 综合空间分析  
> **Main 路径**: `thing/analysis/measure-volume`  
> **缩略图**: `thing-analysis-measure-volume.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5970 |
| `index.tsx` | 2775 |
| `index.vue` | 2961 |
| `map.js` | 7027 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let measure
let measureVolume

export const mapOptions = {
  scene: {
    center: { lat: 30.883785, lng: 116.230883, alt: 8121, heading: 266, pitch: -62 },
    globe: { depthTestAgainstTerrain: true }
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
  addMeasure()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addMeasure() {
  measure = new mars3d.thing.Measure({
    label: {
      color: "#ffffff",
      font_family: "楷体",
      font_size: 20
    }
  })
  map.addThing(measure)

  // 直接传入坐标分析
  measure
    .volume({
      positions: mars3d.PointTrans.lonlats2cartesians([
        [116.191817, 30.864845, 309.3],
        [116.192869, 30.8757, 521.81],
        [116.190478, 30.886266, 672.79],
        [116.19247, 30.893748, 448.91],
        [116.200836, 30.889954, 379.92],
        [116.204063, 30.882578, 532.5],
        [116.203027, 30.873828, 498.8],
        [116.201795, 30.865941, 443.06]
      ]),
      splitNum: 6,
      height: 450
    })
    .then((e) => {
      measureVolume = e
      showHeightVal()
    })

  // 有模型时
  // tiles3dLayer.readyPromise.then((layer) => {
  //   // 关键代码,等模型readyPromise加载后执行volume
  //   measureVolume = measure.volume({
  //     positions: mars3d.PointTrans.lonlats2cartesians([
  //       [119.033856, 33.591473, 14.5],
  //       [119.033098, 33.591836, 13.2],
  //       [119.033936, 33.592146, 16.9]
  //     ]),
  //     has3dtiles: true, //关键代码，标识有模型
  //     splitNum: 6,
  //     height: 150
  //   })
  // })

  measure.on(mars3d.EventType.start, function (event) {
    console.log("开始分析", event)
    clearInterResult()
    showLoading()
    console.log("坐标为", JSON.stringify(mars3d.LngLatArray.toArray(event.positions))) // 方便测试拷贝坐标
  })

  measure.on(mars3d.EventType.end, function (event) {
    console.log("分析完成", event)
    hideLoading()
  })
}

// 点选高度
function showHeightVal() {
  const baseHeight = measureVolume.height.toFixed(1)
  const minHeight = measureVolume.minHeight.toFixed(1)
  const maxHeight = getFixedNum(measureVolume.maxHeight)

  // 触发自定义事件 heightVal ，改变组件面板中的值
  eventTarget.fire("heightVal", { baseHeight, minHeight, maxHeight })
}

function getFixedNum(val) {
  return Math.ceil(val * 10) / 10
}

// 方量分析
export function analysisMeasure() {
  // 手动绘制的方式分析
  measure
    .volume({
      splitNum: 6 // 面内插值次数，控制精度[注意精度越大，分析时间越长]
      // minHeight: 50  //可以设置一个固定的最低高度
    })
    .then((e) => {
      measureVolume = e
      showHeightVal()
    })
}

// 清除
export function clear() {
  measure.clear()
  measureVolume = null
  clearInterResult()
}

export function showResult(reslut) {
  if (reslut && measureVolume && measureVolume.interPolygonObj) {
    showInterResult(measureVolume.interPolygonObj.list)
    return true
  } else {
    clearInterResult()
    return false
  }
}

// 修改基础高度
export function baseHeight(num) {
  measureVolume.height = num
  showHeightVal()
}

// 修改底高
export function txtMinHeight(num) {
  if (num > measureVolume.height) {
    globalMsg("墙底部高度不能高于基准面高")
    return
  }
  measureVolume.minHeight = num
}

// 修改顶高
export function txtMaxHeight(num) {
  const maxHeight = getFixedNum(measureVolume.polygonMaxHeight)
  if (num < maxHeight) {
    globalMsg("墙顶部高度不能低于区域内的地表高" + maxHeight)
    measureVolume.maxHeight = Number(maxHeight)
    return
  }
  if (num < measureVolume.height) {
    globalMsg("墙顶部高度不能低于基准面高")
    return
  }
  measureVolume.maxHeight = num
}

export function selHeight() {
  if (!measureVolume || !measure) {
    globalMsg("请先开始方量分析")
    return
  }

  // 拾取高度
  map.graphicLayer.startDraw({
    type: "point",
    style: {
      color: "#00fff2"
    },
    success: (graphic) => {
      const height = graphic.point?.alt
      map.graphicLayer.removeGraphic(graphic)

      if (!height) {
        return
      }

      measureVolume.height = height

      showHeightVal(height)
    }
  })
}

// 显示mars3d.polygon.interPolygon处理后的面内插值分析结果，主要用于测试对比

// 显示面的插值计算结果，方便比较分析
let interGraphicLayer

function clearInterResult() {
  if (!interGraphicLayer) {
    interGraphicLayer = new mars3d.layer.GraphicLayer()
    map.addLayer(interGraphicLayer)
  }

  interGraphicLayer.clear()
}

function showInterResult(list) {
  // 分析结果用于测试分析的，不做太多处理，直接清除之前的，只保留一个
  clearInterResult()

  let pt1, pt2, pt3
  // var geometryInstances = [];
  for (let i = 0, len = list.length; i < len; i++) {
    const item = list[i]

    pt1 = item.point1.pointDM
    pt2 = item.point2.pointDM
    pt3 = item.point3.pointDM

    // 点
    for (const pt of [item.point1, item.point2, item.point3]) {
      const graphic = new mars3d.graphic.PointPrimitive({
        position: pt.pointDM,
        style: {
          pixelSize: 9,
          color: Cesium.Color.fromCssColorString("#ff0000").withAlpha(0.5)
        }
      })
      interGraphicLayer.addGraphic(graphic)

      graphic.bindTooltip("点高度:" + mars3d.MeasureUtil.formatDistance(pt.height))
    }

    // 横截面面积
    item.area = item.area || mars3d.MeasureUtil.getTriangleArea(pt1, pt2, pt3)

    // 三角网及边线
    const positions = [pt1, pt2, pt3, pt1]

    // 三角网面（单击用）
    const primitivePoly = new mars3d.graphic.PolygonPrimitive({
      positions: positions,
      style: {
        color: Cesium.Color.fromCssColorString("#ffffff").withAlpha(0.01)
      }
    })
    interGraphicLayer.addGraphic(primitivePoly)
    primitivePoly.bindTooltip("三角面积:" + mars3d.MeasureUtil.formatArea(item.area) + "(第" + i + "个)")

    // 三角网边线
    const primitiveLine = new mars3d.graphic.PolylinePrimitive({
      positions: positions,
      style: {
        width: 1,
        color: Cesium.Color.fromCssColorString("#ffff00").withAlpha(0.3)
      }
    })
    interGraphicLayer.addGraphic(primitiveLine)
  }
}

```


## index.html

```html
<!-- 2017-12-4 14:24:12 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
    <title>方量分析(体积) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .sectionChars {
        top: auto;
        width: 90%;
        height: 200px;
        bottom: 10px;
        left: 5%;
        top: auto;
        bottom: 10px;
        display: none;
      }

      #fillHeight {
        height: 34px;
        position: relative;
        top: 1px;
        border-radius: 3px;
      }

      .infoview div {
        margin-bottom: 5px;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <div>
        <span style="color: #cad1d1">
          提示：单击分析按钮激活绘制分析，对绘制面(墙)内的进行以下计算。<br />
          1. 挖方量: 计算“基准面”到地表之间的凸出部分进行挖掉的体积。<br />
          2. 填方量：计算“基准面”与“墙底部”之间的缺少部分进行填平的体积。
        </span>
      </div>
      <div>
        <input id="measure" type="button" class="btn btn-primary" value="方量分析" />
        <input id="clear" type="button" class="btn btn-info" value="清除" />

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkShowPolygonInter" class="styled" type="checkbox" />
          <label for="chkShowPolygonInter"> 显示面内计算的三角网(测试) </label>
        </div>
      </div>
      <div>
        基准面高:
        <input id="txtHeight" type="number" value="0" step="0.1" class="form-control" style="width: 100px" />（米）
        <input id="selHeight" type="button" class="btn btn-primary" value="点选高度" />
      </div>
      <div>
        围墙底高:
        <input id="txtMinHeight" type="number" value="0" step="0.1" class="form-control" style="width: 100px" />（米）
      </div>

      <div title="围墙顶高只是展示效果，与计算结果无关。">
        围墙顶高:
        <input id="txtMaxHeight" type="number" value="0" step="0.1" class="form-control" style="width: 100px" />（米）
      </div>
    </div>

    <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
    <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 添加方量分析
        $("#measure").click(function () {
          analysisMeasure()
          // console.log( "@@@@@",measureVolume.interPolygonObj.list)
        })

        // 清除
        $("#clear").click(function () {
          clear()
        })

        // 基准面高
        $("#txtHeight").change(function () {
          // 传参
          baseHeight($("#txtHeight").val() * 1)
        })

        $("#txtMinHeight").change(function () {
          // 传参
          txtMinHeight($("#txtMinHeight").val() * 1)
        })

        $("#txtMaxHeight").change(function () {
          // 传参
          txtMaxHeight($("#txtMaxHeight").val() * 1)
        })

        $("#selHeight").click(function () {
          selHeight()
        })

        // 计算的三角网
        // let arr = measureVolume.interPolygonObj.list

        $("#chkShowPolygonInter").change(function () {
          // 传参
          if ($("#chkShowPolygonInter").prop("checked")) {
            showInterResult(measureVolume.interPolygonObj.list)
          } else {
            clearInterResult()
          }
        })

        setTimeout(() => {
          showHeightVal()
        }, 3000)
      }

      function showHeightVal() {
        let txtHeight = measureVolume.height * 1
        $("#txtHeight").val(txtHeight.toFixed(1))
        let txtMinHeight = measureVolume.minHeight * 1
        $("#txtMinHeight").val(txtMinHeight.toFixed(1))
        let txtMaxHeight = measureVolume.maxHeight * 1
        $("#txtMaxHeight").val(getFixedNum(txtMaxHeight))
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsGui, MarsButton, MarsCheckbox } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useMemo, useRef, useState } from "react"
import * as mapWork from "./map.js"

function UIComponent() {
  const guiRef = useRef<any>()

  const [isShowSjw, setIsShowSjw] = useState(false)

  useMemo(() => {
    mapWork.eventTarget.on("heightVal", function (event: any) {
      guiRef.current.updateField("baseHeight", event.baseHeight)
      guiRef.current.updateField("bottomValue", event.minHeight)
      guiRef.current.updateField("topValue", event.maxHeight)
      mapWork.showResult(isShowSjw)
    })
  }, [isShowSjw])

  return (
    <MarsPannel visible={true} top={10} right={10} width={350}>
      <p className="f-mb">提示：单击分析按钮激活绘制分析，对绘制面(墙)内</p>
      <p className="f-mb">的进行以下计算。</p>
      <p className="f-mb">1. 挖方量: 计算“基准面”到地表之间的凸出部分进行</p>
      <p className="f-mb">挖掉的体积。</p>
      <p className="f-mb">2. 填方量：计算“基准面”与“墙底部”之间的缺少部分</p>
      <p className="f-mb"> 进行填平的体积。</p>

      <MarsGui
        ref={guiRef}
        formProps={{
          labelCol: { span: 8 },
          wrapperCol: { span: 16 }
        }}
        options={[
          {
            type: "number",
            field: "baseHeight",
            label: "基准面高（米）",
            extra: <MarsButton onClick={() => mapWork.selHeight()}>点选高度</MarsButton>,
            value: "",
            change(value) {
              mapWork.baseHeight(value)
            }
          },
          {
            type: "number",
            field: "bottomValue",
            label: "围墙底高（米）",
            value: "",
            change(value) {
              mapWork.txtMinHeight(value)
            }
          },
          {
            type: "number",
            field: "topValue",
            label: "围墙顶高（米）",
            value: "",
            change(value) {
              mapWork.txtMaxHeight(value)
            }
          }
        ]}
      ></MarsGui>
      <Space wrap>
        <MarsButton onClick={() => mapWork.analysisMeasure()}>方量分析</MarsButton>
        <MarsButton onClick={() => mapWork.clear()}>清除</MarsButton>
        <MarsCheckbox
          defaultChecked={isShowSjw}
          onChange={(e) => {
            setIsShowSjw(e.target.checked)
            mapWork.showResult(e.target.checked)
          }}
        >
          显示面内计算的三角网
        </MarsCheckbox>
      </Space>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="350">
    <p class="f-mb">
      提示：单击分析按钮激活绘制分析，对绘制面(墙)内的进行以下计算。<br />
      1. 挖方量: 计算“基准面”到地表之间的凸出部分进行挖掉的体积。<br />
      2. 填方量：计算“基准面”与“墙底部”之间的缺少部分进行填平的体积。
    </p>
    <div class="f-mb">
      <a-space>
        <mars-button @click="analysisMeasure">绘制分析区域</mars-button>
        <mars-button @click="clear">清除</mars-button>
        <a-checkbox @change="showResult" v-model:checked="checked">显示面内三角网</a-checkbox>
      </a-space>
    </div>
    <div class="f-mb height">
      <a-space>
        <span class="mars-pannel-item-label">基准面高(米):</span>
        <mars-input-number @change="baseHeight" id="inputNumber" v-model:value="baseValue" step="0.1" />
        <mars-button @click="selHeight">点选高度</mars-button>
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">围墙底高(米):</span>
        <mars-input-number @change="txtMinHeight" id="inputNumber" v-model:value="bottomValue" step="0.1" />
      </a-space>
    </div>
    <div>
      <a-space>
        <span class="mars-pannel-item-label">围墙顶高(米):</span>
        <mars-input-number @change="txtMaxHeight" id="inputNumber" v-model:value="topValue" step="0.1" />
      </a-space>
    </div>
  </mars-dialog>

  <location-to />
</template>

<script setup lang="ts">
import LocationTo from "@mars/components/mars-sample/location-to.vue"
import { onMounted, ref } from "vue"
import * as mapWork from "./map.js"

const baseValue = ref<number>()

const bottomValue = ref<number>()

const topValue = ref<number>()

const checked = ref(false)

// 方量分析
const analysisMeasure = () => {
  mapWork.analysisMeasure()
}
// 清除
const clear = () => {
  mapWork.clear()
}

// 复选框显示结果
const showResult = () => {
  const isShow = mapWork.showResult(checked.value)
  checked.value = isShow
}

// 基础高度修改
const baseHeight = () => {
  mapWork.baseHeight(baseValue.value)
}

// 修改底高
const txtMinHeight = () => {
  mapWork.txtMinHeight(bottomValue.value)
}

// 修改顶高
const txtMaxHeight = () => {
  mapWork.txtMaxHeight(topValue.value)
}

// 点选高度
const selHeight = () => {
  mapWork.selHeight()
}
mapWork.eventTarget.on("heightVal", function (event: any) {
  showResult()
  baseValue.value = event.baseHeight
  bottomValue.value = event.minHeight
  topValue.value = event.maxHeight
})
</script>
<style scoped lang="less">
.mars-pannel-item-label {
  width: 90px;
}

.height {
  .ant-input-number {
    width: 130px !important;
  }
}

.ant-input-number {
  width: 210px !important;
}
</style>

```

