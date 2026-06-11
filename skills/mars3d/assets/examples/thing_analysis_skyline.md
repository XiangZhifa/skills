# 天际线描边

> **分类路径**: 空间分析 > 综合空间分析  
> **Main 路径**: `thing/analysis/skyline`  
> **缩略图**: `thing-analysis-skyline.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2624 |
| `index.tsx` | 994 |
| `index.vue` | 916 |
| `map.js` | 1349 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let skyline

export const mapOptions = {
  scene: {
    center: { lat: 28.441881, lng: 119.482881, alt: 133, heading: 240, pitch: -2 },
    globe: {
      depthTestAgainstTerrain: true
    }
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

  // 加个模型，观看效果更佳
  const tiles3dLayer = new mars3d.layer.TilesetLayer({
    type: "3dtiles",
    name: "县城社区",
    url: "//data.mars3d.cn/3dtiles/qx-shequ/tileset.json",
    position: { alt: 11.5 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    show: true
  })
  map.addLayer(tiles3dLayer)

  skyline = new mars3d.thing.Skyline()
  map.addThing(skyline)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function changeColor() {
  skyline.color = Cesium.Color.fromRandom()
}

export function lineWidth(val) {
  skyline.width = val
}

export function isVChecked(value) {
  skyline.enabled = value
}

```


## index.html

```html
<!-- 2017-12-7 14:56:03 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
    <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
    <title>天际线描边</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,jquery.range,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .input-slider {
        width: 60px !important;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkSkyline" class="styled" type="checkbox" checked />
        <label for="chkSkyline"> 开启天际线 </label>
      </div>
      <div style="margin-top: 5px">
        线宽：
        <input
          id="lineWidth"
          class="input-slider"
          type="number"
          value="3"
          min="1"
          step="1"
          max="10"
          class="form-control"
          style="width: 100px"
        />（像素）

        <input id="randomCor" class="btn btn-primary" type="button" value="换色" />
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#chkSkyline").change(function () {
          let value = $(this).is(":checked")
          isVChecked(value)
        })

        $("#lineWidth").change(function () {
          let val = Number($(this).val())
          lineWidth(val)
        })

        $("#randomCor").click(function () {
          changeColor() // 随机颜色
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
import * as mapWork from "./map.js"

// 线宽
const lineWidth = (value: number) => {
  mapWork.lineWidth(value)
}

const isVChecked = (e: any) => {
  mapWork.isVChecked(e.target.checked)
}

function UIComponent() {
  return (
    <MarsPannel visible={true} top={10} right={10}>
      <div className="f-mb">
        <Space>
          <MarsCheckbox defaultChecked={true} onChange={isVChecked}>
            开启天际线
          </MarsCheckbox>
        </Space>
      </div>

      <div>
        <Space>
          <span>线宽(像素)</span>
          <MarsInputNumber style={{ width: "60px" }} defaultValue={3} min={1} max={10} onChange={lineWidth}></MarsInputNumber>
          <MarsButton onClick={() => mapWork.changeColor()}>换色</MarsButton>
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
      <a-checkbox @change="isVChecked" v-model:checked="checked">开启天际线</a-checkbox>
    </div>

    <a-space>
      <span>线宽(像素):</span>
      <mars-input-number @change="lineWidth" v-model:value="value" :min="1" :max="10" />
      <mars-button @click="changeColor">换色</mars-button>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const value = ref<number>(3)
const checked = ref(true)

// 换色
const changeColor = () => {
  mapWork.changeColor()
}

// 线宽
const lineWidth = () => {
  mapWork.lineWidth(value.value)
}

const isVChecked = () => {
  mapWork.isVChecked(checked.value)
}
</script>
<style scoped lang="less">
.ant-input-number {
  width: 60px !important;
}
</style>

```

