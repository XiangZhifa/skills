# 相控阵雷达范围

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/rectangularSensor`  
> **缩略图**: `graphic-space-rectangularSensor.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 10385 |
| `index.tsx` | 358 |
| `index.vue` | 291 |
| `map.js` | 3877 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    fxaa: true,
    center: { lat: 30.834006, lng: 118.779512, alt: 306743, heading: 313, pitch: -58 },
    cameraController: {
      constrainedAxis: false
    }
  },
  control: {
    sceneModePicker: false
  }
}

export const eventTarget = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  globalNotify("已知问题提示", `该矢量对象不支持拾取`)

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 添加演示数据
  addDemoGraphic1()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function addDemoGraphic1() {
  const rectangularSensor = new mars3d.graphic.RectangularSensor({
    position: [117.218875, 31.817812, 138],
    style: {
      heading: 30,
      pitch: 0,
      roll: 0,

      radius: 100000, // 传感器的半径
      xHalfAngleDegree: 50, // 传感器水平半角
      yHalfAngleDegree: 50, // 传感器垂直半角

      color: "#00ffff",
      opacity: 0.4,
      lineColor: "#ffffff", // 线的颜色

      showScanPlane: true, // 是否显示扫描面
      scanPlaneColor: "#00ffff",
      scanPlaneOpacity: 0.9,
      scanPlaneMode: "vertical", // 扫描面模式 垂直vertical/水平horizontal
      scanPlaneRate: 3, // 扫描速率,
      depthTest: true
    }
  })

  graphicLayer.addGraphic(rectangularSensor)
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

    const graphic = new mars3d.graphic.RectangularSensor({
      position: position,
      style: {
        radius: result.radius, // 传感器的半径
        xHalfAngleDegree: 50, // 传感器水平半角
        yHalfAngleDegree: 50, // 传感器垂直半角
        color: "#00ffff",
        opacity: 0.4,
        lineColor: "#ffffff", // 线的颜色
        showScanPlane: false, // 是否显示扫描面
        depthTest: true
      },
      attr: { index: index }
    })
    graphicLayer.addGraphic(graphic)
  }

  graphicLayer.enabledEvent = true // 恢复事件
  return result.points.length
}

// 开始绘制 相阵控雷达
export function startDrawGraphic() {
  graphicLayer.startDraw({
    type: "rectangularSensor",
    style: {
      heading: 0,
      pitch: 0,
      roll: 0,

      radius: 10000, // 传感器的半径
      xHalfAngleDegree: 50, // 传感器水平半角
      yHalfAngleDegree: 50, // 传感器垂直半角

      color: "#00ffff",
      opacity: 0.4,
      lineColor: "#ffffff", // 线的颜色

      showScanPlane: true, // 是否显示扫描面
      scanPlaneColor: "#00ffff",
      scanPlaneOpacity: 0.9,
      scanPlaneMode: "vertical", // 扫描面模式 垂直vertical/水平horizontal
      scanPlaneRate: 3, // 扫描速率,
      depthTest: true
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
    <title>相控阵雷达范围 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div style="width: 100%; text-align: center; font-size: 16px">数据管理</div>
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
        数据维护：
        <input onclick="startDrawGraphic()" type="button" class="btn btn-primary" value="图上标绘" title="在图上绘制新增一个矢量数据" />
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

      <div style="width: 100%; margin-top: 30px; text-align: center; font-size: 16px">参数调试</div>
      <table class="mars-table">
        <tr>
          <td class="nametd">半径（米）</td>
          <td>
            <input id="model_radius" type="number" class="form-control" min="1" max="999999999" step="1.0" value="100000" title="半径" />
          </td>
        </tr>
        <tr>
          <td class="nametd">方向（heading）</td>
          <td>
            <input id="model_heading" type="text" title="方向" />
          </td>
        </tr>
        <tr>
          <td class="nametd">仰角（pitch）</td>
          <td>
            <input id="model_pitch" type="text" title="倾角pitch" />
          </td>
        </tr>
        <tr>
          <td class="nametd">左右（roll）</td>
          <td>
            <input id="model_roll" type="text" title="滚动角roll" />
          </td>
        </tr>

        <tr>
          <td class="nametd">上下夹角(X轴)</td>
          <td>
            <input id="model_angle1" type="text" />
          </td>
        </tr>
        <tr>
          <td class="nametd">左右夹角(Y轴)</td>
          <td>
            <input id="model_angle2" type="text" />
          </td>
        </tr>
        <tr>
          <td class="nametd">扫描面</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowScanPlane" class="styled" type="checkbox" checked />
              <label for="chkShowScanPlane"> 是否显示 </label>
            </div>
          </td>
        </tr>
      </table>
    </div>

    <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
    <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script src="/js/graphic_layer_state.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let editorGraphic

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
            }
            editorGraphic = graphics[graphics.length - 1]

            graphicLayer.on(mars3d.EventType.addGraphic, function (event) {
              setTimeout(() => {
                const graphics = graphicLayer.getGraphics()
                editorGraphic = graphics[graphics.length - 1]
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

        // 数据测试 - 生成和清除
        $("#addRandomGraphicByCount").click(function () {
          addRandomGraphicByCount($("#count").val())
          graphicLayer.flyTo({ duration: 0, heading: 0, pitch: -40, scale: 1.2 })

          const graphics = graphicLayer.getGraphics()
          if (graphics.length > 0) {
            editorGraphic = graphics[graphics.length - 1]
          }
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

        // 参数调试
        //先设置滑动轨，才能获取到值
        $("#model_heading")
          .slider({ min: 0, max: 360, step: 0.01, value: 90 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.heading = e.value.newValue
              }
            }
          })
        $("#model_pitch")
          .slider({ min: 0, max: 360, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.pitch = e.value.newValue
              }
            }
          })
        $("#model_roll")
          .slider({ min: 0, max: 360, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.roll = e.value.newValue
              }
            }
          })

        $("#model_radius").change(function () {
          if (editorGraphic) {
            editorGraphic.radius = Number($(this).val())
          }
        })

        $("#model_angle1")
          .slider({ min: 0, max: 89, step: 0.01, value: 50 })
          .on("change", (e) => {
            if (e && e.value) {
              //传感器水平半角
              if (e && e.value) {
                if (editorGraphic) {
                  editorGraphic.style = { xHalfAngleDegree: e.value.newValue }
                }
              }
            }
          })

        $("#model_angle2")
          .slider({ min: 0, max: 89, step: 0.01, value: 50 })
          .on("change", (e) => {
            if (e && e.value) {
              //传感器垂直半角
              if (e && e.value) {
                if (editorGraphic) {
                  editorGraphic.style = { yHalfAngleDegree: e.value.newValue }
                }
              }
            }
          })

        $("#chkShowScanPlane").change(function () {
          let showScanPlane = $("#chkShowScanPlane").is(":checked")
          if (editorGraphic) {
            editorGraphic.style = { showScanPlane }
          }
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"

function UIComponent() {
  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <GraphicLayerState defaultCount={100} />
      </MarsPannel>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <graphic-layer-state :defaultCount="100" :interaction="false" />
  </mars-dialog>
</template>

<script lang="ts" setup>
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
</script>

```

