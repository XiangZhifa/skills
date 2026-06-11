# 生成网格

> **分类路径**: 空间分析 > GIS客户端分析  
> **Main 路径**: `thirdParty/turf/grid`  
> **缩略图**: `thirdParty-turf-grid.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3716 |
| `index.tsx` | 1793 |
| `index.vue` | 1313 |
| `map.js` | 2636 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let graphicLayer // 矢量图层对象

export const mapOptions = {
  scene: {
    center: { lat: 31.255881, lng: 117.271026, alt: 60133, heading: 0, pitch: -46 }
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

const turfOptions = { units: "kilometers" }
const bbox = [116.984788, 31.625909, 117.484068, 32.021504]

// 蜂窝网格
export function hexGrid(cellSide) {
  const geojson = turf.hexGrid(bbox, cellSide, turfOptions)
  drawPolyon(geojson)
}

// 点网格
export function pointGrid(cellSide) {
  const geojson = turf.pointGrid(bbox, cellSide, turfOptions)
  drawPoint(geojson)
}

// 正方形网格
export function squareGrid(cellSide) {
  const geojson = turf.squareGrid(bbox, cellSide, turfOptions)
  drawPolyon(geojson)
}

// 三角形网格
export function triangleGrid(cellSide) {
  const geojson = turf.triangleGrid(bbox, cellSide, turfOptions)
  drawPolyon(geojson)
}

// 蜂窝网格、正方形网格、三角形网格
function drawPolyon(geojson) {
  graphicLayer.clear()
  const polygons = mars3d.Util.geoJsonToGraphics(geojson) // 解析geojson

  for (let i = 0; i < polygons.length; i++) {
    const item = polygons[i]

    const graphic = new mars3d.graphic.PolygonEntity({
      positions: item.positions,
      style: {
        color: "#ffff00",
        opacity: 0.2,
        outline: true,
        outlineWidth: 2,
        outlineColor: "#ffff00",
        outlineOpacity: 0.5,
        clampToGround: true
      },
      attr: item.attr,
      popup: "第" + i + "个"
    })
    graphicLayer.addGraphic(graphic)
  }
}

// 点网格
export function drawPoint(geojson) {
  graphicLayer.clear()

  const points = mars3d.Util.geoJsonToGraphics(geojson) // 解析geojson

  for (let i = 0; i < points.length; i++) {
    const item = points[i]

    const graphic = new mars3d.graphic.PointPrimitive({
      position: item.position,
      style: {
        color: "#ffff00",
        pixelSize: 8
      },
      popup: "第" + i + "个"
    })
    graphicLayer.addGraphic(graphic)
  }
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
    <title>生成网格 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />

    <style>
      .infoview input {
        vertical-align: middle;
        padding-top: 2px;
        padding-bottom: 2px;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <div>步长: <input id="stepVlaue" type="number" style="width: 60px" min="0" value="5" />公里 &nbsp;&nbsp;</div>

      <div>
        类型:
        <input type="radio" name="grid" value="point" />点 <input type="radio" name="grid" value="triangle" />三角网
        <input type="radio" name="grid" value="square" />方格网 <input type="radio" name="grid" value="hex" />蜂窝网
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let gridType // 类型
      function initUI(options) {
        gridType = $('input:radio[name="grid"]').val() // 类型
        const step = $("#stepVlaue").val()

        //按按钮切换
        $('input:radio[name="grid"]').change(function () {
          gridType = $(this).val()
          const cellSide = $("#stepVlaue").val()
          creatGrid(step)
        })

        //步长改变
        $("#stepVlaue").change(function () {
          const cellSide = $(this).val()
          creatGrid(step)
        })
      }

      function creatGrid(step) {
        switch (gridType) {
          case "point":
            pointGrid(step)
            break

          case "triangle":
            triangleGrid(step)
            break

          case "square":
            squareGrid(step)
            break

          case "hex":
            hexGrid(step)
            break

          default:
            break
        }
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsInputNumber, MarsRadioGroup, MarsRadio } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useState } from "react"
import * as mapWork from "./map.js"

let gridType: string

function UIComponent() {
  const [step, setStep] = useState(5)
  const [type, setType] = useState("")

  const stepChange = (value: number) => {
    setStep(value)
    creatGrid()
  }

  const onChangeGrid = (e: any) => {
    gridType = e.target.value
    setType(e.target.value)
    creatGrid()
  }

  const creatGrid = () => {
    switch (gridType) {
      case "point":
        mapWork.pointGrid(step)
        break

      case "triangle":
        mapWork.triangleGrid(step)
        break

      case "square":
        mapWork.squareGrid(step)
        break

      case "hex":
        mapWork.hexGrid(step)
        break

      default:
        break
    }
  }

  return (
    <MarsPannel visible={true} top={10} right={10} height={100}>
      <div className="f-mb">
        <Space>
          <span>步长:</span>
          <MarsInputNumber value={step} min={1} max={10} onChange={stepChange}></MarsInputNumber>公里
          <MarsButton
            onClick={() => {
              mapWork.pointGrid(step)
            }}
          ></MarsButton>
        </Space>
      </div>

      <Space>
        <span>类型:</span>
        <MarsRadioGroup onChange={onChangeGrid}>
          <MarsRadio value="point">点</MarsRadio>
          <MarsRadio value="triangle">三角网</MarsRadio>
          <MarsRadio value="square">方格网</MarsRadio>
          <MarsRadio value="hex">蜂窝网</MarsRadio>
        </MarsRadioGroup>
      </Space>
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
        <span>步长:</span>
        <mars-input-number v-model:value="step" :min="1" :max="10" @change="onChangeGrid" />
        公里
      </a-space>
    </div>

    <a-space>
      <span>类型:</span>
      <a-radio-group v-model:value="gridType" name="grid" @change="onChangeGrid">
        <a-radio value="point">点</a-radio>
        <a-radio value="triangle">三角网</a-radio>
        <a-radio value="square">方格网</a-radio>
        <a-radio value="hex">蜂窝网</a-radio>
      </a-radio-group>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const gridType = ref("")
const step = ref<number>(5)

const onChangeGrid = () => {
  switch (gridType.value) {
    case "point":
      mapWork.pointGrid(step.value)
      break

    case "triangle":
      mapWork.triangleGrid(step.value)
      break

    case "square":
      mapWork.squareGrid(step.value)
      break

    case "hex":
      mapWork.hexGrid(step.value)
      break

    default:
      break
  }
}
</script>
<style scoped lang="less">
.ant-input-number {
  width: 100px !important;
}
</style>

```

