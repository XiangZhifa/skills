# 面相关计算

> **分类路径**: 空间分析 > GIS客户端分析  
> **Main 路径**: `thirdParty/turf/polygon`  
> **缩略图**: `thirdParty-turf-polygon.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.css` | 69 |
| `index.html` | 4086 |
| `index.tsx` | 2247 |
| `index.vue` | 1732 |
| `map.js` | 3856 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let graphicLayer // 矢量图层对象
let polygonsLayer

export const mapOptions = {
  scene: {
    center: { lat: 31.771917, lng: 117.373238, alt: 34263, heading: 336, pitch: -69 },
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

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  polygonsLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(polygonsLayer)

  const graphic = new mars3d.graphic.PolygonEntity({
    positions: [
      [117.271662, 31.870639, 21.49],
      [117.290605, 31.871517, 19.47],
      [117.302056, 31.858145, 16.27],
      [117.299439, 31.847545, 14.77],
      [117.267705, 31.8491, 22.11]
    ],
    style: {
      color: "#3388ff",
      opacity: 0.5,
      outline: true,
      outlineWidth: 2,
      outlineColor: "#ffffff"
    }
  })
  graphicLayer.addGraphic(graphic)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 绘制面
export function drawPolygon() {
  // 开始绘制
  graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: getColor(),
      opacity: 0.5,
      outline: true,
      outlineWidth: 2,
      outlineColor: "#ffffff"
    },
    success: (graphic) => {
      graphicLayer.clear()
      polygonsLayer.clear()
      graphicLayer.addGraphic(graphic)
    }
  })
}

// 旋转面
export function spinPolygons(angle) {
  clearGraphic()

  const graphic = graphicLayer.getGraphics()[0]
  const poly = graphic.toGeoJSON({ closure: true })

  const centerPoint = mars3d.LngLatPoint.fromCartesian(graphic.center).toArray() // 围绕执行旋转的点

  // truf旋转操作
  const rotatedPoly = turf.transformRotate(poly, angle, { pivot: centerPoint })

  const spinGraphic = mars3d.Util.geoJsonToGraphics(rotatedPoly, {
    style: {
      color: "#ff0000",
      opacity: 0.5,
      outline: true,
      outlineWidth: 2,
      outlineColor: "#ffffff"
    }
  })
  polygonsLayer.addGraphic(spinGraphic)
}

// 平移面
export function translationPolygons(offset) {
  clearGraphic()

  const graphic = graphicLayer.getGraphics()[0]
  const poly = graphic.toGeoJSON({ closure: true })

  // truf平移操作
  const rotatedPoly = turf.transformTranslate(poly, offset, 10)

  const spinGraphic = mars3d.Util.geoJsonToGraphics(rotatedPoly, {
    style: {
      color: "#ff0000",
      opacity: 0.5,
      outline: true,
      outlineWidth: 2,
      outlineColor: "#ffffff"
    }
  })
  polygonsLayer.addGraphic(spinGraphic)
}

// 缩放面
export function zoomPolygons(scale) {
  clearGraphic()

  if (scale === 0) {
    return
  }

  const graphic = graphicLayer.getGraphics()[0]
  const poly = graphic.toGeoJSON({ closure: true })

  // truf缩放操作
  const rotatedPoly = turf.transformScale(poly, scale)

  const spinGraphic = mars3d.Util.geoJsonToGraphics(rotatedPoly, {
    style: {
      color: "#ff0000",
      opacity: 0.5,
      outline: true,
      outlineWidth: 2,
      outlineColor: "#ffffff"
    }
  })
  polygonsLayer.addGraphic(spinGraphic)
}

function clearGraphic() {
  polygonsLayer.clear()
  graphicLayer.endDraw()
}

