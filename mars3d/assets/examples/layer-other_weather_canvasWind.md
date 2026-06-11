# 风向图(canvas方式)

> **分类路径**: 可视化 > 普通可视化  
> **Main 路径**: `layer-other/weather/canvasWind`  
> **缩略图**: `layero-weather-canvasWind.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-wind |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4741 |
| `index.tsx` | 1916 |
| `index.vue` | 2566 |
| `map.js` | 4567 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let canvasWindLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 16.490922, lng: 101.305158, alt: 31274431, heading: 0, pitch: -88 }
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

  // 风场
  canvasWindLayer = new mars3d.layer.CanvasWindLayer({
    color: "#4696db", // 颜色
    frameRate: 10, // 每秒刷新次数
    speedRate: 120, // 风前进速率
    particlesNumber: 3000,
    maxAge: 60,
    lineWidth: 1.5
  })
  map.addLayer(canvasWindLayer)

  loadEarthData()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 滑动条事件
// 修改粒子数量
export function changeCount(val) {
  if (val) {
    canvasWindLayer.particlesNumber = val
  }
}

// 修改存活时间
export function changeAge(val) {
  if (val) {
    canvasWindLayer.maxAge = val
  }
}

// 修改移动速率
export function changeSpeed(val) {
  if (val) {
    canvasWindLayer.speedRate = val
  }
}

// 修改线宽
export function changeLinewidth(val) {
  if (val) {
    canvasWindLayer.lineWidth = val
  }
}

// 改变颜色
export function changeColor(color) {
  canvasWindLayer.color = color
}

// 加载全球数据
let earthWindData
// 加载气象
let dongnanWindData
export function loadEarthData() {
  map.flyHome()

  canvasWindLayer.speedRate = 50
  canvasWindLayer.reverseY = false // false时表示 纬度顺序从大到小

  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/apidemo/windyuv.json" })
    .then(function (res) {
      if (earthWindData) {
        canvasWindLayer.data = earthWindData
        return
      }
      earthWindData = res
      canvasWindLayer.data = earthWindData
    })
    .catch(function (err) {
      console.log("请求数据失败!", err)
    })
}
// 加载局部数据
export function loadDongnanData() {
  map.setCameraView({
    y: 30.484229,
    x: 116.627601,
    z: 1719951,
    heading: 0,
    pitch: -90,
    roll: 0
  })

  canvasWindLayer.speedRate = 85
  canvasWindLayer.reverseY = true // true时表示 纬度顺序从小到到大

  // 访问windpoint.json后端接口，取数据
  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/apidemo/windpoint.json" })
    .then(function (res) {
      if (dongnanWindData) {
        canvasWindLayer.data = dongnanWindData
        return
      }
      dongnanWindData = convertWindData(res.data)
      canvasWindLayer.data = dongnanWindData
    })
    .catch(function () {
      globalMsg("实时查询气象信息失败，请稍候再试")
    })
}

// 将数据转换为需要的格式:风向转UV
function convertWindData(arr) {
  const arrU = []
  const arrV = []

  let xmin = arr[0].x
  let xmax = arr[0].x
  let ymin = arr[0].y
  let ymax = arr[0].y

  // 风向是以y轴正方向为零度顺时针转，0度表示北风。90度表示东风。
  // u表示经度方向上的风，u为正，表示西风，从西边吹来的风。
  // v表示纬度方向上的风，v为正，表示南风，从南边吹来的风。
  for (let i = 0, len = arr.length; i < len; i++) {
    const item = arr[i]

    if (xmin > item.x) {
      xmin = item.x
    }
    if (xmax < item.x) {
      xmax = item.x
    }
    if (ymin > item.y) {
      ymin = item.y
    }
    if (ymax < item.y) {
      ymax = item.y
    }

    const u = mars3d.WindUtil.getU(item.speed, item.dir)
    arrU.push(u)

    const v = mars3d.WindUtil.getV(item.speed, item.dir)
    arrV.push(v)
  }

  const rows = getKeyNumCount(arr, "y") // 计算 行数
  const cols = getKeyNumCount(arr, "x") // 计算 列数

  return {
    xmin: xmin,
    xmax: xmax,
    ymax: ymax,
    ymin: ymin,
    rows: rows,
    cols: cols,
    udata: arrU, // 横向风速
    vdata: arrV // 纵向风速
  }
}

function getKeyNumCount(arr, key) {
  const obj = {}
  arr.forEach((item) => {
    obj[item[key]] = true
  })

  let count = 0
  for (const col in obj) {
    count++
  }
  return count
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
    <title>风向图(canvas方式) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.minicolors,font-awesome,bootstrap,bootstrap-slider,layer,haoutil,mars3d,mars3d-wind"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <div>
        演示数据：
        <input type="button" class="btn btn-primary" value="全球区域" onclick="loadEarthData()" />
        <input type="button" class="btn btn-primary" value="局部区域" onclick="loadDongnanData()" />
      </div>
      <table class="mars-table">
        <tr>
          <td class="nametd">粒子个数：</td>
          <td>
            <input id="txt_count" title="粒子个数" />
          </td>
        </tr>
        <tr>
          <td class="nametd">存活时间：</td>
          <td>
            <input id="txt_age" title="存活时间" />
          </td>
        </tr>

        <tr>
          <td class="nametd">移动速率：</td>
          <td>
            <input id="txt_speed" title="移动速率" />
          </td>
        </tr>

        <tr>
          <td class="nametd">线宽度：</td>
          <td>
            <input id="txt_linewidth" title="线宽度" />
          </td>
        </tr>
        <tr>
          <td class="nametd">线颜色：</td>
          <td>
            <input type="text" id="txtColor" class="form-control" style="width: 100px" value="#4696db" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 修改粒子数量
        $("#txt_count")
          .slider({ min: 1000, max: 90000, step: 1, value: 5000 })
          .on("change", (e) => {
            if (e?.value) {
              changeCount(e.value.newValue)
            }
          })

        // 修改存活时间
        $("#txt_age")
          .slider({ min: 10, max: 500, step: 1, value: 120 })
          .on("change", (e) => {
            if (e?.value) {
              changeAge(e.value.newValue)
            }
          })

        // 修改移动速率
        $("#txt_speed")
          .slider({ min: 1, max: 100, step: 1, value: 60 })
          .on("change", (e) => {
            if (e?.value) {
              changeSpeed(e.value.newValue)
            }
          })

        // 修改线宽
        $("#txt_linewidth")
          .slider({ min: 1, max: 10, step: 0.1, value: 1 })
          .on("change", (e) => {
            if (e?.value) {
              changeLinewidth(e.value.newValue)
            }
          })

        // 修改颜色
        $("#txtColor").minicolors({
          position: "bottom left",
          control: "saturation",
          change: function (hex) {
            changeColor(hex)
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
import { MarsForm, MarsGui, MarsPannel, MarsFormItem, MarsButton } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "slider",
      field: "count",
      label: "粒子个数:",
      value: 4096,
      min: 1000,
      max: 90000,
      step: 1,
      change(value) {
        mapWork.changeCount(value)
      }
    },
    {
      type: "slider",
      field: "age",
      label: "存活时间:",
      value: 60,
      min: 10,
      max: 500,
      step: 1,
      change(value) {
        mapWork.changeAge(value)
      }
    },
    {
      type: "slider",
      field: "speed",
      label: "移动速率:",
      value: 10,
      min: 1,
      max: 100,
      step: 1,
      change(value) {
        mapWork.changeSpeed(value)
      }
    },
    {
      type: "slider",
      field: "linewidth",
      label: "线宽度:",
      value: 1,
      min: 1,
      max: 10,
      step: 0.1,
      change(value) {
        mapWork.changeLinewidth(value)
      }
    },
    {
      type: "color",
      field: "color",
      label: "线颜色:",
      value: "#4696db",
      change(value) {
        mapWork.changeColor(value)
      }
    }
  ]
  return (
    <MarsPannel visible={true} right="10" top="10">
      <MarsForm>
        <MarsFormItem label="演示数据:">
          <Space>
            <MarsButton onClick={() => mapWork.loadEarthData()}>全球区域</MarsButton>
            <MarsButton onClick={() => mapWork.loadDongnanData()}>局部区域</MarsButton>
          </Space>
        </MarsFormItem>
      </MarsForm>
      <MarsGui options={options} formProps={{ labelCol: { span: 7 } }}></MarsGui>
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
        <span>演示数据:</span>
        <mars-button @click="loadEarthData">全球区域</mars-button>
        <mars-button @click="loadDongnanData">局部区域</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>粒子个数:</span>
        <mars-slider v-model:value="formState.count" @change="changeCount" :min="1000" :max="90000" :step="1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>存活时间:</span>
        <mars-slider v-model:value="formState.age" @change="changeAge" :min="10" :max="500" :step="1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>移动速率:</span>
        <mars-slider v-model:value="formState.speed" @change="changeSpeed" :min="1" :max="100" :step="1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>线宽度:</span>
        <mars-slider v-model:value="formState.linewidth" @change="changeLinewidth" :min="1" :max="10" :step="0.1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>线颜色:</span>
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
  count: number
  age: number
  speed: number
  linewidth: number
  color: string
}

const formState: UnwrapRef<FormState> = reactive({
  count: 4096,
  age: 60,
  speed: 10,
  linewidth: 1,
  color: "#4696db"
})

// 滑动条事件
// 修改粒子数量
const changeCount = () => {
  mapWork.changeCount(formState.count)
}

// 修改存活时间
const changeAge = () => {
  mapWork.changeAge(formState.age)
}

// 修改移动速率
const changeSpeed = () => {
  mapWork.changeSpeed(formState.speed)
}
// 修改线宽
const changeLinewidth = () => {
  mapWork.changeLinewidth(formState.linewidth)
}
// 修改颜色
const changeColor = (e) => {
  mapWork.changeColor(formState.color)
}

// 全球加载数据
const loadEarthData = () => {
  mapWork.loadEarthData()
}
// 局部加载数据
const loadDongnanData = () => {
  mapWork.loadDongnanData()
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 140px;
}
</style>

```

