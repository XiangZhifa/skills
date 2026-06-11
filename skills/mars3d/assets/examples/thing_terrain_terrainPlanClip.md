# 地形开挖(planes方式)

> **分类路径**: 三维地形 > 地形相关分析  
> **Main 路径**: `thing/terrain/terrainPlanClip`  
> **缩略图**: `thing-terrain-terrainPlanClip.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4479 |
| `index.tsx` | 2153 |
| `index.vue` | 2506 |
| `map.js` | 3748 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let terrainPlanClip

export const mapOptions = {
  scene: {
    center: { lat: 31.840043, lng: 117.21586, alt: 554, heading: 0, pitch: -59 },
    globe: {
      depthTestAgainstTerrain: true
    }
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

  globalNotify("已知问题提示", `因为使用clippingPlanes接口，绘制多边形时，部分围合角度时会存在效果不对`)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function addLayer(height) {
  // 管网模型图层
  const tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "地下管网",
    url: "//data.mars3d.cn/3dtiles/max-piping/tileset.json",
    position: { lng: 117.215457, lat: 31.843363, alt: -3.6 },
    rotation: { z: 336.7 },
    maximumScreenSpaceError: 2,
    maximumMemoryUsage: 1024,
    highlight: { type: "click", color: "#00FFFF" },
    popup: "all",
    center: { lat: 31.840525, lng: 117.217024, alt: 495.12, heading: 0, pitch: -59.3, roll: 0 }
  })
  map.addLayer(tilesetLayer)

  terrainPlanClip = new mars3d.thing.TerrainPlanClip({
    positions: [
      [117.214491, 31.841736, 42.83],
      [117.21764, 31.841736, 42.83],
      [117.21764, 31.843807, 42.83],
      [117.214491, 31.843807, 42.83]
    ],
    diffHeight: height, // 井的深度
    image: "img/textures/poly-stone.jpg", // 边界墙材质
    imageBottom: "img/textures/poly-soil.jpg", // 底部区域材质
    splitNum: 50 // 井边界插值数
  })
  map.addThing(terrainPlanClip)
}

// 是否挖地
export function chkClippingPlanes(val) {
  terrainPlanClip.enabled = val
}

// 是否外切割
export function chkUnionClippingRegions(val) {
  terrainPlanClip.clipOutSide = val
}

// 是否深度检测
export function chkTestTerrain(val) {
  map.scene.globe.depthTestAgainstTerrain = val
}

// 改变切割的深度
export function changeClipHeight(val) {
  terrainPlanClip.diffHeight = val
}

// 添加矩形
export function btnDrawExtent() {
  terrainPlanClip.clear() // 清除挖地区域

  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      // 挖地区域
      terrainPlanClip.positions = positions
    }
  })
}

// 添加多边形
export function btnDraw() {
  terrainPlanClip.clear() // 清除挖地区域

  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      // 挖地区域
      terrainPlanClip.positions = positions
    }
  })
}
// 清除
export function removeAll() {
  terrainPlanClip.clear() // 清除挖地区域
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
    <title>地形挖掘 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

    <!-- 面板 -->
    <div class="infoview">
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkClippingPlanes" class="styled" type="checkbox" checked />
        <label for="chkClippingPlanes"> 是否挖地 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkUnionClippingRegions" class="styled" type="checkbox" />
        <label for="chkUnionClippingRegions"> 是否外切割 </label>
      </div>

      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkTestTerrain" class="styled" type="checkbox" checked />
        <label for="chkTestTerrain"> 深度检测 </label>
      </div>

      <div>
        开挖深度：
        <input id="txtHeight" type="number" value="30" min="-500" step="1" max="999" class="form-control" style="width: 100px" />（米）

        <input type="button" class="btn btn-primary" value="绘制矩形" id="btnDrawExtent" />
        <input type="button" class="btn btn-primary" value="绘制多边形" id="btnDraw" />
        <input type="button" class="btn btn-primary" value="清除" id="clearWJ" />
      </div>
    </div>


    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        let height = Number($("#txtHeight").val())
        addLayer(height) // 添加数据

        $("#clearWJ").click(function () {
          removeAll() //清除挖地区域
        })

        // 添加多边形
        $("#btnDraw").click(function () {
          btnDraw()
        })

        // 添加矩形
        $("#btnDrawExtent").click(function () {
          btnDrawExtent()
        })

        // 深度检测
        $("#chkTestTerrain").change(function () {
          let val = $(this).is(":checked")
          chkTestTerrain(val)
        })

        // 是否挖地
        $("#chkClippingPlanes").change(function () {
          let val = $(this).is(":checked")
          chkClippingPlanes(val)
        })

        // 是否外切割
        $("#chkUnionClippingRegions").change(function () {
          let val = $(this).is(":checked")
          chkUnionClippingRegions(val)
        })

        // 改变切割的深度
        $("#txtHeight").change(function () {
          let num = Number($(this).val())
          changeClipHeight(num)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsCheckbox, MarsInputNumber } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useCallback, useEffect, useState } from "react"
import * as mapWork from "./map.js"

function UIComponent() {
  const [height, setHeight] = useState(30) // 地形开挖深度

  useEffect(() => {
    mapWork.addLayer(height)
  }, [])

  // 改变切割的深度
  const changeClipHeight = useCallback((height: number) => {
    setHeight(height)
    mapWork.changeClipHeight(height)
  }, [])

  return (
    <MarsPannel visible={true} top={10} right={10}>
      <div className="f-mb">
        <Space>
          <MarsCheckbox defaultChecked onChange={chkClippingPlanes}>
            是否挖地
          </MarsCheckbox>
          <MarsCheckbox onChange={chkUnionClippingRegions}>是否外切割</MarsCheckbox>
          <MarsCheckbox defaultChecked onChange={chkTestTerrain}>
            深度检测
          </MarsCheckbox>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>开挖深度</span>
          <MarsInputNumber min={-500} max={999} value={height} onChange={changeClipHeight}></MarsInputNumber>（米）
        </Space>
      </div>
      <div>
        <Space>
          <MarsButton onClick={drawExtent}>添加矩形</MarsButton>
          <MarsButton onClick={drawPolygon}>添加多边行</MarsButton>
          <MarsButton onClick={removeAll}>清除</MarsButton>
        </Space>
      </div>
    </MarsPannel>
  )
}

// 是否挖地
const chkClippingPlanes = (val: any) => {
  mapWork.chkClippingPlanes(val.target.checked)
}

// 是否外切割
const chkUnionClippingRegions = (val: any) => {
  mapWork.chkUnionClippingRegions(val.target.checked)
}

// 深度检测
const chkTestTerrain = (val: any) => {
  mapWork.chkTestTerrain(val.target.checked)
}

// 添加矩形
const drawExtent = () => {
  mapWork.btnDrawExtent()
}

// 添加多边形
const drawPolygon = () => {
  mapWork.btnDraw()
}
// 清除
const removeAll = () => {
  mapWork.removeAll()
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-form>
      <div class="f-mb">
        <a-space>
          <a-checkbox v-model:checked="formState.enabledWadi" @change="chkClippingPlanes"> 是否挖地 </a-checkbox>
          <a-checkbox v-model:checked="formState.enabledWaiqiege" @change="chkUnionClippingRegions"> 是否外切割 </a-checkbox>
          <a-checkbox v-model:checked="formState.enabledShendu" @change="chkTestTerrain"> 深度检测 </a-checkbox>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span>开挖深度:</span>
          <mars-input-number v-model:value="formState.txtHeight" @change="changeClipHeight" :step="1" :min="-500" :max="999" />
          <span>（米）</span>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <mars-button @click="btnDrawExtent">添加矩形</mars-button>
          <mars-button @click="btnDraw">添加多边行</mars-button>
          <mars-button @click="removeAll">清除</mars-button>
        </a-space>
      </div>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledWadi: boolean
  enabledWaiqiege: boolean
  enabledShendu: boolean
  txtHeight: number
}

const formState: UnwrapRef<FormState> = reactive({
  enabledWadi: true,
  enabledWaiqiege: false,
  enabledShendu: true,
  txtHeight: 30
})

onMounted(() => {
  mapWork.addLayer(formState.txtHeight)
})

// 是否挖地
const chkClippingPlanes = () => {
  mapWork.chkClippingPlanes(formState.enabledWadi)
}

// 是否外切割
const chkUnionClippingRegions = () => {
  mapWork.chkUnionClippingRegions(formState.enabledWaiqiege)
}

// 深度检测
const chkTestTerrain = () => {
  mapWork.chkTestTerrain(formState.enabledShendu)
}

// 添加矩形
const btnDrawExtent = () => {
  mapWork.btnDrawExtent()
}

// 添加多边形
const btnDraw = () => {
  mapWork.btnDraw()
}

// 清除
const removeAll = () => {
  mapWork.removeAll()
  // 是否挖地和外切割
  formState.enabledWaiqiege = false
  formState.enabledWadi = true
}

// 改变切割的深度
const changeClipHeight = () => {
  mapWork.changeClipHeight(formState.txtHeight)
}
</script>
<style scoped lang="less">
.ant-input-number {
  width: 100px !important;
}
</style>

```

