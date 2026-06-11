# 水域面

> **分类路径**: 矢量图层 > GeoJson矢量图层  
> **Main 路径**: `layer-graphic/geojson/water`  
> **缩略图**: `layerg-geojson-water.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3499 |
| `index.tsx` | 1497 |
| `index.vue` | 1242 |
| `map.js` | 5166 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

let graphic
let waterLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 29.791718, lng: 121.479859, alt: 29, heading: 187, pitch: -14 }
  },
  layers: [
    {
      type: "3dtiles",
      name: "整体模型",
      url: "//data.mars3d.cn/3dtiles/max-fsdzm/tileset.json",
      position: { alt: 15.2 },
      maximumScreenSpaceError: 1,
      maximumMemoryUsage: 1024,
      show: true
    },
    {
      type: "geojson",
      name: "河流(面状)",
      url: "//data.mars3d.cn/file/geojson/hedao-nei.json",
      symbol: {
        type: "waterC",
        styleOptions: {
          height: 17, // 水面高度
          normalMap: "img/textures/waterNormals.jpg", // 水正常扰动的法线图
          frequency: 8000.0, // 控制波数的数字。
          animationSpeed: 0.02, // 控制水的动画速度的数字。
          amplitude: 5.0, // 控制水波振幅的数字。
          specularIntensity: 0.8, // 控制镜面反射强度的数字。
          baseWaterColor: "#006ab4", // rgba颜色对象基础颜色的水。#00ffff,#00baff,#006ab4
          blendColor: "#006ab4", // 从水中混合到非水域时使用的rgba颜色对象。
          opacity: 0.4, // 透明度
          clampToGround: false // 是否贴地
        }
      },
      show: true
    }
  ]
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map

  waterLayer = new mars3d.layer.GeoJsonLayer({
    name: "河流(面状)",
    url: "//data.mars3d.cn/file/geojson/hedao-wai.json",
    symbol: {
      type: "waterC",
      styleOptions: {
        height: 16, // 水面高度
        normalMap: "img/textures/waterNormals.jpg", // 水正常扰动的法线图
        frequency: 8000.0, // 控制波数的数字。
        animationSpeed: 0.02, // 控制水的动画速度的数字。
        amplitude: 5.0, // 控制水波振幅的数字。
        specularIntensity: 0.8, // 控制镜面反射强度的数字。
        baseWaterColor: "#006ab4", // rgba颜色对象基础颜色的水。#00ffff,#00baff,#006ab4
        blendColor: "#006ab4", // 从水中混合到非水域时使用的rgba颜色对象。
        opacity: 0.4, // 透明度
        clampToGround: false // 是否贴地
      }
    }
  })
  map.addLayer(waterLayer)

  // 绑定事件
  waterLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)
  })
  waterLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })

  // 闸门的控制
  graphic = new mars3d.graphic.ModelEntity({
    name: "闸门",
    position: [121.479813, 29.791278, 16],
    style: {
      url: "//data.mars3d.cn/gltf/mars/zhamen.glb",
      heading: 105
    }
  })
  map.graphicLayer.addGraphic(graphic)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

const minHeight = 16
let timeInv
// 高度更新
 function updateHeight(height) {
  graphic.height = height // 阀门高度
  waterLayer.eachGraphic((graphic) => {
    graphic.updateHeight(height) // 水域高度变化
  })
}

/**
 * 开启阀门
 *
 * @export
 * @param {number} height  阀门高度  单位: m
 * @param {number} time //时间 单位:s
 * @returns {void} 无
 */
export function openZm(height, time) {
  let thisHeight = minHeight // 当前高度
  const endHeight = height + minHeight // 结束高度

  const step = time / 0.1 // 步长
  const stepHeight = (endHeight - thisHeight) / step // 每次阀门、水面上移高度

  // 再次点击"开启"时从当前位置开启
  updateHeight(thisHeight)

  clearInterval(timeInv)
  timeInv = setInterval(() => {
    thisHeight += stepHeight // 上移后的当前高度,相当于时实更新

    if (thisHeight >= endHeight) {
      thisHeight = endHeight
      clearInterval(timeInv) // 清除定时器,当前阀门的高度值等于结束时阀门的高度值时，停止上移，关闭定时器
    }
    updateHeight(thisHeight)
  }, 100)
}

/**
 * 关闭阀门
 *
 * @export
 * @param {number} height  阀门高度 单位: m
 * @param {number} time //时间 单位:s
 * @returns {void} 无
 */
export function closeZm(height, time) {
  let thisHeight = height + minHeight
  const endHeight = minHeight

  const step = time / 0.1
  const stepHeight = (endHeight - thisHeight) / step

  updateHeight(thisHeight)

  clearInterval(timeInv)
  timeInv = setInterval(() => {
    thisHeight += stepHeight

    if (thisHeight <= endHeight) {
      thisHeight = endHeight
      clearInterval(timeInv)
    }
    updateHeight(thisHeight)
  }, 100)
}

```


