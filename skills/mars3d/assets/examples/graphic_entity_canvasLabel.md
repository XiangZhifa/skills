# CanvasLabel 文字

> **分类路径**: 矢量数据 > Entity基础对象  
> **Main 路径**: `graphic/entity/canvasLabel`  
> **缩略图**: `graphic-entity-canvasLabel.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 9337 |
| `index.tsx` | 985 |
| `index.vue` | 981 |
| `map.js` | 8906 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

export const eventTarget = new mars3d.BaseClass()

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
  addDemoGraphic4(graphicLayer)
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
  const graphic = new mars3d.graphic.CanvasLabelEntity({
    position: new mars3d.LngLatPoint(116.308659, 30.914005, 429.94),
    style: {
      text: "合肥火星科技有限公司",
      font_size: 50,
      scale: 0.5, // font_size放大，再缩小可以文字显示更清晰
      font_family: "黑体",
      color: "#ffffff",
      background: true,
      backgroundColor: "rgba(226,190,40,0.5)",
      backgroundPadding: 15,
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      visibleDepth: false
    },
    attr: { remark: "示例1" }
  })
  graphicLayer.addGraphic(graphic)

  // graphic转geojson
  const geojson = graphic.toGeoJSON()
  console.log("转换后的geojson", geojson)
  addGeoJson(geojson, graphicLayer)
}

// 添加单个geojson为graphic，多个直接用graphicLayer.loadGeoJSON
function addGeoJson(geojson, graphicLayer) {
  const graphicCopy = mars3d.Util.geoJsonToGraphics(geojson)[0]
  delete graphicCopy.attr
  // 新的坐标
  graphicCopy.position = [116.18869, 30.95041, 525.84]
  graphicCopy.style.label = graphicCopy.style.label || {}
  graphicCopy.style.text = "MarsGIS-我是转换后生成的"
  graphicLayer.addGraphic(graphicCopy)
}

function addDemoGraphic2(graphicLayer) {
  const graphic = new mars3d.graphic.CanvasLabelEntity({
    name: "贴地文字",
    position: new mars3d.LngLatPoint(116.241728, 30.879732),
    style: {
      text: "Mars3D平台",
      font_size: 50,
      scale: 0.5, // font_size放大，再缩小可以文字显示更清晰
      color: "#ffff00",

      stroke: true,
      strokeColor: "#cccccc",
      strokeWidth: 2,

      clampToGround: true
    },
    attr: { remark: "示例2" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic3(graphicLayer) {
  const graphic = new mars3d.graphic.CanvasLabelEntity({
    name: "根据视距缩放文字",
    position: new mars3d.LngLatPoint(116.340026, 30.873948, 383.31),
    style: {
      text: "中国安徽合肥",
      font_size: 60,
      color: "#00ff00",
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      scaleByDistance: new Cesium.NearFarScalar(10000, 0.5, 500000, 0.1)
    },
    attr: { remark: "示例3" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic4(graphicLayer) {
  const graphic = new mars3d.graphic.CanvasLabelEntity({
    name: "根据视距显示文字",
    position: new mars3d.LngLatPoint(116.329102, 30.977955, 1548.6),
    style: {
      text: "火星科技Mars3D平台",
      font_size: 50,
      scale: 0.5, // font_size放大，再缩小可以文字显示更清晰
      font_family: "微软雅黑",
      color: "#ffffff",

      // backgroundColor: "rgba(226,190,40,0.5)",
      backgroundPadding: 15,
      outlineColor: "#ffffff",
      outlineWidth: 5,

      distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 100000),

      // 高亮时的样式（默认为鼠标移入，也可以指定type:'click'单击高亮），构造后也可以openHighlight、closeHighlight方法来手动调用
      highlight: {
        color: "#ff0000",
        outlineColor: "#ff0000"
      }
    },
    attr: { remark: "示例4" }
  })
  graphicLayer.addGraphic(graphic)
}

// 生成演示数据(测试数据量)
export function addRandomGraphicByCount(count) {
  graphicLayer.clear()
  graphicLayer.enabledEvent = false // 关闭事件，大数据addGraphic时影响加载时间

  const bbox = [116.984788, 31.625909, 117.484068, 32.021504]
  const result = mars3d.PolyUtil.getGridPoints(bbox, count, 30)
  console.log("生成的测试网格坐标", result)

  for (let j = 0; j < result.points.length; ++j) {
    const position = result.points[j]
    const index = j + 1

    const graphic = new mars3d.graphic.CanvasLabelEntity({
      position: position,
      style: {
        text: "第" + index + "个",
        font_size: 50,
        scale: 0.5, // font_size放大，再缩小可以文字显示更清晰
        font_family: "微软雅黑",
        color: "#ffffff",
        backgroundColor: "rgba(226,190,40,0.5)",
        backgroundPadding: 15,
        outlineColor: "#ffffff",
        outlineWidth: 5
      },
      attr: { index: index }
    })
    graphicLayer.addGraphic(graphic)
  }
  graphicLayer.enabledEvent = true // 恢复事件
  return result.points.length
}

// 开始绘制
export function startDrawGraphic() {
  graphicLayer.startDraw({
    type: "canvasLabel",
    style: {
      text: "火星科技Mars3D平台",
      color: "#0081c2",
      font_size: 50,
      scale: 0.5, // font_size放大，再缩小可以文字显示更清晰

      stroke: true,
      strokeColor: "#ffffff",
      strokeWidth: 2
    },
    success: function (graphic) {
      console.log("绘制完成", graphic)
    }
  })
}

export function onClickStartBounce() {
  graphicLayer.eachGraphic((graphic) => {
    if (graphic.startBounce) {
      graphic.startBounce()
    }
  })
}

export function onClickStartBounce2() {
  graphicLayer.eachGraphic((graphic) => {
    if (graphic.startBounce) {
      graphic.startBounce({
        autoStop: true,
        step: 2,
        maxHeight: 90
      })
    }
  })
}

export function onClickStopBounce() {
  graphicLayer.eachGraphic((graphic) => {
    if (graphic.stopBounce) {
      graphic.stopBounce()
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
      text: "开始编辑对象",
      icon: "fa fa-edit",
      show: function (e) {
        const graphic = e.graphic
        if (!graphic || !graphic.hasEdit) {
          return false
        }
        return !graphic.isEditing
      },
      callback: (e) => {
        const graphic = e.graphic
        if (!graphic) {
          return false
        }
        if (graphic) {
          graphicLayer.startEditing(graphic)
        }
      }
    },
    {
      text: "停止编辑对象",
      icon: "fa fa-edit",
      show: function (e) {
        const graphic = e.graphic
        if (!graphic || !graphic.hasEdit) {
          return false
        }
        return graphic.isEditing
      },
      callback: (e) => {
        const graphic = e.graphic
        if (!graphic) {
          return false
        }
        if (graphic) {
          graphic.stopEditing()
        }
      }
    },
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
  <title>Label 文字 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d,mars3d-widget"></script>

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
        <input id="opacity" style="width: 80px;" />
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
      数据维护：
      <input onclick="startDrawGraphic()" type="button" class="btn btn-primary" value="图上标绘" title="在图上绘制新增一个矢量数据" />

      <div id="enabledEdit" class="checkbox checkbox-primary checkbox-inline">
        <input id="hasEdit" class="styled" type="checkbox" />
        <label for="hasEdit"> 是否编辑 </label>
      </div>
    </div>

    <div>
      数据测试：
      <input id="count" type="number" value="100" min="1" max="1000000" step="1" class="form-control"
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
      方法演示：
      <input onclick="onClickStartBounce()" type="button" class="btn btn-primary" value="开始弹跳" />
      <input onclick="onClickStartBounce2()" type="button" class="btn btn-primary" value="开始弹跳（自动停止）" />
      <input onclick="onClickStopBounce()" type="button" class="btn btn-primary" value="停止弹跳" />
    </div>

  </div>

  <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
  <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script src="/js/graphic_layer_state.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    function initUI(options) {
      bindAttributePannel()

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
        onClickAddRandomGraohic($("#count").val())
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
      initLayerManager()
    }

    function initLayerManager() {
      graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
        let val = $("#chkHasEdit").is(":checked")
        if (val) {
          showEditor(e)
        }
      })
      // 修改了矢量数据
      graphicLayer.on(
        [mars3d.EventType.editStart, mars3d.EventType.editMovePoint, mars3d.EventType.editStyle, mars3d.EventType.editRemovePoint],
        function (e) {
          showEditor(e)
        }
      )

      // 停止编辑
      graphicLayer.on([mars3d.EventType.editStop, mars3d.EventType.removeGraphic], function (e) {
        setTimeout(() => {
          if (!graphicLayer.isEditing) {
            stopEditing()
          }
        }, 100)
      })
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"
import { LocationTo } from "@mars/components/MarsSample/LocationTo"
import { Space } from "antd"
import * as mapWork from "./map.js"

function UIComponent() {
  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <GraphicLayerState />

        <div className="f-pdg-10-t">
          <Space>
            <span className="mars-pannel-item-label">方法演示:</span>
            <MarsButton onClick={() => mapWork.onClickStartBounce()}>开始弹跳</MarsButton>
            <MarsButton onClick={() => mapWork.onClickStartBounce2()}>开始弹跳（自动停止）</MarsButton>
            <MarsButton onClick={() => mapWork.onClickStopBounce()}>停止弹跳</MarsButton>
          </Space>
        </div>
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
    <graphic-layer-state />

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">方法演示:</span>
        <mars-button @click="onClickStartBounce">开始弹跳</mars-button>
        <mars-button @click="onClickStartBounce2">开始弹跳（自动停止）</mars-button>
        <mars-button @click="onClickStopBounce">停止弹跳</mars-button>
      </a-space>
    </div>
  </mars-dialog>
  <location-to />
</template>

<script setup lang="ts">
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import LocationTo from "@mars/components/mars-sample/location-to.vue"
import * as mapWork from "./map.js"

const onClickStartBounce = () => {
  mapWork.onClickStartBounce()
}
const onClickStartBounce2 = () => {
  mapWork.onClickStartBounce2()
}
const onClickStopBounce = () => {
  mapWork.onClickStopBounce()
}
</script>

```

