# 雨天气

> **分类路径**: 地球场景控制 > 各种特效  
> **Main 路径**: `effect/rain`  
> **缩略图**: `effect-rain.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3830 |
| `index.tsx` | 1244 |
| `index.vue` | 1766 |
| `map.js` | 1519 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let rainEffect

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.789209, lng: 117.214049, alt: 603, heading: 10, pitch: -11 }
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

  // 大气层外光圈
  map.scene.skyAtmosphere.hueShift = -0.8
  map.scene.skyAtmosphere.saturationShift = -0.7
  map.scene.skyAtmosphere.brightnessShift = -0.33
  // 雾化效果
  map.scene.fog.density = 0.001
  map.scene.fog.minimumBrightness = 0.8

  // 雨效果
  rainEffect = new mars3d.effect.RainEffect({
    speed: 10,
    size: 20,
    direction: -30
  })
  map.addEffect(rainEffect)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 是否开启特效
export function setEffect(val) {
  rainEffect.enabled = val
}

// 粒子速度
export function setSpeed(value) {
  rainEffect.speed = value
}

// 粒子大小
export function setSize(value) {
  rainEffect.size = value
}

// 粒子方向
export function setDirection(value) {
  rainEffect.direction = value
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
    <title>雨天气 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
        <tr>
          <td>状态</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowEffect" class="styled" type="checkbox" checked />
              <label for="chkShowEffect"> 开启效果 </label>
            </div>
          </td>
        </tr>
        <tr>
          <td>移动速度：</td>
          <td>
            <input id="rainSpeed" />
          </td>
        </tr>
        <tr>
          <td>粒子大小：</td>
          <td>
            <input id="rainSize" />
          </td>
        </tr>
        <tr>
          <td>方向：</td>
          <td>
            <input id="rainDirection" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#chkShowEffect").change(function () {
          let val = $(this).is(":checked")
          setEffect(val)
        })

        $("#rainSpeed")
          .slider({ min: 1, max: 100, step: 1, value: 10 })
          .on("change", (e) => {
            if (e?.value) {
              setSpeed(e.value.newValue)
            }
          })

        $("#rainSize")
          .slider({ min: 1, max: 100, step: 1, value: 20 })
          .on("change", (e) => {
            if (e?.value) {
              setSize(e.value.newValue)
            }
          })
        $("#rainDirection")
          .slider({ min: -89, max: 89, step: 1, value: -30 })
          .on("change", (e) => {
            if (e?.value) {
              setDirection(e.value.newValue)
            }
          })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsGui, MarsPannel } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "switch",
      field: "useRain",
      label: "启用状态",
      value: true,
      change(value) {
        mapWork.setEffect(value)
      }
    },
    {
      type: "slider",
      field: "speed",
      label: "粒子速度",
      value: 10,
      min: 1,
      max: 100,
      change(value) {
        mapWork.setSpeed(value)
      }
    },
    {
      type: "slider",
      field: "size",
      label: "粒子大小",
      value: 20,
      min: 1,
      max: 100,
      change(value) {
        mapWork.setSize(value)
      }
    },
    {
      type: "slider",
      field: "direction",
      label: "粒子方向",
      value: -30,
      min: -89,
      max: 89,
      change(value) {
        mapWork.setDirection(value)
      }
    }
  ]
  return (
    <MarsPannel visible={true} width="220px" right="10" top="10">
      <MarsGui options={options} formProps={{ labelCol: { span: 9 } }}></MarsGui>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div >
      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">启用状态:</span>
          <mars-switch v-model:checked="formState.enabled" @change="onChangeState" />
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">粒子速度:</span>
          <mars-slider @change="onChangeSpeed" v-model:value="formState.speed" :min="1" :max="100" />
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">粒子大小:</span>
          <mars-slider @change="onChangeSize" v-model:value="formState.size" :min="1" :max="100" />
        </a-space>
      </div>

      <div>
        <a-space>
          <span class="mars-pannel-item-label">粒子方向:</span>
          <mars-slider @change="onChangeDirection" v-model:value="formState.direction" :min="-89" :max="89" />
        </a-space>
      </div>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive } from "vue"
import * as mapWork from "./map.js"

const formState = reactive({
  enabled: true,
  speed: 10,
  size: 20,
  direction: -30
})

// 是否开启特效
const onChangeState = () => {
  mapWork.setEffect(formState.enabled)
}

// 粒子速度
const onChangeSpeed = () => {
  mapWork.setSpeed(formState.speed)
}

// 粒子大小
const onChangeSize = () => {
  mapWork.setSize(formState.size)
}

// 粒子方向
const onChangeDirection = () => {
  mapWork.setDirection(formState.direction)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 145px;
}
</style>

```

