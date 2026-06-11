# 动态河流

> **分类路径**: 矢量数据 > Primitive基础对象  
> **Main 路径**: `graphic/primitive/dynamicRiver`  
> **缩略图**: `graphic-primitive-dynamicRiver.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 10068 |
| `index.less` | 100 |
| `index.tsx` | 3459 |
| `index.vue` | 3036 |
| `map.js` | 5623 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 图层

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.422407, lng: 115.820222, alt: 3498, heading: 67, pitch: -32 },
    globe: {
      depthTestAgainstTerrain: true
    }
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

  // 在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("监听layer，单击了矢量对象", event)
  })

  bindLayerPopup() // 在图层上绑定popup,对所有加到这个图层的矢量数据都生效
  bindLayerContextMenu() // 在图层绑定右键菜单,对所有加到这个图层的矢量数据都生效

  // 加一些演示数据
  addDemoGraphic1()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
  clear()
}

// 立体围墙扩散效果,面状
function addDemoGraphic1() {
  const dynamicRiver = new mars3d.graphic.DynamicRiver({
    positions: [
      [115.906607, 30.441582, 555.9],
      [115.899964, 30.438543, 467.3],
      [115.893105, 30.440714, 374.6],
      [115.88362, 30.443924, 340.7],
      [115.873948, 30.444827, 299],
      [115.864003, 30.442111, 292.2],
      [115.850741, 30.438108, 189.9]
    ],
    style: {
      image: "./img/textures/poly-rivers.png",
      width: 280,
      height: 30,
      speed: 10
    }
  })
  graphicLayer.addGraphic(dynamicRiver)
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

    const pt1 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 225, result.radius)
    const pt2 = mars3d.PointUtil.getPositionByDirectionAndLen(position, 315, result.radius)

    const graphic = new mars3d.graphic.DynamicRiver({
      positions: [pt1, position, pt2],
      style: {
        image: "./img/textures/poly-rivers.png",
        width: 280,
        height: 30,
        speed: 10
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
    type: "dynamicRiver",
    style: {
      image: "./img/textures/poly-rivers.png",
      width: 280,
      height: 30,
      speed: 10
    }
  })
}

let dynamicRiver
export function getGraphic(graphicId) {
  dynamicRiver = graphicLayer.getGraphicById(graphicId)
  return dynamicRiver
}

// 宽发生改变
export function widthChange(value) {
  if (dynamicRiver) {
    dynamicRiver.width = value
  }
}

// 高发生改变
export function heightChange(value) {
  if (dynamicRiver) {
    dynamicRiver.height = value
  }
}

// 速度发生改变
export function speedChange(value) {
  if (dynamicRiver) {
    dynamicRiver.speed = value
  }
}

let onOff = true
// 升高30米动画
export function addHeight() {
  if (!dynamicRiver) {
    return
  }
  if (!onOff) {
    globalMsg("上次操作未完成")
    return
  }
  dynamicRiver.offsetHeight(30, 5) // 5秒内抬高30米
  throttle()
}

// 下降30米动画
export function lowerHeight() {
  if (!dynamicRiver) {
    return
  }
  if (!onOff) {
    globalMsg("上次操作未完成")
    return
  }
  dynamicRiver.offsetHeight(-30, 5) // 5秒内降低30米
  throttle()
}

function throttle() {
  setTimeout(() => {
    onOff = true
  }, 2000)

  onOff = false
}

// 清除
export function clear() {
  graphicLayer.clear()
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
  <title>动态河流 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"></script>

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
      <input id="count" type="number" value="1000" min="1" max="1000000" step="1" class="form-control"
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
      <input onclick="startDrawGraphic()" type="button" class="btn btn-primary" value="图上标绘" title="在图上绘制新增一个矢量数据" />
      <span style="color: #cad1d1">建议：顺着水流方向选点，直线时多采集点</span>
      <!-- <div id="enabledEdit" class="checkbox checkbox-primary checkbox-inline">
          <input id="hasEdit" class="styled" type="checkbox" />
          <label for="hasEdit"> 是否编辑 </label>
        </div> -->
    </div>

    <div>
      河宽度：
      <input type="number" class="form-control" id="txtWidth" value="280" style="width: 100px" />
      （米） 河高度：
      <input type="number" class="form-control" id="txtHeight" value="30" style="width: 100px" />
      （米）
    </div>

    <div>
      水流速：
      <input id="txtSpeed" type="text" />当前速度(米/秒)
    </div>

    <div>
      方法演示：
      <input id="btnAddHeight" type="button" class="btn btn-primary" value="升高30米动画" />
      <input id="btnLowerHeight" type="button" class="btn btn-primary" value="降低30米动画" />
    </div>
  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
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
          getGraphic(graphics[0].id)

          graphicLayer.on(mars3d.EventType.addGraphic, function (event) {
            setTimeout(() => {
              getGraphic(event.graphic.id)
            }, 50)
          })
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
        dynamicRiver = null
      })

      $("#btnImpFile").click(function () {
        $("#input_draw_file").click()
      })

      $("#input_draw_file").change(function (e) {
        let file = this.files[0]
        onClickImpFile(file)
      })

      //属性动态更新
      $("#txtWidth").on("input propertychange", function (e) {
        let value = Number($(this).val())
        widthChange(value)
      })

      $("#txtHeight").on("input propertychange", function (e) {
        let value = Number($(this).val())
        heightChange(value)
      })

      $("#txtSpeed")
        .slider({ min: 0, max: 50, step: 1, value: 10 })
        .on("change", (e) => {
          if (e && e.value) {
            speedChange(e.value.newValue)
          }
        })

      $("#btnAddHeight").click(function (e) {
        addHeight()
      })

      $("#btnLowerHeight").click(function (e) {
        lowerHeight()
      })

      $("#btnDrawLine").click(function (e) {
        let width = Number($("#txtWidth").val())
        let height = Number($("#txtHeight").val())
        let speed = Number($("#txtSpeed").val())
        startDrawGraphic(width, height, speed)
      })
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsDialog, MarsPannel, MarsSlider, MarsButton, MarsInputNumber } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"
import * as mapWork from "./map.js"
import { useState } from "react"
import { Space } from "antd"
import "./index.less"

function UIComponent() {
  const [widthValue, setWidthValue] = useState(280)
  const [heightValue, setHeightValue] = useState(30)
  const [speedValue, setSpeedValue] = useState(10)

  const [selectedGraphic, setSelected] = useState(false)
  const [graphicName, setGraphicName] = useState("")
  return (
    <>
      <MarsPannel visible={true} right={10} top={10}>
        <GraphicLayerState
          customEditor={"dynamicRiver"}
          onStartEditor={(data: any) => {
            const graphic = mapWork.getGraphic(data.graphicId)

            setGraphicName(data.graphicName)
            setSelected(true)

            setWidthValue(graphic.width)
            setHeightValue(graphic.height)
            setSpeedValue(graphic.speed)
          }}
          onStopEditor={() => {
            setSelected(false)
          }}
        />
      </MarsPannel>

      <MarsDialog
        title={graphicName}
        visible={selectedGraphic}
        onClose={() => {
          setSelected(false)
        }}
        width={465}
        left={10}
        top={10}
      >
        <div className="f-pdg-10-t">
          <Space>
            <span className="mars-pannel-item-label">河宽度:</span>
            <MarsInputNumber
              value={widthValue}
              min={0}
              onChange={(e) => {
                setWidthValue(Number(e))
                mapWork.widthChange(Number(e))
              }}
              style={{ width: "100px" }}
            ></MarsInputNumber>
            (米)
          </Space>
          <Space>
            <span className="mars-pannel-item-label">河高度:</span>
            <MarsInputNumber
              value={heightValue}
              onChange={(e) => {
                setHeightValue(Number(e))
                mapWork.heightChange(Number(e))
              }}
              style={{ width: "100px" }}
            ></MarsInputNumber>
            (米)
          </Space>
        </div>
        <div className="f-pdg-10-t">
          <Space>
            <span className="mars-pannel-item-label">水流速:</span>
            <MarsSlider
              onChange={(e) => {
                mapWork.speedChange(e)
                setSpeedValue(e)
              }}
              value={speedValue}
              min={0}
              max={50}
              step={1}
              style={{ width: "100px" }}
            ></MarsSlider>
            当前速度{speedValue}米/秒
          </Space>
        </div>
        <div className="f-pdg-10-t">
          <Space>
            <span className="mars-pannel-item-label">方法演示:</span>
            <MarsButton
              onClick={() => {
                mapWork.addHeight()
              }}
            >
              升高30米
            </MarsButton>
            <MarsButton
              onClick={() => {
                mapWork.lowerHeight()
              }}
            >
              降低30米
            </MarsButton>
          </Space>
        </div>
      </MarsDialog>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <graphic-layer-state :defaultCount="100" :customEditor="'dynamicRiver'" @onStartEditor="onStartEditor" @onStopEditor="onStopEditor" />
    <span style="color: #ccc">提示:沿水流方向选点，直线也多标点</span>
  </mars-dialog>

  <mars-dialog
    left="10"
    top="10"
    :draggable="true"
    :title="pannelTitle"
    :visible="selectedGraphic"
    :beforeClose="
      () => {
        selectedGraphic = false
      }
    "
  >
    <!-- 参数调试面板 -->
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">河宽度:</span>
        <mars-input-number @change="widthChange" v-model:value="widthValue" :min="0"></mars-input-number>(米)
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">河高度:</span>
        <mars-input-number @change="heightChange" v-model:value="heightValue"></mars-input-number>(米)
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">水流速:</span>
        <mars-slider @change="speedChange" v-model:value="speedValue" :min="0" :max="50" />{{ speedValue }}米/秒
      </a-space>
    </div>

    <div>
      <a-space>
        <span class="mars-pannel-item-label">方法演示:</span>
        <mars-button @click="addHeight">升高30米</mars-button>
        <mars-button @click="lowerHeight">降低30米</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { ref } from "vue"
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import * as mapWork from "./map.js"

const activeKey = ref(["1", "2"])

// 绘制河流
const onClickStartDraw = () => {
  mapWork.startDrawGraphic()
}

// 点击表格开始编辑矢量数据的参数
const pannelTitle = ref<string>("")
const selectedGraphic = ref<boolean>(false)

function onStartEditor(data) {
  const graphic = mapWork.getGraphic(data.graphicId)
  pannelTitle.value = data.graphicName

  widthValue.value = graphic.width
  heightValue.value = graphic.height
  speedValue.value = graphic.speed

  selectedGraphic.value = true
}
function onStopEditor() {
  selectedGraphic.value = false
}

// 宽度
const widthValue = ref<number>(280)
const widthChange = () => {
  mapWork.widthChange(widthValue.value)
}

// 高度
const heightValue = ref<number>(30)
const heightChange = () => {
  mapWork.heightChange(Number(heightValue.value))
}

// 流速
const speedValue = ref<number>(10)
const speedChange = () => {
  mapWork.speedChange(speedValue.value)
}

// 升高
const addHeight = () => {
  mapWork.addHeight()
}

// 降低
const lowerHeight = () => {
  mapWork.lowerHeight()
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 100px;
}

:deep(.ant-input-number-input) {
  width: 100px !important;
}
</style>

```

