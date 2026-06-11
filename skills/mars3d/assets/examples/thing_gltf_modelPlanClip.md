# gltf模型剖切

> **分类路径**: gLTF小模型 > gLTF编辑控制  
> **Main 路径**: `thing/gltf/modelPlanClip`  
> **缩略图**: `thing-gltf-modelPlanClip.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5869 |
| `index.tsx` | 3820 |
| `index.vue` | 2968 |
| `map.js` | 3619 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let modelPlanClip

export const mapOptions = {
  scene: {
    center: { lat: 31.841619, lng: 117.140395, alt: 1259, heading: 90, pitch: -51 },
    fxaa: true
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
  map.fixedLight = true // 固定光照，避免gltf模型随时间存在亮度不一致。

  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 加模型
  const graphic = new mars3d.graphic.ModelPrimitive({
    position: [117.150365, 31.841954, 50.26],
    style: {
      url: "//data.mars3d.cn/gltf/mars/dikuai/d1.gltf",
      scale: 1
    }
  })
  graphicLayer.addGraphic(graphic)

  modelPlanClip = new mars3d.thing.ModelPlanClip({
    graphic: graphic,
    height: 1, // 开挖的深度
    clipOutSide: false,
    edgeColor: Cesium.Color.GREY,
    edgeWidth: 2.0
  })
  map.addThing(modelPlanClip)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function rangeDistance(value) {
  modelPlanClip.distance = value
}

export function rangeNormalZ(value) {
  modelPlanClip.normalZ = value
}

// 更改切换方向
export function clippingType(type) {
  modelPlanClip.type = mars3d.ClipType[type]
}

// 绘制线
export function drawLine() {
  modelPlanClip.clear()

  map.graphicLayer.startDraw({
    type: "polyline",
    maxPointNum: 2,
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      modelPlanClip.positions = positions
    }
  })
}
// 绘制矩形
export function drawExtent() {
  modelPlanClip.clear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: true,
      outlineWidth: 2,
      addHeight: 0.5
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()

      modelPlanClip.positions = positions
    }
  })
}

// 绘制面
export function drawPoly() {
  modelPlanClip.clear()

  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5,
      outline: true,
      outlineWidth: 2,
      addHeight: 0.5
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      modelPlanClip.positions = positions
    }
  })
}
// 绘制面(外切)
export function drawPoly2() {
  modelPlanClip.clear()
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5,
      outline: true,
      outlineWidth: 2,
      addHeight: 0.5
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      modelPlanClip.clipOutSide = true
      modelPlanClip.positions = positions
    }
  })
}

export function clear() {
  modelPlanClip.clear()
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
    <title>gltf模型剖切 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td class="nametd">按绘制坐标</td>
          <td colspan="3">
            <input type="button" class="btn btn-primary" value="绘制线" id="btnDrawLine" />

            <input type="button" class="btn btn-primary" value="绘制矩形" id="btnDrawExtent" />
            <input
              type="button"
              class="btn btn-primary"
              value="绘制面"
              id="btnDrawPoly"
              title="提示： 因为使用clippingPlanes接口，部分围合角度时，存在效果不对"
            />
            <input
              type="button"
              class="btn btn-primary"
              value="绘制面(外切)"
              id="btnDrawPoly2"
              title="提示： 因为使用clippingPlanes接口，部分围合角度时，存在效果不对"
            />
          </td>
        </tr>

        <tr>
          <td class="nametd">按正方向</td>
          <td colspan="3">
            <button type="button" onclick="clippingType('ZR')" class="btn btn-primary">切顶部</button>
            <button type="button" onclick="clippingType('Z')" class="btn btn-primary">切底部</button>

            <button type="button" onclick="clippingType('XR')" class="btn btn-primary">切东向</button>
            <button type="button" onclick="clippingType('X')" class="btn btn-primary">切西向</button>

            <button type="button" onclick="clippingType('Y')" class="btn btn-primary">切南向</button>
            <button type="button" onclick="clippingType('YR')" class="btn btn-primary">切北向</button>
          </td>
        </tr>
        <tr>
          <td class="nametd">裁剪距离</td>
          <td>
            <input id="rangeDistance" title="距离" />
          </td>
          <td style="width: 100px">
            <input id="txtDistance" value="0" type="number" class="form-control" step="0.1" />
          </td>
          <td>（米）</td>
        </tr>
        <tr>
          <td class="nametd">斜切偏移量</td>
          <td>
            <input id="rangeNormalZ" title="斜切偏移量" />
          </td>
          <td style="width: 100px"></td>
        </tr>
      </table>

      <button type="button" id="btnClear" class="btn btn-primary">清除</button>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 绘制矩形
        $("#btnDrawExtent").click(function () {
          drawExtent()
        })

        // 绘制面
        $("#btnDrawPoly").click(function () {
          drawPoly()
        })

        // 绘制面(外切)
        $("#btnDrawPoly2").click(function () {
          drawPoly2()
        })

        // 绘制线
        $("#btnDrawLine").click(function () {
          drawLine()
        })

        // 清除
        $("#btnClear").click(function () {
          clear()
        })

        $("#rangeDistance")
          .slider({ min: -100, max: 100, step: 1.0, value: 0 })
          .on("change", (e) => {
            if (e?.value) {
              let value = e.value.newValue
              rangeDistance(value)
              $("#txtDistance").val(value.toFixed(1))
            }
          })
        $("#txtDistance").change(function () {
          let value = Number($(this).val())
          rangeDistance(value)
        })

        $("#rangeNormalZ")
          .slider({ min: -10, max: 10, step: 0.1, value: 0 })
          .on("change", (e) => {
            if (e?.value) {
              let value = e.value.newValue
              rangeNormalZ(value)
            }
          })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsForm, MarsFormItem, MarsInputNumber, MarsPannel, MarsSlider } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useState } from "react"
import { Space } from "antd"
function UIComponent() {
  const [distace, setDistance] = useState(0)

  const [range, setRange] = useState(0)

  return (
    <MarsPannel visible={true} right={10} top={10}>
      <MarsForm>
        <MarsFormItem label="单个裁剪面"></MarsFormItem>
        <MarsFormItem>
          <MarsButton onClick={() => mapWork.drawLine()}>按绘制线裁剪</MarsButton>
        </MarsFormItem>
        <MarsFormItem>
          <Space>
            <MarsButton onClick={() => mapWork.clippingType("ZR")}>切顶部</MarsButton>
            <MarsButton onClick={() => mapWork.clippingType("Z")}>切底部</MarsButton>
            <MarsButton onClick={() => mapWork.clippingType("XR")}>切东向</MarsButton>
          </Space>
        </MarsFormItem>

        <MarsFormItem>
          <Space>
            <MarsButton onClick={() => mapWork.clippingType("X")}>切西向</MarsButton>
            <MarsButton onClick={() => mapWork.clippingType("Y")}>切南向</MarsButton>
            <MarsButton onClick={() => mapWork.clippingType("YR")}>切北向</MarsButton>
          </Space>
        </MarsFormItem>

        <MarsFormItem label="多个裁剪面"></MarsFormItem>
        <MarsFormItem>
          <Space>
            <MarsButton onClick={() => mapWork.drawExtent()}>绘制矩形</MarsButton>
            <MarsButton onClick={() => mapWork.drawPoly()}>绘制面</MarsButton>
            <MarsButton onClick={() => mapWork.drawPoly2()}>绘制面（外切）</MarsButton>
          </Space>
        </MarsFormItem>
        <MarsFormItem label="裁剪面参数"></MarsFormItem>

        <MarsFormItem>
          <div className="f-mb">
            <Space>
              <span>裁剪距离</span>
              <MarsSlider
                min={-100}
                max={100}
                value={distace}
                defaultValue={0}
                style={{ width: "100px" }}
                onChange={(e) => {
                  setDistance(e)
                  mapWork.rangeDistance(e)
                }}
              ></MarsSlider>
              <MarsInputNumber
                min={-100}
                max={100}
                value={distace}
                defaultValue={0}
                style={{ width: "60px" }}
                onChange={(e) => {
                  setDistance(e)
                  mapWork.rangeDistance(e)
                }}
              ></MarsInputNumber>
              米
            </Space>
          </div>
          <div className="f-mb">
            <Space>
              <span>斜切偏移量</span>
              <MarsSlider
                min={-100}
                max={100}
                value={range}
                defaultValue={0}
                style={{ width: "100px" }}
                onChange={(e) => {
                  setRange(e)
                  mapWork.rangeNormalZ(e)
                }}
              ></MarsSlider>
              <MarsInputNumber
                min={-100}
                max={100}
                value={range}
                defaultValue={0}
                style={{ width: "60px" }}
                onChange={(e) => {
                  setRange(e)
                  mapWork.rangeNormalZ(e)
                }}
              ></MarsInputNumber>
              米
            </Space>
          </div>
        </MarsFormItem>
      </MarsForm>

      <div className="f-tac">
        <MarsButton onClick={() => mapWork.clear()}>清除</MarsButton>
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
    <p class="f-mb">单个裁剪面:</p>
    <div class="f-mb">
      <a-space>
        <mars-button @click="drawLine">按绘制线裁剪</mars-button>
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <mars-button @click="mapWork.clippingType('ZR')">切顶部</mars-button>
        <mars-button @click="mapWork.clippingType('Z')">切底部</mars-button>
        <mars-button @click="mapWork.clippingType('XR')">切东向</mars-button>
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <mars-button @click="mapWork.clippingType('X')">切西向</mars-button>
        <mars-button @click="mapWork.clippingType('Y')">切南向</mars-button>
        <mars-button @click="mapWork.clippingType('YR')">切北向</mars-button>
      </a-space>
    </div>

    <p class="f-mb">多个裁剪面:</p>
    <div class="f-mb">
      <a-space>
        <mars-button @click="drawExtent">绘制矩形</mars-button>
        <mars-button @click="drawPoly">绘制面</mars-button>
        <mars-button @click="drawPoly2">绘制面(外切）</mars-button>
      </a-space>
    </div>

    <p>裁剪面参数:</p>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">裁剪距离</span>
        <mars-slider @change="distance" v-model:value="distanceValue" :min="-100" :max="100" />
        <mars-input-number @change="txtDistance" v-model:value="distanceValue" :min="-100" :max="100" />米
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">斜切偏移量</span>
        <mars-slider @change="deviation" v-model:value="deviationValue" :min="-10" :max="10" />
        <mars-input-number @change="txtDeviation" v-model:value="deviationValue" :min="-10" :max="10" />米
      </a-space>
    </div>

    <div class="f-tac"><mars-button @click="clear">清除</mars-button></div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const distanceValue = ref<number>(0)
const deviationValue = ref<number>(0)

// 绘制线
const drawLine = () => {
  mapWork.drawLine()
}
// 绘制矩形
const drawExtent = () => {
  mapWork.drawExtent()
}
// 绘制面
const drawPoly = () => {
  mapWork.drawPoly()
}
// 绘制面(外切)
const drawPoly2 = () => {
  mapWork.drawPoly2()
}

const distance = () => {
  mapWork.rangeDistance(distanceValue.value)
}
const txtDistance = () => {
  mapWork.rangeDistance(distanceValue.value)
}

const deviation = () => {
  mapWork.rangeNormalZ(deviationValue.value)
}
const txtDeviation = () => {
  mapWork.rangeNormalZ(deviationValue.value)
}
const clear = () => {
  mapWork.clear()
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 100px;
}
.ant-input-number {
  width: 60px;
}
</style>

```

