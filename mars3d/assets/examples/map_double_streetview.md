# 街景联动

> **分类路径**: 地球场景控制 > 视图切换和对比  
> **Main 路径**: `map/double/streetview`  
> **缩略图**: `map-double-streetview.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | map.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `baidu.html` | 2993 |
| `index.html` | 5374 |
| `index.tsx` | 1124 |
| `index.vue` | 868 |
| `map.css` | 1058 |
| `map.js` | 4190 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tileLayer
let graphicLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.676218, lng: 117.251248, alt: 27740, heading: 1, pitch: -63 }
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

  globalNotify("已知问题提示", "(1) 百度街景目前限制使用，需要自行申请全景地图服务使用权限Key替换 ")

  creatDom()
  map.basemap = "腾讯电子"

  // 矢量图层数据
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 叠加的图层
  tileLayer = new mars3d.layer.BaiduLayer({
    layer: "streetview",
    show: false
  })
  map.addLayer(tileLayer)

  splitScreen()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function chooseStree() {
  if (markerStreet) {
    graphicLayer.removeGraphic(markerStreet, true)
    markerStreet = null
  }

  map.off(mars3d.EventType.click, onClickMap)
  tileLayer.show = false

  tileLayer.show = true

  if (typeView !== 0) {
    viewTo3d()
  }

  graphicLayer.startDraw({
    type: "billboard",
    style: {
      image: "img/marker/street.png",
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      label: {
        font_size: 30,
        color: "#ffffff",
        outline: true,
        outlineColor: "#000000",
        pixelOffsetY: -50
      }
    },
    success: function (graphic) {
      markerStreet = graphic
    }
  })

  map.on(mars3d.EventType.click, onClickMap)
}

function creatDom() {
  const divDom = mars3d.DomUtil.create("div", "", document.body)
  divDom.setAttribute("id", "centerDivJJ")

  const iframDom = mars3d.DomUtil.create("iframe", "stree", divDom)
  iframDom.setAttribute("id", "streeScape")
  iframDom.setAttribute("src", window.currentPath + "baidu.html?lng=117.215219&lat=31.861592") // currentPath为当前目录，内置在示例框架中
}
let typeView = 0

// 3d显示
export function viewTo3d() {
  typeView = 0
  const dom2d = document.getElementById("centerDivJJ")
  const dom3d = document.getElementById("centerDiv3D")
  dom3d.style.display = "block"
  dom3d.style.width = "100%"
  dom3d.style.left = "0"

  dom2d.style.display = "none"
}

// // 街景显示
export function streetscape() {
  typeView = 1
  const dom2d = document.getElementById("centerDivJJ")
  const dom3d = document.getElementById("centerDiv3D")
  dom3d.style.display = "none"
  dom2d.style.width = "100%"
  dom2d.style.display = "block"
}

// 分屏显示
export function splitScreen() {
  typeView = 2
  const dom2d = document.getElementById("centerDivJJ")
  const dom3d = document.getElementById("centerDiv3D")

  dom2d.style.width = "50%"
  dom3d.style.width = "50%"
  dom3d.style.left = "50%"
  dom2d.style.display = "block"
  dom3d.style.display = "block"
}

function onClickMap(event) {
  const point = mars3d.LngLatPoint.fromCartesian(event.cartesian)

  const rightFrame = document.getElementById("streeScape")
  rightFrame.contentWindow.setPosition(point)

  if (typeView === 0) {
    streetscape()
  }
}

let markerStreet
function updateMarker(position) {
  if (markerStreet) {
    markerStreet.position = position
  } else {
    markerStreet = new mars3d.graphic.BillboardEntity({
      position: position,
      style: {
        image: "img/marker/street.png",
        scale: 1,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        clampToGround: true
      }
    })
    graphicLayer.addGraphic(markerStreet)
  }

  map.flyToGraphic(markerStreet, { radius: 800 })
}

```


## index.html

