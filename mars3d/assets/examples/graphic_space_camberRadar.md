# CamberRadar 双曲面雷达范围

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/camberRadar`  
> **缩略图**: `graphic-space-camberRadar.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 11131 |
| `index.tsx` | 794 |
| `index.vue` | 1130 |
| `map.js` | 5734 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.784488, lng: 117.16699, alt: 9030, heading: 1, pitch: -57 },
    cameraController: {
      constrainedAxis: false // 解除在南北极区域鼠标操作限制
    }
  },
  control: {
    sceneModePicker: false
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

  // 加个模型
  const graphic = new mars3d.graphic.ModelEntity({
    name: "地面站模型",
    position: [117.170264, 31.840312, 258],
    style: {
      url: "//data.mars3d.cn/gltf/mars/leida.glb",
      scale: 1,
      minimumPixelSize: 40,
      clampToGround: true
    }
  })
  graphicLayer.addGraphic(graphic)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function addDemoGraphic1(radarParsms) {


  const camberRadar = new mars3d.graphic.CamberRadar({
    position: [117.170264, 31.840312, 363],
    style: {
      color: "#ff0000",
      opacity: 0.5,
      outline: true,
      outlineColor: "#ffffff",
      segmentH: 50,
      radius: radarParsms.outerRadius,
      startRadius: radarParsms.innerRadius,
      heading: radarParsms.headingValue,
      pitch: radarParsms.pitchValue,
      roll: radarParsms.rollValue,
      startFovH: Cesium.Math.toRadians(radarParsms.startFovH),
      endFovH: Cesium.Math.toRadians(radarParsms.endFovH),
      startFovV: Cesium.Math.toRadians(radarParsms.startFovV),
      endFovV: Cesium.Math.toRadians(radarParsms.endFovV),
      flat: true
    }
  })
  graphicLayer.addGraphic(camberRadar)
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

    const graphic = new mars3d.graphic.CamberRadar({
      position: position,
      style: {
        color: "#ff0000",
        opacity: 0.5,
        outline: true,
        outlineColor: "#ffffff",
        segmentH: 50,
        radius: result.radius,
        startRadius: result.radius * 0.3,
        startFovH: Cesium.Math.toRadians(180),
        endFovH: Cesium.Math.toRadians(-180),
        startFovV: Cesium.Math.toRadians(0),
        endFovV: Cesium.Math.toRadians(90)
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
    type: "camberRadar",
    style: {
      color: "#ff0000",
      opacity: 0.5,
      outline: true,
      outlineColor: "#ffffff",
      segmentH: 50,
      radius: 2000,
      startRadius: 800,
      startFovH: Cesium.Math.toRadians(180),
      endFovH: Cesium.Math.toRadians(-180),
      startFovV: Cesium.Math.toRadians(0),
      endFovV: Cesium.Math.toRadians(90)
    }
  })
}

// 取图层的最后一条数据，用于测试参数调整
function getLastGraphic() {
  const arr = graphicLayer.getGraphics()
  if (arr.length === 0) {
    return null
  } else {
    return arr[arr.length - 1]
  }
}

export function headingChange(value) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.heading = value
  }
}

export function pitchChange(value) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.pitch = value
  }
}

export function rollChange(value) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.roll = value
  }
}

export function outerRadiusChange(val) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.radius = val
  }
}

export function innerRadiusChange(val) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.startRadius = val
  }
}

export function startFovHChange(value) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.startFovH = Cesium.Math.toRadians(value)
  }
}

export function endFovHChange(value) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.endFovH = Cesium.Math.toRadians(value)
  }
}

export function startFovVChange(value) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.startFovV = Cesium.Math.toRadians(value)
  }
}

export function endFovVChange(value) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.endFovV = Cesium.Math.toRadians(value)
  }
}

