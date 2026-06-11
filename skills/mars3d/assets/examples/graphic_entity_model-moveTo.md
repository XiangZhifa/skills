# 模型管理(楼栋分层控制)

> **分类路径**: gLTF小模型 > gLTF编辑控制  
> **Main 路径**: `graphic/entity/model-moveTo`  
> **缩略图**: `graphic-entity-model-moveTo.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | FloorGraphic.js |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `FloorGraphic.js` | 4108 |
| `index.html` | 3327 |
| `index.tsx` | 1221 |
| `index.vue` | 1531 |
| `map.js` | 1796 |

## map.js

```javascript
import * as mars3d from "mars3d"
import FloorGraphic from "./FloorGraphic"

export let map // mars3d.Map三维地图对象
let floorGraphic

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.832215, lng: 117.219965, alt: 195, heading: 31, pitch: -36 }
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

  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 该对象代码定义在：js/FloorGraphic.js

  floorGraphic = new FloorGraphic({
    position: [117.220897, 31.833569, 41.1], // 楼栋位置
    style: {
      url: "//data.mars3d.cn/gltf/mars/floor/floor.glb",
      heading: 100,

      topUrl: "//data.mars3d.cn/gltf/mars/floor/top.glb", // 楼顶的模型
      count: 9, // 总层数（不含楼顶）
      spacing: 3 // 每层层高,单位:米
    }
  })
  graphicLayer.addGraphic(floorGraphic)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 展开
export function openFloorModel() {
  const height = 5 // 展开的每层间隔高度，单位：米
  floorGraphic.openAll(height)
}

// 合并
export function mergeFloorModel() {
  floorGraphic.mergeAll()
}

// 还原
export function resetModel() {
  floorGraphic.reset()
}

// 楼层显示
export function showFloorModel(floorNum) {
  floorGraphic.showFloor(floorNum)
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
    <title>模型管理(楼栋分层控制) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>
    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <div>
        整体控制：
        <button class="btn btn-primary" onclick="openFloorModel()">展开</button>
        <button class="btn btn-primary" onclick="mergeFloorModel()">合并</button>
        <button class="btn btn-primary" onclick="resetModel()">还原</button>
      </div>
      <div>
        显示指定：
        <button class="btn btn-primary" onclick="showFloorModel(1)">一楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(2)">二楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(3)">三楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(4)">四楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(5)">五楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(6)">六楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(7)">七楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(8)">八楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(9)">九楼</button>
        <button class="btn btn-primary" onclick="showFloorModel(10)">顶楼</button>
      </div>
    </div>

    <script src="/js/common.js"></script>

    <script src="./FloorGraphic.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsForm, MarsFormItem, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
const floorModel = ["一楼", "二楼", "三楼", "四楼", "五楼", "六楼", "七楼", "八楼", "九楼", "顶楼"]

function UIComponent() {
  return (
    <MarsPannel visible={true} right={10} top={10} width={300}>
      <MarsForm>
        <MarsFormItem label="整体控制:">
          <Space>
            <MarsButton onClick={() => mapWork.openFloorModel()}>展开</MarsButton>
            <MarsButton onClick={() => mapWork.mergeFloorModel()}>合并</MarsButton>
            <MarsButton onClick={() => mapWork.resetModel()}>还原</MarsButton>
          </Space>
        </MarsFormItem>

        <MarsFormItem label="显示指定:">
          <Space {...{ align: "end", direction: "horizontal", wrap: true }}>
            {floorModel.map((item, index) => (
              <MarsButton onClick={() => mapWork.showFloorModel(index + 1)} key={index}>
                {item}
              </MarsButton>
            ))}
          </Space>
        </MarsFormItem>
      </MarsForm>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="300">
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">整体控制:</span>
        <mars-button @click="openFloorModel">展开</mars-button>
        <mars-button @click="mergeFloorModel">合并</mars-button>
        <mars-button @click="resetModel">还原</mars-button>
      </a-space>
    </div>

    <!-- <div> -->
    <span class="mars-pannel-item-label">显示指定:</span>
    <div style="margin-left: 68px; margin-top: -20px">
      <div class="model-button-contain" :key="item" v-for="(item, index) in floorModel">
        <mars-button @click="showFloorModel(index)">{{ item }}</mars-button>
      </div>
    </div>
    <!-- </div> -->
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

const floorModel = ["一楼", "二楼", "三楼", "四楼", "五楼", "六楼", "七楼", "八楼", "九楼", "顶楼"]

const openFloorModel = () => {
  mapWork.openFloorModel()
}
const mergeFloorModel = () => {
  mapWork.mergeFloorModel()
}
const resetModel = () => {
  mapWork.resetModel()
}
const showFloorModel = (floorNum: number) => {
  mapWork.showFloorModel(floorNum + 1)
}
</script>
<style scoped lang="less">
:deep(.ant-space) {
  flex-wrap: wrap;
}
.mars-pannel-item-label {
  display: inline-block;
}

.model-button-contain {
  float: left;
  .mars-button {
    margin-right: 8px;
    margin-bottom: 8px;
  }
}
</style>

```

