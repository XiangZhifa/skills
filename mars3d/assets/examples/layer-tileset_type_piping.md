# 地下管网（人工建模）

> **分类路径**: 3DTiles三维模型 > 各类3dtiles模型  
> **Main 路径**: `layer-tileset/type/piping`  
> **缩略图**: `layer3d-type-piping.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4782 |
| `index.tsx` | 3289 |
| `index.vue` | 3201 |
| `map.js` | 4349 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let underground
let terrainPlanClip

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.839437, lng: 117.216104, alt: 554, heading: 359, pitch: -55 },
    baseColor: "rgba(0,0,0.0,0.5)",
    globe: {
      depthTestAgainstTerrain: true
    }
  }
}

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 加个模型
  const tiles3dLayer = new mars3d.layer.TilesetLayer({
    name: "地下管网",
    url: "//data.mars3d.cn/3dtiles/max-piping/tileset.json",
    position: { lng: 117.215457, lat: 31.843363, alt: -3.6 },
    rotation: { z: 336.7 },
    maximumScreenSpaceError: 2,
    maximumMemoryUsage: 1024,
    highlight: { type: "click", outlineEffect: true, width: 8, color: "#FFFF00" },
    popup: "all",
    center: { lat: 31.838081, lng: 117.216584, alt: 406, heading: 1, pitch: -34 }
  })
  map.addLayer(tiles3dLayer)

  terrainClips(30)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function centerAtDX1() {
  map.setCameraView({
    lat: 31.840106,
    lng: 117.216768,
    alt: 554.36,
    heading: 0,
    pitch: -59.3,
    roll: 0
  })
}

export function centerAtDX2() {
  map.setCameraView({
    lat: 31.841263,
    lng: 117.21538,
    alt: -13.35,
    heading: 40.6,
    pitch: 15.7,
    roll: 0.1
  })
}

// 是否开启地下模式
export function chkUnderground(val, alphaVal) {
  // 地下模式
  if (!underground) {
    underground = new mars3d.thing.Underground({
      alpha: alphaVal,
      enabled: val
    })
    map.addThing(underground)
  }

  underground.enabled = val
}

// 透明度发生改变
export function alphaChange(value) {
  if (underground) {
    underground.alpha = value
  }
}
// 是否开挖
export function chkClippingPlanes(val) {
  terrainPlanClip.enabled = val
}

export function terrainClips(heightVal) {
  // 挖地区域
  terrainPlanClip = new mars3d.thing.TerrainClip({
    positions: [
      [117.214769, 31.842048, 42.63],
      [117.217764, 31.842048, 42.63],
      [117.217764, 31.843312, 42.63],
      [117.214769, 31.843312, 42.63]
    ],
    diffHeight: heightVal, // 高度
    image: "./img/textures/poly-stone.jpg",
    imageBottom: "./img/textures/poly-soil.jpg",
    splitNum: 50 // 井边界插值数
  })
  map.addThing(terrainPlanClip)

}

export function heightChange(num) {
  terrainPlanClip.diffHeight = num
}

// 绘制矩形
export function drawExtent() {
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      terrainPlanClip.clear()
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      // 挖地区域
      terrainPlanClip.positions = positions
    }
  })
}

// 绘制多边形
export function drawPolygon() {
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5,
      clampToGround: true
    },
    success: function (graphic) {
      terrainPlanClip.clear()
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      // 挖地区域
      terrainPlanClip.positions = positions
    }
  })
}

export function clearWJ() {
  terrainPlanClip.clear() // 清除挖地区域
}

function distanceChange(value) {
  terrainPlanClip.distance = value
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
    <title>地下管网（人工建模） | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
          <td>地下模式：</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkUnderground" class="styled" type="checkbox" />
              <label for="chkUnderground"> 开启/关闭 </label>
            </div>
          </td>
          <td>地表透明度：</td>
          <td colspan="2">
            <input id="alpha" />
          </td>
        </tr>

        <tr class="undergroundAttr">
          <td>地下开挖：</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkClippingPlanes" class="styled" type="checkbox" checked />
              <label for="chkClippingPlanes"> 是否挖地 </label>
            </div>
          </td>
          <td>开挖深度：</td>
          <td><input id="txtHeight" type="number" value="30" min="-500" step="1" max="999" class="form-control" style="width: 100px" />（米）</td>
          <td>
            <input type="button" class="btn btn-primary" value="矩形" id="btnDrawExtent" onclick="drawExtent()" />
            <input type="button" class="btn btn-primary" value="多边形" id="btnDraw" onclick="drawPolygon()" />
            <input type="button" class="btn btn-primary" value="清除" id="clearWJ" onclick="clearWJ()" />
          </td>
        </tr>

        <tr>
          <td>演示视角：</td>
          <td colspan="4">
            <input type="button" class="btn btn-primary" value="俯视视角" onclick="centerAtDX1()" />
            <input type="button" class="btn btn-primary" value="地下视角" onclick="centerAtDX2()" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 滑动条样式
        $("#alpha")
          .slider({ min: 0.0, max: 1.0, step: 0.1, value: 0.5 })
          .on("change", (e) => {
            if (e && e.value) {
              alphaChange(e.value.newValue)
            }
          })

        $("#chkUnderground").change(function () {
          let val = $(this).is(":checked")
          let alphaVal = Number($("#alpha").val())

          chkUnderground(val, alphaVal)
        })

        $("#chkClippingPlanes").change(function () {
          let val = $(this).is(":checked")

          chkClippingPlanes(val)
        })
        $("#txtHeight").change(function () {
          let num = Number($(this).val())
          heightChange(num)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsCollapse, MarsCollapsePanel, MarsButton, MarsPannel, MarsCheckbox, MarsSlider, MarsInputNumber } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useState } from "react"

function UIComponent() {
  const [alpha, setAlpha] = useState(0.5)
  return (
    <MarsPannel visible={true} right="10" top="10" width={340}>
      <MarsCollapse defaultActiveKey={["1", "2", "3"]}>
        <MarsCollapsePanel key="1" header="地下模式">
          <Space wrap>
            <span className="mars-pannel-item-label">地表透明度:</span>
            <MarsSlider
              min={0}
              max={1}
              step={0.1}
              defaultValue={0.5}
              style={{ width: "100px" }}
              onChange={(e) => {
                mapWork.alphaChange(e)
                setAlpha(e)
              }}
            ></MarsSlider>
            <MarsCheckbox
              onChange={(e) => {
                mapWork.chkUnderground(e.target.checked, alpha)
              }}
            >
              是否开启
            </MarsCheckbox>
          </Space>
        </MarsCollapsePanel>
        <MarsCollapsePanel key="2" header="地下开挖">
          <div className="f-mb">
            <Space>
              <span className="mars-pannel-item-label">开挖深度:</span>
              <MarsInputNumber
                min={-500}
                max={999}
                step={1}
                defaultValue={30}
                style={{ width: "120px" }}
                onChange={(e) => {
                  mapWork.heightChange(e)
                }}
              ></MarsInputNumber>
              <MarsCheckbox
                defaultChecked={true}
                onChange={(e) => {
                  mapWork.chkClippingPlanes(e.target.checked)
                }}
              >
                是否开挖
              </MarsCheckbox>
            </Space>
          </div>

          <Space>
            <MarsButton
              onClick={() => {
                mapWork.drawExtent()
              }}
            >
              矩形
            </MarsButton>

            <MarsButton
              onClick={() => {
                mapWork.drawPolygon()
              }}
            >
              多边形
            </MarsButton>

            <MarsButton
              onClick={() => {
                mapWork.clearWJ()
              }}
            >
              清除
            </MarsButton>
          </Space>
        </MarsCollapsePanel>
        <MarsCollapsePanel key="3" header="演示视角">
          <div className="f-tac">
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
                地下视角
              </MarsButton>
            </Space>
          </div>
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
  <mars-dialog :visible="true" right="10" top="10">
    <a-collapse v-model:activeKey="activeKey">
      <!-- 自定义切换图标 -->
      <template #expandIcon>
        <mars-icon icon="down-c" class="icon-vertical-a" />
      </template>
      <!-- 数据处理面板 -->
      <a-collapse-panel key="1" header="地下模式">
        <div class="f-mb">
          <a-space>
            <span>地表透明度:</span>
            <mars-slider @change="alphaChange" :min="0" :max="1" :step="0.1" v-model:value="alphaVal" />

            <a-checkbox @change="chkUnderground" v-model:checked="formState.enabledGround">是否开启</a-checkbox>
          </a-space>
        </div>
      </a-collapse-panel>

      <a-collapse-panel key="2" header="地下开挖">
        <div class="f-mb">
          <a-space>
            <span>开挖深度:</span>
            <mars-input-number @change="heightChange" :min="-500" :max="999" :step="1" v-model:value="heightVal"></mars-input-number>

            <a-checkbox @change="chkClippingPlanes" v-model:checked="formState.enabledClipping">是否挖地</a-checkbox>
          </a-space>
        </div>

        <div class="f-mb">
          <a-space>
            <mars-button @click="drawExtent">矩形</mars-button>
            <mars-button @click="drawPolygon">多边形</mars-button>
            <mars-button @click="clearWJ">清除</mars-button>
          </a-space>
        </div>
      </a-collapse-panel>

      <a-collapse-panel key="3" header="演示视角">
        <div class="f-tac">
          <a-space>
            <mars-button @click="centerAtDX1">俯视视角</mars-button>
            <mars-button @click="centerAtDX2">地下视角</mars-button>
          </a-space>
        </div>
      </a-collapse-panel>
    </a-collapse>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue"

import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledGround: boolean
  enabledClipping: boolean
}

const activeKey = ref(["1", "2", "3"])

const formState: UnwrapRef<FormState> = reactive({
  enabledGround: false,
  enabledClipping: true
})

// 深度
const heightVal = ref<number>(30)

// 深度改变
const heightChange = () => {
  mapWork.heightChange(heightVal.value)
}

// 透明度
const alphaVal = ref<number>(0.5)
// 透明度改变
const alphaChange = () => {
  mapWork.alphaChange(alphaVal.value)
}

const chkUnderground = () => {
  mapWork.chkUnderground(formState.enabledGround, alphaVal.value)
}

const chkClippingPlanes = () => {
  mapWork.chkClippingPlanes(formState.enabledClipping)
}

// 绘制矩形
const drawExtent = () => {
  mapWork.drawExtent()
}

// 绘制多边形
const drawPolygon = () => {
  mapWork.drawPolygon()
}

// 清除
const clearWJ = () => {
  mapWork.clearWJ()
}

// 演示视角
const centerAtDX1 = () => {
  mapWork.centerAtDX1()
}

const centerAtDX2 = () => {
  mapWork.centerAtDX2()
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 100px;
}
.ant-input-number {
  width: 100px;
}
</style>

```

