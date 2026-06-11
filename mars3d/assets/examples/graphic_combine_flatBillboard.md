# FlatBillboard 平面图标

> **分类路径**: 矢量数据 > Primitive大数据对象  
> **Main 路径**: `graphic/combine/flatBillboard`  
> **缩略图**: `graphic-combine-flatBillboard.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 8321 |
| `index.less` | 46 |
| `index.tsx` | 720 |
| `index.vue` | 610 |
| `map.js` | 7063 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 28.18408, lng: 116.160667, alt: 1138597, heading: 1, pitch: -78 },
    globe: {
      baseColor: "#a3b3c2"
    }
  },
  control: {
    infoBox: false
  },
  terrain: false,
  layers: [
    {
      type: "geojson",
      name: "全国省界",
      url: "//data.mars3d.cn/file/geojson/areas/100000_full.json",
      symbol: {
        type: "polylineC",
        styleOptions: {
          width: 2,
          color: "#cccccc",
          opacity: 0.8
        }
      },
      allowDrillPick: true,
      show: true
    }
  ]
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map
  map.basemap = undefined

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    const pickedItem = event.pickedObject?.data
    // let attr = event.graphic.attr
    console.log("单击了合并对象中的单个值为", pickedItem)
  })

  bindLayerPopup() // 在图层上绑定popup,对所有加到这个图层的矢量数据都生效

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

// 加载演示数据
export function addDemoGraphic1() {
  graphicLayer.clear()

  map.setCameraView({ lat: 28.18408, lng: 116.160667, alt: 1138597, heading: 1, pitch: -78 })

  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/apidemo/windpoint.json" })
    .then(function (result) {
      const arr = result.data
      globalMsg("共加载" + arr.length + "个数据")

      const arrData = []
      for (let i = 0, len = arr.length; i < len; i++) {
        const item = arr[i]
        arrData.push({
          position: Cesium.Cartesian3.fromDegrees(item.x, item.y, 1000),
          style: {
            angle: 360 - item.dir, // 方向
            image: getImageBySpeed(item.speed), // 速度 ，使用不同图片
            width: 30, // 单位：像素
            height: 60
          },
          attr: item
        })
      }

      const flatBillboard = new mars3d.graphic.FlatBillboard({
        instances: arrData
      })
      graphicLayer.addGraphic(flatBillboard)
    })
    .catch(function (error) {
      console.log("加载JSON出错", error)
    })
}

// 生成演示数据(测试数据量)
export function addRandomGraphicByCount(count) {
  graphicLayer.clear()
  graphicLayer.enabledEvent = false // 关闭事件，大数据addGraphic时影响加载时间

  const bbox = [116.984788, 31.625909, 117.484068, 32.021504]
  const result = mars3d.PolyUtil.getGridPoints(bbox, count, 1000)
  console.log("生成的测试网格坐标", result)

  const arrData = []
  for (let j = 0; j < result.points.length; ++j) {
    const position = result.points[j]
    const index = j + 1

    const angle = random(0, 360) // 随机方向
    const speed = random(0, 60) // 随机数值

    arrData.push({
      position: position,
      style: {
        angle: angle,
        image: getImageBySpeed(speed),
        width: 30, // 单位：像素
        height: 60
      },
      attr: { index: index }
    })
  }

  const flatBillboard = new mars3d.graphic.FlatBillboard({
    instances: arrData // 也可以后面通过属性传入
  })
  graphicLayer.addGraphic(flatBillboard)

  graphicLayer.enabledEvent = true // 恢复事件
  return result.points.length
}

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min)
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

function getImageBySpeed(speed) {
  let windVaneUrl = "img/windVane/01.svg"
  if (speed >= 0 && speed <= 2) {
    windVaneUrl = "img/windVane/01.svg"
  } else if (speed > 2 && speed <= 4) {
    windVaneUrl = "img/windVane/02.svg"
  } else if (speed > 4 && speed <= 6) {
    windVaneUrl = "img/windVane/03.svg"
  } else if (speed > 6 && speed <= 8) {
    windVaneUrl = "img/windVane/04.svg"
  } else if (speed > 8 && speed <= 10) {
    windVaneUrl = "img/windVane/05.svg"
  } else if (speed > 10 && speed <= 12) {
    windVaneUrl = "img/windVane/06.svg"
  } else if (speed > 12 && speed <= 14) {
    windVaneUrl = "img/windVane/07.svg"
  } else if (speed > 14 && speed <= 16) {
    windVaneUrl = "img/windVane/08.svg"
  } else if (speed > 16 && speed <= 18) {
    windVaneUrl = "img/windVane/09.svg"
  } else if (speed > 18 && speed <= 20) {
    windVaneUrl = "img/windVane/10.svg"
  } else if (speed > 20 && speed <= 22) {
    windVaneUrl = "img/windVane/11.svg"
  } else if (speed > 22 && speed <= 24) {
    windVaneUrl = "img/windVane/12.svg"
  } else if (speed > 24 && speed <= 26) {
    windVaneUrl = "img/windVane/13.svg"
  } else if (speed > 26 && speed <= 28) {
    windVaneUrl = "img/windVane/14.svg"
  } else if (speed > 28 && speed <= 30) {
    windVaneUrl = "img/windVane/15.svg"
  } else if (speed > 30 && speed <= 32) {
    windVaneUrl = "img/windVane/16.svg"
  } else if (speed > 32 && speed <= 34) {
    windVaneUrl = "img/windVane/17.svg"
  } else if (speed > 34 && speed <= 36) {
    windVaneUrl = "img/windVane/18.svg"
  } else if (speed > 36 && speed <= 38) {
    windVaneUrl = "img/windVane/19.svg"
  } else if (speed > 38 && speed <= 40) {
    windVaneUrl = "img/windVane/20.svg"
  } else if (speed > 40 && speed <= 42) {
    windVaneUrl = "img/windVane/21.svg"
  } else if (speed > 42 && speed <= 44) {
    windVaneUrl = "img/windVane/22.svg"
  } else if (speed > 44 && speed <= 46) {
    windVaneUrl = "img/windVane/23.svg"
  } else if (speed > 46 && speed <= 48) {
    windVaneUrl = "img/windVane/24.svg"
  } else if (speed > 48 && speed <= 50) {
    windVaneUrl = "img/windVane/25.svg"
  } else if (speed > 50 && speed <= 52) {
    windVaneUrl = "img/windVane/26.svg"
  } else if (speed > 52 && speed <= 54) {
    windVaneUrl = "img/windVane/27.svg"
  } else if (speed > 54 && speed <= 56) {
    windVaneUrl = "img/windVane/28.svg"
  } else if (speed > 56) {
    windVaneUrl = "img/windVane/29.svg"
  }
  return windVaneUrl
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
    <title>平放的图标 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
      <div>
        图层状态：
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="enabledShowHide" class="styled" type="checkbox" checked />
          <label for="enabledShowHide"> 显示 </label>
        </div>
        <div   class="checkbox checkbox-primary checkbox-inline">
          透明度：
          <input id="opacity" style="width: 80px;"/>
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
        <input id="count" type="number" value="1000" min="1" max="1000000" step="1" class="form-control" style="width: 152px" />条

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
        样例数据：
        <input onclick="addDemoGraphic1()" type="button" class="btn btn-primary" value="东南风场"  />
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
            bindLayerPopup() //map.js中不绑定Popup,可以使用bindLayerPopup2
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
            bindLayerContextMenu2() //map.js中不绑定ContextMenu,可以使用bindLayerContextMenu2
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
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { GraphicLayerState } from "@mars/components/MarsSample/GraphicLayerState"
import { Space } from "antd"
import * as mapWork from "./map.js"

function UIComponent() {
  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <GraphicLayerState defaultCount={10000} enabledDraw={false} />
        <div className="f-pdg-10-t">
          <Space>
            <span className="mars-pannel-item-label">样例数据:</span>
            <MarsButton onClick={() => mapWork.addDemoGraphic1()}>东南风场</MarsButton>
          </Space>
        </div>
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
    <graphic-layer-state :defaultCount="1000" :enabledDraw="false" />

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">样例数据:</span>
        <mars-button @click="addDemoGraphic1">东南风场</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import GraphicLayerState from "@mars/components/mars-sample/graphic-layer-state.vue"
import * as mapWork from "./map.js"

const addDemoGraphic1 = () => {
  mapWork.addDemoGraphic1()
}
</script>

```

