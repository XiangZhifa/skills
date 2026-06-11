# 色彩及透明度属性

> **分类路径**: 瓦片图层 > 图层参数及控制  
> **Main 路径**: `layer-tile/manage/property`  
> **缩略图**: `layert-manage-property.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5747 |
| `index.tsx` | 2431 |
| `index.vue` | 2255 |
| `map.js` | 1533 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tileLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.601462, lng: 117.246888, alt: 56825, heading: 359, pitch: -69 }
  },
  control: {
    baseLayerPicker: false
  },
  basemaps: [],
  layers: [
    {
      name: "单张图片",
      icon: "img/basemaps/bingmap.png",
      type: "image",
      url: "//data.mars3d.cn/file/img/world/world.jpg",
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

  // 添加图层
  tileLayer = new mars3d.layer.GaodeLayer({
    layer: "vec",
    brightness: 1, // 亮度
    contrast: 1, // 对比度
    hue: 0.1, // 色彩
    saturation: 1, // 饱和度
    gamma: 0.2, // 伽马值
    opacity: 1 // 透明度
  })
  map.addLayer(tileLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

/**
 * 参数发生变化
 * @param {string} attribute 改变的类型
 * @param {number} val 改变的值
 */
export function setLayerOptions(attribute, val) {
  tileLayer[attribute] = val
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
    <title>瓦片底图的参数 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.range,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      #toolbar input {
        vertical-align: middle;
        padding-top: 2px;
        padding-bottom: 2px;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div id="toolbar" class="infoview infoview-right">
      <h4 class="title">栅格底图参数</h4>
      <table class="mars-table">
        <tbody>
          <tr>
            <td>亮度</td>
            <td>
              <input type="range" min="0" max="3" step="0.01" data-bind="value: brightness, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" min="0" max="3" step="0.01" size="5" data-bind="value: brightness" />
            </td>
          </tr>
          <tr>
            <td>对比度</td>
            <td>
              <input type="range" min="0" max="3" step="0.01" data-bind="value: contrast, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" min="0" max="3" step="0.01" size="5" data-bind="value: contrast" />
            </td>
          </tr>
          <tr>
            <td>色彩</td>
            <td>
              <input type="range" min="0" max="3" step="0.01" data-bind="value: hue, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" min="0" max="3" step="0.01" size="5" data-bind="value: hue" />
            </td>
          </tr>
          <tr>
            <td>饱和度</td>
            <td>
              <input type="range" min="0" max="3" step="0.01" data-bind="value: saturation, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" min="0" max="3" step="0.01" size="5" data-bind="value: saturation" />
            </td>
          </tr>
          <tr>
            <td>伽马值</td>
            <td>
              <input type="range" min="0" max="3" step="0.01" data-bind="value: gamma, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" min="0" max="3" step="0.01" size="5" data-bind="value: gamma" />
            </td>
          </tr>
          <tr>
            <td>透明度</td>
            <td>
              <input type="range" min="0" max="1" step="0.01" data-bind="value: opacity, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" min="0" max="1" step="0.01" size="5" data-bind="value: opacity" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // The viewModel tracks the state of our mini application.
        let viewModel = {
          brightness: 1, //亮度
          contrast: 1, //对比度
          hue: 0.1, //色彩
          saturation: 1, //饱和度
          gamma: 0.2, //伽马值
          opacity: 1 //透明度
        }

        // Convert the viewModel members into knockout observables.
        Cesium.knockout.track(viewModel)
        let toolbar = document.getElementById("toolbar")
        Cesium.knockout.applyBindings(viewModel, toolbar)

        // Make the active imagery layer a subscriber of the viewModel.
        function subscribeLayerParameter(name) {
          Cesium.knockout.getObservable(viewModel, name).subscribe(function (newValue) {
            setLayerOptions(name, newValue)
          })
        }
        subscribeLayerParameter("brightness")
        subscribeLayerParameter("contrast")
        subscribeLayerParameter("hue")
        subscribeLayerParameter("saturation")
        subscribeLayerParameter("gamma")
        subscribeLayerParameter("opacity")
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsGui, MarsPannel, MarsCollapse, MarsCollapsePanel } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"

function UIComponent() {
  const changeOpacity = (attribute: string, val: number) => {
    mapWork.setLayerOptions(attribute, val)
  }
  const options: GuiItem[] = [
    {
      type: "slider",
      field: "brightness",
      label: "亮度",
      step: 0.01,
      min: 0,
      max: 3,
      value: 1.0,
      extra: "{brightness}",
      extraWidth: 40,
      change(data) {
        changeOpacity("brightness", data)
      }
    },
    {
      type: "slider",
      field: "contrast",
      label: "对比度",
      step: 0.01,
      min: 0,
      max: 3,
      value: 1.16,
      extra: "{contrast}",
      extraWidth: 40,
      change(data) {
        changeOpacity("contrast", data)
      }
    },
    {
      type: "slider",
      field: "hue",
      label: "色彩",
      step: 0.01,
      min: 0,
      max: 3,
      value: 0.1,
      extra: "{hue}",
      extraWidth: 40,
      change(data) {
        changeOpacity("hue", data)
      }
    },
    {
      type: "slider",
      field: "saturation",
      label: "饱和度",
      step: 0.01,
      min: 0,
      max: 3,
      value: 1.0,
      extraWidth: 40,
      extra: "{saturation}",
      change(data) {
        changeOpacity("saturation", data)
      }
    },
    {
      type: "slider",
      field: "gamma",
      label: "伽马值",
      step: 0.01,
      min: 0,
      max: 3,
      value: 0.53,
      extra: "{gamma}",
      extraWidth: 40,
      change(data) {
        changeOpacity("gamma", data)
      }
    },
    {
      type: "slider",
      field: "opacity",
      label: "透明度",
      step: 0.01,
      min: 0,
      max: 3,
      value: 1.0,
      extra: "{opacity}",
      extraWidth: 40,
      change(data) {
        changeOpacity("opacity", data)
      }
    }
  ]
  return (
    <MarsPannel visible={true} right="10" top="10" width="280">
      <MarsCollapse defaultActiveKey={["1"]}>
        <MarsCollapsePanel key="1" header="瓦片底图通用参数">
          <MarsGui options={options} formProps={{ labelCol: { span: 5 } }}></MarsGui>
        </MarsCollapsePanel>
      </MarsCollapse>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="280">
    <div class="property-content">
      <h2 class="f-mb title">瓦片底图通用参数</h2>
      <mars-gui :options="options"></mars-gui>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/mars-ui/mars-gui"

const options: GuiItem[] = [
  {
    type: "slider",
    field: "opacity",
    label: "透明度",
    step: 0.01,
    min: 0,
    max: 1,
    value: 1.0,
    extra: "{opacity}",
    extraWidth: 40,
    change(data) {
      setLayerOptions("opacity", data)
    }
  },
  {
    type: "slider",
    field: "brightness",
    label: "亮度",
    step: 0.01,
    min: 0,
    max: 3,
    value: 1.0,
    extra: "{brightness}",
    extraWidth: 40,
    change(data) {
      setLayerOptions("brightness", data)
    }
  },
  {
    type: "slider",
    field: "contrast",
    label: "对比度",
    step: 0.01,
    min: 0,
    max: 3,
    value: 1.16,
    extra: "{contrast}",
    extraWidth: 40,
    change(data) {
      setLayerOptions("contrast", data)
    }
  },
  {
    type: "slider",
    field: "hue",
    label: "色彩",
    step: 0.01,
    min: 0,
    max: 3,
    value: 0.1,
    extra: "{hue}",
    extraWidth: 40,
    change(data) {
      setLayerOptions("hue", data)
    }
  },
  {
    type: "slider",
    field: "saturation",
    label: "饱和度",
    step: 0.01,
    min: 0,
    max: 3,
    value: 1.0,
    extra: "{saturation}",
    extraWidth: 40,
    change(data) {
      setLayerOptions("saturation", data)
    }
  },
  {
    type: "slider",
    field: "gamma",
    label: "伽马值",
    step: 0.01,
    min: 0,
    max: 3,
    value: 0.53,
    extra: "{gamma}",
    extraWidth: 40,
    change(data) {
      setLayerOptions("gamma", data)
    }
  }
]

const setLayerOptions = (attribute: string, val: number) => {
  mapWork.setLayerOptions(attribute, val)
}
</script>
<style lang="less" scoped>
.title {
  color: @mars-base-color;
  font-size: 16px;
  text-align: center;
}

.property-content {
  width: 100%;
  overflow-x: hidden;
}
</style>

```

