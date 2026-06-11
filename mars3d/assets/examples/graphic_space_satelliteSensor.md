# SatelliteSensor 卫星视锥体

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/satelliteSensor`  
> **缩略图**: `graphic-space-satelliteSensor.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 16976 |
| `index.less` | 98 |
| `index.tsx` | 6422 |
| `index.vue` | 8264 |
| `map.js` | 7606 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 0.072832, lng: 151.409367, alt: 29330818, heading: 10, pitch: -90 }
  },
  cameraController: {
    maximumZoomDistance: 9000000000,
    constrainedAxis: false // 解除在南北极区域鼠标操作限制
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


  globalNotify("已知问题提示", `(1) SatelliteSensor性能比较差，后期会尝试优化，非投射需求时建议用conicSensor或rectSensor`)

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

let modelGraphic

const reverse = true // z轴方向，true朝向空中，false朝向地心
const converter = Cesium.Transforms.eastNorthUpToFixedFrame
// const converter = Cesium.Transforms.localFrameToFixedFrameGenerator('east', 'south')

// 初始化创建一个卫星视锥体
export function addDemoGraphic1(sensorParams) {
  const position = Cesium.Cartesian3.fromDegrees(sensorParams.model_x, sensorParams.model_y, sensorParams.model_z)
  // 加个模型
  modelGraphic = new mars3d.graphic.ModelEntity({
    name: "卫星模型",
    position: position,
    style: {
      url: "//data.mars3d.cn/gltf/mars/weixin.gltf",
      scale: 1,
      minimumPixelSize: 150,
      heading: sensorParams.headingValue,
      pitch: sensorParams.pitchValue,
      roll: sensorParams.rollValue
    }
  })
  graphicLayer.addGraphic(modelGraphic)

  // 打开3个轴进行显示对比
  modelGraphic.debugAxis = true

  // 视锥体
  const satelliteSensor = new mars3d.graphic.SatelliteSensor({
    position: position,
    style: {
      sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
      angle1: sensorParams.angleValue1,
      angle2: sensorParams.angleValue2,
      heading: sensorParams.headingValue,
      pitch: sensorParams.pitchValue,
      roll: sensorParams.rollValue,
      color: "rgba(0,255,255,0.7)",
      flat: true
    },
    fixedFrameTransform: converter,
    reverse: reverse
  })
  graphicLayer.addGraphic(satelliteSensor)
}

// 生成演示数据(测试数据量)
export function addRandomGraphicByCount(count) {
  graphicLayer.clear()
  graphicLayer.enabledEvent = false // 关闭事件，大数据addGraphic时影响加载时间

  const bbox = [116.984788, 31.625909, 117.484068, 32.021504]
  const result = mars3d.PolyUtil.getGridPoints(bbox, count, 5000)
  console.log("生成的测试网格坐标", result)

  for (let j = 0; j < result.points.length; ++j) {
    const position = result.points[j]
    const index = j + 1

    const graphic = new mars3d.graphic.SatelliteSensor({
      position: position,
      style: {
        sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
        angle1: 10,
        angle2: 20,
        color: "rgba(0,255,255,0.7)"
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
  graphicLayer
    .startDraw({
      type: "satelliteSensor",
      style: {
        sensorType: mars3d.graphic.SatelliteSensor.Type.Rect,
        angle1: 20,
        angle2: 10,
        color: "rgba(0,255,255,0.7)"
      }
    })
    .then((graphic) => {
      graphic.height = 5000
    })
}

let satelliteSensor
export function getGraphic(graphicId) {
  satelliteSensor = graphicLayer.getGraphicById(graphicId)
  return satelliteSensor
}

export function updatePosition(x, y, z) {
  const position = Cesium.Cartesian3.fromDegrees(x, y, z)
  modelGraphic.position = position
  if (satelliteSensor) {
    satelliteSensor.position = position
  }
}

export function locate() {
  map.flyToGraphic(modelGraphic, { radius: modelGraphic.height * 2 })
}

// 方向角改变
export function headingChange(value) {
  modelGraphic.heading = value
  if (satelliteSensor) {
    satelliteSensor.heading = value
  }
}

// 俯仰角
export function pitchChange(value) {
  modelGraphic.pitch = value
  if (satelliteSensor) {
    satelliteSensor.pitch = value
  }
}

// 左右角
export function rollChange(value) {
  modelGraphic.roll = value
  if (satelliteSensor) {
    satelliteSensor.roll = value
  }
}

// 夹角1
export function angle1(value) {
  if (satelliteSensor) {
    satelliteSensor.angle1 = value
  }
}

// 夹角2
export function angle2(value) {
  if (satelliteSensor) {
    satelliteSensor.angle2 = value
  }
}

// 参考轴系显示与隐藏
export function chkShowModelMatrix(val) {
  modelGraphic.debugAxis = val
}

// 视椎体状态
export function sensorShowHide(val) {
  if (satelliteSensor) {
    satelliteSensor.show = val
  }
}
// 是否与地球相交
export function chkUnderground(val) {
  if (satelliteSensor) {
    satelliteSensor.rayEllipsoid = val
  }
}

// 类型选择
export function chkSensorType(value) {
  if (satelliteSensor) {
    if (value === "1") {
      satelliteSensor.sensorType = mars3d.graphic.SatelliteSensor.Type.Conic
    } else {
      satelliteSensor.sensorType = mars3d.graphic.SatelliteSensor.Type.Rect
    }
  }
}

export function lengthChange(value) {
  modelGraphic.debugAxisLength = value * 1000
}

export function updateColor(value) {
  if (satelliteSensor) {
    satelliteSensor.color = value
  }
}

// 获取边界值
export function getRegion() {
  map.graphicLayer.clear()
  if (!satelliteSensor) {
    return
  }

  const coords = satelliteSensor.getAreaCoords() // 导出成像区边界坐标
  if (!coords || coords.length === 0) {
    globalMsg("当前与地球无成像区边")
    return
  }
  // 显示边界点，测试
  map.graphicLayer.clear()

  coords.forEach((position) => {
    const graphic = new mars3d.graphic.PointPrimitive({
      position: position,
      style: {
        color: "#ff0000",
        pixelSize: 8,
        outline: true,
        outlineColor: "#ffffff",
        outlineWidth: 2,
        clampToGround: true
      }
    })
    map.graphicLayer.addGraphic(graphic)
  })
}

export function getCenter() {
  map.graphicLayer.clear()

  if (!satelliteSensor) {
    return
  }

  const groundPosition = satelliteSensor.groundPosition
  if (!groundPosition) {
    globalMsg("当前与地球无交点")
    return
  }

  const graphic = new mars3d.graphic.PointPrimitive({
    position: groundPosition,
    style: {
      color: "#ff0000",
      pixelSize: 8,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2,
      clampToGround: true
    }
  })
  map.graphicLayer.addGraphic(graphic)

  const point = mars3d.LngLatPoint.fromCartesian(groundPosition)
  globalMsg(point.toString())
}

export function clearAll() {
  map.graphicLayer.clear()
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
    <title>SatelliteSensor 卫星视锥体 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

      <div style="width: 100%; margin-top: 30px; text-align: center; font-size: 16px">参数设置</div>
      <input type="button" class="btn btn-primary" value="定位至卫星" onclick="locate()" />

      <a href="editor-es5.html?id=graphic/space/satelliteSensor-multi" target="_blank" class="btn btn-link">双椎体示例</a>
    </div>

    <!-- 参数面板 -->
    <div class="infoview infoview-left">
      <div style="width: 100%; text-align: center; font-size: 16px">参数设置</div>
      <table class="mars-table">
        <tr>
          <td>经度</td>
          <td colspan="2">
            <input id="model_x" type="number" step="0.000001" value="117.169969" />
          </td>
        </tr>
        <tr>
          <td>纬度</td>
          <td colspan="2">
            <input id="model_y" type="number" step="0.000001" value="31.840886" />
          </td>
        </tr>
        <tr>
          <td>高度</td>
          <td colspan="2">
            <input id="model_z" type="number" step="0.1" value="900000"/>
          </td>
        </tr>

        <tr>
          <td class="nametd">轨迹方向</td>
          <td class="tr_content">
            <input id="model_heading" title="方向heading" />
          </td>
          <td>
            <input id="model_heading_2" readonly="readonly" type="number" min="0" max="360" step="1" value="0" title="方向heading" />
          </td>
        </tr>
        <tr>
          <td class="nametd">前后侧摆</td>
          <td>
            <input id="model_pitch" title="前后侧摆pitch" />
          </td>
          <td>
            <input id="model_pitch_2" readonly="readonly" type="number" min="-180" max="180" step="1" value="0" title="前后侧摆pitch" />
          </td>
        </tr>
        <tr>
          <td class="nametd">左右侧摆</td>
          <td>
            <input id="model_roll" title="左右侧摆roll" />
          </td>
          <td>
            <input id="model_roll_2" readonly="readonly" type="number" min="-180" max="180" step="1" value="0" title="左右侧摆roll" />
          </td>
        </tr>

        <tr>
          <td class="nametd">参考系轴</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowModelMatrix" class="styled" type="checkbox" checked />
              <label for="chkShowModelMatrix"> 显示/隐藏 </label>
            </div>
          </td>
          <td><input id="modelMatrixLength" type="number" min="1" max="10000" step="1" value="30" />(轴长度)</td>
        </tr>

        <tr>
          <td class="nametd">视锥体状态</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowCone" class="styled" type="checkbox" checked />
              <label for="chkShowCone"> 显示/隐藏 </label>
            </div>
          </td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline coneEntityAttr">
              <input id="chkUnderground" class="styled" type="checkbox" />
              <label for="chkUnderground"> 求交地球 </label>
            </div>
          </td>
        </tr>
        <tr class="coneEntityAttr">
          <td class="nametd">类型</td>
          <td colspan="2">
            <div class="radio radio-info radio-inline">
              <input type="radio" id="shadingMaterials1" name="shadingMaterials" value="1" />
              <label for="shadingMaterials1">圆锥体</label>
            </div>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="shadingMaterials2" name="shadingMaterials" value="2" checked="checked" />
              <label for="shadingMaterials2">四棱锥体</label>
            </div>
          </td>
        </tr>
        <tr class="coneEntityAttr">
          <td class="nametd">夹角1(半场角)</td>
          <td>
            <input id="model_angle1" />
          </td>
          <td>
            <input id="model_angle1_2" readonly="readonly" type="number" min="0" max="89" step="0.001" value="5" />
          </td>
        </tr>
        <tr id="tr_angle2" class="coneEntityAttr">
          <td class="nametd">夹角2(半场角)</td>
          <td>
            <input id="model_angle2" />
          </td>
          <td>
            <input id="model_angle2_2" readonly="readonly" type="number" min="0" max="89" step="0.001" value="10" />
          </td>
        </tr>

        <tr class="coneEntityAttr">
          <td class="nametd">地面成像区域</td>
          <td colspan="2">
            <button id="btnGetRegion" class="btn btn-primary">获取区域边界值</button>
            <button id="btnGetCenter" class="btn btn-primary">获取中心点坐标</button>
            <button id="btnRemoveAll" class="btn btn-primary">清除</button>
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script src="/js/graphic_layer_state.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式
      let sensorParams = {
        enabledShowHide: true,
        enabledIntersect: false,
        enabledShowMatrix: true,

        model_x: 117.169969, // 经度
        model_y: 31.840886, // 纬度
        model_z: 9980000, // 高度
        matrixLength: 30,
        // 角度
        angleValue1: 5, // 夹角1
        angleValue2: 10, // 夹角2
        headingValue: 0, // 轨迹方向
        pitchValue: 9, //  前后侧摆
        rollValue: 0 // 左右侧摆
      }

      let editorGraphic
      function initUI(options) {
        addDemoGraphic1(sensorParams)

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

        // 参数设置 滑动条需要先设置，后才能取值
        $("#model_heading")
          .slider({ min: 0, max: 360, step: 1, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_heading_2").val(e.value.newValue)
              if (editorGraphic) {
                editorGraphic.heading = e.value.newValue
              }
            }
          })
        $("#model_heading_2").change(function () {
          let value = Number($(this).val())
          $("#model_heading").slider("setValue", value)
          if (editorGraphic) {
            editorGraphic.heading = e.value.newValue
          }
        })

        $("#model_pitch")
          .slider({ min: -180, max: 180, step: 1, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_pitch_2").val(e.value.newValue)
              if (editorGraphic) {
                editorGraphic.pitch = e.value.newValue
              }
            }
          })
        $("#model_pitch_2").change(function () {
          let value = Number($(this).val())
          $("#model_pitch").slider("setValue", value)
          if (editorGraphic) {
            editorGraphic.pitch = e.value.newValue
          }
        })

        $("#model_roll")
          .slider({ min: -180, max: 180, step: 1, value: 0 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_roll_2").val(e.value.newValue)
              if (editorGraphic) {
                editorGraphic.roll = e.value.newValue
              }
            }
          })
        $("#model_roll_2").change(function () {
          let value = Number($(this).val())
          $("#model_roll").slider("setValue", value)
          if (editorGraphic) {
            editorGraphic.roll = value
          }
        })

        $("#model_angle1")
          .slider({ min: 0, max: 89, step: 0.001, value: 5 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_angle1_2").val(e.value.newValue)
              if (editorGraphic) {
                editorGraphic.angle1 = e.value.newValue
              }
            }
          })
        $("#model_angle1_2").change(function () {
          let value = Number($(this).val())
          $("#model_angle1").slider("setValue", value)
          if (editorGraphic) {
            editorGraphic.angle1 = value
          }
        })

        $("#model_angle2")
          .slider({ min: 0, max: 89, step: 0.001, value: 10 })
          .on("change", (e) => {
            if (e && e.value) {
              $("#model_angle2_2").val(e.value.newValue)
              if (editorGraphic) {
                editorGraphic.angle2 = e.value.newValue
              }
            }
          })
        $("#model_angle2_2").change(function () {
          let value = Number($(this).val())
          $("#model_angle2").slider("setValue", value)
          if (editorGraphic) {
            editorGraphic.angle2 = value
          }
        })

        $("#chkShowModelMatrix").change(function () {
          let val = $(this).is(":checked")
          modelGraphic.debugAxis = val
        })
        $("#modelMatrixLength").change(function () {
          let value = Number($(this).val())
          modelGraphic.debugAxisLength = value * 1000
        })

        $("#chkShowCone").change(function () {
          let val = $(this).is(":checked")

          if (val) {
            $(".coneEntityAttr").show()
          } else {
            $(".coneEntityAttr").hide()
          }
        })

        $("#chkUnderground").click(function () {
          let val = $(this).is(":checked")
          if (editorGraphic) {
            editorGraphic.rayEllipsoid = val
          }
        })

        $("#model_x").change(function () {
          updatePoi()
        })

        $("#model_y").change(function () {
          updatePoi()
        })

        $("#model_z").change(function () {
          updatePoi()
        })

        $("input[type=radio][name=shadingMaterials]").change(function () {
          if (this.value === "1") {
            $("#tr_angle2").hide()
            if (editorGraphic) {
              editorGraphic.rayEllipsoid = mars3d.graphic.SatelliteSensor.Type.Conic
            }
          } else {
            $("#tr_angle2").show()
            if (editorGraphic) {
              editorGraphic.rayEllipsoid = mars3d.graphic.SatelliteSensor.Type.Rect
            }
          }
        })

        $("#btnGetRegion").click(function () {
          getRegion()
        })
        $("#btnGetCenter").click(function () {
          getCenter()
        })
        $("#btnRemoveAll").click(function () {
          clearAll()
        })
      }

      function updatePoi() {
        let x = Number($("#model_x").val())
        let y = Number($("#model_y").val())
        let z = Number($("#model_z").val())
        updatePosition(x, y, z)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsGui, MarsPannel, MarsDialog, MarsCheckbox, MarsButton } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useEffect, useState, useRef } from "react"
import "./index.less"

const sensorParams = {
  model_x: 117.169969, // 经度
  model_y: 31.840886, // 纬度
  model_z: 9980000, // 高度
  matrixLength: 30,
  // 角度
  angleValue1: 5, // 夹角1
  angleValue2: 10, // 夹角2
  headingValue: 0, // 轨迹方向
  pitchValue: 9, //  前后侧摆
  rollValue: 0 // 左右侧摆
}

function UIComponent() {
  const guiRef1 = useRef<any>()
  useEffect(() => {
    mapWork.addDemoGraphic1(sensorParams)
  }, [])

  const [selectedGraphic, setSelected] = useState(false)
  const [graphicName, setGraphicName] = useState("")

  const options: GuiItem[] = [
    {
      type: "number",
      field: "lng",
      label: "经度:",
      value: 117.169969,
      change(lng, data) {
        mapWork.updatePosition(lng, data.lat, data.alt)
      }
    },
    {
      type: "number",
      field: "lat",
      label: "纬度:",
      value: 31.840886,
      change(lat, data) {
        mapWork.updatePosition(data.lng, lat, data.alt)
      }
    },
    {
      type: "number",
      field: "alt",
      label: "高度:",
      value: 9980000,
      change(alt, data) {
        mapWork.updatePosition(data.lng, data.lat, alt)
      }
    },
    {
      type: "slider",
      field: "heading",
      label: "轨迹方向:",
      step: 1,
      min: 0,
      max: 360,
      value: 0,
      extra: "当前值{heading}",
      extraWidth: 90,
      change(heading) {
        mapWork.headingChange(heading)
      }
    },
    {
      type: "slider",
      field: "pitch",
      label: "前后侧摆:",
      step: 1,
      min: -180,
      max: 180,
      value: 9,
      extra: "当前值{pitch}",
      extraWidth: 90,
      change(pitch) {
        mapWork.pitchChange(pitch)
      }
    },

    {
      type: "slider",
      field: "roll",
      label: "左右侧摆:",
      step: 1,
      min: -180,
      max: 180,
      value: 0,
      extra: "当前值{roll}",
      extraWidth: 90,
      change(roll) {
        mapWork.rollChange(roll)
      }
    }
  ]

  const options1: GuiItem[] = [
    {
      type: "slider",
      field: "matrixLength",
      label: "轴长度:",
      step: 1,
      min: 1,
      max: 10000,
      value: 30,
      extra: "当前值{matrixLength}",
      extraWidth: 90,
      change(matrixLength) {
        mapWork.lengthChange(matrixLength)
      }
    },

    {
      type: "radio",
      field: "type",
      label: "类型:",
      value: "2",
      options: [
        {
          label: "圆锥体",
          value: "1"
        },
        {
          label: "四棱锥体",
          value: "2"
        }
      ],
      change(sensorType) {
        mapWork.chkSensorType(sensorType)
      }
    },

    {
      type: "slider",
      field: "angle1",
      label: "夹角1:",
      step: 0.001,
      min: 0,
      max: 89,
      value: 5,
      extra: "当前值{angle1}",
      extraWidth: 90,
      change(angle1) {
        mapWork.angle1(angle1)
      }
    },
    {
      type: "slider",
      field: "angle2",
      label: "夹角2:",
      step: 0.001,
      min: 0,
      max: 89,
      value: 10,
      extra: "当前值{angle2}",
      extraWidth: 90,
      show(data) {
        return data.type !== "1"
      },
      change(angle2) {
        mapWork.angle1(angle2)
      }
    },
    {
      type: "custom",
      label: "地面成像区:",
      element: (
        <Space wrap>
          <MarsButton onClick={() => mapWork.getRegion()}>获取区域边界值</MarsButton>
          <MarsButton onClick={() => mapWork.getCenter()}>获取中心点坐标</MarsButton>
          <MarsButton onClick={() => mapWork.clearAll()}>清除</MarsButton>
        </Space>
      )
    }
  ]

  return (
    <>
      <MarsPannel visible={true} right={10} top={10}>
        <GraphicLayerState
          defaultCount={10}
          interaction={false}
          customEditor={"satelliteSensor"}
          onStartEditor={(data: any) => {
            const graphic = mapWork.getGraphic(data.graphicId)

            setGraphicName(data.graphicName)
            setSelected(true)

            guiRef1.current.updateField("angle1", graphic?.angle)
            guiRef1.current.updateField("angle2", graphic?.angle2)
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
        width={420}
        left={10}
        top={10}
      >
        <div className="f-mb">
          <Space>
            <span className="mars-pannel-item-label">视椎体状态:</span>
            <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.sensorShowHide(e.target.checked)}>
              显示/隐藏
            </MarsCheckbox>
            <MarsButton onClick={() => mapWork.locate()}>定位至卫星</MarsButton>

            <MarsButton href="editor-react.html?id=graphic/space/satelliteSensor-multi" target="_blank">
              双锥体示例
            </MarsButton>
          </Space>
        </div>
        <MarsGui options={options} formProps={{ labelCol: { span: 5 } }}></MarsGui>

        <div className="f-mb">
          <span className="mars-pannel-item-label">参考系轴:</span>
          <Space>
            <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.chkShowModelMatrix(e.target.checked)}>
              显示/隐藏
            </MarsCheckbox>
            <MarsCheckbox defaultChecked={false} onChange={(e) => mapWork.chkUnderground(e.target.checked)}>
              求交地球
            </MarsCheckbox>
          </Space>
        </div>
        <MarsGui ref={guiRef1} options={options1} formProps={{ labelCol: { span: 5 } }}></MarsGui>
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
      :defaultCount="5"
      :interaction="false"
      :customEditor="'satelliteSensor'"
      @onStartEditor="onStartEditor"
      @onStopEditor="onStopEditor"
    />
  </mars-dialog>

  <!-- 左侧面板 -->
  <mars-dialog
    left="10"
    top="10"
    :visible="formState.selectedGraphic"
    :title="formState.pannelTitle"
    :closeable="true"
    :beforeClose="
      () => {
        formState.selectedGraphic = false
      }
    "
  >
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">视椎体状态:</span>
        <a-checkbox v-model:checked="formState.enabledShowHide" @change="sensorShowHide">显示/隐藏</a-checkbox>
        <mars-button @click="locate">定位至卫星</mars-button>
        <mars-button href="editor-vue.html?id=graphic/space/satelliteSensor-multi" target="_blank">双锥体示例</mars-button>
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">颜色</span>
        <mars-color-picker @change="onChangeColor" v-model:value="formState.areaColor" />
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">经度:</span>
        <mars-input-number @change="positionChange" v-model:value="formState.model_x" class="inputNum"></mars-input-number>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">经度:</span>
        <mars-input-number @change="positionChange" v-model:value="formState.model_y" class="inputNum"></mars-input-number>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">高度:</span>
        <mars-input-number @change="positionChange" v-model:value="formState.model_z" class="inputNum"></mars-input-number
      ></a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">轨迹方向:</span>
        <mars-slider @change="headingChange" v-model:value="formState.headingValue" :min="0" :max="360" :step="1" />当前值{{ formState.headingValue }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">前后侧摆:</span>
        <mars-slider @change="pitchChange" v-model:value="formState.pitchValue" :min="-180" :max="180" :step="1" />当前值{{ formState.pitchValue }}
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">左右侧摆:</span>
        <mars-slider @change="rollChange" v-model:value="formState.rollValue" :min="-180" :max="180" :step="1" />当前值{{ formState.rollValue }}
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">参考系轴:</span>
        <a-checkbox v-model:checked="formState.enabledShowMatrix" @change="chkShowModelMatrix">显示/隐藏</a-checkbox>
        <a-checkbox v-show="formState.enabledShowHide" v-model:checked="formState.enabledIntersect" @change="chkUnderground">求交地球</a-checkbox>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">轴长度:</span>
        <mars-slider @change="lengthChange" v-model:value="formState.matrixLength" :min="1" :max="10000" :step="1" />当前值{{
          formState.matrixLength
        }}
      </a-space>
    </div>

    <div class="showHide" v-show="formState.enabledShowHide">
      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">类型:</span>
          <a-radio-group v-model:value="sensorType" name="radioGroup" @change="chkSensorType">
            <a-radio value="1">圆锥体</a-radio>
            <a-radio value="2">四棱锥体</a-radio>
          </a-radio-group>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">夹角1:</span>
          <mars-slider @change="angle1" v-model:value="formState.angleValue1" :min="0" :max="89" :step="0.001" />当前值{{ formState.angleValue1 }}
        </a-space>
      </div>

      <div class="f-mb" v-if="sensorType === '2'">
        <a-space>
          <span class="mars-pannel-item-label">夹角2:</span>
          <mars-slider @change="angle2" v-model:value="formState.angleValue2" :min="0" :max="89" :step="0.001" />当前值{{ formState.angleValue2 }}
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">地面成像区:</span>
          <mars-button @click="getRegion">获取区域边界值</mars-button>
          <mars-button @click="getCenter">获取中心点坐标</mars-button>
          <mars-button @click="clear">清除</mars-button>
        </a-space>
      </div>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import { reactive, ref, onMounted } from "vue"
import * as mapWork from "./map.js"

const sensorType = ref<string>("2")

interface SatelliteSensor {
  enabledShowHide: boolean
  enabledIntersect: boolean
  enabledShowMatrix: boolean // 参考轴系

  model_x: number
  model_y: number
  model_z: number
  matrixLength: number
  angleValue1: number // 角度
  angleValue2: number
  headingValue: number // 方向
  pitchValue: number // 仰角s
  rollValue: number // 左右
  areaColor: string // 颜色
  pannelTitle: string
  selectedGraphic: boolean
}

const formState = reactive<SatelliteSensor>({
  enabledShowHide: true,
  enabledIntersect: false,
  enabledShowMatrix: true,

  model_x: 117.169969, // 经度
  model_y: 31.840886, // 纬度
  model_z: 9980000, // 高度
  matrixLength: 30,
  // 角度
  angleValue1: 5, // 夹角1
  angleValue2: 10, // 夹角2
  headingValue: 0, // 轨迹方向
  pitchValue: 9, //  前后侧摆
  rollValue: 0, // 左右侧摆
  areaColor: "rgba(255,0,0,0.5)",
  pannelTitle: "",
  selectedGraphic: false
})

// 点击表格开始编辑矢量数据的参数
function onStartEditor(data) {
  const graphic = mapWork.getGraphic(data.graphicId)
  formState.pannelTitle = data.graphicName

  formState.angleValue1 = graphic?.angle
  formState.angleValue2 = graphic?.angle2

  formState.selectedGraphic = true
}
function onStopEditor() {
  formState.selectedGraphic = false
}

onMounted(() => {
  mapWork.addDemoGraphic1(formState)
})

// 显示/隐藏
const sensorShowHide = () => {
  mapWork.sensorShowHide(formState.enabledShowHide)
}

// 方向角
const headingChange = () => {
  mapWork.headingChange(formState.headingValue)
}

// 俯仰角
const pitchChange = () => {
  mapWork.pitchChange(formState.pitchValue)
}

// 左右角
const rollChange = () => {
  mapWork.rollChange(formState.rollValue)
}
const lengthChange = () => {
  mapWork.lengthChange(formState.matrixLength)
}

// 夹角
const angle1 = () => {
  mapWork.angle1(formState.angleValue1)
}
const angle2 = () => {
  mapWork.angle2(formState.angleValue2)
}
// 定位至模型
const locate = () => {
  mapWork.locate()
}

// 坐标改变
const positionChange = () => {
  mapWork.updatePosition(formState.model_x, formState.model_y, formState.model_z)
}

const clear = () => {
  mapWork.clearAll()
}
const getRegion = () => {
  mapWork.getRegion()
}

const getCenter = () => {
  mapWork.getCenter()
}

// 参考轴系显示与隐藏
const chkShowModelMatrix = () => {
  mapWork.chkShowModelMatrix(formState.enabledShowMatrix)
}

// 是否与地球相交
const chkUnderground = () => {
  mapWork.chkUnderground(formState.enabledIntersect)
}

// 类型选择
const chkSensorType = () => {
  mapWork.chkSensorType(sensorType.value)
}
const onChangeColor = () => {
  mapWork.updateColor(formState.areaColor)
}
</script>
<style scoped lang="less">
.inputNum {
  width: 140px !important;
}
.ant-slider {
  width: 220px;
}
</style>

```

