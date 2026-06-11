# 街景操作习惯

> **分类路径**: 地球场景控制 > 鼠标交互控制  
> **Main 路径**: `thing/camera/streetView`  
> **缩略图**: `thing-camera-streetView.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3524 |
| `index.tsx` | 1523 |
| `index.vue` | 1182 |
| `map.js` | 1356 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let streetView

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  streetView = new mars3d.thing.StreetView({
    rotateSpeed: 30, // 右键拖动的移动度数，旋转的方向和速度，正负控制方向。
    windingPointDirection: false, /// 绕点旋转方向 true逆时针，false顺时针
    windingPointTime: 30, // 绕点旋转的一周时长(秒)，控制速度。
    windingPointAngle: 360, // 旋转的角度后自动停止
    heightStep: 0.2, // 升高或降低相机高度比例，当前相机高度的比例
    moveStep: 0.1, // 左键双击定位的移动比例，当前视距的比例
    moveDuration: 3 // 左键双击定位动画时长，不指定时cesium内部自动计算的
  })
  map.addThing(streetView)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function shadingMaterials(val) {
  if (val === 1) {
    streetView.enabled = true
  } else {
    streetView.enabled = false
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
    <title>街景操作习惯 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
      <div class="radio radio-info radio-inline">
        <input type="radio" id="shadingMaterials1" name="shadingMaterials" value="1" checked />
        <label for="shadingMaterials1">街景操作习惯</label>
      </div>
      <div class="radio radio-info radio-inline">
        <input type="radio" id="shadingMaterials2" name="shadingMaterials" value="0" />
        <label for="shadingMaterials2">Cesium操作习惯 </label>
      </div>

      <div id="czsmView">
        操作说明：<br />
        1、右键拖拽，以相机视角为中心进行旋转。<br />
        2、中键拖拽，可以升高或降低相机高度。<br />
        3、Ctrl + 中键/右键, 与Cesium原始操作一致。<br />
        4、左键双击，飞行定位到该点。<br />
        5、右键双击，围绕该点旋转。
      </div>
    </div>

    <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
    <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $('input:radio[name="shadingMaterials"]').change(function () {
          shadingMaterials(Number($(this).val()))

          if ($(this).val() === "1") {
            $("#czsmView").show()
          } else {
            $("#czsmView").hide()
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
import { MarsRadioGroup, MarsFormItem, MarsRadio, MarsPannel } from "@mars/components/MarsUI"
import { LocationTo } from "@mars/components/MarsSample/LocationTo.jsx"

function UIComponent() {
  const [radioValue, setValue] = useState(1)

  return (
    <>
      <MarsPannel visible={true} right="10" top="10">
        <MarsFormItem>
          <MarsRadioGroup
            defaultValue={radioValue}
            onChange={(data) => {
              setValue(data.target.value)
              mapWork.shadingMaterials(data.target.value)
            }}
          >
            <MarsRadio value={1} checked>
              街景操作习惯
            </MarsRadio>
            <MarsRadio value={2}>Cesium操作习惯</MarsRadio>
          </MarsRadioGroup>
        </MarsFormItem>
        <MarsFormItem style={{ display: radioValue === 1 ? "" : "none" }}>
          操作说明：
          <div>
            1、右键拖拽，以相机视角为中心进行旋转。
            <br />
            2、中键拖拽，可以升高或降低相机高度。
            <br />
            3、Ctrl + 中键/右键, 与Cesium原始操作一致。
            <br />
            4、左键双击，飞行定位到该点。
            <br />
            5、右键双击，围绕该点旋转。
          </div>
        </MarsFormItem>
      </MarsPannel>
      <LocationTo />
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-form>
      <a-form-item>
        <a-radio-group @change="shadingMaterials" v-model:value="radioValue">
          <a-radio :value="1">街景操作习惯 </a-radio>
          <a-radio :value="2">Cesium操作习惯</a-radio>
        </a-radio-group>
      </a-form-item>

      <a-form-item v-show="radioValue === 1">
        <span>
          操作说明：<br />
          1、右键拖拽，以相机视角为中心进行旋转。<br />
          2、中键拖拽，可以升高或降低相机高度。<br />
          3、Ctrl + 中键/右键, 与Cesium原始操作一致。<br />
          4、左键双击，飞行定位到该点。<br />
          5、右键双击，围绕该点旋转。
        </span>
      </a-form-item>
    </a-form>
  </mars-dialog>
  <location-to />
</template>

<script setup lang="ts">
import { ref } from "vue"
import LocationTo from "@mars/components/mars-sample/location-to.vue"
import * as mapWork from "./map.js"

const radioValue = ref<number>(1)

const shadingMaterials = () => {
  mapWork.shadingMaterials(radioValue.value)
}
</script>

```

