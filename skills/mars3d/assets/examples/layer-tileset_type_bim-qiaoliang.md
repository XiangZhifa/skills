# 桥梁(BIM建模)

> **分类路径**: 3DTiles三维模型 > 各类3dtiles模型  
> **Main 路径**: `layer-tileset/type/bim-qiaoliang`  
> **缩略图**: `layer3d-type-bim-qiaoliang.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6095 |
| `index.less` | 58 |
| `index.tsx` | 4498 |
| `index.vue` | 4330 |
| `map.js` | 7982 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let terrainPlanClip
let tilesetPlanClip // 模型裁剪事件
let underground
let terrainClip

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.8503, lng: 117.101008, alt: 308, heading: 291, pitch: -30 },
    baseColor: "rgba(0,0,0.0,0.5)",
    globe: {
      depthTestAgainstTerrain: true
    },
    highDynamicRange: true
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
    id: 1987,
    name: "桥梁",
    url: "//data.mars3d.cn/3dtiles/bim-qiaoliang/tileset.json",
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 2048,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false,
    luminanceAtZenith: 0.6,

    position: { lng: 117.096906, lat: 31.851564, alt: 45 },
    rotation: { z: 17.5 },
    // 高亮时的样式
    highlight: {
      // all: true, //全部整体高亮，false时是构件高亮
      type: mars3d.EventType.click, // 默认为鼠标移入高亮，也可以指定click单击高亮
      color: "#00FF00"
    },
    popup: "all"
  })
  map.addLayer(tiles3dLayer)

  // 单击事件
  tiles3dLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了3dtiles图层", event)
  })

  addPlanClipThing(tiles3dLayer)

  terrainClips(30)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addPlanClipThing(tiles3dLayer) {
  // 模型裁剪
  tilesetPlanClip = new mars3d.thing.TilesetPlanClip({
    positions: [
      [117.096786, 31.851355, 0],
      [117.096834, 31.851464, 0],
      [117.09691, 31.851375, 0]
    ],
    layer: tiles3dLayer,
    clipOutSide: false,
    edgeColor: Cesium.Color.GREY,
    edgeWidth: 2.0
  })
  map.addThing(tilesetPlanClip)

  terrainPlanClip = new mars3d.thing.TerrainPlanClip({
    positions: [
      [117.096176, 31.851189, 42.56],
      [117.097776, 31.851189, 42.56],
      [117.097776, 31.853494, 42.56],
      [117.096176, 31.853494, 42.56]
    ]
  })
  map.addThing(terrainPlanClip)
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

// ==========================================
// 是否开挖
export function chkClippingPlanes(val) {
  terrainClip.enabled = val
  terrainPlanClip.enabled = val
}

export function terrainClips(heightVal) {
  // 挖地区域
  terrainClip = new mars3d.thing.TerrainClip({
    positions: [
      [117.096176, 31.851189, 42.56],
      [117.097776, 31.851189, 42.56],
      [117.097776, 31.853494, 42.56],
      [117.096176, 31.853494, 42.56]
    ],
    diffHeight: heightVal, // 高度
    image: "./img/textures/poly-stone.jpg",
    imageBottom: "./img/textures/poly-soil.jpg",
    splitNum: 80 // 井边界插值数
  })
  map.addThing(terrainClip)
}

export function heightChange(num) {
  terrainClip.diffHeight = num
}

// 绘制矩形
export function drawExtent() {
  terrainClip.clear() // 清除挖地区域
  terrainPlanClip.clear()

  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      // 挖地区域
      terrainClip.positions = positions

      terrainPlanClip.positions = positions
    }
  })
}

// 绘制多边形
export function drawPolygon() {
  terrainClip.clear() // 清除挖地区域
  terrainPlanClip.clear()

  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5,
      clampToGround: true
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      // 挖地区域
      terrainClip.positions = positions
      terrainPlanClip.positions = positions
    }
  })
}

export function clearWJ() {
  terrainClip.clear() // 清除挖地区域
  terrainPlanClip.clear()
}

//= ========================================
export function distanceChange(value) {
  tilesetPlanClip.distance = value
}

// 切顶
export function clipTop() {
  tilesetPlanClip.type = mars3d.ClipType.ZR
}
// 起点
export function clipBottom() {
  tilesetPlanClip.type = mars3d.ClipType.Z
}
// 切线
export function clipLine() {
  tilesetPlanClip.clear()

  map.graphicLayer.startDraw({
    type: "polyline",
    maxPointNum: 2,
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      tilesetPlanClip.positions = positions
    }
  })
}

// 内切
export function clipPoly() {
  tilesetPlanClip.clear()

  // map.graphicLayer.startDraw({
  //   type: "polygon",
  //   style: {
  //     color: "#007be6",
  //     opacity: 0.5
  //   },
  //   success: function (graphic) {
  //     // 绘制成功后回调
  //     const positions = graphic.positionsShow
  //     map.graphicLayer.clear()

  //     console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

  //     tilesetPlanClip.positions = positions
  //   }
  // })

  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()

      tilesetPlanClip.positions = positions
    }
  })
}

// 外切
export function clipPoly2() {
  tilesetPlanClip.clear()

  // map.graphicLayer.startDraw({
  //   type: "polygon",
  //   style: {
  //     color: "#007be6",
  //     opacity: 0.5,
  //     clampToGround: true
  //   },
  //   success: function (graphic) {
  //     // 绘制成功后回调
  //     const positions = graphic.positionsShow
  //     map.graphicLayer.clear()

  //     tilesetPlanClip.clipOutSide = true
  //     tilesetPlanClip.positions = positions
  //   }
  // })


  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()

      tilesetPlanClip.clipOutSide = true
      tilesetPlanClip.positions = positions
    }
  })
}

export function clearClip() {
  tilesetPlanClip.clear()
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
    <title>桥梁(BIM建模) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      /* 设置单个滑轨的样式 */
      #oneSlider {
        width: 100%;
        margin-left: -100px;
      }
    </style>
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
            <input type="button" class="btn btn-primary" value="矩形" id="btnDrawExtent" />
            <input type="button" class="btn btn-primary" value="多边形" id="btnDraw" />
            <input type="button" class="btn btn-primary" value="清除" id="clearWJ" onclick="clearWJ()" />
          </td>
        </tr>

        <tr class="undergroundAttr">
          <td>模型裁剪：</td>
          <td>裁剪距离：</td>
          <td>
            <input id="rangeDistance" title="距离" />
          </td>
          <td colspan="2">
            <input type="button" class="btn btn-primary" value="切顶" id="btnClipTop" onclick="clipTop()" />
            <input type="button" class="btn btn-primary" value="切底" id="btnClipBottom" onclick="clipBottom()" />

            <input type="button" class="btn btn-primary" value="按线切" id="btnClipLine" onclick="clipLine()" />
            <input type="button" class="btn btn-primary" value="内挖" id="btnClipPoly" onclick="clipPoly()" />
            <input type="button" class="btn btn-primary" value="外切" id="btnClipPoly2" onclick="clipPoly2()" />
            <button type="button" id="btnClearClip" class="btn btn-primary" onclick="clearClip()">清除</button>
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 设置滑动条样式
        $("#alpha")
          .slider({ id: "oneSlider", min: 0.0, max: 1.0, step: 0.1, value: 0.5 })
          .on("change", (e) => {
            if (e && e.value) {
              alphaChange(e.value.newValue)
            }
          })
        $("#rangeDistance")
          .slider({ min: -50, max: 50, step: 0.1, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              distanceChange(e.value.newValue)
            }
          })

        $("#chkUnderground").change(function () {
          let val = $(this).is(":checked")
          let alphaVal = Number($("#alpha").val())
          chkUnderground(val, alphaVal)
        })

        $("#chkTestTerrain").change(function () {
          let val = $(this).is(":checked")
          map.scene.globe.depthTestAgainstTerrain = val
        })

        $("#chkClippingPlanes").change(function () {
          let val = $(this).is(":checked")
          chkClippingPlanes(val)
        })

        $("#txtHeight").change(function () {
          let num = Number($(this).val())
          heightChange(num)
        })

        $("#btnDraw").click(function () {
          drawPolygon()
        })

        $("#btnDrawExtent").click(function () {
          drawExtent()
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
import "./index.less"

function UIComponent() {
  const [alpha, setAlpha] = useState(0.5)
  return (
    <MarsPannel visible={true} right="10" top="10" width={380}>
      <MarsCollapse defaultActiveKey={["1", "2", "3"]}>
        <MarsCollapsePanel key="1" header="地下模式">
          <Space wrap>
            <span className="mars-pannel-item-label">地表透明度:</span>
            <MarsSlider
              min={0}
              max={1}
              step={0.1}
              defaultValue={0.5}
              style={{ width: "140px" }}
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
          <Space wrap>
            <Space wrap>
              <span className="mars-pannel-item-label">开挖深度:</span>
              <MarsInputNumber
                min={-500}
                max={999}
                step={1}
                defaultValue={30}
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
            <Space wrap>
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
          </Space>
        </MarsCollapsePanel>
        <MarsCollapsePanel key="3" header="模型裁剪">
          <Space wrap>
            <Space wrap>
              <span className="mars-pannel-item-label">裁剪距离:</span>
              <MarsSlider
                min={-50}
                max={50}
                step={0.1}
                defaultValue={0}
                style={{ width: "140px" }}
                onChange={(e) => {
                  mapWork.distanceChange(e)
                }}
              ></MarsSlider>
            </Space>
            <Space wrap>
              <MarsButton
                onClick={() => {
                  mapWork.clipTop()
                }}
              >
                切顶
              </MarsButton>

              <MarsButton
                onClick={() => {
                  mapWork.clipBottom()
                }}
              >
                切底
              </MarsButton>

              <MarsButton
                onClick={() => {
                  mapWork.clipPoly()
                }}
              >
                内挖
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.clipPoly2()
                }}
              >
                外切
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.clipLine()
                }}
              >
                按线切
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.clearClip()
                }}
              >
                清除
              </MarsButton>
            </Space>
          </Space>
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

      <!-- 参数调试面板 -->
      <a-collapse-panel key="2" header="地下开挖">
        <div class="f-mb">
          <a-space>
            <span class="mars-pannel-item-label">开挖深度</span>
            <mars-input-number @change="heightChange" :min="-500" :max="999" :step="1" v-model:value="heightVal"></mars-input-number>
            <a-checkbox @change="chkClippingPlanes" v-model:checked="formState.enabledClipping">是否开挖</a-checkbox>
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

      <a-collapse-panel key="3" header="模型裁剪">
        <div class="f-mb">
          <a-space>
            <span class="mars-pannel-item-label">裁剪距离</span>
            <mars-slider @change="distanceChange" :min="-50" :max="50" :step="0.1" v-model:value="distanceVal" />
          </a-space>
        </div>

        <div class="f-mb">
          <a-space>
            <mars-button @click="clipTop">切顶</mars-button>
            <mars-button @click="clipBottom">切底</mars-button>
            <mars-button @click="clipPoly">内挖</mars-button>
            <mars-button @click="clipPoly2">外切</mars-button>
          </a-space>
        </div>

        <div class="f-mb">
          <a-space>
            <mars-button @click="clipLine">按线切</mars-button>
            <mars-button @click="clearClip">清除</mars-button>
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

// 透明度
const alphaVal = ref<number>(0.5)

// 深度
const heightVal = ref<number>(30)

// 裁剪距离
const distanceVal = ref<number>(0)

mapWork.eventTarget.on("loadOk", () => {
  mapWork.terrainClips(heightVal.value)
})

const chkUnderground = () => {
  mapWork.chkUnderground(formState.enabledGround, alphaVal.value)
}

// 透明度改变
const alphaChange = () => {
  mapWork.alphaChange(alphaVal.value)
}

const chkClippingPlanes = () => {
  mapWork.chkClippingPlanes(formState.enabledClipping)
}

// 深度改变
const heightChange = () => {
  mapWork.heightChange(heightVal.value)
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

const distanceChange = () => {
  mapWork.distanceChange(distanceVal.value)
}

// 切顶
const clipTop = () => {
  mapWork.clipTop()
}

// 切底
const clipBottom = () => {
  mapWork.clipBottom()
}

// 按线切
const clipLine = () => {
  mapWork.clipLine()
}

// 内切
const clipPoly = () => {
  mapWork.clipPoly()
}

const clipPoly2 = () => {
  mapWork.clipPoly2()
}
const clearClip = () => {
  mapWork.clearClip()
}
</script>
<style scoped lang="less">
.ant-input-number {
  width: 100px;
}

.ant-slider {
  width: 100px;
}
</style>

```