```html
<!-- 2017-12-4 14:24:10 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
<!DOCTYPE html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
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
    <title>街景联动 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>
    <script type="text/javascript" src="http://api.map.baidu.com/api?v=3.0&ak=qObioeG8HeeQVrOVAGScPVhDzlmv6rL9"></script>

    <link href="/css/style.css" rel="stylesheet" />

    <style>
      #centerDivJJ {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        margin: 0;
        padding: 0;
      }
      .stree {
        width: 100%;
        height: 100%;
        overflow: hidden;
        margin: 0;
      }

      #centerDiv3D {
        position: absolute;
        top: 0;
        right: 0;
        height: 100%;
        width: 100%;
        margin: 0;
        padding: 0;
      }

      .streetimg {
        position: absolute;
        right: 10px;
        top: 10px;
        height: 82px;
        width: 60px;
        background-color: rgba(0, 0, 0, 0.4);
        border: 1px solid rgba(128, 128, 128, 0.5);
        box-shadow: 0 3px 14px rgba(128, 128, 128, 0.5);
      }
      .icon {
        position: absolute;
        top: 10%;
        left: 34%;
      }
      .streetimg .text {
        display: block;
        margin-top: 48px;
        margin-left: 18px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="centerDivJJ">
      <iframe id="streeScape" class="stree" src="/example/map/double/streetview/baidu.html?lng=117.215219&lat=31.861592"></iframe>
    </div>
    <div id="centerDiv3D">
      <div id="mars3dContainer" class="mars3d-container"></div>
    </div>

    <!-- 面板 -->
    <div id="btnStreet" class="streetimg">
      <img id="imgIcon" class="icon" src="img/marker/street.png" alt="全景" />
      <p class="text">全景</p>
    </div>

    <div id="viewQH" class="infoview" style="top: 2px; display: none">
      <input type="button" class="btn btn-primary" value="分屏" onclick=" splitScreen();" />
      <input type="button" class="btn btn-primary" value="仅街景" onclick="streetscape();" />
      <input type="button" class="btn btn-primary" value="仅3D" onclick="viewTo3d();" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      window.currentPath = "/example/map/double/streetview/"

      function initUI(options) {
        splitScreen()

        //显示或影藏tileLayer图层
        $("#btnStreet").click(function () {
          if (markerStreet) {
            $("#btnStreet").css("border", "1px solid rgba(128, 128, 128, 0.5)")
            $("#viewQH").hide()
          } else {
            tileLayer.show = true
            $("#btnStreet").css("border", "4px solid rgba(54, 108, 179, 0.5)")
            $("#viewQH").show()
          }
        })
      }
      //3d显示
      function viewTo3d() {
        $("#centerDivJJ").hide()
        $("#centerDiv3D").css({ width: "100%" }).show()
      }

      //街景显示
      function streetscape() {
        $("#centerDiv3D").hide()
        $("#centerDivJJ").css({ width: "100%" }).show()
      }

      //分屏显示
      function splitScreen() {
        $("#centerDivJJ").css({ width: "50%" }).show()
        $("#centerDiv3D").css({ width: "50%" }).show()
      }

      /* function onClickMap(event) {
        let point = mars3d.LngLatPoint.fromCartesian(event.cartesian)

        let rightFrame = document.getElementById("streeScape")
        rightFrame.contentWindow.setPosition(point)

        if (typeView == 0) {
          streetscape()
        }
      } */
    </script>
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
    <>
      <MarsPannel visible={true} right="10" top="10">
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.splitScreen()
            }}
          >
            分屏
          </MarsButton>

          <MarsButton
            onClick={() => {
              mapWork.streetscape()
            }}
          >
            仅街景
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
      <MarsPannel visible={true} left="10" top="10">
        <MarsButton
          type="link"
          onClick={() => {
            mapWork.chooseStree()
          }}
        >
          <img src="/img/marker/street.png" alt="" />
        </MarsButton>
      </MarsPannel>
    </>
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
      <mars-button @click="viewTo2d">仅街景</mars-button>
      <mars-button @click="viewTo3d">仅3D</mars-button>
    </a-space>
  </mars-dialog>

  <mars-dialog :visible="true" left="10" top="10">
    <img src="/img/marker/street.png" alt="" class="imgIcon" @click="chooseStree" />
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

const viewTo23D = () => {
  mapWork.splitScreen()
}

const viewTo2d = () => {
  mapWork.streetscape()
}
const viewTo3d = () => {
  mapWork.viewTo3d()
}
const chooseStree = () => {
  mapWork.chooseStree()
}
</script>
<style scoped lang="less">
.imgIcon {
  width: 70%;
  height: 100%;
  margin-left: 5px;
}
</style>

```

