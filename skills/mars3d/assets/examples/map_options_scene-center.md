# scene.center 默认视角

> **分类路径**: 快速开始 > 场景参数化  
> **Main 路径**: `map/options/scene-center`  
> **缩略图**: `map-options-scene-center.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3971 |
| `index.less` | 96 |
| `index.tsx` | 2427 |
| `index.vue` | 2824 |
| `map.js` | 3829 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map
let graphic

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 25.389914, lng: 119.084961, alt: 1179575, heading: 346, pitch: -60 }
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
  map.camera.percentageChanged = 0.01

  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  graphic = new mars3d.graphic.EllipsoidEntity({
    position: [107.39956, 29.719738, 100.9],
    style: {
      radii: new Cesium.Cartesian3(2500.0, 2500.0, 1000.0),
      maximumConeDegree: 90, // 半球
      fill: false,
      subdivisions: 64,
      stackPartitions: 32,
      slicePartitions: 32,
      outline: true,
      outlineColor: "#ffff00",

      // 高亮时的样式（默认为鼠标移入，也可以指定type:'click'单击高亮），构造后也可以openHighlight、closeHighlight方法来手动调用
      highlight: {
        outlineColor: "#ff0000"
      }
    },
    // 添加扫描面
    scanPlane: {
      step: 0.5, // 步长
      style: {
        color: "#ffff00",
        opacity: 0.4
      }
    }
  })
  graphicLayer.addGraphic(graphic)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */

export function onUnmounted() {
  map = null
}

// **************************** 景点视角演示********************** //
export function changeView1() {
  map.setCameraView({ lat: 39.904128, lng: 116.391643, alt: 1054, heading: 0, pitch: -39 })
}

export function changeView2() {
  map.setCameraView({ lat: 28.13059, lng: 86.835138, alt: 7627, heading: 148, pitch: -7 })
}

export function changeView3() {
  map.setCameraView({ lat: 34.560392, lng: 110.052393, alt: 1724, heading: 171, pitch: -5 })
}

export function changeView4() {
  map.setCameraView({ lat: 30.83463, lng: 115.86774, alt: 710, heading: 303, pitch: -7 })
}

// **************************** 相机和视角控制********************** //
export function mapGetCameraView() {
  const camera = map.getCameraView()
  globalAlert(JSON.stringify(camera), "当前视角参数")
}

export function mapSetCameraView() {
  map.setCameraView({ lat: 26.8764, lng: 91.148781, alt: 223798, heading: 0, pitch: -45 })
}

export function mapSetCameraViewList() {
  // 视角切换（分步执行）, stop设置停留在该视角的时间
  map.setCameraViewList([
    { lng: 108.961601, lat: 34.217109, alt: 509.2, heading: 314.5, pitch: -22.5, duration: 8, stop: 0 },
    { lng: 108.96164, lat: 34.222159, alt: 510.3, heading: 211.2, pitch: -22.5, duration: 5, stop: 0 },
    { lng: 108.957259, lat: 34.221967, alt: 494.3, heading: 127.5, pitch: -17.2, duration: 5, stop: 0 },
    { lng: 108.957319, lat: 34.217225, alt: 515.5, heading: 25.4, pitch: -25.3, duration: 5 }
  ])
}

export function mapFlyHome() {
  map.flyHome()
}

export function mapFlyToGraphic() {
  map.flyToGraphic(graphic, { radius: 10000 })
}

export function mapFlyToExtent() {
  map.flyToExtent({ xmin: 114.811691, xmax: 119.703609, ymin: 29.35597, ymax: 34.698585 })
}

export function mapFlyToPositions() {
  map.flyToPositions([
    [114.031965, 36.098482, 332.8],
    [114.038309, 36.089496, 267.6],
    [114.048026, 36.093311, 255.7],
    [114.041602, 36.102055, 377.5]
  ])
}

export function mapFlyToPoint() {
  map.flyToPoint([113.939351, 36.068144, 350.9])
}

export function mapCancelFlyTo() {
  map.cancelFlyTo()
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
    <title>scene.center 默认视角 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

    <div class="infoview">
      著名景点视角：
      <input type="button" class="btn btn-primary" value="故宫" onclick="changeView1()" />
      <input type="button" class="btn btn-primary" value="珠峰" onclick="changeView2()" />
      <input type="button" class="btn btn-primary" value="华山" onclick="changeView3()" />
      <input type="button" class="btn btn-primary" value="大别山" onclick="changeView4()" />
    </div>
    <div class="infoview" style="margin-top: 60px">
      相机和视角控制演示：
      <table class="mars-table">
        <tbody>
          <tr>
            <td><input type="button" class="btn btn-primary" value="定位至目标点" onclick="mapFlyToPoint()" /></td>
            <td><input type="button" class="btn btn-primary" value="定位至指定位置" onclick="mapSetCameraView()" /></td>
          </tr>
          <tr>
            <td><input type="button" class="btn btn-primary" value="飞行至默认视角" onclick="mapFlyHome()" /></td>
            <td><input type="button" class="btn btn-primary" value="定位至矢量数据" onclick="mapFlyToGraphic()" /></td>
          </tr>
          <tr>
            <td><input type="button" class="btn btn-primary" value="定位至坐标数组处" onclick="mapFlyToPositions()" /></td>
            <td><input type="button" class="btn btn-primary" value="定位至矩形区域处" onclick="mapFlyToExtent()" /></td>
          </tr>
          <tr>
            <td><input type="button" class="btn btn-primary" value="获取当前地图视角" onclick="mapGetCameraView()" /></td>
            <td><input type="button" class="btn btn-primary" value="按序播放多个相机位置" onclick="mapSetCameraViewList()" /></td>
          </tr>
          <tr>
            <td><input type="button" class="btn btn-primary" value="停止视角定位" onclick="mapCancelFlyTo()" /></td>
          </tr>
        </tbody>
      </table>
    </div>
    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsCollapse, MarsCollapsePanel } from "@mars/components/MarsUI"
import { Row, Col, Space } from "antd"
import * as mapWork from "./map.js"
import "./index.less"

// 创建地图
const cameraData = [
  {
    name: "获取当前地图视角",
    title: "",
    callback: () => mapWork.mapGetCameraView()
  },
  {
    name: "定位至指定位置",
    title: "",
    callback: () => mapWork.mapSetCameraView()
  },
  {
    name: "飞行至默认视角",
    title: "默认视角一般为config.json中的center参数配置的视角",
    callback: () => mapWork.mapFlyHome()
  },
  {
    name: "定位至矩形区域处",
    title: "",
    callback: () => mapWork.mapFlyToExtent()
  },
  {
    name: "定位至坐标数组处",
    title: "",
    callback: () => mapWork.mapFlyToPositions()
  },
  {
    name: "定位至矢量数据",
    title: "",
    callback: () => mapWork.mapFlyToGraphic()
  },
  {
    name: "定位至目标点",
    title: "",
    callback: () => mapWork.mapFlyToPoint()
  },
  {
    name: "按序播放多个相机位置",
    title: "",
    callback: () => mapWork.mapSetCameraViewList()
  },
  {
    name: "停止视角定位",
    title: "",
    callback: () => mapWork.mapCancelFlyTo()
  }
]
function UIComponent() {
  return (
    <MarsPannel visible={true} top={10} right={10} width={310}>
      <MarsCollapse defaultActiveKey={["1", "2"]}>
        <MarsCollapsePanel key="1" showArrow={false} header="景点视角:">
          <Space>
            <MarsButton onClick={() => mapWork.changeView1()}>故宫</MarsButton>
            <MarsButton onClick={() => mapWork.changeView2()}>珠峰</MarsButton>
            <MarsButton onClick={() => mapWork.changeView3()}>华山</MarsButton>
            <MarsButton onClick={() => mapWork.changeView4()}>大别山</MarsButton>
          </Space>
        </MarsCollapsePanel>
        <MarsCollapsePanel key="2" showArrow={false} header="相机和视角控制演示:">
          <Space wrap>
            {cameraData.map((item, index) => {
              return (
                <MarsButton key={index} onClick={item.callback}>
                  {item.name}
                </MarsButton>
              )
            })}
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
      <a-collapse-panel key="1" header="景点视角:">
        <a-space>
          <mars-button @click="changeView1">故宫</mars-button>
          <mars-button @click="changeView2">珠峰</mars-button>
          <mars-button @click="changeView3">华山</mars-button>
          <mars-button @click="changeView4">大别山</mars-button>
        </a-space>
      </a-collapse-panel>
      <a-collapse-panel key="2" header="相机和视角控制演示:" class="cameraView">
        <a-space>
          <div v-for="(item, index) in cameraData" :key="index">
            <mars-button :title="item.title" @click="item.callback">{{ item.name }}</mars-button>
          </div>
        </a-space>
      </a-collapse-panel>
    </a-collapse>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted, markRaw } from "vue"
import * as mapWork from "./map.js"

const activeKey = ref(["1", "2", "3"])

onMounted(() => {
  mapWork.map.on("cameraChanged", function (event) {
    console.log("视角发送了变化", mapWork.map.getCameraView())
  })
})

// **************************** 景点视角演示********************** //
const changeView1 = () => {
  mapWork.changeView1()
}
const changeView2 = () => {
  mapWork.changeView2()
}
const changeView3 = () => {
  mapWork.changeView3()
}
const changeView4 = () => {
  mapWork.changeView4()
}

// **************************** 相机和视角控制********************** //
const cameraData = [
  {
    name: "获取当前地图视角",
    title: "",
    callback: () => mapWork.mapGetCameraView()
  },
  {
    name: "停止视角定位",
    title: "",
    callback: () => mapWork.mapCancelFlyTo()
  },
  {
    name: "飞行至默认视角",
    title: "默认视角一般为config.json中的center参数配置的视角",
    callback: () => mapWork.mapFlyHome()
  },
  {
    name: "定位至指定位置",
    title: "",
    callback: () => mapWork.mapSetCameraView()
  },

  {
    name: "定位至矩形区域处",
    title: "",
    callback: () => mapWork.mapFlyToExtent()
  },
  {
    name: "定位至目标点",
    title: "",
    callback: () => mapWork.mapFlyToPoint()
  },
  {
    name: "定位至坐标数组处",
    title: "",
    callback: () => mapWork.mapFlyToPositions()
  },
  {
    name: "定位至矢量数据",
    title: "",
    callback: () => mapWork.mapFlyToGraphic()
  },

  {
    name: "按序播放多个相机位置",
    title: "",
    callback: () => mapWork.mapSetCameraViewList()
  }
]
</script>
<style lang="less" scoped>
.cameraView {
  width: 270px;
  .ant-space {
    flex-wrap: wrap;
  }
}
</style>

```

