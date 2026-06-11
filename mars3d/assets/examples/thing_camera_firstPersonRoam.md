# 第一人称贴地漫游

> **分类路径**: 地球场景控制 > 相机及视角控制  
> **Main 路径**: `thing/camera/firstPersonRoam`  
> **缩略图**: `thing-camera-firstPersonRoam.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3286 |
| `index.tsx` | 1323 |
| `index.vue` | 1174 |
| `map.js` | 1179 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let firstPersonRoam

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.929546, lng: 116.172289, alt: 559, heading: 168, pitch: -11 }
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

  firstPersonRoam = new mars3d.thing.FirstPersonRoam()
  map.addThing(firstPersonRoam)

  firstPersonRoam.startAutoForward()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 是否开启漫游
export function chkOpen(value) {
  firstPersonRoam.enabled = value
}

// 开始自动漫游
export function startAuto() {
  firstPersonRoam.startAutoForward()
}

// 停止自动漫游
export function stopAuto() {
  firstPersonRoam.stopAutoForward()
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
    <title>第一人称贴地漫游 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
      启用状态：
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkSkyline" class="styled" type="checkbox" checked />
        <label for="chkSkyline"> 是否开启 </label>
      </div>

      <div>键盘漫游：单击地图激活后按 W前进、 S后退、A左移、D右移</div>

      <div>
        自动漫游：
        <input type="button" class="btn btn-primary" value="开始自动漫游" id="btnStartAuto" />
        <input type="button" class="btn btn-primary" value="停止自动漫游" id="btnStopAuto" />
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 是否开启漫游
        $("#chkSkyline").change(function () {
          let value = $(this).is(":checked")
          chkOpen(value)
        })

        // 开始自动漫游
        $("#btnStartAuto").click(function () {
          if ($("#chkSkyline").is(":checked")) {
            startAuto()
          }
        })

        // 停止自动漫游
        $("#btnStopAuto").click(function () {
          stopAuto()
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
import { MarsFormItem, MarsSwitch, MarsButton, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent(props) {
  const [checkedValue, setValue] = useState(true)

  return (
    <MarsPannel visible={true} right="10" top="10">
      <MarsFormItem label="启用状态:">
        <MarsSwitch
          defaultChecked={checkedValue}
          onChange={(value) => {
            setValue(value)
            mapWork.chkOpen(value)
          }}
        ></MarsSwitch>
      </MarsFormItem>
      <MarsFormItem label="键盘漫游:">
        <span>单击地图激活后按 W前进、 S后退、A左移、D右移</span>
      </MarsFormItem>
      <MarsFormItem label="自动漫游:">
        <Space>
          <MarsButton
            onClick={() => {
              if (checkedValue) {
                mapWork.startAuto()
              }
            }}
          >
            开始自动漫游
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.stopAuto()
            }}
          >
            停止自动漫游
          </MarsButton>
        </Space>
      </MarsFormItem>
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
          <span>启用状态:</span>
          <a-checkbox @change="chkOpen" v-model:checked="checked">是否开启</a-checkbox>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span>键盘漫游:</span>
          <span>单击地图激活后按 W前进、 S后退、A左移、D右移</span>
        </a-space>
      </div>

      <div>
        <a-space>
          <span>自动漫游:</span>
          <mars-button @click="startAuto">开始自动漫游</mars-button>
          <mars-button @click="stopAuto">停止自动漫游</mars-button>
        </a-space>
      </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const checked = ref(true)

// 是否开启漫游
const chkOpen = () => {
  mapWork.chkOpen(checked.value)
}

// 开始自动漫游
const startAuto = () => {
  if (checked.value) {
    mapWork.startAuto()
  }
}

// 停止自动漫游
const stopAuto = () => {
  mapWork.stopAuto()
}
</script>

```

