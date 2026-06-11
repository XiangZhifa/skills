# 亮度效果

> **分类路径**: 地球场景控制 > 各种特效  
> **Main 路径**: `effect/brightness`  
> **缩略图**: `effect-brightness.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3134 |
| `index.tsx` | 860 |
| `index.vue` | 887 |
| `map.js` | 2830 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.795863, lng: 117.212909, alt: 2113, heading: 25, pitch: -34 }
  },
  layers: [
    {
      pid: 2040,
      type: "3dtiles",
      name: "合肥市区2",
      url: "//data.mars3d.cn/3dtiles/jzw-hefei2/tileset.json",
      maximumScreenSpaceError: 1,
      maximumMemoryUsage: 1024,
      style: {
        color: {
          conditions: [["true", "color('rgba(42, 160, 224, 1)')"]]
        }
      },
      marsJzwStyle: true,
      highlight: { type: "click", color: "#FFFF00" },
      popup: "all",
      show: true
    },
    {
      type: "geojson",
      name: "道路线",
      url: "//data.mars3d.cn/file/geojson/hefei-road.json",
      symbol: {
        styleOptions: {
          width: 12,
          materialType: "PolylineGlow",
          materialOptions: {
            color: "#FF4500",
            opacity: 0.8,
            glowPower: 0.2
          }
        }
      },
      popup: "{name}",
      show: true
    },
    {
      type: "geojson",
      name: "河流(面状)",
      url: "//data.mars3d.cn/file/geojson/hefei-water.json",
      symbol: {
        type: "waterC",
        styleOptions: {
          normalMap: "img/textures/waterNormals.jpg", // 水正常扰动的法线图
          frequency: 5000.0, // 控制波数的数字。
          animationSpeed: 0.05, // 控制水的动画速度的数字。
          amplitude: 9.0, // 控制水波振幅的数字。
          specularIntensity: 0.8, // 控制镜面反射强度的数字。
          baseWaterColor: "#00baff", // rgba颜色对象基础颜色的水。#00ffff,#00baff,#006ab4
          blendColor: "#00baff" // 从水中混合到非水域时使用的rgba颜色对象。
        }
      },
      popup: "{name}",
      show: true
    }
  ]
}

let brightnessEffect

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map
  map.basemap = 2017 // 切换至蓝色底图

  // 构造效果
  brightnessEffect = new mars3d.effect.BrightnessEffect()
  map.addEffect(brightnessEffect)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 亮度发生改变
export function setBrightness(value) {
  brightnessEffect.brightness = value
}

export function setBrightnessEffect(val) {
  brightnessEffect.enabled = val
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
    <title>亮度效果 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
          <td>亮度</td>
          <td>
            <input id="txt_brightness" />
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

          setBrightnessEffect(val)
        })

        $("#txt_brightness")
          .slider({ min: 0, max: 5.0, step: 0.01, value: 2.0 })
          .on("change", (e) => {
            if (e?.value) {
              setBrightness(e.value.newValue)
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
      field: "useBrightness",
      label: "启用状态",
      value: true,
      change(value) {
        mapWork.setBrightnessEffect(value)
      }
    },
    {
      type: "slider",
      field: "brightness",
      label: "亮度",
      value: 2,
      min: 0,
      max: 5,
      step: 0.01,
      change(value) {
        mapWork.setBrightness(value)
      }
    }
  ]
  return (
    <MarsPannel visible={true} width="200px" right="10" top="10">
      <MarsGui options={options} formProps={{ labelCol: { span: 9 } }}></MarsGui>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="200px">
    <a-form>
      <a-form-item label="状态:">
        <a-checkbox @change="onChangeState" v-model:checked="enabled">开启效果</a-checkbox>
      </a-form-item>

      <a-form-item label="亮度:">
        <mars-slider @change="onChangeBrightness" v-model:value="brightness" :min="0" :max="5" :step="0.01" />
      </a-form-item>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const brightness = ref<number>(2)

const enabled = ref(true)

// 亮度
const onChangeBrightness = () => {
  mapWork.setBrightness(brightness.value)
}

const onChangeState = () => {
  mapWork.setBrightnessEffect(enabled.value)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 120px;
}
</style>

```

