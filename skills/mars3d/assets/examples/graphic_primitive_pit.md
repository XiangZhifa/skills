# 井

> **分类路径**: 矢量数据 > Primitive基础对象  
> **Main 路径**: `graphic/primitive/pit`  
> **缩略图**: `graphic-primitive-pit.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 9031 |
| `index.less` | 47 |
| `index.tsx` | 464 |
| `index.vue` | 270 |
| `map.js` | 8316 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.78828, lng: 117.219198, alt: 6885, heading: 346, pitch: -62 }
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

  globalNotify("已知问题提示", `(1) 井目前主要地形开挖分析内部中使用，在本示例内未开启深度检测时会浮动在地图上。`)

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("监听layer，单击了矢量对象", event)
  })
  bindLayerPopup() // 在图层上绑定popup,对所有加到这个图层的矢量数据都生效
  bindLayerContextMenu() // 在图层绑定右键菜单,对所有加到这个图层的矢量数据都生效

  // 加一些演示数据
  addDemoGraphic1(graphicLayer)
  addDemoGraphic2(graphicLayer)
  addDemoGraphic3(graphicLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
  graphicLayer.remove()
  graphicLayer = null
}

function addDemoGraphic1(graphicLayer) {
  const graphic = new mars3d.graphic.Pit({
    positions: [
      [117.216544, 31.835278, 40],
      [117.225898, 31.834257, 40],
      [117.226338, 31.828961, 40],
      [117.216592, 31.830586, 40]
    ],
    style: {
      diffHeight: 300, // 井的深度
      image: "./img/textures/poly-stone.jpg",
      imageBottom: "./img/textures/poly-soil.jpg",
      label: {
        text: "我是火星科技",
        font_size: 18,
        color: "#ffffff",
        distanceDisplayCondition: true,
        distanceDisplayCondition_far: 500000,
        distanceDisplayCondition_near: 0
      }
    },
    attr: { remark: "示例1" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)

  initGraphicManager(graphic)
}
// 也可以在单个Graphic上做个性化管理及绑定操作
function initGraphicManager(graphic) {
  // 3.在graphic上绑定监听事件
  // graphic.on(mars3d.EventType.click, function (event) {
  //   console.log("监听graphic，单击了矢量对象", event)
  // })
  // 绑定Tooltip
  // graphic.bindTooltip('我是graphic上绑定的Tooltip') //.openTooltip()

  // 绑定Popup
  const inthtml = `<table style="width: auto;">
            <tr>
              <th scope="col" colspan="2" style="text-align:center;font-size:15px;">我是graphic上绑定的Popup </th>
            </tr>
            <tr>
              <td>提示：</td>
              <td>这只是测试信息，可以任意html</td>
            </tr>
          </table>`
  graphic.bindPopup(inthtml).openPopup()

  // 绑定右键菜单
  graphic.bindContextMenu([
    {
      text: "删除对象[graphic绑定的]",
      icon: "fa fa-trash-o",
      callback: (e) => {
        const graphic = e.graphic
        if (graphic) {
          graphic.remove()
        }
      }
    }
  ])
}

// 图片材质
function addDemoGraphic2(graphicLayer) {
  const graphic = new mars3d.graphic.Pit({
    positions: [
      [117.187572, 31.823074, 45.53],
      [117.195377, 31.82418, 43.36],
      [117.204541, 31.818933, 37.06],
      [117.19775, 31.809539, 36.59],
      [117.183832, 31.814237, 38.76]
    ],
    style: {
      diffHeight: 200, // 井的深度
      image: "./img/textures/mining.jpg",
      imageBottom: "./img/textures/poly-soil.jpg",
      splitNum: 50 // 井边界插值数
    },
    attr: { remark: "示例2" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
}

function addDemoGraphic3(graphicLayer) {
  const graphic = new mars3d.graphic.Pit({
    positions: [
      [117.216386, 31.815376, 35.16],
      [117.222533, 31.81729, 29.21],
      [117.22642, 31.814983, 28.43],
      [117.22681, 31.810739, 28.55],
      [117.212868, 31.811302, 34.4],
      [117.212538, 31.81424, 31.87],
      [117.214681, 31.81402, 32.97]
    ],
    style: {
      diffHeight: 200, // 井的深度
      image: "./img/textures/poly-stone.jpg",
      imageBottom: "./img/textures/poly-sand.jpg",
      splitNum: 50 // 井边界插值数
    },
    attr: { remark: "示例3" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
}

// 生成演示数据(测试数据量)
export function addRandomGraphicByCount(count) {
  graphicLayer.clear()
  graphicLayer.enabledEvent = false // 关闭事件，大数据addGraphic时影响加载时间

  const bbox = [116.984788, 31.625909, 117.484068, 32.021504]
  const result = mars3d.PolyUtil.getGridPoints(bbox, count, 30)
  console.log("生成的测试网格坐标", result)

  const radius = result.radius * 0.5
  for (let j = 0; j < result.points.length; ++j) {
    const position = result.points[j]
    const index = j + 1

    const pt1 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 0, radius)
    const pt2 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 72, radius)
    const pt3 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 144, radius)
    const pt4 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 216, radius)
    const pt5 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 288, radius)

    const graphic = new mars3d.graphic.Pit({
      positions: [pt1, pt2, pt3, pt4, pt5],
      style: {
        diffHeight: radius * 0.5, // 井的深度
        image: "./img/textures/poly-stone.jpg",
        imageBottom: "./img/textures/poly-soil.jpg"
      },
      attr: { index: index }
    })
    graphicLayer.addGraphic(graphic)
  }

  graphicLayer.enabledEvent = true // 恢复事件
  return result.points.length
}

// 开始绘制
export function startDrawGraphic(height) {
  graphicLayer.startDraw({
    type: "pit",
    style: {
      diffHeight: height || 50, // 井的深度
      image: "./img/textures/poly-stone.jpg",
      imageBottom: "./img/textures/poly-soil.jpg",
      splitNum: 50 // 井边界插值数
    }
  })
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
    },
    {
      text: "计算周长",
      icon: "fa fa-medium",
      callback: (e) => {
        const graphic = e.graphic
        const strDis = mars3d.MeasureUtil.formatDistance(graphic.distance)
        globalAlert("该对象的周长为:" + strDis)
      }
    },
    {
      text: "计算面积",
      icon: "fa fa-reorder",
      callback: (e) => {
        const graphic = e.graphic
        const strArea = mars3d.MeasureUtil.formatArea(graphic.area)
        globalAlert("该对象的面积为:" + strArea)
      }
    }
  ])
}

```


