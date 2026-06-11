# 可视域分析

> **分类路径**: 空间分析 > 综合空间分析  
> **Main 路径**: `graphic/custom/viewShed`  
> **缩略图**: `graphic-custom-viewShed.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 13516 |
| `index.tsx` | 4893 |
| `index.vue` | 4819 |
| `map.js` | 5005 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer

// 事件对象，用于抛出事件给面板
export const eventTarget = new mars3d.BaseClass()

export const mapOptions = {
  scene: {
    center: { lat: 28.440007, lng: 119.48322, alt: 424, heading: 282, pitch: -56 },
    fxaa: true, // 不开启抗锯齿，可视域会闪烁
    globe: {
      depthTestAgainstTerrain: true // 不加无法投射到地形上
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

  globalNotify("已知问题提示", `(1) 平面上视域内可能存在锯齿。(2) 视角变化时可能有锯齿抖动。`)

  // 添加参考三维模型
  const tiles3dLayer = new mars3d.layer.TilesetLayer({
    url: "//data.mars3d.cn/3dtiles/qx-shequ/tileset.json",
    position: { alt: 11.5 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false,
    luminanceAtZenith: 0.6
  })
  map.addLayer(tiles3dLayer)

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 加一些演示数据
  addDemoGraphic1()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addDemoGraphic1() {
  const viewShed = new mars3d.graphic.ViewShed({
    position: [119.480878, 28.440286, 149],
    style: {
      angle: 60,
      angle2: 45,
      distance: 80,
      heading: 44,
      pitch: -12,
      addHeight: 0.5
    }
  })
  graphicLayer.addGraphic(viewShed)
}

// 添加可视域
export function startDrawGraphic() {
  // 开始绘制
  graphicLayer.startDraw({
    type: "viewShed",
    style: {
      angle: 60,
      angle2: 45,
      distance: 80,
      heading: 44,
      pitch: -12,
      addHeight: 0.5 // 在坐标点增加的高度值，规避遮挡，效果更友好
    }
  })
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

    const graphic = new mars3d.graphic.ViewShed({
      position: position,
      style: {
        angle: 60,
        angle2: 45,
        distance: 1880,
        heading: 44,
        pitch: -12,
        addHeight: 0.5
      },
      attr: { index: index }
    })
    graphicLayer.addGraphic(graphic)
  }

  graphicLayer.enabledEvent = true // 恢复事件
  return result.points.length
}

// 属性编辑
let selectedView
export function getGraphic(graphicId) {
  selectedView = graphicLayer.getGraphicById(graphicId)
  return selectedView
}

export function selCamera() {
  if (!selectedView) {
    return
  }

  map.graphicLayer.startDraw({
    type: "point",
    success: (graphic) => {
      const point = graphic.point
      graphic.remove() // 删除绘制的点

      selectedView.position = point
    }
  })
}

// 修改水平角度
export function onChangeAngle(value) {
  if (selectedView) {
    selectedView.angle = value
  }
}

// 修改垂直角度
export function onChangeAngle2(value) {
  if (selectedView) {
    selectedView.angle2 = value
  }
}

// 修改投射距离
export function onChangeDistance(value) {
  if (selectedView) {
    selectedView.distance = value
  }
}

// 修改四周距离 value 修改后的数值
export function onChangeHeading(value) {
  if (selectedView) {
    selectedView.heading = value
  }
}

//  修改俯仰角数值   value 修改后的数值
export function onChangePitch(value) {
  if (selectedView) {
    selectedView.pitch = value
  }
}

//   线框是否显示   isCheckde 修改后的数值
export function showFrustum(isCheckde) {
  if (selectedView) {
    selectedView.showFrustum = isCheckde
  }
}

// 修改视频的透明度   opacity 透明度数值
export function onChangeOpacity(opacity) {
  if (selectedView) {
    selectedView.opacity = opacity
  }
}

// 四周视角选点
export function onClickSelView() {
  if (!selectedView) {
    return
  }

  map.graphicLayer.startDraw({
    type: "point",
    success: (graphic) => {
      const point = graphic.point
      graphic.remove() // 删除绘制的点

      selectedView.targetPosition = point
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
    <title>可视域分析 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .infoview input {
        vertical-align: middle;
        padding-top: 2px;
        padding-bottom: 2px;
      }
    </style>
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
        <input id="count" type="number" value="10" min="1" max="1000000" step="1" class="form-control" style="width: 152px" />条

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
        <!-- <div id="enabledEdit" class="checkbox checkbox-primary checkbox-inline">
          <input id="hasEdit" class="styled" type="checkbox" />
          <label for="hasEdit"> 是否编辑 </label>
        </div> -->
      </div>

      <table class="mars-table">
        <tbody>
          <tr>
            <td>相机位置：</td>
            <td>
              <input id="btnSelCamera" type="button" class="btn btn-info" value="鼠标图上点选(相机位置)" />
            </td>
            <td></td>
          </tr>
          <tr>
            <td>水平张角:</td>
            <td>
              <input id="cameraAngle" />
            </td>
            <td></td>
          </tr>
          <tr>
            <td>垂直张角:</td>
            <td>
              <input id="cameraAngle2" />
            </td>
            <td></td>
          </tr>
          <tr>
            <td>投射距离:</td>
            <td>
              <input id="cameraDistance" />
            </td>
          </tr>
          <tr>
            <td>四周方向:</td>
            <td>
              <input id="cameraHeading" />
            </td>
            <td><input id="btnSelView" type="button" class="btn btn-info" value="鼠标点选位置" /></td>
          </tr>
          <tr>
            <td>俯仰角度:</td>
            <td>
              <input id="cameraPitch" />
            </td>
            <td></td>
          </tr>

          <tr>
            <td>视椎框线:</td>
            <td>
              <div class="checkbox checkbox-info checkbox-inline">
                <input type="checkbox" id="chkDebugFrustum" value="this" name="jiaodu" />
                <label for="chkDebugFrustum">显示框线</label>
              </div>
            </td>
            <td></td>
          </tr>

          <tr>
            <td>透明度:</td>
            <td>
              <input id="txtMixNum" />
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let video = {
        showFrustum: false,
        cameraAngle: 60,
        cameraAngle2: 45,
        distanceValue: 0,
        heading: 0,
        pitchValue: 0,
        opacity: 1,
        videoRotate: 0
      }

      eventTarget.on("addViewShedValue", function (e) {
        const data = e.value
        // video.showFrustum = data.showFrustum
        video.cameraAngle = data.cameraAngle
        video.cameraAngle2 = data.cameraAngle2
        video.distanceValue = data.distanceValue
        video.pitchValue = data.pitchValue
        video.opcity = data.opcity
        video.heading = data.heading
      })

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

        bindEvnet()
      }

      function bindEvnet() {
        $("#cameraAngle")
          .slider({ min: 1, max: 60, step: 0.1, value: video.cameraAngle })
          .on("change", (e) => {
            onChangeAngle(e.value.newValue)
            video.cameraAngle = e.value.newValue
          })
        $("#cameraAngle2")
          .slider({ min: 1, max: 45, step: 0.1, value: video.cameraAngle2 })
          .on("change", (e) => {
            if (e?.value) {
              onChangeAngle2(e.value.newValue)
              video.cameraAngle2 = e.value.newValue
            }
          })
        $("#cameraDistance")
          .slider({ min: 1, max: 5000, step: 1, value: video.distanceValue })
          .on("change", (e) => {
            if (e?.value) {
              onChangeDistance(e.value.newValue)
              video.distanceValue = e.value.newValue
            }
          })

        $("#cameraHeading")
          .slider({ min: 0, max: 360, step: 0.1, value: video.heading })
          .on("change", (e) => {
            if (e?.value) {
              onChangeHeading(e.value.newValue)
              video.heading = e.value.newValue
            }
          })
        $("#cameraPitch")
          .slider({ min: -180, max: 180, step: 0.1, value: video.pitchValue })
          .on("change", (e) => {
            if (e?.value) {
              onChangePitch(e.value.newValue)
              video.pitchValue = e.value.newValue
            }
          })

        $("#txtMixNum")
          .slider({ min: 0, max: 1, step: 0.1, value: video.opacity })
          .on("change", (e) => {
            if (e?.value) {
              onChangeOpacity(e.value.newValue)
              video.opacity = e.value.newValue
            }
          })

        $("#chkDebugFrustum").change(function () {
          if (graphicLayer.getGraphics().length > 0) {
            let val = $(this).is(":checked")
            showFrustum(val)
          }
        })

        $("#btnSelCamera").click(function () {
          selCamera()
        })

        $("#btnSelView").click(function () {
          onClickSelView()
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsGui, MarsButton, MarsDialog } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"
import { useMemo, useRef, useState } from "react"
import * as mapWork from "./map.js"

function UIComponent() {
  const guiRef = useRef<any>()

  const [selectedGraphic, setSelected] = useState(false)
  const [graphicName, setGraphicName] = useState()

  useMemo(() => {
    mapWork.eventTarget.on("addViewShedValue", (e) => {
      const data = e.value
      guiRef.current.updateField("cameraAngle", data.cameraAngle)
      guiRef.current.updateField("cameraAngle2", data.cameraAngle2)
      guiRef.current.updateField("distanceValue", data.distanceValue)
      guiRef.current.updateField("pitchValue", data.pitchValue)
      guiRef.current.updateField("opcity", data.opcity)
      guiRef.current.updateField("heading", data.heading)
    })
  }, [])

  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <GraphicLayerState
          defaultCount={10}
          interaction={false}
          customEditor={"viewShed"}
          onStartEditor={(data: any) => {
            const graphic = mapWork.getGraphic(data.graphicId)
            setGraphicName(data.graphicName)
            setSelected(true)

            guiRef.current.updateField("cameraAngle", graphic.angle)
            guiRef.current.updateField("cameraAngle2", graphic.angle2)
            guiRef.current.updateField("distanceValue", graphic.distance)
            guiRef.current.updateField("pitchValue", graphic.pitch)
            guiRef.current.updateField("opcity", graphic.opacity)
            guiRef.current.updateField("heading", graphic.heading)
            guiRef.current.updateField("showFrustum", graphic.showFrustum)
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
        width={300}
        top={10}
        left={10}
      >
        <MarsGui
          ref={guiRef}
          formProps={{
            labelCol: { span: 7 }
          }}
          options={[
            {
              type: "slider",
              field: "cameraAngle",
              label: "水平张角",
              min: 1,
              max: 60,
              step: 0.1,
              value: "",
              change(value) {
                mapWork.onChangeAngle(value)
              }
            },
            {
              type: "slider",
              field: "cameraAngle2",
              label: "垂直张角",
              min: 10,
              max: 30,
              step: 1,
              value: "",
              change(value) {
                mapWork.onChangeAngle2(value)
              }
            },
            {
              type: "slider",
              field: "distanceValue",
              label: "投射距离",
              min: 1,
              max: 1000,
              step: 0.1,
              value: "",
              change(value) {
                mapWork.onChangeDistance(value)
              }
            },
            {
              type: "slider",
              field: "heading",
              label: "四周方向",
              min: 0,
              max: 360,
              step: 0.1,
              value: "",
              extra: <MarsButton onClick={mapWork.onClickSelView}>图上选点</MarsButton>,
              change(value) {
                mapWork.onChangeHeading(value)
              }
            },
            {
              type: "slider",
              field: "pitchValue",
              label: "俯仰角度",
              min: -180,
              max: 180,
              step: 0.1,
              value: "",
              change(value) {
                mapWork.onChangePitch(value)
              }
            },
            {
              type: "switch",
              field: "showFrustum",
              label: "视椎框线",
              value: false,
              change(value) {
                mapWork.showFrustum(value)
              }
            },
            {
              type: "slider",
              field: "opcity",
              label: "视频透明度",
              min: 0,
              max: 1,
              step: 0.1,
              value: "",
              change(value) {
                mapWork.onChangeOpacity(value)
              }
            }
          ]}
        ></MarsGui>
        <div className="f-tac">
          <MarsButton onClick={() => mapWork.selCamera()}>点选相机位置</MarsButton>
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
    <graphic-layer-state
      :defaultCount="10"
      :interaction="false"
      :customEditor="'viewShed'"
      @onStartEditor="onStartEditor"
      @onStopEditor="onStopEditor"
    />
  </mars-dialog>

  <mars-dialog
    left="10"
    top="10"
    :title="video.graphicName"
    :visible="video.selectedGraphic"
    :closeable="true"
    :beforeClose="
      () => {
        video.selectedGraphic = false
      }
    "
  >
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">水平张角:</span>
        <mars-slider @change="onChangeAngle" v-model:value="video.cameraAngle" :min="1" :max="60" :step="0.1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">垂直张角:</span>
        <mars-slider @change="onChangeAngle2" v-model:value="video.cameraAngle2" :min="10" :max="30" :step="0.1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">投射距离:</span>
        <mars-slider @change="onChangeDistance" v-model:value="video.distanceValue" :min="1" :max="99999" :step="1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">四周方向:</span>
        <mars-slider @change="onChangeHeading" class="head" v-model:value="video.heading" :min="0" :max="360" :step="0.1" />
        <mars-button @click="onClickSelView">图上选点</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">俯仰角度:</span>
        <mars-slider @change="onChangePitch" v-model:value="video.pitchValue" :min="-180" :max="180" :step="0.1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">视椎框线:</span>
        <a-checkbox @change="showFrustum" v-model:checked="video.showFrustum">是否显示</a-checkbox>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">视频透明度:</span>
        <mars-slider @change="onChangeOpacity" v-model:value="video.opcity" :min="0" :max="1" :step="0.1" />
      </a-space>
    </div>

    <div class="f-mb f-tac">
      <a-space>
        <mars-button @click="selCamera">点选相机位置</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import { reactive } from "vue"
import * as mapWork from "./map.js"

interface Video {
  showFrustum: boolean // 是否显示视椎线
  cameraAngle: number // 水平角度
  cameraAngle2: number // 垂直角度
  distanceValue: number // 投射距离
  heading: number // 四周距离
  pitchValue: number // 俯仰角度
  opcity: number // 透明度
  videoRotate: number // 视角角度
  graphicName: string
  selectedGraphic: boolean
}

const video = reactive<Video>({
  showFrustum: false,
  cameraAngle: 0,
  cameraAngle2: 0,
  distanceValue: 0,
  heading: 0,
  pitchValue: 0,
  opcity: 1,
  videoRotate: 0,
  graphicName: "",
  selectedGraphic: false
})

// 点击表格开始编辑矢量数据的参数
function onStartEditor(data) {
  const graphic = mapWork.getGraphic(data.graphicId)
  video.graphicName = data.graphicName

  video.cameraAngle = graphic.angle
  video.cameraAngle2 = graphic.angle2
  video.distanceValue = graphic.distance
  video.pitchValue = graphic.pitch
  video.opcity = graphic.opacity
  video.heading = graphic.heading
  video.showFrustum = graphic.showFrustum

  video.selectedGraphic = true
}

function onStopEditor() {
  video.selectedGraphic = false
}

// 视频位置
const selCamera = () => {
  mapWork.selCamera()
}

const onChangeAngle = () => {
  mapWork.onChangeAngle(video.cameraAngle)
}
const onChangeAngle2 = () => {
  mapWork.onChangeAngle2(video.cameraAngle2)
}
const onChangeDistance = () => {
  mapWork.onChangeDistance(video.distanceValue)
}

const onChangeHeading = () => {
  mapWork.onChangeHeading(video.heading)
}

const onClickSelView = () => {
  mapWork.onClickSelView()
}

const onChangePitch = () => {
  mapWork.onChangePitch(video.pitchValue)
}

// 线框是否显示
const showFrustum = () => {
  mapWork.showFrustum(video.showFrustum)
}

// 修改视频透明度
const onChangeOpacity = () => {
  mapWork.onChangeOpacity(video.opcity)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 160px;
}
.head {
  width: 100px;
}
.mars-pannel-item-label {
  width: 80px;
}
</style>

```