## index.html

```html
<!-- 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
    <title>水域GeoJson图层 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .lable-input {
        line-height: 30px;
        margin-right: 5px;
      }
      .btn {
        margin-left: 10px;
      }
      .text-right {
        margin-left: 34px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview" style="width: 230px; text-align: center">
      <h4>闸门控制</h4>
      <div class="input-group">
        <div class="lable-input">高度(米):</div>
        <input type="number" id="txt_zmmi" class="form-control" min="0" max="4" step="0.1" value="2" aria-describedby="basic-addon1" />
      </div>
      <div class="input-group">
        <div class="lable-input">时长(秒):</div>

        <input type="number" id="txt_zmmiao" class="form-control" min="0" max="10" step="1" value="3" aria-describedby="basic-addon1" />
      </div>

      <div class="input-group text-right">
        <input id="btnOpenZm" type="button" class="btn btn-primary" value="开启" />
        <input id="btnCloseZm" type="button" class="btn btn-primary" value="关闭" />
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      //开启阀门
      $("#btnOpenZm").click(() => {
        let time = Number($("#txt_zmmiao").val())
        let height = Number($("#txt_zmmi").val())
        openZm(height, time)
      })

      //关闭阀门
      $("#btnCloseZm").click(() => {
        let time = Number($("#txt_zmmiao").val())
        let height = Number($("#txt_zmmi").val())
        closeZm(height, time)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsButton, MarsFormItem, MarsInputNumber, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useState } from "react"

function UIComponent(props) {
  const [height, setHeight] = useState(2.0)
  const [time, setTime] = useState(3.0)

  return (
    <MarsPannel visible={true} right="10" top="10">
      <div className="f-tac f-mb">闸门控制</div>

      <MarsFormItem label="高度（米）">
        <MarsInputNumber
          defaultValue={height}
          {...{ min: 0, max: 10, step: 0.1 }}
          onChange={(data: number) => {
            setHeight(data)
          }}
        ></MarsInputNumber>
      </MarsFormItem>

      <MarsFormItem label="时长（秒）">
        <MarsInputNumber
          defaultValue={time}
          {...{ min: 0, max: 4, step: 0.1 }}
          onChange={(data: number) => {
            setTime(data)
          }}
        ></MarsInputNumber>
      </MarsFormItem>

      <div className="f-tac">
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.openZm(height, time)
            }}
          >
            开启
          </MarsButton>

          <MarsButton
            onClick={() => {
              mapWork.closeZm(height, time)
            }}
          >
            关闭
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
    <div class="f-mb title">闸门控制</div>

    <a-form class="f-mb">
      <a-form-item label="高度（米）">
        <mars-input-number v-model:value="formState.height" :min="0" :max="4" :step="0.1" />
      </a-form-item>
      <a-form-item label="时长（秒）">
        <mars-input-number v-model:value="formState.time" :min="0" :max="10" :step="0.1" />
      </a-form-item>
    </a-form>

    <div class="f-tac">
      <a-space>
        <mars-button @click="openZm">开启</mars-button>
        <mars-button @click="closeZm">关闭</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  height: number
  time: number
}
const formState: UnwrapRef<FormState> = reactive({
  height: 2,
  time: 3
})

const openZm = () => {
  mapWork.openZm(formState.height, formState.time)
}
const closeZm = () => {
  mapWork.closeZm(formState.height, formState.time)
}
</script>
<style lang="less" scoped>
.title{
  color: #fff;
  text-align: center;
}
</style>

```

