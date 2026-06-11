# 模型Plan剖切(倾斜摄影)

> **分类路径**: 3DTiles三维模型 > 模型相关分析  
> **Main 路径**: `thing/tileset/tilesetPlanClip-qx`  
> **缩略图**: `thing-tileset-tilesetPlanClip-qx.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3123 |
| `index.tsx` | 1407 |
| `index.vue` | 1256 |
| `map.js` | 4054 |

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

  globalNotify("已知问题提示", `因为使用clippingPlanes接口，绘制面时，有些绘制的角度存在效果不对`)

  // 加模型
  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "县城社区",
    url: "//data.mars3d.cn/3dtiles/qx-shequ/tileset.json",
    position: { alt: 11.5 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    skipLevelOfDetail: true,
    preferLeaves: true,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false,
    luminanceAtZenith: 0.6,
    center: { lat: 28.440675, lng: 119.487735, alt: 639, heading: 269, pitch: -38 },

    // 可传入TilesetPlanClip构造参数，下面是演示裁剪区域
    planClip: {
      positions: [
        [119.481231, 28.440357, 0],
        [119.481998, 28.441117, 0],
        [119.482421, 28.440803, 0],
        [119.481627, 28.439996, 0]
      ],
      edgeColor: Cesium.Color.GREY,
      edgeWidth: 2.0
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

      // 加入positions才能使3d裁剪确定位置，生效
      tilesetLayer.planClip.positions = positions
    }
  })
}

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

export function drawExtent() {
  tilesetLayer.planClip.clear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
      // clampToGround: true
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

export function drawExtent2() {
  tilesetLayer.planClip.clear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
      // clampToGround: true
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()
      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      tilesetLayer.planClip.clipOutSide = true
      tilesetLayer.planClip.positions = positions
    }
  })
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
    <title>3dtiles模型剖切(倾斜摄影) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.range,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <input type="button" class="btn btn-primary" value="绘制矩形" onclick="drawExtent()" />
      <input type="button" class="btn btn-primary" value="绘制矩形(外)" onclick="drawExtent2()" />
      <input
        type="button"
        class="btn btn-primary"
        value="绘制面"
        onclick="drawPoly()"
        title="提示： 因为使用clippingPlanes接口，部分围合角度时，存在效果不对"
      />

      <input
        type="button"
        class="btn btn-primary"
        value="绘制面(外)"
        onclick="drawPoly2()"
        title="提示： 因为使用clippingPlanes接口，部分围合角度时，存在效果不对"
      />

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
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsPannel, MarsButton, $notify, $message } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useEffect } from "react"

function UIComponent() {
  return (
    <MarsPannel visible={true} right="10" top="10" width={125}>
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
            mapWork.drawExtent2()
          }}
        >
          绘制矩形(外)
        </MarsButton>

        <MarsButton
          onClick={() => {
            $message("提示：因为使用clippingPlanes接口，绘制面时，有些绘制的角度存在效果不对")
            mapWork.drawPoly()
          }}
        >
          绘制面
        </MarsButton>

        <MarsButton
          onClick={() => {
            $message("提示：因为使用clippingPlanes接口，绘制面时，有些绘制的角度存在效果不对")
            mapWork.drawPoly2()
          }}
        >
          绘制面(外)
        </MarsButton>

        <MarsButton
          onClick={() => {
            mapWork.clear()
          }}
        >
          清除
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
      <mars-button @click="drawExtent">绘制矩形</mars-button>
      <mars-button @click="drawExtent2">绘制矩形(外)</mars-button>
      <mars-button @click="drawPoly">绘制面</mars-button>
      <mars-button @click="drawPoly2">绘制面(外)</mars-button>
      <mars-button @click="clearAll">清除</mars-button>
    </a-space>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"
import { $message, $notify } from "@mars/components/mars-ui/index"


// 绘制矩形
const drawExtent = () => {
  mapWork.drawExtent()
}
// 绘制矩形(外)
const drawExtent2 = () => {
  mapWork.drawExtent2()
}
// 绘制面
const drawPoly = () => {
  $message("提示：因为使用clippingPlanes接口，绘制面时，有些绘制的角度存在效果不对")
  mapWork.drawPoly()
}
// 绘制面（外）
const drawPoly2 = () => {
  $message("提示：因为使用clippingPlanes接口，绘制面时，有些绘制的角度存在效果不对")
  mapWork.drawPoly2()
}
// 清除
const clearAll = () => {
  mapWork.clear()
}
</script>
<style scoped lang="less">
.ant-space {
  display: grid;
}
</style>

```

