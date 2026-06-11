# 模型Box盒子裁剪

> **分类路径**: 3DTiles三维模型 > 模型相关分析  
> **Main 路径**: `thing/tileset/tilesetBoxClip`  
> **缩略图**: `thing-tileset-tilesetBoxClip.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5819 |
| `index.tsx` | 3466 |
| `index.vue` | 3773 |
| `map.js` | 2664 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tilesetLayer
let tilesetBoxClip

const Cesium = mars3d.Cesium
export const mapOptions = {
  scene: {
    center: { lat: 31.842844, lng: 117.251112, alt: 125, heading: 6, pitch: -36 }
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

  // 模型
  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "教学楼",
    url: "//data.mars3d.cn/3dtiles/bim-daxue/tileset.json",
    position: { lng: 117.251229, lat: 31.844015, alt: 31.2 },
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 1024,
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

export function drawExtent() {
  tilesetBoxClip.clear()
  map.graphicLayer.clear()

  map.graphicLayer.startDraw({
    type: "box",
    style: {
      color: "#ffffff",
      opacity: 0.2,
      dimensions: new Cesium.Cartesian3(10, 10, 10)
    },
    success: function (graphic) {
      map.graphicLayer.clear()
      const point = graphic.point
      tilesetBoxClip.position = point
      eventTarget.fire("hasDraw", { point })
    }
  })
}

// 演示数据
export function tilesetBoxClipDemo(point) {
  tilesetBoxClip = new mars3d.thing.TilesetBoxClip({
    layer: tilesetLayer,
    position: point,
    dimensions: new Cesium.Cartesian3(20, 10, 15),
    showBox: true,
    edgeColor: Cesium.Color.GREY,
    edgeWidth: 2.0,
    clipOutSide: false
  })
  map.addThing(tilesetBoxClip)
}

// 是否显示盒子
export function showModelMatrix(val) {
  tilesetBoxClip.showBox = val
}

// X长度改变
export function onChangeDimensionsX(newValue) {
  tilesetBoxClip.dimensions.x = newValue
  tilesetBoxClip.redraw()
}

// Y长度改变
export function onChangeDimensionsY(newValue) {
  tilesetBoxClip.dimensions.y = newValue
  tilesetBoxClip.redraw()
}

// Z长度改变
export function onChangeDimensionsZ(newValue) {
  tilesetBoxClip.dimensions.z = newValue
  tilesetBoxClip.redraw()
}

// 坐标发生改变
export function onChangePosition(point) {
  tilesetBoxClip.position = point
}

// 清除
export function clear() {
  tilesetBoxClip.clear()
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
          <td class="nametd"></td>
          <td colspan="2">
            <button id="btnDrawExtent" class="btn btn-primary">绘制Box</button>
            <button id="btnClear" class="btn btn-primary">清除</button>
          </td>
        </tr>

        <tr>
          <td>经度</td>
          <td>
            <input id="point_x" type="number" step="0.000001" value="117.251283" />
          </td>
        </tr>
        <tr>
          <td>纬度</td>
          <td>
            <input id="point_y" type="number" step="0.000001" value="31.843707" />
          </td>
        </tr>
        <tr>
          <td>高度</td>
          <td>
            <input id="point_z" type="number" step="0.1" value="43.7" />
          </td>
        </tr>

        <tr>
          <td class="nametd">盒子X长度</td>
          <td>
            <input id="dimensions_x" />
          </td>
        </tr>
        <tr>
          <td class="nametd">盒子Y长度</td>
          <td>
            <input id="dimensions_y" />
          </td>
        </tr>
        <tr>
          <td class="nametd">盒子Z长度</td>
          <td>
            <input id="dimensions_z" />
          </td>
        </tr>

        <tr>
          <td class="nametd">盒子</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowModelMatrix" class="styled" type="checkbox" checked />
              <label for="chkShowModelMatrix"> 显示/隐藏 </label>
            </div>
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        eventTarget.on("hasDraw", (item) => {
          $("#point_x").val(item.point.lng)
          $("#point_y").val(item.point.lat)
          $("#point_z").val(item.point.alt)
        })

        //演示数据
        let point_x = Number($("#point_x").val())
        let point_y = Number($("#point_y").val())
        let point_z = Number($("#point_z").val())
        let point = [point_x, point_y, point_z]
        tilesetBoxClipDemo(point) // 添加演示数据

        // x、y、z值发生改变
        $("#dimensions_x")
          .slider({ min: 0, max: 100, step: 1, value: 20 })
          .on("change", (e) => {
            if (e && e.value) {
              onChangeDimensionsX(e.value.newValue)
            }
          })
        $("#dimensions_y")
          .slider({ min: 0, max: 100, step: 1, value: 10 })
          .on("change", (e) => {
            if (e && e.value) {
              onChangeDimensionsY(e.value.newValue)
            }
          })
        $("#dimensions_z")
          .slider({ min: 0, max: 100, step: 1, value: 15 })
          .on("change", (e) => {
            if (e && e.value) {
              onChangeDimensionsZ(e.value.newValue)
            }
          })

        // 坐标改变
        $("#point_x,#point_y,#point_z").change(function () {
          let point_x = Number($("#point_x").val())
          let point_y = Number($("#point_y").val())
          let point_z = Number($("#point_z").val())

          onChangePosition([point_x, point_y, point_z])
        })

        // 是否显示盒子
        $("#chkShowModelMatrix").change(function () {
          let val = $(this).is(":checked")
          showModelMatrix(val)
        })

        // 清除和绘制
        $("#btnClear").click(function () {
          clear()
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
import { useCallback, useState, useRef, useMemo, useEffect } from "react"
import * as mapWork from "./map.js"
import { MarsPannel, MarsButton, MarsSlider, MarsFormItem, MarsGui } from "@mars/components/MarsUI"
import { Space } from "antd"
import type { GuiItem } from "@mars/components/MarsUI"

function UIComponent() {
  const marsGuiRef = useRef<any>()
  const options: GuiItem[] = [
    {
      type: "number",
      field: "lng",
      label: "经度:",
      step: 0.000001,
      value: 117.251283,
      change(data) {
        marsGuiRef.current.updateField("lng", data)
        onChangePosition()
      }
    },
    {
      type: "number",
      field: "lat",
      label: "纬度:",
      step: 0.000001,
      value: 31.843707,
      change(data) {
        marsGuiRef.current.updateField("lat", data)
        onChangePosition()
      }
    },
    {
      type: "number",
      field: "alt",
      label: "高度:",
      step: 0.1,
      value: 43.7,
      change(data) {
        marsGuiRef.current.updateField("alt", data)
        onChangePosition()
      }
    },
    {
      type: "slider",
      field: "lengthX",
      label: "盒子X长度:",
      step: 1,
      min: 0,
      max: 100,
      value: 20,
      change(data) {
        mapWork.onChangeDimensionsX(data)
      }
    },
    {
      type: "slider",
      field: "lengthY",
      label: "盒子Y长度:",
      step: 1,
      min: 0,
      max: 100,
      value: 10,
      change(data) {
        mapWork.onChangeDimensionsY(data)
      }
    },
    {
      type: "slider",
      field: "lengthZ",
      label: "盒子Z长度:",
      step: 1,
      min: 0,
      max: 100,
      value: 15,
      change(data) {
        mapWork.onChangeDimensionsZ(data)
      }
    },
    {
      type: "checkbox",
      field: "isShowBox",
      label: "盒子:",
      value: ["1"],
      options: [
        {
          label: "是否显示",
          value: "1"
        }
      ],
      change(data) {
        mapWork.showModelMatrix(data[0] === "1")
      }
    }
  ]

  const getPoint = useCallback(() => {
    const data = marsGuiRef.current.getValues()
    const point = {
      lng: data.lng,
      lat: data.lat,
      alt: data.alt
    }
    return point
  }, [])

  const onChangePosition = useCallback(() => {
    mapWork.onChangePosition(getPoint())
  }, [getPoint])

  useMemo(() => {
    // 监听到事件
    mapWork.eventTarget.on("hasDraw", (item: any) => {
      marsGuiRef.current.updateField("lng", item.point.lng)
      marsGuiRef.current.updateField("lat", item.point.lat)
      marsGuiRef.current.updateField("alt", item.point.alt)
    })
  }, [])

  useEffect(() => {
    mapWork.tilesetBoxClipDemo(getPoint())
  }, [getPoint])

  return (
    <MarsPannel visible={true} right="10" top="10">
      <MarsGui options={options} formProps={{ labelCol: { span: 8 } }} ref={marsGuiRef}></MarsGui>
      <div className="f-tac">
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.drawExtent()
            }}
          >
            绘制Box
          </MarsButton>

          <MarsButton
            onClick={() => {
              mapWork.clear()
            }}
          >
            清除
          </MarsButton>
        </Space>
      </div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="280">
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">经度</span>
        <mars-input-number :step="0.000001" v-model:value="formState.lng" @change="onChangePosition" style="width: 100%">经度</mars-input-number>
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">纬度</span>
        <mars-input-number :step="0.000001" v-model:value="formState.lat" @change="onChangePosition" style="width: 100%">纬度</mars-input-number>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">高度</span>
        <mars-input-number :step="0.1" v-model:value="formState.alt" @change="onChangePosition" style="width: 100%">高度</mars-input-number>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">盒子X长度</span>
        <mars-slider @change="onChangeDimensionsX" v-model:value="formState.lengthX" :min="0" :max="100" :step="1.0" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">盒子Y长度</span>
        <mars-slider @change="onChangeDimensionsY" v-model:value="formState.lengthY" :min="0" :max="100" :step="1.0" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">盒子Z长度</span>
        <mars-slider @change="onChangeDimensionsZ" v-model:value="formState.lengthZ" :min="0" :max="100" :step="1.0" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">盒子</span>
        <a-checkbox @change="checkBox" v-model:checked="formState.isShowBox">是否显示</a-checkbox>
      </a-space>
    </div>

    <div class="f-tac">
      <a-space>
        <mars-button @click="drawExtent">绘制Box</mars-button>
        <mars-button @click="clear">清除</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive, onMounted } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  lng: number
  lat: number
  alt: number
  lengthX: number
  lengthY: number
  lengthZ: number
  isShowBox: boolean
}

const formState: UnwrapRef<FormState> = reactive({
  lng: 117.251283,
  lat: 31.843707,
  alt: 43.7,
  lengthX: 20,
  lengthY: 10,
  lengthZ: 15,
  isShowBox: true
})

onMounted(() => {
  const point = [formState.lng, formState.lat, formState.alt]
  mapWork.tilesetBoxClipDemo(point)
})
// 监听到事件
mapWork.eventTarget.on("hasDraw", (item: any) => {
  formState.lng = item.point.lng
  formState.lat = item.point.lat
  formState.alt = item.point.alt
})

// 清除
const clear = () => {
  mapWork.clear()
}

// 绘制
const drawExtent = () => {
  mapWork.drawExtent()
}

// 经度改变
const onChangePosition = () => {
  const point = [formState.lng, formState.lat, formState.alt]

  mapWork.onChangePosition(point)
}

// 是否显示盒子
const checkBox = () => {
  mapWork.showModelMatrix(formState.isShowBox)
}

// X长度改变
const onChangeDimensionsX = () => {
  mapWork.onChangeDimensionsX(formState.lengthX)
}

// Y长度改变
const onChangeDimensionsY = () => {
  mapWork.onChangeDimensionsY(formState.lengthY)
}

// Z长度改变
const onChangeDimensionsZ = () => {
  mapWork.onChangeDimensionsZ(formState.lengthZ)
}
</script>
<style scoped lang="less">
.infoView {
  width: 268px;
}
.ant-slider {
  width: 158px;
}
</style>

```

