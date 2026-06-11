# 空中漫游

> **分类路径**: 矢量数据 > 漫游路线对象  
> **Main 路径**: `graphic/custom/fixedRoute-sky`  
> **缩略图**: `graphic-custom-fixedRoute-sky.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | /temp/css/divGraphic.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2884 |
| `index.tsx` | 173 |
| `index.vue` | 166 |
| `map.js` | 3998 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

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

  const fixedRoute = new mars3d.graphic.FixedRoute({
    name: "空中漫游",
    timeField: "datatime",
    positions: [
      { lng: 117.217898, lat: 31.80021, alt: 500, datatime: "2021/3/25 0:01:00" },
      { lng: 117.217535, lat: 31.815032, alt: 500, datatime: "2021/3/25 0:01:30" },
      { lng: 117.21596, lat: 31.853067, alt: 500, datatime: "2021/3/25 0:02:10" }
    ],
    clockLoop: true, // 是否循环播放
    interpolation: true, // setInterpolationOptions插值
    camera: {
      type: "dy",
      followedX: 50,
      followedZ: 10
    }
  })
  graphicLayer.addGraphic(fixedRoute)

  // ui面板信息展示
  fixedRoute.on(mars3d.EventType.change, (event) => {
    eventTarget.fire("roamLineChange", event)
  })

  // 开始漫游
  fixedRoute.start()

  addDivPoint(fixedRoute.property)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addDivPoint(position) {
  // 创建DIV数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  const graphic = new mars3d.graphic.DivGraphic({
    position: position,
    hasCache: false,
    style: {
      html: `<div class="marsTiltPanel marsTiltPanel-theme-blue">
                  <div class="marsTiltPanel-wrap">
                      <div class="area">
                          <div class="arrow-lt"></div>
                          <div class="b-t"></div>
                          <div class="b-r"></div>
                          <div class="b-b"></div>
                          <div class="b-l"></div>
                          <div class="arrow-rb"></div>
                          <div class="label-wrap">
                              <div class="title">创业大道</div>
                              <div class="label-content">
                                  <div class="data-li">
                                      <div class="data-label">当前位置：</div>
                                      <div class="data-value">安徽省合肥市蜀山区XX号 </div>
                                  </div>
                                  <div class="data-li">
                                      <div class="data-label">今年产值：</div>
                                      <div class="data-value"><span class="label-num">99</span><span class="label-unit">亿元</span>
                                      </div>
                                  </div>
                                  <div class="data-li">
                                      <div class="data-label">当前照片：</div>
                                      <div class="data-value"><img src="http://marsgis.cn/img/common/logo.png"> </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                      <div class="b-t-l"></div>
                      <div class="b-b-r"></div>
                  </div>
                  <div class="arrow" ></div>
              </div>`,
      scaleByDistance: new Cesium.NearFarScalar(10000, 1.0, 100000, 0.1)
    }
  })
  graphicLayer.addGraphic(graphic)
}

// ui层使用
export const formatDistance = mars3d.MeasureUtil.formatDistance
export const formatTime = mars3d.Util.formatTime

```


## index.html

```html
<!-- 2017-12-7 14:56:03 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
    <title>空中漫游 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,jquery.range,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <link href="/css/divGraphic.css" rel="stylesheet" />
    <style>
      .mp_table {
        width: 100%;
        border: #cde1de 1px solid;
        font-size: 12px;
        border-collapse: collapse;
        border-spacing: 0;
      }

      .mp_table tr td {
        padding: 5px 5px;
        text-align: left;
        border: #cde1de 1px solid;
      }

      .mp_table tr td:first-child {
        border-left: none;
      }

      .nametd {
        width: 40%;
      }

      .mp_head2 {
        width: 100%;
        height: 45px;
        line-height: 45px;
        text-align: center;
      }

      .dark .progress {
        margin: 0;
        background-color: #0b2931;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <!-- 漫游的面板的代码，注意顺序 -->
    <script type="text/javascript" src="/js/fixedRoute_info.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { FixedRouteInfo } from "@mars/components/MarsSample/FixedRouteInfo/index"

function UIComponent() {
  return <FixedRouteInfo />
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <fixedRoute-info />
</template>

<script setup lang="ts">
import fixedRouteInfo from "@mars/components/mars-sample/fixedRoute-info.vue"
</script>

```

