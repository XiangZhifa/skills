# 一带一路

> **分类路径**: 矢量数据 > Primitive基础对象  
> **Main 路径**: `graphic/primitive/polyline-lineFlow-oneBeltOneRoad`  
> **缩略图**: `graphic-primitive-polyline-lineFlow-oneBeltOneRoad.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4387 |
| `index.less` | 1073 |
| `index.tsx` | 988 |
| `index.vue` | 1933 |
| `map.js` | 3411 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 26.163233, lng: 77.849567, alt: 17754541, heading: 0, pitch: -90 },
    sceneMode: 2
  },
  terrain: false
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  map.basemap = 2017 // 蓝色底图

  // 加载数据
  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/apidemo/oneBeltOneRoad.json" })
    .then(function (res) {
      showRoad(res.data.land, {
        name: "丝绸之路经济带",
        color: Cesium.Color.CORAL
      })

      showRoad(res.data.sea, {
        name: "21世纪海上丝绸之路",
        color: Cesium.Color.DEEPSKYBLUE
      })
    })
    .catch(function () {
      globalMsg("实时查询信息失败，请稍候再试")
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function showRoad(arr, options) {
  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  let arrPosition = []
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i]

    const position = Cesium.Cartesian3.fromDegrees(item.x, item.y)
    item.position = position

    arrPosition.push(position)

    // 创建点
    if (item.icon) {
      const billboardPrimitive = new mars3d.graphic.BillboardPrimitive({
        name: item.name,
        position: position,
        style: {
          image: "img/country/" + item.icon,
          scale: 0.7,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          label: {
            text: item.name,
            font_size: 17,
            font_family: "楷体",
            color: Cesium.Color.WHITE,
            outline: true,
            outlineColor: Cesium.Color.BLACK,
            outlineWidth: 2,
            horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
            pixelOffset: new Cesium.Cartesian2(0, -30)
          }
        }
      })
      graphicLayer.addGraphic(billboardPrimitive)

      const html = `<div class="mars-load-location">
        ${item.continent} - ${item.country} - <span style="color: #00ffff;">${item.name}</span>
      </div>`
      billboardPrimitive.bindPopup(html)
    }
  }

  arrPosition = arrPosition.reverse()
  const positions = mars3d.PolyUtil.getBezierCurve(arrPosition)
  positions.push(arrPosition[arrPosition.length - 1])

  const graphic = new mars3d.graphic.PolylinePrimitive({
    positions: positions,
    style: {
      width: 4,
      materialType: mars3d.MaterialType.LineFlow,
      materialOptions: {
        image: "img/textures/line-pulse.png",
        color: options.color,
        repeat: new Cesium.Cartesian2(10.0, 1.0),
        speed: 2
      }
    }
  })
  graphicLayer.addGraphic(graphic)

  graphic.bindTooltip(options.name)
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
    <title>一带一路 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .mars-load-legend {
        position: absolute;
        bottom: 30px;
        right: 10px;
        width: 300px;
        box-sizing: border-box;
        border: 1px solid rgba(0, 153, 255, 0.5);
        background: rgba(12, 22, 53, 0.6);
        padding: 10px;
      }

      .mars-load-legend .mars-load-head {
        font-size: 16px;
        color: #ffffff;
        line-height: 30px;
        text-align: center;
      }

      .mars-load-introduce li {
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        font-size: 14px;
        margin-top: 10px;
      }

      .mars-load-introduce li span {
        display: flex;
        flex-direction: row;
        margin-right: 10px;
      }

      .mars-load-introduce li span i {
        width: 10px;
        height: 10px;
        margin-right: 5px;
      }

      .mars-load-introduce .mars-load-info {
        display: flex;
        flex-direction: column;
        font-size: 14px;
        color: #ffffff;
      }

      .mars-load-introduce .mars-load-info p {
        margin-bottom: 5px;
      }

      .mars-load-introduce-dai i {
        background: #ff7f50;
      }

      .mars-load-introduce-lu i {
        background: #00bfff;
      }

      .mars3d-popup-background {
        background: rgba(1, 34, 65, 0.5);
        border: 1px solid #13b1f8;
        border-radius: 5px;
      }

      .mars-load-location {
        font-size: 14px;
      }

      .mars-load-location i {
        font-style: normal;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="mars-load-legend">
      <p class="mars-load-head">One Belt One Road 图例</p>
      <ul class="mars-load-introduce">
        <li>
          <span class="mars-load-introduce-dai">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <div class="mars-load-info">
            <p>丝绸之路经济带</p>
            <p>Silk Road Economic Belt</p>
          </div>
        </li>
        <li>
          <span class="mars-load-introduce-lu">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <div class="mars-load-info">
            <p>21世纪海上丝绸之路</p>
            <p>21st century Maritime Silk Road</p>
          </div>
        </li>
      </ul>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"
import "./index.less"

function UIComponent() {
  return (
    <MarsPannel visible={true} top={10} right={10}>
      <p className="mars-load-head">One Belt One Road 图例</p>
      <ul className="mars-load-introduce">
        <li>
          <span className="mars-load-introduce-dai">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <div className="mars-load-info">
            <p>丝绸之路经济带</p>
            <p>Silk Road Economic Belt</p>
          </div>
        </li>
        <li>
          <span className="mars-load-introduce-lu">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <div className="mars-load-info">
            <p>21世纪海上丝绸之路</p>
            <p>21st century Maritime Silk Road</p>
          </div>
        </li>
      </ul>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <p class="mars-load-head">One Belt One Road 图例</p>
    <ul class="mars-load-introduce">
      <li>
        <span class="mars-load-introduce-dai">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <div class="mars-load-info">
          <p>丝绸之路经济带</p>
          <p>Silk Road Economic Belt</p>
        </div>
      </li>
      <li>
        <span class="mars-load-introduce-lu">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <div class="mars-load-info">
          <p>21世纪海上丝绸之路</p>
          <p>21st century Maritime Silk Road</p>
        </div>
      </li>
    </ul>
  </mars-dialog>
</template>

<script setup lang="ts">
</script>
<style scoped lang="less">
.mars-load-legend {
  width: 290px;
  height: 180px;
  box-sizing: border-box;
}

.mars-load-head {
  font-size: 16px;
  color: #ffffff;
  line-height: 30px;
  text-align: center;
}

.mars-load-introduce li {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  font-size: 14px;
  margin-top: 10px;
}

.mars-load-introduce li span {
  display: flex;
  flex-direction: row;
  margin-right: 10px;
}

.mars-load-introduce li span i {
  width: 10px;
  height: 10px;
  margin-right: 5px;
}

.mars-load-introduce .mars-load-info {
  display: flex;
  flex-direction: column;
  font-size: 14px;
  color: #ffffff;
}

.mars-load-introduce .mars-load-info p {
  margin-bottom: 5px;
}

.mars-load-introduce-dai i {
  background: #ff7f50;
}

.mars-load-introduce-lu i {
  background: #00bfff;
}

.mars3d-popup-background {
  background: rgba(1, 34, 65, 0.5);
  border: 1px solid #13b1f8;
  border-radius: 5px;
}

.mars-load-location {
  font-size: 14px;
}

.mars-load-location i {
  font-style: normal;
}
</style>

```

