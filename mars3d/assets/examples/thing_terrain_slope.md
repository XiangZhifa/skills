# 坡度坡向

> **分类路径**: 三维地形 > 地形相关分析  
> **Main 路径**: `thing/terrain/slope`  
> **缩略图**: `thing-terrain-slope.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4191 |
| `index.tsx` | 1747 |
| `index.vue` | 1612 |
| `map.js` | 4115 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let slope
let contourLine
let graphicLayer
/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map
  addSlope()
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

function addSlope() {
  // 剖度坡向
  slope = new mars3d.thing.Slope({
    arrow: {
      scale: 0.3, // 箭头长度的比例（范围0.1-0.9）
      color: Cesium.Color.YELLOW,
      width: 15, // 箭头宽度
      show: true
    },
    tooltip: function (event) {
      const attr = event.graphic?.attr
      return `坡度: ${attr.slopeStr1}  (${attr.slopeStr2})<br />坡向: ${attr.direction}°`
    }
  })
  map.addThing(slope)

  slope.on(mars3d.EventType.end, function (event) {
    console.log("分析完成", event)
    // event.data[0] 数组内返回值说明： {
    //     position:position,  //坐标位置
    //     slope: slopeValDou, //度数法值，α(坡度)=arc tan (高程差/水平距离)
    //     slopeStr1: text1,   //度数法值字符串
    //     slopeStr2: text2,   //百分比法值字符串，坡度 = (高程差/水平距离)x100%
    //     direction: slopeAngle //坡向值（0-360度）
    // }
  })

  // 渲染效果
  contourLine = new mars3d.thing.ContourLine({
    contourShow: false, // 是否显示等高线
    shadingType: "none", // 地表渲染效果类型:无nono, 高程 elevation, 坡度slope, 坡向aspect
    shadingAlpha: 0.6 /// 地表渲染的透明度
  })
  map.addThing(contourLine)
}

// 添加矩形
export function btnDrawExtent(splitNum) {
  clearAll()
  graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      contourLine.positions = positions

      slope.add(positions, {
        splitNum: splitNum, // splitNum插值分割的个数
        radius: 1, // 缓冲半径（影响坡度坡向的精度）
        count: 4 // 缓冲的数量（影响坡度坡向的精度）会求周边(count*4)个点
      })
    }
  })
}

// 绘制多边形
export function btnDraw(splitNum) {
  clearAll()
  graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#29cf34",
      opacity: 0.3,
      outline: true,
      outlineColor: "#ffffff",
      clampToGround: true
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      contourLine.positions = positions

      slope.add(positions, {
        splitNum: splitNum, // splitNum插值分割的个数
        radius: 1, // 缓冲半径（影响坡度坡向的精度）
        count: 4 // 缓冲的数量（影响坡度坡向的精度）会求周边(count*4)个点
      })
    }
  })
}

// 添加点
export function btnDrawPoint() {
  clearAll()

  graphicLayer.startDraw({
    type: "point",
    style: {
      color: "#ffff00"
    },
    success: function (graphic) {
      const positions = graphic.positionsShow
      graphicLayer.clear()

      slope.add(positions)
    }
  })
}
// 改变阴影
export function changeShadingType(val) {
  contourLine.shadingType = val
}

export function clearAll() {
  slope.clear()
  contourLine.clear()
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
    <title>坡度坡向 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>
    <div class="infoview">
      <div>
        插值数:
        <input id="txtSplitNum" type="number" value="10" step="1" min="1" max="9999" class="form-control" style="width: 100px" />

        <button type="button" id="btnDrawExtent" class="btn btn-default">绘制矩形</button>
        <button type="button" id="btnDrawPolygon" class="btn btn-default">绘制多边形</button>
        <button type="button" id="btnDrawPoint" class="btn btn-default">绘制点</button>
        <button type="button" id="btnClear" class="btn btn-default">清除</button>
      </div>
      <div style="margin-top: 10px">
        地表渲染：
        <div class="radio radio-info radio-inline">
          <input type="radio" id="shadingMaterials1" name="shadingMaterials" value="none" checked />
          <label for="shadingMaterials1">无阴影 </label>
        </div>
        <div class="radio radio-info radio-inline">
          <input type="radio" id="shadingMaterials3" name="shadingMaterials" value="slope" />
          <label for="shadingMaterials3">坡度 </label>
        </div>
        <div class="radio radio-info radio-inline">
          <input type="radio" id="shadingMaterials4" name="shadingMaterials" value="aspect" />
          <label for="shadingMaterials4">坡向 </label>
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let slope
      let contourLine

      function initUI(options) {
        // 改变阴影
        $("input[type=radio][name=shadingMaterials]").change(function () {
          changeShadingType(this.value)
        })

        // 添加矩形
        $("#btnDrawExtent").click(function () {
          btnDrawExtent(Number($("#txtSplitNum").val()))
        })

        // 绘制多边形
        $("#btnDrawPolygon").click(function () {
          btnDraw(Number($("#txtSplitNum").val()))
        })

        // 绘制点
        $("#btnDrawPoint").click(function () {
          btnDrawPoint()
        })

        $("#btnClear").click(function () {
          clearAll()
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsInputNumber, MarsRadio, MarsRadioGroup } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"

let splitNum: number
// 插值数
const numberChange = (value: number) => {
  splitNum = value
}

// 添加矩形
const drawExtent = () => {
  mapWork.btnDrawExtent(splitNum)
}

// 添加多边形
const drawPolygon = () => {
  mapWork.btnDraw(splitNum)
}

// 改变阴影
const changeShadingType = (e) => {
  mapWork.changeShadingType(e.target.value)
}

function UIComponent() {
  return (
    <MarsPannel visible={true} top={10} right={10} height={90}>
      <div className="f-mb">
        <Space>
          <span className="mars-pannel-item-label">插值数</span>
          <div style={{ width: "70px" }}>
            <MarsInputNumber defaultValue={10} min={1} max={999} onChange={numberChange} />
          </div>
          <MarsButton onClick={drawExtent}>添加矩形</MarsButton>
          <MarsButton onClick={drawPolygon}>添加多边形</MarsButton>
          <MarsButton onClick={() => mapWork.btnDrawPoint()}>添加点</MarsButton>
          <MarsButton onClick={() => mapWork.clearAll()}>清除</MarsButton>
        </Space>
      </div>

      <div>
        <Space>
          <span className="mars-pannel-item-label">地表渲染</span>
          <MarsRadioGroup onChange={changeShadingType} defaultValue={"none"}>
            <MarsRadio value={"none"}>无阴影</MarsRadio>
            <MarsRadio value={"slope"}>坡度</MarsRadio>
            <MarsRadio value={"aspect"}>坡向</MarsRadio>
          </MarsRadioGroup>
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
    <a-form>
      <a-form-item label="插值数">
        <a-space>
          <mars-input-number v-model:value="txtSplitNum" :step="1" :min="1" :max="999" />
          <mars-button @click="btnDrawExtent">添加矩形</mars-button>
          <mars-button @click="btnDraw">添加多边形</mars-button>
          <mars-button @click="btnDrawPoint">添加点</mars-button>
          <mars-button @click="clearAll">清除</mars-button>
        </a-space>
      </a-form-item>

      <a-form-item label="地表渲染">
        <a-radio-group v-model:value="radio" @change="changeShadingType">
          <a-radio value="none">无阴影</a-radio>
          <a-radio value="slope">坡度</a-radio>
          <a-radio value="aspect">坡向</a-radio>
        </a-radio-group>
      </a-form-item>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref, toRaw } from "vue"
import * as mapWork from "./map.js"

const txtSplitNum = ref(10)
const radio = ref("none")

// 添加矩形
const btnDrawExtent = () => {
  mapWork.btnDrawExtent(toRaw(txtSplitNum.value))
}
// 添加多边形
const btnDraw = () => {
  mapWork.btnDraw(toRaw(txtSplitNum.value))
}
// 添加点
const btnDrawPoint = () => {
  mapWork.btnDrawPoint()
}
// 清除
const clearAll = () => {
  mapWork.clearAll()
}

// 改变阴影
const changeShadingType = () => {
  mapWork.changeShadingType(toRaw(radio.value))
}
</script>
<style scoped lang="less">
.ant-input-number {
  width: 70px !important;
}
</style>

```