export function updateColor(value) {
  const camberRadar = getLastGraphic()
  if (camberRadar) {
    camberRadar.color = value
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
    <title>CamberRadar 双曲面雷达范围 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d,mars3d-space"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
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
    </div>

    <!-- 参数面板 -->
    <div class="infoview infoview-left">
      <div style="width: 100%; text-align: center; font-size: 16px">参数设置</div>
      <table class="mars-table">
        <tr>
          <td class="nametd">方向角（heading）</td>
          <td>
            <input id="model_heading" />
          </td>
        </tr>
        <tr>
          <td class="nametd">俯仰角（pitch）</td>
          <td>
            <input id="model_pitch" />
          </td>
        </tr>
        <tr>
          <td class="nametd">翻滚角（roll）</td>
          <td>
            <input id="model_roll" />
          </td>
        </tr>

        <tr>
          <td class="nametd">内曲面半径（米）</td>
          <td>
            <input id="model_startRadius" type="number" class="form-control" min="1" max="999999999" step="1" value="500" title="内曲面半径" />
          </td>
        </tr>
        <tr>
          <td class="nametd">外曲面半径（米）</td>
          <td>
            <input id="model_radius" type="number" class="form-control" min="1" max="999999999" step="1" value="2000" title="外曲面半径" />
          </td>
        </tr>
        <tr>
          <td class="nametd">左横截面角度</td>
          <td>
            <input id="model_startFovH" />
          </td>
        </tr>
        <tr>
          <td class="nametd">右横截面角度</td>
          <td>
            <input id="model_endFovH" />
          </td>
        </tr>

        <tr>
          <td class="nametd">垂直起始角度</td>
          <td>
            <input id="model_startFovV" />
          </td>
        </tr>
        <tr>
          <td class="nametd">垂直结束角度</td>
          <td>
            <input id="model_endFovV" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script src="/js/graphic_layer_state.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let editorGraphic
      function initUI(options) {
        addDemoGraphic1({
          outerRadius: 2000,
          innerRadius: 500,
          headingValue: 0,
          pitchValue: 0,
          rollValue: 0,
          startFovH: 180,
          endFovH: -180,
          startFovV: 0,
          endFovV: 90
        })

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
          editorGraphic = graphics[graphics.length - 1]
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

        // 参数设置
        $("#model_heading")
          .slider({ min: 0, max: 360, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.heading = e.value.newValue
              }
            }
          })
        $("#model_pitch")
          .slider({ min: -180, max: 180, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.pitch = e.value.newValue
              }
            }
          })
        $("#model_roll")
          .slider({ min: -180, max: 180, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.roll = e.value.newValue
              }
            }
          })

        $("#model_startFovH")
          .slider({ min: -180, max: 180, step: 0.01, value: 180 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.startFovH = Cesium.Math.toRadians(e.value.newValue)
              }
            }
          })
        $("#model_endFovH")
          .slider({ min: -180, max: 180, step: 0.01, value: -180 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.endFovH = Cesium.Math.toRadians(e.value.newValue)
              }
            }
          })
        $("#model_startFovV")
          .slider({ min: 0, max: 90, step: 0.01, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.startFovV = Cesium.Math.toRadians(e.value.newValue)
              }
            }
          })
        $("#model_endFovV")
          .slider({ min: 0, max: 90, step: 0.01, value: 90 })
          .on("change", (e) => {
            if (e && e.value) {
              if (editorGraphic) {
                editorGraphic.endFovV = Cesium.Math.toRadians(e.value.newValue)
              }
            }
          })

        $("#model_radius").change(function () {
          let val = Number($(this).val())
          if (editorGraphic) {
            editorGraphic.radius = val
          }
        })
        $("#model_startRadius").change(function () {
          let val = Number($(this).val())
          if (editorGraphic) {
            editorGraphic.startRadius = val
          }
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsGui, MarsPannel, MarsCollapse, MarsCollapsePanel } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"
import type { GuiItem } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useEffect } from "react"

const raderParsms = {
  outerRadius: 2000,
  innerRadius: 500,
  headingValue: 0,
  pitchValue: 0,
  rollValue: 0,
  startFovH: 180,
  endFovH: -180,
  startFovV: 0,
  endFovV: 90
}

function UIComponent() {
  useEffect(() => {
    mapWork.addDemoGraphic1(raderParsms)
  }, [])

  return (
    <MarsPannel visible={true} right={10} top={10}>
      <GraphicLayerState defaultCount={10} interaction={false} />
    </MarsPannel>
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
import { reactive, ref, toRaw, onMounted } from "vue"
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import * as mapWork from "./map.js"

// 双曲面雷达参数
interface Rader {
  outerRadius: number // 外曲面半径
  innerRadius: number // 内曲面半径
  headingValue: number // 方向角
  pitchValue: number // 俯仰角
  rollValue: number // 翻滚角
  startFovH: number // 左横截面角度
  endFovH: number // 右横截面角度
  startFovV: number // 垂直起始角度
  endFovV: number // 垂直结束角度
  areaColor: string // 颜色
}

const formState = reactive<Rader>({
  outerRadius: 2000,
  innerRadius: 500,
  headingValue: 0,
  pitchValue: 0,
  rollValue: 0,
  startFovH: 180,
  endFovH: -180,
  startFovV: 0,
  endFovV: 90,
  areaColor: "rgba(255,0,0,0.5)"
})

onMounted(() => {
  mapWork.addDemoGraphic1(formState)
})
</script>

```

