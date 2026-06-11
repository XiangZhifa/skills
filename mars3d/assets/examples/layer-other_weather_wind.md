# 风向图

> **分类路径**: 可视化 > 普通可视化  
> **Main 路径**: `layer-other/weather/wind`  
> **缩略图**: `layero-weather-wind.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-wind |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4003 |
| `index.tsx` | 2708 |
| `index.vue` | 3274 |
| `map.js` | 3653 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 20.648765, lng: 129.340334, alt: 19999976, heading: 355, pitch: -89 },
    contextOptions: {
      requestWebgl2: false
    }
  },
  control: {
    sceneModePicker: false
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

  map.basemap = 2017 // 蓝色底图
  addLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

let windLayer
function addLayer() {
  windLayer = new mars3d.layer.WindLayer({
    particlesNumber: 9000,
    fadeOpacity: 0.996,
    dropRate: 0.003,
    dropRateBump: 0.01,
    speedFactor: 0.2,
    lineWidth: 4.0,
    // 色带配置
    colors: [
      "rgb(4,14,216)",
      "rgb(32,80,255)",
      "rgb(65,150,255)",
      "rgb(109,193,255)",
      "rgb(134,217,255)",
      "rgb(156,238,255)",
      "rgb(175,245,255)",
      "rgb(206,255,255)",
      "rgb(255,254,71)",
      "rgb(255,235,0)",
      "rgb(255,196,0)",
      "rgb(255,144,0)",
      "rgb(255,72,0)",
      "rgb(255,0,0)",
      "rgb(213,0,0)",
      "rgb(158,0,0)"
    ]
  })
  map.addLayer(windLayer)

  loadNetCDF("//data.mars3d.cn/file/apidemo/wind.nc").then((data) => {
    windLayer.setData(data)
  })
}

let canrefresh

// 参数调整面板
export function onParticleSystemOptionsChange(options) {
  clearTimeout(canrefresh)
  canrefresh = setTimeout(() => {
    windLayer.setOptions(options)
  }, 500)
}

// 加载并解析NC数据
function loadNetCDF(filePath) {
  return new Promise(function (resolve) {
    const request = new XMLHttpRequest()
    request.open("GET", filePath)
    request.responseType = "arraybuffer"

    request.onload = function () {
      const arrayToMap = function (array) {
        return array.reduce(function (map, object) {
          map[object.name] = object
          return map
        }, {})
      }

      // eslint-disable-next-line new-cap
      const NetCDF = new netcdfjs(request.response)
      const variables = arrayToMap(NetCDF.variables)
      const uAttributes = arrayToMap(variables.U.attributes)
      const vAttributes = arrayToMap(variables.V.attributes)

      const arrLon = NetCDF.getDataVariable("lon").flat()
      const arrLat = NetCDF.getDataVariable("lat").flat()
      const arrU = NetCDF.getDataVariable("U").flat()
      const maxU = uAttributes.max.value
      const minU = uAttributes.min.value
      const arrV = NetCDF.getDataVariable("V").flat()
      const maxV = vAttributes.max.value
      const minV = vAttributes.min.value

      // 构造WindLayer类需要的格式数据
      const result = {
        xmin: Math.min(...arrLon),
        xmax: Math.max(...arrLon),
        ymin: Math.min(...arrLat),
        ymax: Math.max(...arrLat),
        rows: arrLat.length,
        cols: arrLon.length,
        udata: arrU, // 横向风速
        vdata: arrV, // 纵向风速
        umin: minU,
        umax: maxU,
        vmin: minV,
        vmax: maxV
      }
      resolve(result)
    }
    request.send()
  })
}

// 改变颜色
export function changeColor(color) {
  windLayer.colors = [color]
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
    <title>风向图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d,mars3d-wind"
    ></script>

    <!--左上角面板gui-->
    <script src="/lib/datgui/dat.gui.min.js"></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .infoview {
        padding: 0;
      }
      .infoview div {
        margin-top: 0;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let windLayerObj // gui的面板数据，与windLayer数据相同
      function initUI(options) {
        windLayerObj = {
          particlesNumber: 9000,
          fixedHeight: 1.0,
          fadeOpacity: 0.996,
          dropRate: 0.003,
          dropRateBump: 0.01,
          speedFactor: 0.2,
          lineWidth: 4.0,
          lineColor: "#FF0000"
        }

        // eslint-disable-next-line no-undef
        let gui = new dat.GUI({
          autoPlace: false
        })
        // 根据windLayerObj整体修改，也可以单个数据修改
        gui.add(windLayerObj, "particlesNumber", 1, 256 * 256, 1).onFinishChange((e) => onParticleSystemOptionsChange(windLayerObj))
        gui.add(windLayerObj, "fixedHeight", 1, 10000, 1).onFinishChange((e) => onParticleSystemOptionsChange(windLayerObj))
        gui.add(windLayerObj, "fadeOpacity", 0.9, 0.999, 0.001).onFinishChange((e) => onParticleSystemOptionsChange(windLayerObj))
        gui.add(windLayerObj, "dropRate", 0.0, 0.1).onFinishChange((e) => onParticleSystemOptionsChange(windLayerObj))
        gui.add(windLayerObj, "dropRateBump", 0, 0.2).onFinishChange((e) => onParticleSystemOptionsChange(windLayerObj))
        gui.add(windLayerObj, "speedFactor", 0.05, 1).onFinishChange((e) => onParticleSystemOptionsChange(windLayerObj))
        gui.add(windLayerObj, "lineWidth", 0.01, 16.0).onFinishChange((e) => onParticleSystemOptionsChange(windLayerObj))
        gui.addColor(windLayerObj, "lineColor").onFinishChange((color) => changeColor(color))

        gui.domElement.classList.add("infoview")
        document.body.appendChild(gui.domElement)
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
import { useRef } from "react"

function UIComponent() {
  const guiRef = useRef<any>()

  // 参数调节面板
  const upadteMyValue = (field, value) => {
    guiRef.current.updateField(field, value)
    onParticleSystemOptionsChange()
  }

  const onParticleSystemOptionsChange = () => {
    mapWork.onParticleSystemOptionsChange(guiRef.current.getValues())
  }

  const options: GuiItem[] = [
    {
      type: "slider",
      field: "speedFactor",
      label: "速度系数",
      value: 0.2,
      min: 0.05,
      max: 1,
      step: 0.01,
      change(value) {
        upadteMyValue("speedFactor", value)
      }
    },
    {
      type: "slider",
      field: "lineWidth",
      label: "线宽度",
      value: 4.0,
      min: 0.01,
      max: 16.0,
      step: 0.01,
      change(value) {
        upadteMyValue("lineWidth", value)
      }
    },
    {
      type: "slider",
      field: "dropRate",
      label: "下降率",
      value: 0.003,
      min: 0.0,
      max: 0.1,
      step: 0.001,
      change(value) {
        upadteMyValue("dropRate", value)
      }
    },
    {
      type: "slider",
      field: "dropRateBump",
      label: "下降速度",
      value: 0.01,
      min: 1,
      max: 10,
      step: 0.01,
      change(value) {
        upadteMyValue("dropRateBump", value)
      }
    },
    {
      type: "slider",
      field: "particlesNumber",
      label: "粒子总数",
      value: 9000,
      min: 1,
      max: 256 * 256,
      step: 1,
      change(value) {
        upadteMyValue("particlesNumber", value)
      }
    },
    {
      type: "slider",
      field: "fadeOpacity",
      label: "透明度",
      value: 0.996,
      min: 0.9,
      max: 0.999,
      step: 0.001,
      change(value) {
        upadteMyValue("fadeOpacity", value)
      }
    },
    {
      type: "slider",
      field: "fixedHeight",
      label: "固定高度",
      value: 0.0,
      min: 1,
      max: 10000,
      step: 1,
      change(value) {
        upadteMyValue("fixedHeight", value)
      }
    },
    {
      type: "color",
      field: "lineColor",
      label: "线颜色",
      value: "#4696DB",
      change(value) {
        mapWork.changeColor(value)
      }
    }
  ]
  return (
    <MarsPannel visible={true} width="300px" right="10" top="10">
      <MarsGui formProps={{ labelCol: { span: 7 } }} ref={guiRef} options={options}></MarsGui>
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
        <span class="mars-pannel-item-label">速度系数:</span>
        <mars-slider v-model:value="formState.speedFactor" @change="onParticleSystemOptionsChange" :min="0.05" :max="1" :step="0.01" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">线宽度:</span>

        <mars-slider v-model:value="formState.lineWidth" @change="onParticleSystemOptionsChange" :min="0.01" :max="16.0" :step="0.01" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">下降率:</span>
        <mars-slider v-model:value="formState.dropRate" @change="onParticleSystemOptionsChange" :min="0.0" :max="0.1" :step="0.001" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">下降速度:</span>
        <mars-slider v-model:value="formState.dropRateBump" @change="onParticleSystemOptionsChange" :min="0.0" :max="0.2" :step="0.001" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">粒子总数:</span>
        <mars-slider v-model:value="formState.particlesNumber" @change="onParticleSystemOptionsChange" :min="1" :max="256 * 256" :step="1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">透明度:</span>

        <mars-slider v-model:value="formState.fadeOpacity" @change="onParticleSystemOptionsChange" :min="0.9" :max="0.999" :step="0.001" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">固定高度:</span>
        <mars-slider v-model:value="formState.fixedHeight" @change="onParticleSystemOptionsChange" :min="1" :max="10000" :step="1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">线颜色:</span>
        <mars-color-picker v-model:value="formState.color" @change="changeColor" />
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  particlesNumber: number
  fixedHeight: number
  fadeOpacity: number
  dropRate: number
  dropRateBump: number
  speedFactor: number
  lineWidth: number
  color: string
}

const labelCol = ref({ span: 8 })
const labelAlign = ref("left")

const formState: UnwrapRef<FormState> = reactive({
  particlesNumber: 9000,
  fixedHeight: 0.0,
  fadeOpacity: 0.996,
  dropRate: 0.003,
  dropRateBump: 0.01,
  speedFactor: 0.2,
  lineWidth: 4.0,
  color: "#4696db"
})

// 参数调节面板
const onParticleSystemOptionsChange = () => {
  mapWork.onParticleSystemOptionsChange(formState)
}

// 修改颜色
const changeColor = (e) => {
  mapWork.changeColor(formState.color)
}
</script>
<style scoped lang="less">
:deep(.ant-slider) {
  width: 160px !important;
}
.mars-pannel-item-label {
  width: 60px;
}
</style>

```

