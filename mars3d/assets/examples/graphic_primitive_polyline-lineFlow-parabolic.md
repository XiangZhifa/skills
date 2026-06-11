# 迁徙效果

> **分类路径**: 矢量数据 > Primitive基础对象  
> **Main 路径**: `graphic/primitive/polyline-lineFlow-parabolic`  
> **缩略图**: `graphic-primitive-polyline-lineFlow-parabolic.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2692 |
| `index.tsx` | 658 |
| `index.vue` | 556 |
| `map.js` | 3761 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 27.390195, lng: 117.386057, alt: 550488, heading: 0, pitch: -49 }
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
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  const center = Cesium.Cartesian3.fromDegrees(117.257436, 31.838742, 1)

  const graphic = new mars3d.graphic.CircleEntity({
    name: "合肥市",
    position: center,
    style: {
      radius: 50000.0,
      materialType: mars3d.MaterialType.CircleWave,
      materialOptions: {
        color: "#ff0000",
        count: 1, // 单个圆圈
        speed: 20
      }
    }
  })
  graphicLayer.addGraphic(graphic)

  const cities = [
    { name: "六安市", lon: 116.3123, lat: 31.8329 },
    { name: "安庆市", lon: 116.7517, lat: 30.5255 },
    { name: "滁州市", lon: 118.1909, lat: 32.536 },
    { name: "宣城市", lon: 118.8062, lat: 30.6244 },
    { name: "阜阳市", lon: 115.7629, lat: 32.9919 },
    { name: "宿州市", lon: 117.5208, lat: 33.6841 },
    { name: "黄山市", lon: 118.0481, lat: 29.9542 },
    { name: "巢湖市", lon: 117.7734, lat: 31.4978 },
    { name: "亳州市", lon: 116.1914, lat: 33.4698 },
    { name: "池州市", lon: 117.3889, lat: 30.2014 },
    { name: "蚌埠市", lon: 117.4109, lat: 33.1073 },
    { name: "芜湖市", lon: 118.3557, lat: 31.0858 },
    { name: "淮北市", lon: 116.6968, lat: 33.6896 },
    { name: "淮南市", lon: 116.7847, lat: 32.7722 },
    { name: "马鞍山市", lon: 118.6304, lat: 31.5363 },
    { name: "铜陵市", lon: 117.9382, lat: 30.9375 }
  ]

  const lineMaterial = mars3d.MaterialUtil.createMaterial(mars3d.MaterialType.LineFlow, {
    image: "img/textures/line-color-yellow.png",
    color: new Cesium.Color(255 / 255, 201 / 255, 38 / 255, 1),
    speed: 10
  })
  for (let i = 0; i < cities.length; i++) {
    const item = cities[i]
    const thisPoint = Cesium.Cartesian3.fromDegrees(item.lon, item.lat, 1)
    const positions = mars3d.PolyUtil.getLinkedPointList(center, thisPoint, 40000, 100) // 计算曲线点
    const graphic = new mars3d.graphic.PolylinePrimitive({
      positions: positions,
      style: {
        width: 2,
        material: lineMaterial // 动画线材质
      }
    })
    graphic.bindPopup(`合肥 - ${item.name}`)
    graphicLayer.addGraphic(graphic)
  }
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

/**
 * 改变迁移的速度
 *
 * @param {number} val 滑动条的数值
 * @returns {void} 无
 * @example
 * 更新material
 * graphic.setStyle({
 *   material: mars3d.MaterialUtil.createMaterial(mars3d.MaterialType.LineFlow, {
 *     image: "img/textures/line-color-yellow.png",
 *     color: new Cesium.Color(255 / 255, 201 / 255, 38 / 255, 1),
 *     speed: speed,
 *   }),
 * });
 */
export function changeSlide(val) {
  if (!val) {
    return
  }

  graphicLayer.eachGraphic((graphic) => {
    if (graphic instanceof mars3d.graphic.PolylinePrimitive) {
      graphic.uniforms.speed = val // 只更新速度（平滑过度）
    } else {
      // graphic.setStyle({})
    }
  })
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
    <title>迁徙效果 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style scoped>
      .infoview {
        top: 20px;
      }
      .mars-pannel-item-label {
        margin-left: 16px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div><span class="mars-pannel-item-label"> 速度: &nbsp </span> <input id="txtSpeed" type="text" /></div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#txtSpeed")
          .slider({ min: 1, max: 100, step: 1, value: 10 })
          .on("change", (e) => {
            if (e?.value) {
              changeSlide(e.value.newValue)
            }
          })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsGui } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"

import * as mapWork from "./map.js"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "slider",
      field: "speed",
      label: "速度",
      step: 1,
      min: 0,
      max: 100,
      value: 10,
      change(data) {
        mapWork.changeSlide(data)
      }
    }
  ]

  return (
    <MarsPannel visible={true} top={10} right={10} width={200}>
      <MarsGui options={options} formProps={{ labelCol: { span: 7 } }}></MarsGui>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-form-item label="速度:">
      <mars-slider @change="formStateChange" v-model:value="slideStep" :min="1" :max="100" :step="1" />
    </a-form-item>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const slideStep = ref<number>(10)
const formStateChange = () => {
  mapWork.changeSlide(slideStep.value)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 100px !important;
}
</style>

```

