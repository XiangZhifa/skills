# FixedRoute 历史轨迹路线

> **分类路径**: 矢量数据 > 漫游路线对象  
> **Main 路径**: `graphic/custom/fixedRoute`  
> **缩略图**: `graphic-custom-fixedRoute.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5460 |
| `index.tsx` | 333 |
| `index.vue` | 227 |
| `map.js` | 8640 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.71887, lng: 117.225745, alt: 7101, heading: 2, pitch: -26 }
  },
  control: {
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true, // 是否显示时间线控件
    compass: { top: "10px", left: "5px" }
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
  map.basemap = 2017
  map.toolbar.style.bottom = "55px" // 修改toolbar控件的样式

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 绑定点击事件
  graphicLayer.on(mars3d.EventType.click, (event) => {
    console.log("单击了漫游路线", event)
  })
  bindLayerPopup() // 在图层上绑定popup,对所有加到这个图层的矢量数据都生效
  bindLayerContextMenu() // 在图层绑定右键菜单,对所有加到这个图层的矢量数据都生效

  map.clock.multiplier = 10

  addRoamLines()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addRoamLines() {
  const arrLine = [
    {
      id: "1",
      name: "A01",
      speed: 100,
      positions: [
        [117.298794, 31.882442, 500],
        [117.249731, 31.88091, 600]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/zhanji.glb",
        scale: 0.01,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      },
      coneTrack: {
        angle: 5, // 半场角度
        color: "rgba(255,0,0,0.5)"
      }
    },
    {
      id: "2",
      name: "A02",
      speed: 100,
      positions: [
        [117.244308, 31.876828, 900],
        [117.246598, 31.815902, 900]
      ],
      model: {
        show: true,
        url: "//data.mars3d.cn/gltf/mars/MQ-9-Predator.glb",
        scale: 1,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      }
    },
    {
      id: "3",
      name: "A03",
      speed: 100,
      positions: [
        [117.160928, 31.82166, 400],
        [117.18824, 31.811822, 400],
        [117.227675, 31.790077, 400],
        [117.279938, 31.797397, 400]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/zhanji.glb",
        scale: 0.01,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      },
      wall: {
        color: "rgba(0,255,255,0.5)"
      }
    },
    {
      id: "4",
      name: "A04",
      speed: 100,
      positions: [
        [117.24595, 31.843448, 800],
        [117.184863, 31.841885, 800]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/MQ-9-Predator.glb",
        scale: 1,
        minimumPixelSize: 60
      },
      wall: {
        color: "rgba(255,0,0,0.5)"
      }
    },
    {
      id: "5",
      name: "A05",
      speed: 100,
      positions: [
        [117.281458, 31.873736, 1000],
        [117.280849, 31.679814, 1000]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/zhanji.glb",
        scale: 0.01,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      }
    },
    {
      id: "6",
      name: "A06",
      speed: 100,
      positions: [
        [117.259156, 31.831094, 600],
        [117.22723, 31.791011, 700],
        [117.190839, 31.751602, 1000]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/MQ-9-Predator.glb",
        scale: 1,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      },
      wall: {
        color: "rgba(123,0,255,0.5)"
      }
    },
    {
      id: "7",
      name: "A07",
      speed: 100,
      positions: [
        [117.224735, 31.868128, 500],
        [117.226971, 31.810324, 500]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/zhanji.glb",
        scale: 0.01,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      }
    },
    {
      id: "8",
      name: "A08",
      speed: 100,
      positions: [
        [117.169828, 31.83365, 900],
        [117.189117, 31.83417, 900],
        [117.211684, 31.83573, 900],
        [117.232588, 31.833755, 900]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/MQ-9-Predator.glb",
        scale: 1,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      }
    },
    {
      id: "9",
      name: "A09",
      positions: [
        [117.189192, 31.856163, 100],
        [117.188899, 31.818951, 100]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/zhanji.glb",
        scale: 0.01,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      }
    },
    {
      id: "10",
      name: "A10",
      speed: 200,
      positions: [
        [117.163332, 31.853159, 1000],
        [117.181507, 31.853928, 1000],
        [117.210678, 31.858777, 1000],
        [117.232448, 31.853065, 1000]
      ],
      model: {
        url: "//data.mars3d.cn/gltf/mars/MQ-9-Predator.glb",
        scale: 1,
        minimumPixelSize: 60
      },
      path: {
        color: "#ffff00",
        opacity: 0.5,
        width: 1,
        leadTime: 0
      },
      coneTrack: {
        angle: 15, // 半场角度
        color: "rgba(255,0,255,0.5)"
      }
    }
  ]

  for (let i = 0, len = arrLine.length; i < len; i++) {
    const flydata = arrLine[i]

    flydata.label = {
      text: flydata.name,
      font_size: 20,
      pixelOffsetX: 0,
      pixelOffsetY: -20,
      scaleByDistance: true,
      scaleByDistance_far: 80000,
      scaleByDistance_farValue: 0.4,
      distanceDisplayCondition: true,
      distanceDisplayCondition_far: 80000
    }
    flydata.model = {
      ...flydata.model,
      distanceDisplayCondition: true,
      distanceDisplayCondition_near: 0,
      distanceDisplayCondition_far: 80000
    }
    // 当视角距离超过80000米(distanceDisplayCondition_far定义的) 后显示为点对象的样式
    flydata.point = {
      color: "#ffff00",
      pixelSize: 5,
      distanceDisplayCondition: true,
      distanceDisplayCondition_near: 80000,
      distanceDisplayCondition_far: Number.MAX_VALUE
    }
    // flydata.forwardExtrapolationType = Cesium.ExtrapolationType.NONE;

    const fixedRoute = new mars3d.graphic.FixedRoute(flydata)
    graphicLayer.addGraphic(fixedRoute)

    // 启动漫游
    fixedRoute.start()
  }
}

// 在图层绑定Popup弹窗
export function bindLayerPopup() {
  graphicLayer.bindPopup(function (event) {
    const attr = event.graphic.attr || {}
    attr["类型"] = event.graphic.type
    attr["来源"] = "我是layer上绑定的Popup"
    attr["备注"] = "我支持鼠标交互"

    return mars3d.Util.getTemplateHtml({ title: "矢量图层", template: "all", attr: attr })
  })
}

// 绑定右键菜单
export function bindLayerContextMenu() {
  graphicLayer.bindContextMenu([
    {
      text: "删除对象",
      icon: "fa fa-trash-o",
      show: (event) => {
        const graphic = event.graphic
        if (!graphic || graphic.isDestroy) {
          return false
        } else {
          return true
        }
      },
      callback: (e) => {
        const graphic = e.graphic
        if (!graphic) {
          return
        }
        const parent = graphic.parent // 右击是编辑点时
        graphicLayer.removeGraphic(graphic)
        if (parent) {
          graphicLayer.removeGraphic(parent)
        }
      }
    }
  ])
}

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
    <title>多个飞行路线 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,jquery.range,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div>
        图层交互：
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="enabledShowHide" class="styled" type="checkbox" checked />
          <label for="enabledShowHide"> 显示 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="enabledPopup" class="styled" type="checkbox" checked />
          <label for="enabledPopup"> 单击Popup </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="enabledTooltip" class="styled" type="checkbox" />
          <label for="enabledTooltip"> 移入Tooltip </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="enabledRightMenu" class="styled" type="checkbox" />
          <label for="enabledRightMenu"> 右键菜单绑定 </label>
        </div>
      </div>
    </div>
    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script src="/js/graphic_layer_state.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI() {
        setTimeout(() => {
          if (graphicLayer) {
            $("#enabledShowHide").attr("checked", graphicLayer.show)
            $("#enabledPopup").attr("checked", graphicLayer.hasPopup())
            $("#enabledTooltip").attr("checked", graphicLayer.hasTooltip())
            $("#enabledRightMenu").attr("checked", graphicLayer.hasContextMenu())

            const graphics = graphicLayer.getGraphics()
            if (graphics.length > 0) {
              if (!graphics[0].hasOpacity) {
                $("#enabledOpacity").hide()
              }
              if (!graphics[0].hasEdit) {
                $("#enabledEdit").hide()
              }
            }
          }
        }, 500)

        // 图层状态
        $("#enabledShowHide").change(function () {
          let val = $(this).is(":checked")
          graphicLayer.show = val
        })

        // 图层交互
        $("#enabledPopup").change(function () {
          let val = $(this).is(":checked")

          if (val) {
            bindLayerPopup() //map.js中不绑定Popup,使用graphic_layer_state.js中的bindLayerPopup2
          } else {
            graphicLayer.unbindPopup()
          }
        })
        $("#enabledTooltip").change(function () {
          let val = $(this).is(":checked")

          if (val) {
            graphicLayer.bindTooltip(
              function (event) {
                const attr = getAttrForEvent(event)
                attr["类型"] = event.graphic?.type
                attr["来源"] = "我是layer上绑定的Toolip"
                attr["备注"] = "我支持鼠标移入交互"

                return mars3d.Util.getTemplateHtml({ title: "矢量图层", template: "all", attr: attr })
              },
              { pointerEvents: true }
            )
          } else {
            graphicLayer.unbindTooltip()
          }
        })
        $("#enabledRightMenu").change(function () {
          let val = $(this).is(":checked")

          if (val) {
            bindLayerContextMenu2() //map.js中不绑定ContextMenu,使用graphic_layer_state.js中的bindLayerContextMenu2
          } else {
            graphicLayer.unbindContextMenu(true)
          }
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { LayerState } from "@mars/components/MarsSample/LayerState.jsx"
import { MarsPannel } from "@mars/components/MarsUI"

function UIComponent() {
  return (
    <MarsPannel visible={true} right="10" top="10">
      <LayerState direction="horizontal"></LayerState>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <layer-state />
  </mars-dialog>
</template>

<script lang="ts" setup>
import LayerState from "@mars/components/mars-sample/layer-state.vue"
</script>

```

