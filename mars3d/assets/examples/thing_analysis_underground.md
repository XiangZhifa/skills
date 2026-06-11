# 地表透明(地下模式)

> **分类路径**: 空间分析 > 综合空间分析  
> **Main 路径**: `thing/analysis/underground`  
> **缩略图**: `thing-analysis-underground.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3690 |
| `index.tsx` | 1698 |
| `index.vue` | 1626 |
| `map.js` | 3074 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let underground

export const mapOptions = {
  scene: {
    center: { lat: 31.840106, lng: 117.216768, alt: 554, heading: 0, pitch: -59 },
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

  addLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addLayer() {
  underground = new mars3d.thing.Underground({
    alpha: 0.5
  })
  map.addThing(underground)

  /* // 地下颜色的个性化处理
  underground.color = Cesium.Color.BLACK
  underground.colorAlphaByDistance = new Cesium.NearFarScalar(1000.0, 0.0, 1000000.0, 1.0) */

  // 加个模型
  const tiles3dLayer = new mars3d.layer.TilesetLayer({
    name: "地下管网",
    url: "//data.mars3d.cn/3dtiles/max-piping/tileset.json",
    position: { lng: 117.215457, lat: 31.843363, alt: -3.6 },
    rotation: { z: 336.7 },
    maximumScreenSpaceError: 2,
    maximumMemoryUsage: 1024,
    highlight: { type: "click", color: "#00FFFF" },
    popup: "all",
    center: { lat: 31.838081, lng: 117.216584, alt: 406, heading: 1, pitch: -34 }
  })
  map.addLayer(tiles3dLayer)

  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 黄色盒子
  const graphic = new mars3d.graphic.BoxEntity({
    position: [117.218633, 31.843935, 41.43],
    style: {
      dimensions: new Cesium.Cartesian3(40.0, 30.0, 50.0),
      fill: true,
      color: "#ffff00",
      opacity: 1
    }
  })
  graphicLayer.addGraphic(graphic)

  // 创建gltf模型
  const graphicModel = new mars3d.graphic.ModelEntity({
    position: [117.214494, 31.844015, 30],
    style: {
      url: "//data.mars3d.cn/gltf/mars/firedrill/xiaofangche2.gltf",
      scale: 7,
      minimumPixelSize: 50
    }
  })
  graphicLayer.addGraphic(graphicModel)
}

// 俯视视角
export function centerAtDX1() {
  map.setCameraView({
    y: 31.840106,
    x: 117.216768,
    z: 554.36,
    heading: 0,
    pitch: -59.3,
    roll: 0
  })
}

// 地下视角1
export function centerAtDX2() {
  map.setCameraView({
    y: 31.841263,
    x: 117.21538,
    z: -13.35,
    heading: 40.6,
    pitch: 15.7,
    roll: 0.1
  })
}

// 地下视角2
export function centerAtDX3() {
  map.setCameraView({
    y: 31.838908,
    x: 117.217486,
    z: -63.75,
    heading: 349.2,
    pitch: 18.2,
    roll: 0
  })
}

// 透明度发生改变
export function opacityChange(value) {
  underground.alpha = value
}

// 复选框，是否开启地下模式
export function chkUnderground(value) {
  underground.enabled = value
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
    <title>地表透明(地下模式) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
        <tr class="undergroundAttr">
          <td>状态：</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkUnderground" class="styled" type="checkbox" checked />
              <label for="chkUnderground"> 开启地下模式 </label>
            </div>
          </td>
        </tr>
        <tr class="undergroundAttr">
          <td>地表透明度：</td>
          <td>
            <input id="alpha" />
          </td>
        </tr>
        <tr>
          <td>演示视角：</td>
          <td>
            <input type="button" class="btn btn-primary" value="俯视视角" onclick="centerAtDX1()" />
            <input type="button" class="btn btn-primary" value="地下视角1" onclick="centerAtDX2()" />
            <input type="button" class="btn btn-primary" value="地下视角2" onclick="centerAtDX3()" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 设置滑动条的样式
        $("#alpha")
          .slider({ min: 0.0, max: 1.0, step: 0.1, value: 0.5 })
          .on("change", (e) => {
            if (e?.value) {
              opacityChange(e.value.newValue)
            }
          })

        // 是否开启地下模式
        $("#chkUnderground").change(function () {
          let val = $(this).is(":checked")
          chkUnderground(val)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsGui, MarsButton } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { Space } from "antd"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "checkbox",
      field: "state",
      label: "状态",
      value: ["1"],
      options: [
        {
          label: "开启地下模式",
          value: "1"
        }
      ],
      change(value) {
        mapWork.chkUnderground(value[0] === "1")
      }
    },
    {
      type: "slider",
      field: "opcity",
      label: "地表透明度",
      step: 0.1,
      min: 0,
      max: 1,
      value: 0.5,
      change(opcity) {
        mapWork.opacityChange(opcity)
      }
    },
    {
      type: "custom",
      label: "演示视角",
      element: (
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.centerAtDX1()
            }}
          >
            俯视视角
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.centerAtDX2()
            }}
          >
            地下视角1
          </MarsButton>

          <MarsButton
            onClick={() => {
              mapWork.centerAtDX3()
            }}
          >
            地下视角2
          </MarsButton>
        </Space>
      )
    }
  ]

  return (
    <MarsPannel visible={true} top={10} right={10} width={370}>
      <MarsGui
        options={options}
        formProps={{
          labelCol: { span: 6 }
        }}
      />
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
        <span class="mars-pannel-item-label">状态:</span>
        <a-checkbox @change="isChecked" v-model:checked="checked">开启地下模式</a-checkbox>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">地表透明度:</span>
        <mars-slider @change="opacityChange" v-model:value="inputValue" :min="0" :max="1" :step="0.1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">演示视角:</span>
        <mars-button @click="centerAtDX1">俯视视角</mars-button>
        <mars-button @click="centerAtDX2">地下视角1</mars-button>
        <mars-button @click="centerAtDX3">地下视角2</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const inputValue = ref<number>(0.5)
const checked = ref(true)

// 俯视视角
const centerAtDX1 = () => {
  mapWork.centerAtDX1()
}

// 地下视角1
const centerAtDX2 = () => {
  mapWork.centerAtDX2()
}

// 地下视角2
const centerAtDX3 = () => {
  mapWork.centerAtDX3()
}

// 透明度发生改变
const opacityChange = () => {
  mapWork.opacityChange(inputValue.value)
}

const isChecked = () => {
  mapWork.chkUnderground(checked.value)
}

</script>
<style scoped lang="less">
.mars-pannel-item-label {
  width: 74px;
}
.ant-slider {
  width: 160px;
}
</style>

```