// 颜色
let index = 0
const colors = ["#99CCCC", "#66FF66", "#FF6666", "#00CCFF", "#00FF33", "#CC0000", "#CC00CC", "#CCFF00", "#0000FF"]
function getColor() {
  const i = index++ % colors.length
  return colors[i]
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
    <title>面相关计算 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .infoview .num_change {
        width: 70px;
        height: 25px;
        padding: 0 10px;
        margin-right: 10px;
      }
      .operation_polygons {
        margin: 15px 0;
      }
      input::-webkit-outer-spin-button,
      input::-webkit-inner-spin-button {
        -webkit-appearance: none !important;
      }
      input[type="number"] {
        -moz-appearance: textfield;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <div class="operation_polygons">
        原始数据：
        <button class="btn btn-primary" onclick="drawPolygon()" type="button">绘制面</button>
      </div>
      <div class="operation_polygons">
        旋转角度：<input type="number" class="num_change" id="spin" value="45" />
        <button class="btn btn-primary" id="spin_polygons" type="button">旋转面</button>
      </div>
      <div class="operation_polygons">
        平移距离：<input type="number" class="num_change" id="translation" value="1" />
        <!-- <br/> -->
        <!-- 平移方向：<input type="number" class="num_change" id="translation" value="1" /> -->
        <button class="btn btn-primary" id="translation_polygons" type="button">平移面</button>
      </div>
      <div class="operation_polygons">
        缩放比例：<input type="number" class="num_change" id="zoom" value="2" />
        <button class="btn btn-primary" id="zoom_polygons" type="button">缩放面</button>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 旋转面
        $("#spin_polygons").click(() => {
          spinPolygons(Number($("#spin").val()))
        })

        // 平移面
        $("#translation_polygons").click(() => {
          translationPolygons(Number($("#translation").val()))
        })

        // 缩放面
        $("#zoom_polygons").click(() => {
          zoomPolygons(Number($("#zoom").val()))
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsInputNumber } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useState } from "react"
import * as mapWork from "./map.js"
import "./index.css"

function UIComponent() {
  const [angle, setAngleVaue] = useState(45)
  const [distance, setDistanceVaue] = useState(1)
  const [scale, setScaleVaue] = useState(2)

  return (
    <MarsPannel visible={true} top={10} right={10}>
      <div className="f-mb">
        <Space>
          <span>原始数据:</span>
          <MarsButton onClick={() => mapWork.drawPolygon()}>绘制面</MarsButton>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>旋转角度:</span>
          <MarsInputNumber
            defaultValue={45}
            onChange={(value: number) => {
              setAngleVaue(value)
            }}
          ></MarsInputNumber>
          <MarsButton
            onClick={() => {
              mapWork.spinPolygons(angle)
            }}
          >
            旋转面
          </MarsButton>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>平移距离:</span>
          <MarsInputNumber
            value={distance}
            defaultValue={1}
            onChange={(value: number) => {
              setDistanceVaue(value)
            }}
          ></MarsInputNumber>

          <MarsButton
            onClick={() => {
              mapWork.translationPolygons(distance)
            }}
          >
            平移面
          </MarsButton>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>缩放比例:</span>
          <MarsInputNumber
            value={scale}
            min={0}
            max={10}
            defaultValue={2}
            onChange={(value: number) => {
              setScaleVaue(value)
            }}
          ></MarsInputNumber>

          <MarsButton
            onClick={() => {
              mapWork.zoomPolygons(scale)
            }}
          >
            缩放面
          </MarsButton>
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
        <span>原始数据:</span>
        <mars-button @click="drawPolygon">绘制面</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>旋转角度:</span>
        <mars-input-number v-model:value="angleValue" />
        <mars-button @click="spinPolygons">旋转面</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>平移距离:</span>
        <mars-input-number v-model:value="distanceValue" />
        <mars-button @click="translationPolygons">平移面</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>缩放比例:</span>
        <mars-input-number v-model:value="scaleValue" :min="0" :max="10" />
        <mars-button @click="zoomPolygons">缩放面</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { ref } from "vue"
import * as mapWork from "./map.js"

const angleValue = ref<number>(45) // 旋转的角度
const distanceValue = ref<number>(1) // 平移距离
const scaleValue = ref<number>(2) // 缩放比例

// 绘制面
const drawPolygon = () => {
  mapWork.drawPolygon()
}
// 旋转面
const spinPolygons = () => {
  mapWork.spinPolygons(angleValue.value)
}

// 平移面
const translationPolygons = () => {
  mapWork.translationPolygons(distanceValue.value)
}

// 缩放面
const zoomPolygons = () => {
  mapWork.zoomPolygons(scaleValue.value)
}
</script>
<style scoped lang="less">
:deep(.ant-input-number-input) {
  width: 80px !important;
}
</style>

```

