# 地形夸张

> **分类路径**: 三维地形 > 地形图层  
> **Main 路径**: `map/terrain/terrainExaggeration`  
> **缩略图**: `map-terrain-terrainExaggeration.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2734 |
| `index.tsx` | 732 |
| `index.vue` | 575 |
| `map.js` | 998 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 32.086616, lng: 118.731447, alt: 97704, heading: 244, pitch: -22 }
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

  map.scene.globe.terrainExaggeration = 10 // 修改地形夸张程度
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

/**
 * 地形夸张程度改变
 * @param {number} val 默认值1.0
 * @returns {void}
 */
export function changeTerrain(val) {
  map.scene.globe.terrainExaggeration = val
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
    <title>地形夸张 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
          <td>夸张程度</td>
          <td>
            <input id="txt_gradations" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#txt_gradations")
          .slider({
            min: 1,
            max: 99,
            step: 0.1,
            value: 10
          })
          .on("change", (e) => {
            if (e && e.value) {
              changeTerrain(e.value.newValue)
            }
          })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsGui } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "slider",
      field: "terrain",
      label: "夸张程度",
      value: 10,
      min: 1,
      max: 50,
      change(data) {
        mapWork.changeTerrain(data)
      }
    }
  ]

  return (
    <MarsPannel visible={true} top={10} right={10} width={240}>
      <MarsGui
        options={options}
        formProps={{
          labelCol: { span: 8 },
          wrapperCol: { span: 16 }
        }}
      ></MarsGui>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <span>夸张程度:</span>
      <mars-slider :min="1" :max="50" v-model:value="terrainExaggeration" @change="formStateChange" />
    </a-space>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { ref } from "vue"
import * as mapWork from "./map.js"

const terrainExaggeration = ref<number>(10)
const formStateChange = () => {
  mapWork.changeTerrain(terrainExaggeration.value)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 90px;
}
</style>

```

