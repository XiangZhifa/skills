# 粒子效果

> **分类路径**: 矢量数据 > 粒子效果对象  
> **Main 路径**: `graphic/particleSystem/basis`  
> **缩略图**: `graphic-particleSystem-basis.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 13648 |
| `index.tsx` | 521 |
| `index.vue` | 7033 |
| `map.js` | 8871 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.815095, lng: 117.220438, alt: 520, heading: 90, pitch: -47 }
  }
}

export let graphicLayer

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
}

// 喷泉效果
function addDemoGraphic1(graphicLayer) {
  const particleSystem = new mars3d.graphic.ParticleSystem({
    position: Cesium.Cartesian3.fromDegrees(117.224855, 31.815135, 28.05), // 位置
    style: {
      image: "./img/particle/penquan.png",
      particleSize: 8, // 粒子大小（单位：像素）
      emissionRate: 100.0, // 发射速率 （单位：次/秒）
      heading: 290, // 方向角
      pitch: 40, // 俯仰角
      gravity: -3.5, // 重力因子，会修改速度矢量以改变方向或速度（基于物理的效果）
      transZ: 5, // 离地高度（单位：米）
      maxHeight: 5000, // 超出该高度后不显示粒子效果

      startColor: new Cesium.Color(1, 1, 1, 0.6), //  开始颜色
      endColor: new Cesium.Color(0.8, 0.86, 1, 0.4), // 结束颜色
      startScale: 1.0, //  开始比例（单位：相对于imageSize大小的倍数）
      endScale: 4.0, // 结束比例（单位：相对于imageSize大小的倍数）
      minimumParticleLife: 6, // 最小寿命时间（秒）
      maximumParticleLife: 7, // 最大寿命时间（秒）
      minimumSpeed: 9.0, // 最小速度(米/秒)
      maximumSpeed: 9.5 // 最大速度(米/秒)
    },
    attr: { remark: "水柱粒子效果" }
  })

  graphicLayer.addGraphic(particleSystem)
}

// 火炬效果
function addDemoGraphic2(graphicLayer) {
  const particleSystem = new mars3d.graphic.ParticleSystem({
    position: Cesium.Cartesian3.fromDegrees(117.225518, 31.815549, 28.28), // 位置
    style: {
      image: "./img/particle/fire2.png",
      particleSize: 5, // 粒子大小（单位：像素）
      emissionRate: 100, // 发射速率 （单位：次/秒）
      maxHeight: 5000, // 超出该高度后不显示粒子效果

      startColor: new Cesium.Color(1, 1, 1, 1), // 开始颜色
      endColor: new Cesium.Color(0.5, 0, 0, 0), // 结束颜色
      startScale: 3.0, // 开始比例（单位：相对于imageSize大小的倍数）
      endScale: 1.5, // 结束比例（单位：相对于imageSize大小的倍数）
      minimumSpeed: 7.0, // 最小速度（单位：米/秒）
      maximumSpeed: 9.0 // 最大速度（单位：米/秒）
    },
    attr: { remark: "火焰粒子效果" }
  })
  graphicLayer.addGraphic(particleSystem)
}

// 动态运行车辆的尾气粒子效果
function addDemoGraphic3(graphicLayer) {
  const fixedRoute = new mars3d.graphic.FixedRoute({
    speed: 120,
    positions: [
      [117.226585, 31.818437, 32.41],
      [117.226838, 31.811681, 28.23]
    ],
    clockLoop: true, // 是否循环播放
    model: {
      url: "//data.mars3d.cn/gltf/mars/qiche.gltf",
      scale: 0.2
    }
  })
  graphicLayer.addGraphic(fixedRoute)

  fixedRoute.start() // 启动漫游

  const particleSystem = new mars3d.graphic.ParticleSystem({
    position: fixedRoute.property,
    style: {
      image: "./img/particle/smoke.png",
      particleSize: 12, // 粒子大小（单位：像素）
      emissionRate: 20.0, // 发射速率 （单位：次/秒）
      pitch: 40, // 俯仰角
      // gravity: -1, // 重力因子，会修改速度矢量以改变方向或速度（基于物理的效果）
      // transY: 8.0, // 偏移值Y，尾气在车辆后面一些
      maxHeight: 1000, // 超出该高度后不显示粒子效果

      startColor: Cesium.Color.GREY.withAlpha(0.7), // 开始颜色
      endColor: Cesium.Color.WHITE.withAlpha(0.0), // 结束颜色
      startScale: 1.0, //  开始比例（单位：相对于imageSize大小的倍数）
      endScale: 5.0, // 结束比例（单位：相对于imageSize大小的倍数）
      minimumSpeed: 1.0, // 最小速度(米/秒)
      maximumSpeed: 4.0 // 最大速度(米/秒)
    },
    attr: { remark: "车辆尾气" }
  })
  graphicLayer.addGraphic(particleSystem)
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

    const graphic = new mars3d.graphic.ParticleSystem({
      position: position,
      style: {
        image: "./img/particle/fire2.png",
        particleSize: 5, // 粒子大小（单位：像素）
        emissionRate: 200, // 粒子发射器的发射速率 （单位：次/秒）

        startColor: new Cesium.Color(1, 1, 1, 1), // 粒子出生时的颜色
        endColor: new Cesium.Color(0.5, 0, 0, 0), // 当粒子死亡时的颜色
        startScale: 3.0, // 开始比例（单位：相对于imageSize大小的倍数）
        endScale: 1.5, // 结束比例（单位：相对于imageSize大小的倍数）
        minimumSpeed: 7.0, // 最小速度（单位：米/秒）
        maximumSpeed: 9.0 // 最大速度（单位：米/秒）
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
    type: "particleSystem",
    style: {
      image: "./img/particle/smoke.png",
      particleSize: 8, // 粒子大小（单位：像素）
      emissionRate: 100.0, // 发射速率 （单位：次/秒）
      heading: 290, // 方向角
      pitch: 40, // 俯仰角
      gravity: -3.5, // 重力因子，会修改速度矢量以改变方向或速度（基于物理的效果）
      transZ: 5, // 离地高度（单位：米）

      startColor: Cesium.Color.LIGHTCYAN.withAlpha(0.3), // 开始颜色
      endColor: Cesium.Color.WHITE.withAlpha(0.0), // 结束颜色
      startScale: 2.0, // 开始比例（单位：相对于imageSize大小的倍数）
      endScale: 4.0, // 结束比例（单位：相对于imageSize大小的倍数）
      minimumParticleLife: 1.0, // 最小寿命时间（秒）
      maximumParticleLife: 3.0 // 最大寿命时间（秒）
    }
  })
}

export function startDrawGraphic2() {
  graphicLayer.startDraw({
    type: "particleSystem",
    style: {
      image: "./img/particle/fire2.png",
      particleSize: 5, // 粒子大小（单位：像素）
      emissionRate: 200, //  发射速率 （单位：次/秒）

      startColor: new Cesium.Color(1, 1, 1, 1), // 粒子出生时的颜色
      endColor: new Cesium.Color(0.5, 0, 0, 0), // 当粒子死亡时的颜色
      startScale: 3.0, // 开始比例（单位：相对于imageSize大小的倍数）
      endScale: 1.5, // 结束比例（单位：相对于imageSize大小的倍数）
      minimumParticleLife: 1.5, // 最小寿命时间（秒）
      maximumParticleLife: 1.8, // 最大寿命时间（秒）
      minimumSpeed: 7.0, // 最小速度（单位：米/秒）
      maximumSpeed: 9.0 // 最大速度（单位：米/秒）
    }
  })
}

let particleGraphic
export function getGraphic(graphicId) {
  particleGraphic = graphicLayer.getGraphicById(graphicId)
  return particleGraphic
}

// 修改样式
export function setStylyToGraphic(style) {
  particleGraphic.setStyle(style)
}

// 修改位置
let particlePosition
export function btnSelectPosition() {
  map.graphicLayer.startDraw({
    type: "point",
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      particlePosition = positions[0]
      map.graphicLayer.clear()

      particleGraphic.position = particlePosition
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
    <title>粒子效果 | 三维地图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

    <!-- 面板 -->
    <div class="infoview">
      <div>
        图层状态：
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="enabledShowHide" class="styled" type="checkbox" checked />
          <label for="enabledShowHide"> 显示 </label>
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
        <input id="count" type="number" value="100" min="1" max="1000000" step="1" class="form-control" style="width: 152px" />条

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

    <!-- 面板 -->
    <div id="toolbar" class="infoview infoview-left">
      <table class="mars-table">
        <tbody>
          <tr title="粒子效果的所在位置">
            <td>所在位置</td>
            <td>
              <input id="btnSelectPosition" type="button" onclick="btnSelectPosition()" class="btn btn-info" value="图上选点" />
            </td>
            <td></td>
          </tr>

          <tr title="particleSize 粒子图片的Size大小">
            <td>粒子图片大小</td>
            <td>
              <input type="range" id="particleSize" min="2" max="60.0" step="1" data-bind="value: particleSize, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" size="5" data-bind="value: particleSize" />
              （px）
            </td>
          </tr>
          <tr title="startScale 粒子在出生时的比例（单位：相对于imageSize大小的倍数）">
            <td>粒子开始比例</td>
            <td>
              <input type="range" id="startScale" min="0.0" max="10.0" step="1" data-bind="value: startScale, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" size="5" data-bind="value: startScale" />
            </td>
          </tr>

          <tr title="endScale 粒子在死亡时的比例（单位：相对于imageSize大小的倍数）">
            <td>粒子结束比例</td>
            <td>
              <input type="range" id="endScale" min="0.0" max="10.0" step="1" data-bind="value: endScale, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" size="5" data-bind="value: endScale" />
            </td>
          </tr>

          <tr title="emissionRate 粒子发射器的发射速率">
            <td>粒子发射数量</td>
            <td>
              <input type="range" id="emissionRate" min="0.0" max="500.0" step="1" data-bind="value: emissionRate, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" size="5" data-bind="value: emissionRate" />
              （次/秒）
            </td>
          </tr>

          <tr title="minimumParticleLife 粒子可能存在的最短寿命时间，实际寿命将随机生成">
            <td>最小寿命时长</td>
            <td>
              <input
                type="range"
                id="minimumParticleLife"
                min="0.1"
                max="30.0"
                step="1"
                data-bind="value: minimumParticleLife, valueUpdate: 'input'"
              />
            </td>
            <td>
              <input type="text" size="5" data-bind="value: minimumParticleLife" />
              （秒）
            </td>
          </tr>

          <tr title="maximumParticleLife 粒子可能存在的最长寿命时间，实际寿命将随机生成">
            <td>最大寿命时长</td>
            <td>
              <input
                type="range"
                id="maximumParticleLife"
                min="0.1"
                max="30.0"
                step="1"
                data-bind="value: maximumParticleLife, valueUpdate: 'input'"
              />
            </td>
            <td>
              <input type="text" size="5" data-bind="value: maximumParticleLife" />
              （秒）
            </td>
          </tr>

          <tr title="gravity 重力因子，会修改速度矢量以改变方向或速度（基于物理的效果）">
            <td>重力因子</td>
            <td>
              <input type="range" id="gravity" min="-20.0" max="20.0" step="1" data-bind="value: gravity, valueUpdate: 'input'" />
            </td>
            <td>
              <input type="text" size="5" data-bind="value: gravity" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script src="/js/graphic_layer_state.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let viewModel = {
        particleSize: 20.0,
        startScale: 1.0,
        endScale: 3.0,
        emissionRate: 200,
        minimumParticleLife: 1.2,
        maximumParticleLife: 3.2,
        gravity: -11.0
      }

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

        // 数据测试 - 生成和清除
        $("#addRandomGraphicByCount").click(function () {
          addRandomGraphicByCount($("#count").val())
          graphicLayer.flyTo({ duration: 0, heading: 0, pitch: -40, scale: 1.2 })

          const graphics = graphicLayer.getGraphics()
          particleGraphic = graphics[graphics.length - 1]
        })
        $("#onClickClear").click(function () {
          graphicLayer.clear()
          // particleGraphic = null
        })

        $("#btnImpFile").click(function () {
          $("#input_draw_file").click()
        })

        $("#input_draw_file").change(function (e) {
          let file = this.files[0]
          onClickImpFile(file)
        })

        //绑定UI处理   参数调试
        changeParamView()
      }

      //UI绑定数据 处理
      function changeParamView() {
        Cesium.knockout.track(viewModel)
        let toolbar = document.getElementById("toolbar")
        Cesium.knockout.applyBindings(viewModel, toolbar)

        //绑定事件
        Cesium.knockout.getObservable(viewModel, "emissionRate").subscribe(function (newValue) {
          viewModel.emissionRate = newValue
          setStylyToGraphic({ emissionRate: newValue })
        })

        Cesium.knockout.getObservable(viewModel, "minimumParticleLife").subscribe(function (newValue) {
          viewModel.minimumParticleLife = newValue
          setStylyToGraphic({ minimumParticleLife: newValue })
        })

        Cesium.knockout.getObservable(viewModel, "maximumParticleLife").subscribe(function (newValue) {
          viewModel.maximumParticleLife = newValue
          setStylyToGraphic({ maximumParticleLife: newValue })
        })

        Cesium.knockout.getObservable(viewModel, "minimumParticleLife").subscribe(function (newValue) {
          viewModel.minimumParticleLife = newValue
          setStylyToGraphic({ minimumParticleLife: newValue })
        })

        Cesium.knockout.getObservable(viewModel, "maximumParticleLife").subscribe(function (newValue) {
          viewModel.maximumParticleLife = newValue
          setStylyToGraphic({ maximumParticleLife: newValue })
        })

        Cesium.knockout.getObservable(viewModel, "startScale").subscribe(function (newValue) {
          viewModel.startScale = newValue
          setStylyToGraphic({ startScale: newValue })
        })

        Cesium.knockout.getObservable(viewModel, "endScale").subscribe(function (newValue) {
          viewModel.endScale = newValue
          setStylyToGraphic({ endScale: newValue })
        })

        Cesium.knockout.getObservable(viewModel, "particleSize").subscribe(function (newValue) {
          viewModel.particleSize = newValue
          setStylyToGraphic({ particleSize: newValue })
        })

        Cesium.knockout.getObservable(viewModel, "gravity").subscribe(function (newValue) {
          viewModel.gravity = newValue
          setStylyToGraphic({ gravity: newValue })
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
import { LocationTo } from "@mars/components/MarsSample/LocationTo"

function UIComponent() {
  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <GraphicLayerState defaultCount={100} interaction={false} drawLabel1="绘制水柱" drawLabel2="绘制火焰" />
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
    <graphic-layer-state
      :defaultCount="100"
      :interaction="false"
      drawLabel1="绘制水柱"
      drawLabel2="绘制火焰"
      :customEditor="'particleSystem'"
      @onStartEditor="onStartEditor"
      @onStopEditor="onStopEditor"
    />
  </mars-dialog>

  <!-- 左侧面板 -->
  <mars-dialog
    width="280"
    left="10"
    top="10"
    :draggable="true"
    :visible="selectedGraphic"
    :title="pannelTitle"
    :closeable="true"
    :beforeClose="
      () => {
        selectedGraphic = false
      }
    "
  >
    <div class="mars-particle">
      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">所在位置:</span>
          <mars-button @click="btnSelectPosition">图上选点</mars-button>
        </a-space>
      </div>

      <div class="f-mb">
        <mars-gui :options="options" ref="marsGuiRef" :labelCol="8"></mars-gui>
      </div>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import { reactive, ref } from "vue"
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/mars-ui/mars-gui"

// 点击表格开始编辑矢量数据的参数
const pannelTitle = ref<string>("")
const selectedGraphic = ref<boolean>(false)

function onStartEditor(data) {
  const graphic = mapWork.getGraphic(data.graphicId)
  pannelTitle.value = data.graphicName

  marsGuiRef.value.updateFields({
    ...graphic.style
  })

  selectedGraphic.value = true
}

function onStopEditor() {
  selectedGraphic.value = false
}

const marsGuiRef = ref()
const options: GuiItem[] = [
  {
    type: "slider",
    field: "heading",
    label: "方向角",
    step: 1,
    min: 0,
    max: 360,
    value: 0,
    extra: "{heading}(°)",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("heading", data)
      mapWork.setStylyToGraphic({ heading: data })
    }
  },
  {
    type: "slider",
    field: "pitch",
    label: "俯仰角",
    step: 1,
    min: 0,
    max: 360,
    value: 0,
    extra: "{pitch}(°)",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("pitch", data)
      mapWork.setStylyToGraphic({ pitch: data })
    }
  },
  {
    type: "slider",
    field: "roll",
    label: "翻滚角",
    step: 1,
    min: 0,
    max: 360,
    value: 0,
    extra: "{roll}(°)",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("roll", data)
      mapWork.setStylyToGraphic({ roll: data })
    }
  },
  {
    type: "slider",
    field: "particleSize",
    label: "粒子大小",
    step: 1,
    min: 2,
    max: 60,
    value: 20,
    extra: "{particleSize}(px)",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("particleSize", data)
      mapWork.setStylyToGraphic({ particleSize: data })
    }
  },
  {
    type: "slider",
    field: "emissionRate",
    label: "发射速率",
    step: 1,
    min: 0.0,
    max: 500.0,
    value: 200,
    extra: "{emissionRate}(次/秒)",
    extraWidth: 80,
    change(data) {
      marsGuiRef.value.updateField("emissionRate", data)
      mapWork.setStylyToGraphic({ emissionRate: data })
    }
  },
  {
    type: "slider",
    field: "gravity",
    label: "重力因子",
    step: 1,
    min: -20.0,
    max: 20.0,
    value: 0,
    extra: "{gravity}",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("gravity", data)
      mapWork.setStylyToGraphic({ gravity: data })
    }
  },
  {
    type: "slider",
    field: "transX",
    label: "偏移值X",
    step: 0.1,
    min: -50.0,
    max: 50.0,
    value: 0,
    extra: "{transX}",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("transX", data)
      mapWork.setStylyToGraphic({ transX: data })
    }
  },
  {
    type: "slider",
    field: "transY",
    label: "偏移值Y",
    step: 0.1,
    min: -50.0,
    max: 50.0,
    value: 0,
    extra: "{transY}",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("transY", data)
      mapWork.setStylyToGraphic({ transY: data })
    }
  },
  {
    type: "slider",
    field: "transZ",
    label: "偏移值Z",
    step: 0.1,
    min: -50.0,
    max: 50.0,
    value: 0,
    extra: "{transZ}",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("transZ", data)
      mapWork.setStylyToGraphic({ transZ: data })
    }
  },
  {
    type: "slider",
    field: "startScale",
    label: "开始比例",
    step: 1,
    min: 0.0,
    max: 10.0,
    value: 1,
    extraWidth: 60,
    extra: "{startScale}",
    change(data) {
      marsGuiRef.value.updateField("startScale", data)
      mapWork.setStylyToGraphic({ startScale: data })
    }
  },
  {
    type: "slider",
    field: "endScale",
    label: "结束比例",
    step: 1,
    min: 0.0,
    max: 10.0,
    value: 3,
    extra: "{endScale}",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("endScale", data)
      mapWork.setStylyToGraphic({ endScale: data })
    }
  },
  {
    type: "slider",
    field: "minimumParticleLife",
    label: "最小寿命",
    step: 0.1,
    min: 0.1,
    max: 30.0,
    value: 1.2,
    extra: "{minimumParticleLife}(秒)",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("minimumParticleLife", data)
      mapWork.setStylyToGraphic({ minimumParticleLife: data })
    }
  },
  {
    type: "slider",
    field: "maximumParticleLife",
    label: "最大寿命",
    step: 0.1,
    min: 0.1,
    max: 30.0,
    value: 3.2,
    extra: "{maximumParticleLife}(秒)",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("maximumParticleLife", data)
      mapWork.setStylyToGraphic({ maximumParticleLife: data })
    }
  },
  {
    type: "slider",
    field: "minimumSpeed",
    label: "最小速度",
    step: 0.1,
    min: 0.1,
    max: 60.0,
    value: 1.0,
    extra: "{minimumSpeed}",
    extraWidth: 60,
    change(data) {
      marsGuiRef.value.updateField("minimumSpeed", data)
      mapWork.setStylyToGraphic({ minimumSpeed: data })
    }
  },
  {
    type: "slider",
    field: "maximumSpeed",
    label: "最大速度",
    step: 0.1,
    min: 0.1,
    max: 60.0,
    value: 1.0,
    extra: "{maximumSpeed}",
    extraWidth: 70,
    change(data) {
      marsGuiRef.value.updateField("maximumSpeed", data)
      mapWork.setStylyToGraphic({ maximumSpeed: data })
    }
  }
]

// 所在位置
const btnSelectPosition = () => {
  mapWork.btnSelectPosition()
}
</script>
<style>
.mars-pannel-item-label {
  width: 97px;
}

.ant-slider {
  margin-top: 5px !important;
}
</style>

```

