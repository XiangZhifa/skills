# 危化品扩散效果(大量Point)

> **分类路径**: 矢量数据 > Primitive基础对象  
> **Main 路径**: `graphic/primitive/point-lot`  
> **缩略图**: `graphic-primitive-point-lot.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3322 |
| `index.tsx` | 1019 |
| `index.vue` | 1004 |
| `map.js` | 4476 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let graphicLayerElllipsoid

const center = Cesium.Cartesian3.fromDegrees(117.167848, 31.814011, 46) // 事发点

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.805861, lng: 117.158491, alt: 1311, heading: 53, pitch: -45 }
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

  graphicLayerElllipsoid = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayerElllipsoid)

  // 半球范围圈
  createEllipsoid(true, false)

  // 添加点集
  const resource = new Cesium.Resource({
    url: "//data.mars3d.cn/file/apidemo/diffusion.json"
  })
  resource
    .fetchJson()
    .then(function (rs) {
      globalNotify("已知问题提示", `加载十几万条数据，请耐心等待~`)

      setTimeout(() => {
        creteaPointPrimitive(graphicLayer, rs)
      }, 500)
    })
    .catch(function (error) {
      globalAlert(error, "加载数据出错")
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 添加点集
function creteaPointPrimitive(graphicLayer, rs) {
  clr.init()

  const degree = 45 // 角度
  const hpr = new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(degree), 0, 0)

  graphicLayer.enabledEvent = false // 关闭事件，大数据addGraphic时影响加载时间

  for (let i = 1, len = rs.length; i < len; i++) {
    const item = rs[i]

    if (i % 2 === 0) {
      continue // 抽析数据，减少数据量
    }

    const val = item[3]
    const par1Position = mars3d.PointUtil.getPositionByHprAndOffset(center, new Cesium.Cartesian3(item[0], item[1], item[2]), hpr)

    // 加point点
    const graphic = new mars3d.graphic.PointPrimitive({
      position: par1Position,
      style: {
        pixelSize: 5,
        color: clr.getColor(val)
      },
      tooltip: "浓度值：" + val
    })
    graphicLayer.addGraphic(graphic)
  }
  graphicLayer.enabledEvent = true // 恢复事件
}

// 半球范围圈
export function createEllipsoid(redShow, yellowShow) {
  graphicLayerElllipsoid.clear()
  let radiu = 200
  const redSphere = new mars3d.graphic.EllipsoidEntity({
    name: "危险圈",
    position: center,
    style: {
      radii: new Cesium.Cartesian3(radiu, radiu, radiu),
      maximumConeDegree: 90,
      slicePartitions: 45,
      stackPartitions: 45,
      color: Cesium.Color.RED.withAlpha(0.3),
      outline: true,
      outlineColor: Cesium.Color.WHITE.withAlpha(0.8)
    },
    show: redShow
  })
  graphicLayerElllipsoid.addGraphic(redSphere)

  // 是否显示红色的危险圈
  redSphere.show = redShow

  radiu = 400
  const yellowSphere = new mars3d.graphic.EllipsoidEntity({
    name: "警告圈",
    position: center,
    style: {
      radii: new Cesium.Cartesian3(radiu, radiu, radiu),
      maximumConeDegree: 90,
      slicePartitions: 45,
      stackPartitions: 45,
      color: Cesium.Color.YELLOW.withAlpha(0.3),
      outline: true,
      outlineColor: Cesium.Color.WHITE.withAlpha(0.8)
    },
    show: yellowShow
  })
  graphicLayerElllipsoid.addGraphic(yellowSphere)

  // 是否显示黄色的警告圈
  yellowSphere.show = yellowShow
}

// 颜色处理
const clr = {
  span: [0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07],
  colors: ["#FFEDA0", "#FED976", "#FEB24C", "#FD8D3C", "#FC4E2A", "#E31A1C", "#BD0026", "#800026"],
  init: function () {
    for (let k = 0, length = this.colors.length; k < length; k++) {
      this.colors[k] = Cesium.Color.fromCssColorString(this.colors[k]).withAlpha(0.6)
    }
  },
  getColor: function (num) {
    let length = this.span.length + 1
    if (length > this.colors.length) {
      length = this.colors.length
    }

    for (let k = 0; k < length; k++) {
      if (num < this.span[k]) {
        return this.colors[k]
      }
    }
    return this.colors[length - 1]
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
    <title>危化品扩散效果 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>


    <!-- 面板 -->
    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chk_redSphere" class="styled" type="checkbox" checked />
              <label for="chk_redSphere"> 危险圈 </label>
            </div>
          </td>
        </tr>

        <tr>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chk_yellowSphere" class="styled" type="checkbox" />
              <label for="chk_yellowSphere"> 警告圈 </label>
            </div>
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式
      let redSphere = true
      let yellowSphere = false
      function initUI(options) {
        $("#chk_redSphere").change(function () {
          let val = $(this).is(":checked")
          redSphere = val
          createEllipsoid(redSphere, yellowSphere)
        })

        $("#chk_yellowSphere").change(function () {
          let val = $(this).is(":checked")
          yellowSphere = val
          createEllipsoid(redSphere, yellowSphere)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsCheckbox } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useState } from "react"

function UIComponent() {
  const [dangerSphere, setDangerValue] = useState(true)
  const [warningSphere, setWarningValue] = useState(false)

  const formRedSphereChange = (e: any) => {
    setDangerValue(e.target.checked)
    mapWork.createEllipsoid(e.target.checked, warningSphere)
  }

  const formYellowSphereChange = (e: any) => {
    setWarningValue(e.target.checked)
    mapWork.createEllipsoid(dangerSphere, e.target.checked)
  }

  return (
    <MarsPannel visible={true} top={10} right={10} height={75}>
      <div className="f-mb">
        <MarsCheckbox checked={dangerSphere} onChange={formRedSphereChange}>
          危险圈
        </MarsCheckbox>
      </div>

      <MarsCheckbox checked={warningSphere} onChange={formYellowSphereChange}>
        警告圈
      </MarsCheckbox>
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
      <a-checkbox v-model:checked="formState.enabledRedSphere" @change="formRedSphereChange">危险圈</a-checkbox>
    </div>
    <div>
      <a-checkbox v-model:checked="formState.enabledYellowSphere" @change="formYellowSphereChange">警告圈</a-checkbox>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledRedSphere: boolean
  enabledYellowSphere: boolean
}

const formState: UnwrapRef<FormState> = reactive({
  enabledRedSphere: true,
  enabledYellowSphere: false
})

const formRedSphereChange = () => {
  mapWork.createEllipsoid(formState.enabledRedSphere, formState.enabledYellowSphere)
}

const formYellowSphereChange = () => {
  mapWork.createEllipsoid(formState.enabledRedSphere, formState.enabledYellowSphere)
}
</script>

```

