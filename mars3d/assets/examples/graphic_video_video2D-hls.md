# 视频2D投射(HLS协议)

> **分类路径**: 矢量数据 > 视频融合应用  
> **Main 路径**: `graphic/video/video2D-hls`  
> **缩略图**: `graphic-video-video2D-hls.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | hls, mars3d |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 14983 |
| `index.tsx` | 4874 |
| `index.vue` | 5801 |
| `map.js` | 8339 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer

let selectedView
let videoElement

// 事件对象，用于抛出事件给面板
export const eventTarget = new mars3d.BaseClass()

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.844188, lng: 117.205321, alt: 143, heading: 175, pitch: -26 }
  }
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map

  // 添加参考三维模型
  const tiles3dLayer = new mars3d.layer.TilesetLayer({
    name: "合肥国家大学科技园",
    url: "//data.mars3d.cn/3dtiles/qx-hfdxy/tileset.json",
    position: { alt: -24 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024
  })
  map.addLayer(tiles3dLayer)

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 2.在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    selectedView = event.graphic
    console.log("监听layer，单击了矢量对象", event)
  })

  // 可在图层上绑定popup,对所有加到这个图层的矢量数据都生效
  graphicLayer.bindPopup("我是layer上绑定的Popup")

  // 可在图层绑定右键菜单,对所有加到这个图层的矢量数据都生效
  graphicLayer.bindContextMenu([
    {
      text: "删除对象",
      icon: "fa fa-trash-o",
      callback: (e) => {
        const graphic = e.graphic
        if (graphic) {
          graphicLayer.removeGraphic(graphic)
        }
      }
    }
  ])

  createVideoDom()
  addDemoGraphic1()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// let hlsUrl = "http://ivi.bupt.edu.cn/hls/cctv13.m3u8";
// const hlsUrl = "http://playertest.longtailvideo.com/adaptive/bipbop/gear4/prog_index.m3u8"
const hlsUrl = "http://1252093142.vod2.myqcloud.com/4704461fvodcq1252093142/f865d8a05285890787810776469/playlist.f3.m3u8"
function createVideoDom(callback) {
  videoElement = mars3d.DomUtil.create("video", "", document.body)
  videoElement.setAttribute("muted", "muted")
  videoElement.setAttribute("autoplay", "autoplay")
  videoElement.setAttribute("loop", "loop")
  videoElement.setAttribute("crossorigin", "")
  videoElement.setAttribute("controls", "")
  videoElement.style.display = "none"

  if (window.Hls.isSupported()) {
    const hls = new window.Hls()
    hls.loadSource(hlsUrl)
    hls.attachMedia(videoElement)
    hls.on(window.Hls.Events.MANIFEST_PARSED, function () {
      videoElement.play()
      if (callback) {
        callback()
      }
    })
  } else if (videoElement.canPlayType("application/vnd.apple.mpegurl")) {
    videoElement.src = hlsUrl
    videoElement.addEventListener("loadedmetadata", function () {
      videoElement.play()
      if (callback) {
        callback()
      }
    })
  }

  setTimeout(() => {
    try {
      if (videoElement.paused) {
        globalMsg("当前浏览器已限制自动播放，请单击播放按钮")
        videoElement.play()
      }
    } catch (e) {
      // 规避浏览器权限异常
      globalMsg("当前浏览器已限制自动播放，请单击播放按钮")
    }
  }, 3000)
}

export function getGraphic(graphicId) {
  selectedView = graphicLayer.getGraphicById(graphicId)
  return selectedView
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

    const graphic = new mars3d.graphic.Video2D({
      position: position,
      style: {
        container: videoElement,
        angle: 46.3,
        angle2: 15.5,
        heading: 178.5,
        pitch: 8.2,
        distance: 1178,
        showFrustum: true
      },
      attr: { index: index }
    })
    graphicLayer.addGraphic(graphic)
  }

  graphicLayer.enabledEvent = true // 恢复事件
  return result.points.length
}

// 加载已配置好的视频（此参数为界面上“打印参数”按钮获取的）
function addDemoGraphic1() {
  const video2D = new mars3d.graphic.Video2D({
    position: [117.205459, 31.842988, 64.3],
    style: {
      container: videoElement,
      angle: 46.3,
      angle2: 15.5,
      heading: 178.5,
      pitch: 8.2,
      distance: 78,
      showFrustum: true
    }
  })
  graphicLayer.addGraphic(video2D)
}

// 投射视频
export function startDrawGraphic() {
  // 开始绘制
  graphicLayer.startDraw({
    type: "video2D",
    style: {
      container: videoElement,
      angle: 46.3,
      angle2: 15.5,
      heading: 178.5,
      pitch: 8.2,
      distance: 78,
      showFrustum: true
    }
  })
}

// 按当前相机投射视频
export function startDrawGraphic2() {
  // 取屏幕中心点
  const targetPosition = map.getCenter({ format: false })
  if (!targetPosition) {
    return
  }

  const cameraPosition = Cesium.clone(map.camera.position)

  // 构造投射体
  const video2D = new mars3d.graphic.Video2D({
    position: cameraPosition,
    targetPosition: targetPosition,
    style: {
      container: videoElement,
      angle: 46.3,
      angle2: 15.5,
      opacity: 1,
      showFrustum: true
    }
  })
  graphicLayer.addGraphic(video2D)
}

export function playOrpause() {
  selectedView.play = !selectedView.play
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

/**
 * 视频角度
 *
 * @param {number} num 0-360°
 * @returns {void}
 */
export function rotateDeg(num) {
  if (selectedView) {
    selectedView.setStyle({ stRotationDegree: num })
  }
}

// 视角定位
export function locate() {
  if (selectedView) {
    selectedView.setView()
  }
}

// 打印参数
export function printParameters() {
  if (selectedView) {
    const params = selectedView.toJSON()
    console.log(JSON.stringify(params))
  }
}

// 视频位置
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
    <title>视频2D投射(HLS协议) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

    <!-- 面板 -->
    <div id="toolbar" class="infoview">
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
        <input onclick="startDrawGraphic1()" type="button" class="btn btn-primary" value="绘制投射视频" title="在图上绘制新增一个矢量数据" />
        <input onclick="startDrawGraphic2()" type="button" class="btn btn-primary" value="按当前相机投射视频" title="在图上绘制新增一个矢量数据" />
        <div id="enabledEdit" class="checkbox checkbox-primary checkbox-inline">
          <input id="hasEdit" class="styled" type="checkbox" />
          <label for="hasEdit"> 是否编辑 </label>
        </div>
      </div>

      <table class="mars-table">
        <tbody>
          <tr>
            <td>相机位置:</td>
            <td>
              <input id="btnSelCamera" type="button" class="btn btn-info" value="鼠标图上点选(相机位置)" />
            </td>
            <td></td>
          </tr>
          <tr title="内部根据水平张角计算相机fov,存在误差">
            <td>水平张角:</td>
            <td>
              <input id="cameraAngle" />
            </td>
            <td></td>
          </tr>
          <tr title="内部根据水平张角和垂直张角计算相机aspectRatio,存在误差">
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
            <td><input id="btnSelView" type="button" class="btn btn-info" value="图上点选" /></td>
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
                <input type="checkbox" id="chkDebugFrustum" value="this" name="jiaodu" checked />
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

      <input id="btnPlayPause" type="button" class="btn btn-info" value="播放暂停" />
      <input id="btnLocate" type="button" class="btn btn-info" value="返回相机视点" />
      <input id="btnConsoleJson" type="button" class="btn btn-info" value="打印参数" />
    </div>

    <video id="trailer" style="display: none" muted="muted" autoplay="autoplay" loop="loop" crossorigin="" controls="">
      <!-- <source src="//data.mars3d.cn/file/video/lukou.mp4" type="video/mp4"> -->
    </video>

    <script src="/lib/video/hls/hls.js"></script>

    <script src="/js/common.js"></script>
    <script src="/js/graphic_layer_state.js"></script>

    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      const video = {
        ckdFrustum: true,
        cameraAngle: 0,
        cameraAngle2: 0,
        distanceValue: 0,
        heading: 0,
        pitchValue: 0,
        opacity: 1,
        videoRotate: 0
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
            video.cameraAngle = e.value.newValue
            onChangeAngle(e.value.newValue)
          })
        $("#cameraAngle2")
          .slider({ min: 10, max: 30, step: 0.1, value: video.cameraAngle2 })
          .on("change", (e) => {
            if (e?.value) {
              video.cameraAngle2 = e.value.newValue
              onChangeAngle2(e.value.newValue)
            }
          })
        $("#cameraDistance")
          .slider({ min: 1, max: 1000, step: 0.1, value: video.distanceValue })
          .on("change", (e) => {
            if (e?.value) {
              video.distanceValue = e.value.newValue
              onChangeDistance(video.distanceValue)
            }
          })

        $("#cameraHeading")
          .slider({ min: 0, max: 360, step: 0.1, value: video.heading })
          .on("change", (e) => {
            if (e?.value) {
              video.heading = e.value.newValue
              onChangeHeading(e.value.newValue)
            }
          })

        $("#cameraPitch")
          .slider({ min: -180, max: 180, step: 0.1, value: video.pitch })
          .on("change", (e) => {
            if (e?.value) {
              video.pitchValue = e.value.newValue
              onChangePitch(video.pitchValue)
            }
          })

        $("#txtMixNum")
          .slider({ min: 0, max: 1, step: 0.1, value: video.opacity })
          .on("change", (e) => {
            if (e?.value) {
              video.opacity = e.value.newValue
              onChangeOpacity(e.value.newValue)
            }
          })

        $("#rotateDeg")
          .slider({ min: 0, max: 360, step: 1, value: 0 })
          .on("change", (e) => {
            if (e?.value) {
              video.videoRotate = e.value.newValue
              rotateDeg(video.videoRotate)
            }
          })

        $("#chkDebugFrustum").change(function () {
          let val = $(this).is(":checked")
          video.showFrustum = val
          showFrustum(video.showFrustum)
        })

        $("#btnSelCamera").click(function () {
          selCamera()
        })

        $("#btnSelView").click(function () {
          onClickSelView()
        })

        $("#btnLocate").click(function () {
          locate()
        })

        $("#btnConsoleJson").click(function () {
          printParameters()
        })

        $("#btnPlayPause").click(function () {
          playOrpause()
        })
      }

      eventTarget.on("loadVideo", (e) => {
        const data = e.value
        video.ckdFrustum = data.ckdFrustum
        video.cameraAngle = data.cameraAngle
        video.cameraAngle2 = data.cameraAngle2
        video.distanceValue = data.distanceValue
        video.pitchValue = data.pitchValue
        video.opcity = data.opcity
        video.heading = data.heading
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsDialog, MarsPannel, MarsGui } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useRef, useState } from "react"

function UIComponent() {
  const marsGuiRef = useRef<any>()

  const [selectedGraphic, setSelected] = useState(false)
  const [graphicName, setGraphicName] = useState("")

  const options: GuiItem[] = [
    {
      type: "custom",
      label: "相机位置:",
      element: (
        <MarsButton
          onClick={() => {
            mapWork.selCamera()
          }}
        >
          鼠标图上点选(相机位置)
        </MarsButton>
      )
    },
    {
      type: "slider",
      field: "cameraAngle",
      label: "水平张角:",
      step: 0.1,
      min: 1,
      max: 60,
      value: 46.3,
      change(data) {
        mapWork.onChangeAngle(data)
      }
    },
    {
      type: "slider",
      field: "cameraAngle2",
      label: "垂直张角:",
      step: 0.1,
      min: 10,
      max: 30,
      value: 15.5,
      change(data) {
        mapWork.onChangeAngle2(data)
      }
    },
    {
      type: "slider",
      field: "distanceValue",
      label: "投射距离:",
      step: 0.1,
      min: 1,
      max: 1000,
      value: 78,
      change(data) {
        mapWork.onChangeDistance(data)
      }
    },
    {
      type: "slider",
      field: "heading",
      label: "四周方向:",
      step: 0.1,
      min: 0,
      max: 360,
      value: 178.5,
      extra: (
        <MarsButton
          onClick={() => {
            mapWork.onClickSelView()
          }}
        >
          图上选点
        </MarsButton>
      ),
      change(data) {
        mapWork.onChangeHeading(data)
      }
    },
    {
      type: "slider",
      field: "pitchValue",
      label: "俯仰角度:",
      step: 0.1,
      min: -180,
      max: 180,
      value: 8.2,
      change(data) {
        mapWork.onChangePitch(data)
      }
    },
    {
      type: "switch",
      field: "ckdFrustum",
      label: "视椎框线",
      value: true,
      change(data) {
        mapWork.showFrustum(data)
      }
    },
    {
      type: "slider",
      field: "opcity",
      label: "视频透明度:",
      step: 0.1,
      min: 0,
      max: 1,
      value: 1,
      change(data) {
        mapWork.onChangeOpacity(data)
      }
    },
    {
      type: "slider",
      field: "videoRotate",
      label: "视频角度:",
      step: 1,
      min: 0,
      max: 360,
      value: 1,
      change(data) {
        mapWork.rotateDeg(data)
      }
    },
    {
      type: "custom",
      label: "",
      element: (
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.playOrpause()
            }}
          >
            播放暂停
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.locate()
            }}
          >
            返回相机视点
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.printParameters()
            }}
          >
            打印参数
          </MarsButton>
        </Space>
      )
    }
  ]

  return (
    <>
      <MarsPannel visible={true} right="10" top="10" width="420">
        <GraphicLayerState
          defaultCount={10}
          interaction={false}
          customEditor={"video2D"}
          onStartEditor={(data: any) => {
            const graphic = mapWork.getGraphic(data.graphicId)

            setGraphicName(data.graphicName)
            setSelected(true)

            marsGuiRef.current.updateField("cameraAngle", graphic?.angle)
            marsGuiRef.current.updateField("cameraAngle2", graphic?.angle2)
            marsGuiRef.current.updateField("distanceValue", graphic?.distance)
            marsGuiRef.current.updateField("heading", graphic?.heading)
            marsGuiRef.current.updateField("pitchValue", graphic?.pitch)
            marsGuiRef.current.updateField("ckdFrustum", graphic?.showFrustum)
            marsGuiRef.current.updateField("opcity", graphic?.opacity)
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
        left="10"
        top="10"
        width="420"
      >
        <MarsGui options={options} ref={marsGuiRef}></MarsGui>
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
      drawLabel1="绘制投射视频"
      drawLabel2="按当前相机投射视频"
      :customEditor="'video2D'"
      @onStartEditor="onStartEditor"
      @onStopEditor="onStopEditor"
    />
  </mars-dialog>

  <!-- 左侧面板 -->
  <mars-dialog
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
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">相机位置:</span>
        <mars-button @click="selCamera">鼠标图上点选(相机位置)</mars-button>
      </a-space>
    </div>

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
        <mars-slider @change="onChangeDistance" v-model:value="video.distanceValue" :min="1" :max="1000" :step="0.1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">四周方向:</span>
        <mars-slider @change="onChangeHeading" v-model:value="video.heading" :min="0" :max="360" :step="0.1" />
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
        <a-checkbox @change="showFrustum" v-model:checked="video.ckdFrustum">是否显示</a-checkbox>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">视频透明度:</span>
        <mars-slider @change="onChangeOpacity" v-model:value="video.opcity" :min="0" :max="1" :step="0.1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">视频角度:</span>
        <mars-slider @change="rotateDeg" v-model:value="video.videoRotate" :min="0" :max="360" :step="1" />
      </a-space>
    </div>

    <div class="f-tac">
      <a-space>
        <mars-button @click="playOrpause">播放暂停</mars-button>
        <mars-button @click="locate">返回相机视点</mars-button>
        <mars-button @click="printParameters">打印参数</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref } from "vue"
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import * as mapWork from "./map.js"

interface Video {
  ckdFrustum: boolean // 是否显示视椎线
  cameraAngle: number // 水平角度
  cameraAngle2: number // 垂直角度
  distanceValue: number // 投射距离
  heading: number // 四周距离
  pitchValue: number // 俯仰角度
  opcity: number // 透明度
  videoRotate: number // 视角角度
}

const video = reactive<Video>({
  ckdFrustum: true,
  cameraAngle: 0,
  cameraAngle2: 0,
  distanceValue: 0,
  heading: 0,
  pitchValue: 0,
  opcity: 1,
  videoRotate: 0
})

// 点击表格开始编辑矢量数据的参数
const pannelTitle = ref<string>("")
const selectedGraphic = ref<boolean>(false)

function onStartEditor(data) {
  const graphic = mapWork.getGraphic(data.graphicId)
  pannelTitle.value = data.graphicName

  video.cameraAngle = graphic?.angle
  video.cameraAngle2 = graphic?.angle2
  video.ckdFrustum = graphic?.showFrustum
  video.distanceValue = graphic?.distance
  video.pitchValue = graphic?.pitch
  video.opcity = graphic?.opacity
  video.heading = graphic?.heading

  selectedGraphic.value = true
}
function onStopEditor() {
  selectedGraphic.value = false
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
  mapWork.showFrustum(video.ckdFrustum)
}

// 修改视频透明度
const onChangeOpacity = () => {
  mapWork.onChangeOpacity(video.opcity)
}

// 视频角度
const rotateDeg = () => {
  mapWork.rotateDeg(video.videoRotate)
}

// 定位至视频位置
const locate = () => {
  mapWork.locate()
}
// 打印参数
const printParameters = () => {
  mapWork.printParameters()
}

// 播放暂停
const playOrpause = () => {
  mapWork.playOrpause()
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 160px;
}
:deep(.mars-pannel-item-label) {
  width: 75px;
}
</style>

```

