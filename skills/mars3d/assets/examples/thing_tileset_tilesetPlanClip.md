# 模型Plan剖切(BIM)

> **分类路径**: 3DTiles三维模型 > 模型相关分析  
> **Main 路径**: `thing/tileset/tilesetPlanClip`  
> **缩略图**: `thing-tileset-tilesetPlanClip.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5811 |
| `index.tsx` | 3787 |
| `index.vue` | 3204 |
| `map.js` | 3962 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tilesetLayer

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 模型
  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "教学楼",
    url: "//data.mars3d.cn/3dtiles/bim-daxue/tileset.json",
    position: { lng: 117.251229, lat: 31.844015, alt: 31.2 },
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 1024,

    // 可传入TilesetPlanClip构造参数，下面是演示裁剪区域
    planClip: {
      positions: [
        [117.251193, 31.843689, 47.7],
        [117.251384, 31.843689, 47.7],
        [117.251384, 31.843746, 47.7],
        [117.251193, 31.843746, 47.7]
      ],
      edgeColor: Cesium.Color.GREY,
      edgeWidth: 2.0
      // showPlane: true
    },
    flyTo: true
  })
  map.addLayer(tilesetLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 绘制线
export function drawLine() {
  tilesetLayer.planClip.clear()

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
      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      tilesetLayer.planClip.positions = positions
    }
  })
}

// 绘制矩形
export function drawExtent() {
  tilesetLayer.planClip.clear()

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

      tilesetLayer.planClip.positions = positions
    }
  })
}

// 绘制面
export function drawPoly() {
  tilesetLayer.planClip.clear()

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

      tilesetLayer.planClip.positions = positions
    }
  })
}
// 绘制面(外切)
export function drawPoly2() {
  tilesetLayer.planClip.clear()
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

      tilesetLayer.planClip.clipOutSide = true
      tilesetLayer.planClip.positions = positions
    }
  })
}

// 更改切换方向
export function clippingType(type) {
  tilesetLayer.planClip.type = mars3d.ClipType[type]
}

// 距离
export function rangeDistance(value) {
  tilesetLayer.planClip.distance = value
}
// 偏移量
export function rangeNormalZ(value) {
  tilesetLayer.planClip.normalZ = value
}

export function clear() {
  tilesetLayer.planClip.clear()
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
    <title>3dtiles模型剖切(BIM) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
          <td class="nametd">按绘制坐标</td>
          <td colspan="3">
            <input type="button" class="btn btn-primary" value="绘制线" id="btnDrawLine" />

            <input type="button" class="btn btn-primary" value="绘制矩形" id="btnDrawExtent" />
            <input
              type="button"
              class="btn btn-primary"
              value="绘制面"
              id="btnDrawPoly"
              title="提示： 因为使用clippingPlanes接口，部分围合角度时，存在效果不对"
            />
            <input
              type="button"
              class="btn btn-primary"
              value="绘制面(外切)"
              id="btnDrawPoly2"
              title="提示： 因为使用clippingPlanes接口，部分围合角度时，存在效果不对"
            />
          </td>
        </tr>

        <tr>
          <td class="nametd">按正方向</td>
          <td colspan="3">
            <button type="button" onclick="clippingType('ZR')" class="btn btn-primary">切顶部</button>
            <button type="button" onclick="clippingType('Z')" class="btn btn-primary">切底部</button>

            <button type="button" onclick="clippingType('XR')" class="btn btn-primary">切东向</button>
            <button type="button" onclick="clippingType('X')" class="btn btn-primary">切西向</button>

            <button type="button" onclick="clippingType('Y')" class="btn btn-primary">切南向</button>
            <button type="button" onclick="clippingType('YR')" class="btn btn-primary">切北向</button>
          </td>
        </tr>
        <tr>
          <td class="nametd">裁剪距离</td>
          <td>
            <input id="rangeDistance" title="距离" />
          </td>
          <td style="width: 100px">
            <input id="txtDistance" value="0" type="number" class="form-control" step="0.1" />
          </td>
          <td>（米）</td>
        </tr>

        <tr>
          <td class="nametd">斜切偏移量</td>
          <td>
            <input id="rangeNormalZ" title="斜切偏移量" />
          </td>
          <td style="width: 100px"></td>
        </tr>
      </table>

      <button type="button" id="btnClear" class="btn btn-primary">清除</button>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#btnClear").click(function () {
          clear()
        })

        //设置距离
        $("#rangeDistance")
          .slider({ min: -20, max: 20, step: 1.0, value: 0 })
          .on("change", (e) => {
            if (e?.value) {
              let value = e.value.newValue
              $("#txtDistance").val(value.toFixed(1))
              rangeDistance(value)
            }
          })
        $("#txtDistance").change(function () {
          let value = Number($(this).val())
          rangeDistance(value)
        })

        // 斜切偏移量
        $("#rangeNormalZ")
          .slider({ min: -10, max: 10, step: 0.1, value: 0 })
          .on("change", (e) => {
            if (e?.value) {
              let value = e.value.newValue
              rangeNormalZ(value)
            }
          })

        $("#btnDrawExtent").click(function () {
          drawExtent()
        })

        $("#btnDrawPoly").click(function () {
          drawPoly()
        })

        $("#btnDrawPoly2").click(function () {
          drawPoly2()
        })

        $("#btnDrawLine").click(function () {
          drawLine()
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsCollapse, MarsCollapsePanel, MarsButton, MarsPannel, MarsGui, MarsSlider, MarsInputNumber } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/MarsUI"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "slider",
      field: "distanceVal",
      label: "裁剪距离:",
      step: 1,
      min: -20,
      max: 30,
      value: 0,
      extra: "当前值{distanceVal}",
      extraWidth: 80,
      change(data) {
        mapWork.rangeDistance(data)
      }
    },
    {
      type: "slider",
      field: "normalVal",
      label: "斜切偏移量:",
      step: 0.1,
      min: -10,
      max: 10,
      value: 0,
      extra: "当前值{normalVal}",
      extraWidth: 80,
      change(data) {
        mapWork.rangeNormalZ(data)
      }
    }
  ]

  return (
    <MarsPannel visible={true} right="10" top="10" width={300}>
      <MarsCollapse defaultActiveKey={["1", "2", "3"]}>
        <MarsCollapsePanel key="1" header="单个裁剪面">
          <Space wrap>
            <MarsButton
              onClick={() => {
                mapWork.drawLine()
              }}
            >
              按绘制线裁剪
            </MarsButton>
            <Space wrap>
              <MarsButton
                onClick={() => {
                  mapWork.clippingType("ZR")
                }}
              >
                切顶部
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.clippingType("Z")
                }}
              >
                切底部
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.clippingType("XR")
                }}
              >
                切东向
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.clippingType("X")
                }}
              >
                切西向
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.clippingType("Y")
                }}
              >
                切南向
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.clippingType("YR")
                }}
              >
                切北向
              </MarsButton>
            </Space>
          </Space>
        </MarsCollapsePanel>
        <MarsCollapsePanel key="2" header="多个裁剪面">
          <Space wrap>
            <MarsButton
              onClick={() => {
                mapWork.drawExtent()
              }}
            >
              绘制矩形
            </MarsButton>

            <MarsButton
              onClick={() => {
                mapWork.drawPoly()
              }}
            >
              绘制面
            </MarsButton>

            <MarsButton
              onClick={() => {
                mapWork.drawPoly2()
              }}
            >
              绘制外切面
            </MarsButton>
          </Space>
        </MarsCollapsePanel>
        <MarsCollapsePanel key="3" header="模型裁剪">
          <MarsGui options={options} formProps={{ labelCol: { span: 8 } }}></MarsGui>

          <div className="f-tac">
            <MarsButton
              onClick={() => {
                mapWork.clear()
              }}
            >
              清除
            </MarsButton>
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
  <mars-dialog :visible="true" right="10" top="10" width="300">
    <a-collapse v-model:activeKey="activeKey">
      <!-- 自定义切换图标 -->
      <template #expandIcon>
        <mars-icon icon="down-c" class="icon-vertical-a" />
      </template>
      <a-collapse-panel key="1" header="单个裁剪面">
        <div class="f-mb">
          <a-space>
            <mars-button @click="drawLine">按绘制线裁剪</mars-button>
          </a-space>
        </div>

        <div class="f-mb">
          <a-space>
            <mars-button @click="mapWork.clippingType('ZR')">切顶部</mars-button>
            <mars-button @click="mapWork.clippingType('Z')">切底部</mars-button>
            <mars-button @click="mapWork.clippingType('XR')">切东向</mars-button>
          </a-space>
        </div>

        <div class="f-mb">
          <a-space>
            <mars-button @click="mapWork.clippingType('X')">切西向</mars-button>
            <mars-button @click="mapWork.clippingType('Y')">切南向</mars-button>
            <mars-button @click="mapWork.clippingType('YR')">切北向</mars-button>
          </a-space>
        </div>
      </a-collapse-panel>

      <a-collapse-panel key="2" header="多个裁剪面">
        <div class="f-mb">
          <a-space>
            <mars-button @click="drawExtent">绘制矩形</mars-button>
            <mars-button @click="drawPoly">绘制面</mars-button>
            <mars-button @click="drawPoly2">绘制外切面</mars-button>
          </a-space>
        </div>
      </a-collapse-panel>

      <a-collapse-panel key="3" header="裁剪参数">
        <a-space>
          <span class="mars-pannel-item-label">裁剪距离:</span>
          <mars-slider @change="rangeDistance" v-model:value="distanceVal" :min="-20" :max="30" :step="1.0" />值{{ distanceVal }}
        </a-space>

        <a-space>
          <span class="mars-pannel-item-label">斜切偏移量:</span>
          <mars-slider @change="rangeNormalZ" v-model:value="normalVal" :min="-10" :max="10" :step="0.1" />值{{ normalVal }}
        </a-space>
      </a-collapse-panel>
    </a-collapse>

    <div className="f-tac">
      <mars-button @click="clear">清除</mars-button>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"

import * as mapWork from "./map.js"

const activeKey = ref(["1", "2", "3", "4"])
const distanceVal = ref<number>(0)
const normalVal = ref<number>(0)

const clear = () => {
  mapWork.clear()
}

// 距离
const rangeDistance = () => {
  mapWork.rangeDistance(distanceVal.value)
}
// 偏移量
const rangeNormalZ = () => {
  mapWork.rangeNormalZ(normalVal.value)
}

// 绘制线
const drawLine = () => {
  mapWork.drawLine()
}

// 绘制矩形
const drawExtent = () => {
  mapWork.drawExtent()
}

// 绘制面
const drawPoly = () => {
  mapWork.drawPoly()
}

// 绘制面(外切)
const drawPoly2 = () => {
  mapWork.drawPoly2()
}
</script>
<style scoped lang="less">
.infoView {
  width: 300px;
}
.ant-slider {
  width: 100px;
}
.mars-pannel-item-label {
  width: 74px;
}
</style>

```

