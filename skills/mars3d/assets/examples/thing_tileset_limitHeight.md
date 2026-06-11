# 限高分析

> **分类路径**: 3DTiles三维模型 > 模型相关分析  
> **Main 路径**: `thing/tileset/limitHeight`  
> **缩略图**: `thing-tileset-limitHeight.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3592 |
| `index.less` | 35 |
| `index.tsx` | 1596 |
| `index.vue` | 1094 |
| `map.js` | 3075 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let limitHeight

export const mapOptions = {
  scene: {
    center: { lat: 31.794547, lng: 117.21215, alt: 1672, heading: 18, pitch: -33 }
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

  // 加模型
  const tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "合肥天鹅湖",
    type: "3dtiles",
    url: "//data.mars3d.cn/3dtiles/qx-teh/tileset.json",
    position: { lng: 117.218434, lat: 31.81807, alt: 163 },
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 1024,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false,
    skipLevelOfDetail: true,
    preferLeaves: true
  })
  map.addLayer(tilesetLayer)

  // 限高分析类
  limitHeight = new mars3d.thing.LimitHeight({
    color: "rgba(255,0,0,0.5)",
    height: 80, // 限高
    bottomHeight: 32, // 模型地面的海拔高度（单位：米）
    positions: [
      [117.210446, 31.829032, 0],
      [117.226334, 31.826662, 0],
      [117.226694, 31.807882, 0],
      [117.209776, 31.808359, 0],
      [117.209778, 31.808341, 0]
    ]
  })
  map.addThing(limitHeight)

  // 自动读取模型的高度，但不一定准确。
  // tilesetLayer.on(mars3d.EventType.load, function (event) {
  //   limitHeight.bottomHeight = mars3d.LngLatPoint.fromCartesian(tilesetLayer.boundingSphere.center).alt
  // })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 滑动条
export function currHeight(value) {
  limitHeight.height = value
}

// 绘制矩形
export function drawExtent() {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#ffff00",
      opacity: 0.3,
      clampToGround: true
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      limitHeight.positions = positions

      map.graphicLayer.clear()
    }
  })
}

// 绘制面
export function drawPolygon() {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#ffff00",
      opacity: 0.3,
      clampToGround: true
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      limitHeight.positions = positions

      map.graphicLayer.clear()
      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标
    }
  })
}

export function clear() {
  limitHeight.clear()
  map.graphicLayer.clear()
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
    <title>限高分析 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
      <table id="paramView" class="mars-table">
        <tr>
          <td class="nametd">分析区域</td>
          <td>
            <input type="button" class="btn btn-primary" value="绘制矩形" id="btnDrawExtent" />
            <input type="button" class="btn btn-primary" value="绘制面" id="btnDrawPolygon" />
            <input type="button" class="btn btn-primary" value="清除" id="btnClear" />
          </td>
        </tr>
        <tr>
          <td class="nametd">限制高度</td>
          <td>
            <input id="range_currHeight" title="高度" />
          </td>
          <td style="width: 100px; display: inline-block">当前高度: <span id="lbl_nowHeight">80</span></td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#btnDrawPolygon").click(function () {
          drawPolygon()
        })

        $("#btnDrawExtent").click(function () {
          drawExtent()
        })

        $("#btnClear").click(function () {
          clear()
        })

        //滑动条
        $("#range_currHeight")
          .slider({ min: 0, max: 180, step: 0.1, value: 80 })
          .on("change", (e) => {
            if (e?.value) {
              let value = e.value.newValue
              currHeight(value)
              $("#lbl_nowHeight").html(value.toFixed(1))
            }
          })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { useState } from "react"
import * as mapWork from "./map.js"
import { MarsPannel, MarsButton, MarsSlider, MarsFormItem, MarsForm } from "@mars/components/MarsUI"
import { Space } from "antd"
import "./index.less"

function UIComponent(props) {
  const [limitHeight, setHeightValue] = useState(30)
  return (
    <MarsPannel visible={true} right="10" top="10" width={320}>
      <MarsForm {...{ labelCol: { span: 6 } }}>
        <MarsFormItem label="分析区域">
          <Space>
            <MarsButton
              onClick={() => {
                mapWork.drawExtent()
              }}
            >
              绘制矩形
            </MarsButton>

            <MarsButton
              onClick={() => {
                mapWork.drawPolygon()
              }}
            >
              绘制面
            </MarsButton>

            <MarsButton
              onClick={() => {
                mapWork.clear()
              }}
            >
              清除
            </MarsButton>
          </Space>
        </MarsFormItem>

        <MarsFormItem label="限定高度">
          <Space>
            <MarsSlider
              defaultValue={limitHeight}
              min={0}
              max={180}
              onChange={(data) => {
                setHeightValue(data)
                mapWork.currHeight(limitHeight)
              }}
            />
            <span> 高度 {limitHeight}</span>
          </Space>
        </MarsFormItem>
      </MarsForm>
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
        <span>分析区域</span>
        <mars-button @click="drawExtent">绘制矩形</mars-button>
        <mars-button @click="drawPolygon">绘制面</mars-button>
        <mars-button @click="clear">清除</mars-button>
      </a-space>
    </div>

    <a-space>
      <span>限定高度</span>
      <mars-slider @change="currHeight" v-model:value="inputValue" :min="0" :max="180" />高度{{ inputValue }}
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const inputValue = ref<number>(80)

const currHeight = () => {
  mapWork.currHeight(inputValue.value)
}
// 绘制矩形
const drawExtent = () => {
  mapWork.drawExtent()
}
// 绘制面
const drawPolygon = () => {
  mapWork.drawPolygon()
}
// 清除
const clear = () => {
  mapWork.clear()
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 150px;
}
.infoView {
  width: 300px;
}
</style>

```

