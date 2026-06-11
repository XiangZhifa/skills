# 文字贴图

> **分类路径**: 矢量数据 > Entity基础对象  
> **Main 路径**: `graphic/entity/textMaterialProperty`  
> **缩略图**: `graphic-entity-textMaterialProperty.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 9310 |
| `index.tsx` | 839 |
| `index.vue` | 683 |
| `map.js` | 10457 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象
export const eventTarget = new mars3d.BaseClass()

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 29.792325, lng: 121.480055, alt: 146, heading: 198, pitch: -54 }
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

  // 加个模型
  const tiles3dLayer = new mars3d.layer.TilesetLayer({
    name: "水利闸门",
    url: "//data.mars3d.cn/3dtiles/max-fsdzm/tileset.json",
    position: { alt: 15.2 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024
  })
  map.addLayer(tiles3dLayer)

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
  graphicLayer.clear()
}

// wall文字 entity方式
function addDemoGraphic1(graphicLayer) {
  const graphic = new mars3d.graphic.WallEntity({
    positions: [
      [121.479914, 29.791249, 32],
      [121.479694, 29.791303, 32]
    ],
    style: {
      diffHeight: 5,
      materialType: mars3d.MaterialType.Text,
      materialOptions: {
        text: "水利闸门",
        font_family: "楷体",
        color: "#00ffff"
      }
    },
    attr: { remark: "示例1" }
  })

  graphicLayer.addGraphic(graphic)
}

//  wall文字  primitive方式添加
function addDemoGraphic2(graphicLayer) {
  const graphic = new mars3d.graphic.WallEntity({
    positions: [
      [121.479343, 29.791419, 35],
      [121.479197, 29.791474, 35]
    ],
    style: {
      diffHeight: 5,
      materialType: mars3d.MaterialType.Text,
      materialOptions: {
        text: "火星科技",
        font_size: 70,
        color: "#3388cc",
        outline: true,
        outlineWidth: 4,
        onCustomCanvas: onCustomCanvas // 对Canvas做自定义处理
      }
    },
    attr: { remark: "示例2" }
  })
  graphicLayer.addGraphic(graphic)
}

// 对Canvas做自定义处理,需要返回Promise
function onCustomCanvas(canvas, material) {
  const context = canvas.getContext("2d")
  return Cesium.Resource.createIfNeeded("./img/country/zg.png")
    .fetchImage()
    .then((image) => {
      context.drawImage(image, 5, 5, 20, 20)
      return canvas
    })
}

// rectangle贴地矩形  3dtiles路面文字
function addDemoGraphic3(graphicLayer) {
  const rectangleEntity = new mars3d.graphic.RectangleEntity({
    positions: [
      [121.479989, 29.791162],
      [121.480114, 29.791201]
    ],
    style: {
      classificationType: Cesium.ClassificationType.BOTH,
      rotationDegree: 163,
      clampToGround: true,
      materialType: mars3d.MaterialType.Text,
      materialOptions: {
        text: "火星路",
        font_size: 50,
        font_family: "楷体",
        color: "#00ff00",
        stroke: true,
        strokeWidth: 2,
        strokeColor: "#ffffff"
      },
      // 高亮时的样式（默认为鼠标移入，也可以指定type:'click'单击高亮），构造后也可以openHighlight、closeHighlight方法来手动调用
      highlight: {
        type: mars3d.EventType.click,
        materialOptions: {
          stroke: true,
          strokeColor: "rgba(255,0,0,0.8)",
          strokeWidth: 5
        }
      }
    },
    attr: { remark: "示例3" }
  })
  graphicLayer.addGraphic(rectangleEntity)
}

function addDemoGraphic4(graphicLayer) {
  let rotation = Cesium.Math.toRadians(30)
  function getRotationValue() {
    rotation += 0.005
    return rotation
  }

  const rectangleEntity = new mars3d.graphic.RectangleEntity({
    positions: [
      [121.479593, 29.791632, 13],
      [121.480136, 29.79169, 13]
    ],
    style: {
      materialType: mars3d.MaterialType.Text,
      materialOptions: {
        text: "火星科技Mars3D平台",
        font_size: 70,
        color: new Cesium.Color(1.0, 1.0, 0.0, 1.0),
        stroke: true,
        strokeWidth: 2,
        strokeColor: new Cesium.Color(1.0, 1.0, 1.0, 0.8)
      },
      rotation: new Cesium.CallbackProperty(getRotationValue, false),
      stRotation: new Cesium.CallbackProperty(getRotationValue, false)
    },
    attr: { remark: "示例4" }
  })
  graphicLayer.addGraphic(rectangleEntity)
}

// 生成演示数据(测试数据量)
export function addRandomGraphicByCount(count) {
  graphicLayer.clear()
  graphicLayer.enabledEvent = false // 关闭事件，大数据addGraphic时影响加载时间

  const bbox = [116.984788, 31.625909, 117.484068, 32.021504]
  const result = mars3d.PolyUtil.getGridPoints(bbox, count, 30)
  console.log("生成的测试网格坐标", result)

  const diffHeight = result.radius * 0.5

  for (let j = 0; j < result.points.length; ++j) {
    const position = result.points[j]
    const index = j + 1

    const pt1 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 225, result.radius)
    const pt2 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 45, result.radius)

    const graphic = new mars3d.graphic.WallEntity({
      positions: [pt1, pt2],
      style: {
        diffHeight: diffHeight,
        materialType: mars3d.MaterialType.Text,
        materialOptions: {
          text: "Mars3D三维可视化平台",
          font_family: "楷体",
          color: "#00ffff"
        }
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
    type: "wall",
    maxPointNum: 2,
    style: {
      diffHeight: 5,
      outline: false,
      materialType: mars3d.MaterialType.Text,
      materialOptions: {
        text: "Mars3D三维可视化平台",
        font_size: 50,
        color: "#ffff00"
      }
    }
  })
}

// 绘制贴地矩形
export function startDrawGraphic2() {
  graphicLayer.startDraw({
    type: "rectangle",
    style: {
      materialType: mars3d.MaterialType.Text,
      materialOptions: {
        text: "Mars3D三维可视化平台"
      },
      clampToGround: true
    }
  })
}

// 根据中心点来计算矩形
export function onClickDrawPoint() {
  graphicLayer.startDraw({
    type: "point",
    style: {
      color: "#ffff00",
      clampToGround: true
    },
    success: function (graphic) {
      const position = graphic.positionShow
      const positions = mars3d.PolyUtil.getRectPositionsByCenter({
        center: position,
        width: 60,
        height: 10
      })
      graphic.remove(true)

      const rectangleEntity = new mars3d.graphic.RectangleEntity({
        positions: positions,
        style: {
          materialType: mars3d.MaterialType.Text,
          materialOptions: {
            text: "Mars3D三维可视化平台"
          },
          clampToGround: true
        }
      })
      graphicLayer.addGraphic(rectangleEntity)

      if (graphicLayer.hasEdit) {
        rectangleEntity.startEditing()
      }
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
    },
    {
      text: "计算长度",
      icon: "fa fa-medium",
      callback: (e) => {
        const graphic = e.graphic
        const strDis = mars3d.MeasureUtil.formatDistance(graphic.distance)
        globalAlert("该对象的长度为:" + strDis)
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
  <meta name="author" content="火星科技 http://mars3d.cn " />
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
  <title>文字贴图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d,mars3d-widget"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">
  <div id="mars3dContainer" class="mars3d-container"></div>

  <!-- 面板 -->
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
      <input onclick="startDrawGraphic()" type="button" class="btn btn-primary" value="绘制墙" title="在图上绘制新增一个矢量数据" />
      <input onclick="startDrawGraphic2()" type="button" class="btn btn-primary" value="绘制贴地矩形" title="在图上绘制新增一个矢量数据" />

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
      其他绘制：
      <input onclick="onClickDrawPoint()" type="button" class="btn btn-primary" value="绘制点计算矩形" title="根据中心点和长宽来计算矩形" />
    </div>
  </div>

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

    //在图层级处理一些事物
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
        <GraphicLayerState drawLabel1={"绘制墙"} drawLabel2={"绘制贴地矩形"} />
        <div className="f-pdg-10-t">
          <Space>
            <span className="mars-pannel-item-label">其他绘制:</span>
            <MarsButton onClick={() => mapWork.onClickDrawPoint()}>绘制点计算矩形</MarsButton>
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
    <graphic-layer-state drawLabel1="绘制墙" drawLabel2="绘制贴地矩形" />

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">其他绘制:</span>
        <mars-button title="根据中心点和长宽来计算矩形" @click="onClickDrawPoint">绘制点计算矩形</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import * as mapWork from "./map.js"

const onClickDrawPoint = () => {
  mapWork.onClickDrawPoint()
}
</script>

```

