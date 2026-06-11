# 键盘漫游模式

> **分类路径**: 控件 > 内置控件  
> **Main 路径**: `control/inside/keyboardRoam`  
> **缩略图**: `control-inside-keyboardRoam.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3230 |
| `index.tsx` | 948 |
| `index.vue` | 1236 |
| `map.js` | 2708 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.840726, lng: 117.25174, alt: 206, heading: 357, pitch: -25 },
    cameraController: {
      enableCollisionDetection: false
    }
  },
  control: {
    infoBox: false
  },
  layers: [
    {
      id: 1987,
      name: "教学楼",
      type: "3dtiles",
      url: "//data.mars3d.cn/3dtiles/bim-daxue/tileset.json",
      position: { lng: 117.251229, lat: 31.844015, alt: 31.2 },
      maximumScreenSpaceError: 16,
      maximumMemoryUsage: 1024,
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
  map = mapInstance // 记录map

  // 开启键盘漫游
  map.keyboardRoam.enabled = true

  map.keyboardRoam.minHeight = 80

  map.keyboardRoam.setOptions({
    moveStep: 10, // 平移步长 (米)。
    dirStep: 25, // 相机原地旋转步长，值越大步长越小。
    rotateStep: 1.0, // 相机围绕目标点旋转速率，0.3-2.0
    minPitch: 0.1, // 最小仰角  0-1
    maxPitch: 0.95 // 最大仰角  0-1
  })

  // 不按键一直自动往前走，调用stopMoveForward停止。
  // map.keyboardRoam.startMoveForward()

  // 相机原地左一直旋转
  // setInterval(function () {
  //     map.keyboardRoam.rotateCamera(mars3d.KeyboardType.LEFT_ROTATE);
  // }, 100);
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 修改步长
export function changeSlider(val) {
  if (val) {
    map.keyboardRoam.moveStep = val
  }
}

// 室内
export function centerAtDX1() {
  map.keyboardRoam.moveStep = 0.1 // 平移步长 (米)。
  map.keyboardRoam.dirStep = 50 // 相机原地旋转步长，值越大步长越小。
  map.keyboardRoam.rotateStep = 0.3 // 相机围绕目标点旋转速率，0.3-2.0

  map.setCameraView({ lat: 31.843804, lng: 117.250994, alt: 33, heading: 307, pitch: 1 })
}

// 室外
export function centerAtDX2() {
  map.keyboardRoam.moveStep = 10 // 平移步长 (米)。
  map.keyboardRoam.dirStep = 25 // 相机原地旋转步长，值越大步长越小。
  map.keyboardRoam.rotateStep = 1.0 // 相机围绕目标点旋转速率，0.3-2.0

  map.setCameraView({ lat: 31.829732, lng: 117.246797, alt: 773, heading: 357, pitch: -25 })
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
    <title>键盘漫游模式 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
        <tbody>
          <tr>
            <td>演示视角:</td>
            <td>
              <input type="button" class="btn btn-primary" value="室内" onclick="centerAtDX1()" />
              <input type="button" class="btn btn-primary" value="室外" onclick="centerAtDX2()" />
            </td>
          </tr>
          <tr>
            <td>移动步长:</td>
            <td>
              <input id="txtStep" title="平移的步长（单位：米）" />
            </td>
          </tr>
        </tbody>
      </table>
      <img src="/img/tietu/keyboard.png" alt="" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //滑动条
        $("#txtStep")
          .slider({
            min: 0.1,
            max: 300.0,
            step: 0.01,
            value: 10
          })
          .on("change", (e) => {
            //修改步长
            if (e && e.value) {
              changeSlider(e.value.newValue)
            }
          })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsForm, MarsFormItem, MarsPannel, MarsSlider } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { Space } from "antd"

function UIComponent() {
  return (
    <MarsPannel visible={true} right={10} top={10}>
      <MarsForm>
        <MarsFormItem label="演示视角：">
          <Space>
            <MarsButton onClick={() => mapWork.centerAtDX1()}>室内</MarsButton>
            <MarsButton onClick={() => mapWork.centerAtDX2()}>室外</MarsButton>
          </Space>
        </MarsFormItem>
        <MarsFormItem label="平移步长：">
          <MarsSlider onChange={(e) => mapWork.changeSlider(e)} min={0} max={300} step={0.01} style={{ width: "50%" }}></MarsSlider>
        </MarsFormItem>

        <MarsFormItem>
          <img src="/img/tietu/keyboard.png" alt="" />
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
        <span>演示视角：</span>
        <mars-button @click="onChangeCenterAtDX1">室内</mars-button>
        <mars-button @click="onChangeCenterAtDX2">室外</mars-button>
      </a-space>
    </div>
    <div class="f-mb sliderLength">
      <span title="平移的步长（单位：米）" class="tip-name">平移步长:</span>
      <mars-slider v-model:value="slideStep" @change="onChangeSlider" tooltipPlacement="bottom" :min="0" :max="300" :step="0.01" />
    </div>
    <div class="f-mb">
      <img src="/img/tietu/keyboard.png" alt="" />
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const slideStep = ref<number>(10)

const onChangeSlider = () => {
  mapWork.changeSlider(slideStep.value)
}
const onChangeCenterAtDX1 = () => {
  mapWork.centerAtDX1()
}
const onChangeCenterAtDX2 = () => {
  mapWork.centerAtDX2()
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 200px;
  display: inline-block;
}
.ant-row {
  margin-bottom: 10px;
}
.tip-name {
  line-height: 35px;
}
</style>

```

