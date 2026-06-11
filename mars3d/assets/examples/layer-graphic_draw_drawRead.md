# 标绘数据展示(马拉松)

> **分类路径**: 矢量数据 > 编辑及控制  
> **Main 路径**: `layer-graphic/draw/drawRead`  
> **缩略图**: `layerg-draw-drawRead.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2353 |
| `index.tsx` | 1233 |
| `index.vue` | 914 |
| `map.js` | 1806 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.609076, lng: 117.292797, alt: 17106, heading: 350, pitch: -51 }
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

  const geoJsonLayer = new mars3d.layer.GeoJsonLayer({
    name: "马拉松",
    url: "//data.mars3d.cn/file/geojson/hefei-marathon.json",
    onCreateGraphic: function (e) {
      const typeP = e.type + "P" // 修改type为primitive类型展示
      if (mars3d.GraphicType[typeP]) {
        e.type = typeP
      }
      geoJsonLayer.addGraphic(e)
    }
  })
  map.addLayer(geoJsonLayer)
}

// 图层状态 在组件中进行管理的图层
export function getManagerLayer() {
  return map.getLayerByAttr("马拉松", "name")
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function startPoint() {
  map.setCameraView({ lat: 31.77566, lng: 117.226039, alt: 413, heading: 47, pitch: -48 })
}

export function halfWayPoint() {
  map.setCameraView({ lat: 31.723314, lng: 117.247933, alt: 159, heading: 270, pitch: -31 })
}
export function endPoint() {
  map.setCameraView({ lat: 31.712765, lng: 117.294325, alt: 377, heading: 336, pitch: -56 })
}

export function allLine() {
  map.setCameraView({ lat: 31.609076, lng: 117.292797, alt: 17106, heading: 350, pitch: -51 })
}

```


## index.html

```html
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
  <meta name="author" content="火星科技 http://mars3d.cn " />
  <meta name="apple-touch-fullscreen" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black" />
  <meta name="format-detection" content="telephone=no" />
  <meta name="x5-fullscreen" content="true" />
  <meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />
  <!-- 标题及搜索关键字 -->
  <meta name="keywords" content="火星科技,cesium,3D,GIS,marsgis,三维,地球,地图,开发,框架,系统,示例,资料,模型,离线,外包,合肥,安徽,中国" />
  <meta name="description"
    content="火星科技 合肥火星 合肥火星科技 合肥火星科技有限公司 leaflet leaflet框架 leaflet开发 cesium cesium开发 cesium框架 三维 地球 模型  gis marsgis 地图离线 地图开发 地图框架 地图外包 框架 开发 外包  地图离线 二维地图 三维地图 全景漫游 地理信息系统 云GIS 三维GIS GIS平台 WebGIS" />

  <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
  <title>标绘数据展示(马拉松) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <div class="infoview">
    视角：
    <input type="button" class="btn btn-primary" value="起点" onclick="startPoint()" />
    <input type="button" class="btn btn-primary" value="半程点" onclick="halfWayPoint()" />
    <input type="button" class="btn btn-primary" value="终点" onclick="endPoint()" />
    <input type="button" class="btn btn-primary" value="全程路线" onclick="allLine()" />
  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>

</body>

</html>

```


## index.tsx (React)

```tsx
import { LayerState } from "@mars/components/MarsSample/LayerState.jsx"
import { MarsButton, MarsFormItem, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"

function UIComponent() {
  return (
    <MarsPannel visible={true} right="10" top="10">
      <LayerState direction="horizontal"></LayerState>

      <div className="f-pt ">
        <Space>
          <span className="mars-pannel-item-label">视角:</span>
          <MarsButton
            onClick={() => {
              mapWork.startPoint()
            }}
          >
            起点
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.halfWayPoint()
            }}
          >
            半程点
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.endPoint()
            }}
          >
            终点
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.allLine()
            }}
          >
            全程路线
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
  <mars-dialog :visible="true" right="10" top="10">
    <div class="f-mb">
      <layer-state />
    </div>

    <div>
      <a-space>
        <span>快捷视角:</span>
        <mars-button @click="startPoint">起点</mars-button>
        <mars-button @click="halfWayPoint">半程点</mars-button>
        <mars-button @click="endPoint">终点</mars-button>
        <mars-button @click="allLine">全程路线</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import LayerState from "@mars/components/mars-sample/layer-state.vue"
import * as mapWork from "./map.js"

const startPoint = () => {
  mapWork.startPoint()
}

const halfWayPoint = () => {
  mapWork.halfWayPoint()
}

const endPoint = () => {
  mapWork.endPoint()
}

const allLine = () => {
  mapWork.allLine()
}
</script>
<style scoped lang="less"></style>

```

