# 二三维联动(与leaflet)

> **分类路径**: 地球场景控制 > 视图切换和对比  
> **Main 路径**: `map/double/leaflet`  
> **缩略图**: `map-double-leaflet.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars2d, mars3d |
| resources | map.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2454 |
| `index.tsx` | 763 |
| `index.vue` | 538 |
| `map.css` | 863 |
| `map.js` | 3888 |

## map.js

```javascript
import * as mars3d from "mars3d"

let map3d
let map2d

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map3d = mapInstance // 记录map
  map3d.camera.percentageChanged = 0.01

  globalNotify("已知问题提示", `三维事件目前监听不灵敏，视角同步不够平滑。 `)

  creatMap2D()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  unbind3dEvent()
  unbind2dEvent()

  map3d = null

  map2d.destroy()
  map2d = null
}

function creatMap2D() {
  showLoading()

  const mapDiv = mars3d.DomUtil.create("div", "", document.body)
  mapDiv.setAttribute("id", "centerDiv2D")

  const map2dDiv = mars3d.DomUtil.create("div", "", mapDiv)
  map2dDiv.setAttribute("id", "map2d")
  map2dDiv.setAttribute("class", "mars2d-container")

  const configUrl = "http://mars2d.cn/config/config.json"
  mars2d.Util.fetchJson({ url: configUrl })
    .then(function (data) {
      // 构建地图
      map2d = new mars2d.Map("map2d", data.mars2d)
      bind2dEvent(map2d)
      bind3dEvent()

      _map2d_extentChangeHandler()

      viewTo23D() // 默认

      hideLoading()
    })
    .catch(function (error) {
      hideLoading()

      console.log("构建地图错误", error)
      globalMsg(error && error.message, "error")
    })
}

// 二维地图变化事件
function bind2dEvent() {
  map2d.on("drag", _map2d_extentChangeHandler, this)
  map2d.on("zoomend", _map2d_extentChangeHandler, this)
}

function unbind2dEvent() {
  map2d.off("drag", _map2d_extentChangeHandler, this)
  map2d.off("zoomend", _map2d_extentChangeHandler, this)
}

function _map2d_extentChangeHandler(e) {
  const bounds = map2d.getBounds()
  const extent = {
    xmin: bounds.getWest(),
    xmax: bounds.getEast(),
    ymin: bounds.getSouth(),
    ymax: bounds.getNorth()
  }
  console.log(`'二维地图变化了，区域： ${JSON.stringify(extent)} `)

  unbind3dEvent()
  map3d.camera.setView({
    destination: Cesium.Rectangle.fromDegrees(extent.xmin, extent.ymin, extent.xmax, extent.ymax)
  })

  bind3dEvent()
}

// 三维地图相机移动结束事件
function bind3dEvent() {
  map3d.on(mars3d.EventType.cameraChanged, camera_moveEndHandler, this)
}

function unbind3dEvent() {
  map3d.off(mars3d.EventType.cameraChanged, camera_moveEndHandler, this)
}

function camera_moveEndHandler(e) {
  const point = map3d.getCenter() // 范围对象
  const level = map3d.level
  console.log(`'三维地图变化了，位置： ${point.toString()},层级 ${level} `)

  unbind2dEvent()

  map2d.setView([point.lat, point.lng], level, { animate: false })

  bind2dEvent()
}

export function viewTo3d() {
  const to3dDom = document.getElementById("centerDiv3D")
  const to2dDom = document.getElementById("centerDiv2D")
  to2dDom.style.display = "none"
  to3dDom.style.display = "block"
  to3dDom.style.left = "0"
  to3dDom.style.width = "100%"
}

export function viewTo2d() {
  const to3dDom = document.getElementById("centerDiv3D")
  const to2dDom = document.getElementById("centerDiv2D")
  to3dDom.style.display = "none"
  to2dDom.style.display = "block"
  to2dDom.style.width = "100%"

  if (map2d) {
    map2d.invalidateSize(false)
  }
}

export function viewTo23D() {
  const to3dDom = document.getElementById("centerDiv3D")
  const to2dDom = document.getElementById("centerDiv2D")
  to3dDom.style.width = "50%"
  to2dDom.style.width = "50%"
  to3dDom.style.left = "50%"
  to3dDom.style.display = "block"
  to2dDom.style.display = "block"

  if (map2d) {
    map2d.invalidateSize(false)
  }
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
    <title>二三维联动 (leaflet+cesium) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,turf,mars2d,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <link href="./map.css" rel="stylesheet" />
  </head>

  <body>
    <div id="centerDiv3D">
      <div id="mars3dContainer" class="mars3d-container"></div>
    </div>

    <!-- 面板 -->
    <div class="infoview" style="top: 2px">
      <input type="button" class="btn btn-primary" value="分屏" onclick="viewTo23D()" />
      <input type="button" class="btn btn-primary" value="仅2D" onclick="viewTo2d()" />
      <input type="button" class="btn btn-primary" value="仅3D" onclick="viewTo3d()" />
    </div>


    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsButton, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent(props) {
  return (
    <MarsPannel visible={true} right="10" top="10">
      <Space>
        <MarsButton
          onClick={() => {
            mapWork.viewTo23D()
          }}
        >
          分屏
        </MarsButton>

        <MarsButton
          onClick={() => {
            mapWork.viewTo2d()
          }}
        >
          仅2D
        </MarsButton>

        <MarsButton
          onClick={() => {
            mapWork.viewTo3d()
          }}
        >
          仅3D
        </MarsButton>
      </Space>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <mars-button @click="viewTo23D">分屏</mars-button>
      <mars-button @click="viewTo2d">仅2D</mars-button>
      <mars-button @click="viewTo3d">仅3D</mars-button>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

const viewTo23D = () => {
  mapWork.viewTo23D()
}

const viewTo2d = () => {
  mapWork.viewTo2d()
}
const viewTo3d = () => {
  mapWork.viewTo3d()
}
</script>

```