## index.html

```html
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
  <meta name="apple-touch-fullscreen" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black" />
  <meta name="format-detection" content="telephone=no" />
  <meta name="x5-fullscreen" content="true" />
  <meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />

  <!-- 标题及搜索关键字 -->
  <meta name="keywords" content="火星科技,cesium,3D,GIS,marsgis,三维,地球,地图,开发,框架,系统,示例,资料,模型,离线,外包,合肥,安徽,中国" />
  <meta name="description"
    content="火星科技 合肥火星 合肥火星科技 合肥火星科技有限公司 leaflet leaflet框架 leaflet开发 cesium cesium开发 cesium框架 三维 地球 模型  gis marsgis 地图离线 地图开发 地图框架 地图外包 框架 开发 外包  地图离线 二维地图 三维地图 全景漫游 地理信息系统 云GIS 三维GIS GIS平台 WebGIS" />

  <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
  <title>井 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,toastr,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">
  <div id="mars3dContainer" class="mars3d-container"></div>

  <div class="infoview">
    <div>
      图层状态：
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="enabledShowHide" class="styled" type="checkbox" checked />
        <label for="enabledShowHide"> 显示 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        透明度：
        <input id="opacity" style="width: 80px" />
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="onClickFlyTo" title="视角定位" type="button" class="btn btn-primary" value="定位" />
      </div>
    </div>

    <div>
      图层交互：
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

    <div>
      数据测试：
      <input id="count" type="number" value="10" min="1" max="1000000" step="1" class="form-control"
        style="width: 152px" />条

      <input id="addRandomGraphicByCount" type="button" class="btn btn-primary" value="生成" />
      <input id="onClickClear" type="button" class="btn btn-danger" value="清除" />
    </div>

    <div>
      数据导出：
      <input id="btnImpFile" type="button" class="btn btn-primary" value="打开" title="打开GeoJSON" />
      <input id="input_draw_file" type="file" accept=".json,.geojson" style="display: none" />

      <input onclick="expGeoJSONFile()" type="button" class="btn btn-primary" value="导出GeoJSON" title="保存GeoJSON" />
      <input onclick="expJSONFile()" type="button" class="btn btn-primary" value="导出构造JSON" title="导出构造参数Json" />
    </div>

    <div>
      数据维护：
      <input id="startDrawGraphic" type="button" class="btn btn-primary" value="图上标绘" title="在图上绘制新增一个矢量数据" />
    </div>
    <div>
      井深度：
      <input id="num" type="number" value="300" min="-500" max="999" step="1" class="form-control"
        style="width: 152px" />米

      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkTestTerrain" class="styled" type="checkbox" />
        <label for="chkTestTerrain"> 深度监测 </label>
      </div>
    </div>
  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script src="/js/graphic_layer_state.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    function initUI(options) {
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
      // 透明度滑动条
      $("#opacity")
        .slider({ min: 0.0, max: 1.0, step: 0.1, value: 1 })
        .on("change", (e) => {
          if (e?.value) {
            graphicLayer.opacity = e.value.newValue
          }
        })
      $("#onClickFlyTo").click(function () {
        graphicLayer.flyTo()
      })

      // 图层交互
      $("#enabledPopup").change(function () {
        let val = $(this).is(":checked")

        if (val) {
          bindLayerPopup() //map.js中不绑定Popup,可以使用graphic_layer_state.js中的bindLayerPopup2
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
          bindLayerContextMenu() //map.js中不绑定ContextMenu,可以使用graphic_layer_state.js中的bindLayerContextMenu2
        } else {
          graphicLayer.unbindContextMenu(true)
        }
      })

      // 数据维护
      $("#hasEdit").change(function () {
        let val = $(this).is(":checked")
        graphicLayer.hasEdit = val

        // 编辑时，为了方便操作自动关闭Popup，真实项目中请按需修改
        $("#enabledPopup").attr("checked", !val)
        $("#enabledPopup").change()
      })

      // 数据测试 - 生成和清除
      $("#addRandomGraphicByCount").click(function () {
        addRandomGraphicByCount($("#count").val())
        graphicLayer.flyTo({ duration: 0, heading: 0, pitch: -40, scale: 1.2 })
      })
      $("#onClickClear").click(function () {
        graphicLayer.clear()
      })

      $("#btnImpFile").click(function () {
        $("#input_draw_file").click()
      })

      $("#input_draw_file").change(function (e) {
        let file = this.files[0]
        onClickImpFile(file)
      })

      // 数据维护-标绘
      $("#startDrawGraphic").click(function () {
        startDrawGraphic($("#num").val())
      })

      $("#chkTestTerrain").change(function () {
        let val = $(this).is(":checked")

        onDepthTestChange(val)
      })

      $("#num").on("input propertychange", function (e) {
        onHeightChange(e.target.value)
      })
    }

    // 井的深度发生改变
    function onHeightChange(num) {
      graphicLayer.eachGraphic((graphic) => {
        graphic.diffHeight = num
      })
    }

    // 开启深度监测
    function onDepthTestChange(val) {
      map.scene.globe.depthTestAgainstTerrain = val
      if (val) {
        globalMsg("深度监测打开后，您将无法看到地下或被地形遮挡的对象。")
      }
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"
import { LocationTo } from "@mars/components/MarsSample/LocationTo"
import { useState } from "react"

function UIComponent() {
  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <GraphicLayerState />
      </MarsPannel>
      <LocationTo />
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <graphic-layer-state :defaultCount="10"  />
  </mars-dialog>
</template>

<script lang="ts" setup>
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
</script>

```

