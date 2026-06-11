# graphic 数据图层

> **分类路径**: 矢量图层 > 基础矢量图层  
> **Main 路径**: `layer-graphic/basis/entity`  
> **缩略图**: `layerg-basis-entity.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `entity.css` | 35 |
| `index.html` | 6998 |
| `index.tsx` | 6008 |
| `index.vue` | 6152 |
| `map.js` | 13980 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量数据图层

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map

  // 1.在map上绑定监听事件
  /* map.on(mars3d.EventType.clickGraphic, function (event) {
    // clickGraphic
    console.log("监听map，单击了矢量对象", event)
  })
  map.on(mars3d.EventType.mouseMove, function (event) {
    // mouseMove
    console.log("监听map，鼠标移动了", event)
  }) */

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 2.在layer上绑定监听事件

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
  addDemoGraphic5(graphicLayer)
  addDemoGraphic6(graphicLayer)
  addDemoGraphic7(graphicLayer)
  addDemoGraphic8(graphicLayer)
  addDemoGraphic9(graphicLayer)
  addDemoGraphic10(graphicLayer)
  addDemoGraphic11(graphicLayer)
  addDemoGraphic12(graphicLayer)
  addDemoGraphic13(graphicLayer)
  addDemoGraphic14(graphicLayer)
  addDemoGraphic15(graphicLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addDemoGraphic1(graphicLayer) {
  const graphic = new mars3d.graphic.LabelEntity({
    position: new mars3d.LngLatPoint(116.1, 31.0, 1000),
    style: {
      text: "火星科技Mars3D平台",
      font_size: 25,
      font_family: "楷体",
      color: "#003da6",
      outline: true,
      outlineColor: "#bfbfbf",
      outlineWidth: 2,
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      visibleDepth: false
    },
    attr: { remark: "示例1" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic2(graphicLayer) {
  const graphic = new mars3d.graphic.PointEntity({
    position: [116.2, 31.0, 1000],
    style: {
      color: "#ff0000",
      pixelSize: 10,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2
    },
    attr: { remark: "示例2" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic3(graphicLayer) {
  const graphic = new mars3d.graphic.BillboardEntity({
    name: "贴地图标",
    position: [116.3, 31.0, 1000],
    style: {
      image: "img/marker/mark-blue.png",
      scale: 1,
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      clampToGround: true
    },
    attr: { remark: "示例3" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic4(graphicLayer) {
  const graphic = new mars3d.graphic.PlaneEntity({
    position: new mars3d.LngLatPoint(116.4, 31.0, 1000),
    style: {
      plane: new Cesium.Plane(Cesium.Cartesian3.UNIT_Z, 0.0),
      dimensions: new Cesium.Cartesian2(4000.0, 4000.0),
      materialType: mars3d.MaterialType.Image2,
      materialOptions: {
        image: "img/textures/poly-rivers.png",
        transparent: true
      }
    },
    attr: { remark: "示例4" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic5(graphicLayer) {
  const graphic = new mars3d.graphic.BoxEntity({
    position: new mars3d.LngLatPoint(116.5, 31.0, 1000),
    style: {
      dimensions: new Cesium.Cartesian3(2000.0, 2000.0, 2000.0),
      fill: true,
      color: "#00ffff",
      opacity: 0.9,
      heading: 45,
      roll: 45,
      pitch: 0
    },
    attr: { remark: "示例5" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic6(graphicLayer) {
  const graphic = new mars3d.graphic.CircleEntity({
    position: [116.1, 30.9, 1000],
    style: {
      radius: 1800.0,
      color: "#00ff00",
      opacity: 0.3,
      outline: true,
      outlineWidth: 3,
      outlineColor: "#ffffff",
      clampToGround: true
    },
    popup: "直接传参的popup",
    attr: { remark: "示例6" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic7(graphicLayer) {
  const graphic = new mars3d.graphic.CylinderEntity({
    position: [116.2, 30.9, 1000],
    style: {
      length: 3000.0,
      topRadius: 0.0,
      bottomRadius: 1300.0,
      color: "#00FFFF",
      opacity: 0.7
    },
    popup: "直接传参的popup",
    attr: { remark: "示例7" }
  })
  graphicLayer.addGraphic(graphic)
}

//
function addDemoGraphic8(graphicLayer) {
  const graphic = new mars3d.graphic.EllipsoidEntity({
    position: new mars3d.LngLatPoint(116.3, 30.9, 1000),
    style: {
      radii: new Cesium.Cartesian3(1500.0, 1500.0, 1500.0),
      color: "rgba(255,0,0,0.5)",
      outline: true,
      outlineColor: "rgba(255,255,255,0.3)"
    },
    attr: { remark: "示例8" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic9(graphicLayer) {
  const graphic = new mars3d.graphic.ModelEntity({
    name: "消防员",
    position: [116.4, 30.9, 1000],
    style: {
      url: "//data.mars3d.cn/gltf/mars/firedrill/xiaofangyuan-run.gltf",
      scale: 16,
      minimumPixelSize: 100
    },
    attr: { remark: "示例9" }
  })
  graphicLayer.addGraphic(graphic)
}

function addDemoGraphic10(graphicLayer) {
  const graphic = new mars3d.graphic.PolylineEntity({
    positions: [
      [116.5, 30.9, 1000],
      [116.52, 30.91, 1000],
      [116.53, 30.89, 1000]
    ],
    style: {
      width: 5,
      color: "#3388ff"
    },
    attr: { remark: "示例10" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
}

function addDemoGraphic11(graphicLayer) {
  const graphic = new mars3d.graphic.PolylineVolumeEntity({
    positions: [
      [116.1, 30.8, 1000],
      [116.12, 30.81, 1000],
      [116.13, 30.79, 1000]
    ],
    style: {
      shape: "pipeline",
      radius: 80,
      color: "#3388ff",
      opacity: 0.9
    },
    attr: { remark: "示例11" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
}

function addDemoGraphic12(graphicLayer) {
  const graphic = new mars3d.graphic.CorridorEntity({
    positions: [
      [116.2, 30.8, 1000],
      [116.22, 30.81, 1000],
      [116.23, 30.79, 1000],
      [116.247328, 30.806077, 610.41]
    ],
    style: {
      width: 500,
      color: "#3388ff"
    },
    attr: { remark: "示例12" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
}

function addDemoGraphic13(graphicLayer) {
  const graphic = new mars3d.graphic.WallEntity({
    positions: [
      [116.3, 30.8, 1000],
      [116.31, 30.81, 1000],
      [116.334639, 30.800735, 721.39],
      [116.32, 30.79, 1000]
    ],
    style: {
      closure: true,
      diffHeight: 500,
      // 动画线材质
      materialType: mars3d.MaterialType.LineFlow,
      materialOptions: {
        image: "img/textures/fence.png",
        color: "#00ff00",
        speed: 10,
        axisY: true
      }
    },
    attr: { remark: "示例13" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
}

function addDemoGraphic14(graphicLayer) {
  const graphic = new mars3d.graphic.RectangleEntity({
    positions: [
      [116.383144, 30.819978, 444.42],
      [116.42216, 30.793431, 1048.07]
    ],
    style: {
      color: "#3388ff",
      opacity: 0.5,
      outline: true,
      outlineWidth: 3,
      outlineColor: "#ffffff"
    },
    attr: { remark: "示例14" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
}

function addDemoGraphic15(graphicLayer) {
  const graphic = new mars3d.graphic.PolygonEntity({
    positions: [
      [116.510278, 30.834372, 567.29],
      [116.530085, 30.809331, 448.31],
      [116.507367, 30.788551, 98.21],
      [116.472468, 30.823091, 677.39]
    ],
    style: {
      materialType: mars3d.MaterialType.Water,
      materialOptions: {
        normalMap: "img/textures/waterNormals.jpg", // 水正常扰动的法线图
        frequency: 8000.0, // 控制波数的数字。
        animationSpeed: 0.02, // 控制水的动画速度的数字。
        amplitude: 5.0, // 控制水波振幅的数字。
        specularIntensity: 0.8, // 控制镜面反射强度的数字。
        baseWaterColor: "#006ab4", // rgba颜色对象基础颜色的水。#00ffff,#00baff,#006ab4
        blendColor: "#006ab4" // 从水中混合到非水域时使用的rgba颜色对象。
      }
    },
    attr: { remark: "示例15" }
  })
  graphicLayer.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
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
      show: function (e) {
        const graphic = e.graphic
        if (!graphic) {
          return false
        }
        return (
          graphic.type === "polyline" ||
          graphic.type === "polylineP" ||
          graphic.type === "curve" ||
          graphic.type === "curveP" ||
          graphic.type === "polylineVolume" ||
          graphic.type === "polylineVolumeP" ||
          graphic.type === "corridor" ||
          graphic.type === "corridorP" ||
          graphic.type === "wall" ||
          graphic.type === "wallP"
        )
      },
      callback: (e) => {
        const graphic = e.graphic
        const strDis = mars3d.MeasureUtil.formatDistance(graphic.distance)
        globalAlert("该对象的长度为:" + strDis)
      }
    },
    {
      text: "计算周长",
      icon: "fa fa-medium",
      show: function (e) {
        const graphic = e.graphic
        if (!graphic) {
          return false
        }
        return (
          graphic.type === "circle" ||
          graphic.type === "circleP" ||
          graphic.type === "rectangle" ||
          graphic.type === "rectangleP" ||
          graphic.type === "polygon" ||
          graphic.type === "polygonP"
        )
      },
      callback: (e) => {
        const graphic = e.graphic
        const strDis = mars3d.MeasureUtil.formatDistance(graphic.distance)
        globalAlert("该对象的周长为:" + strDis)
      }
    },
    {
      text: "计算面积",
      icon: "fa fa-reorder",
      show: function (e) {
        const graphic = e.graphic
        if (!graphic) {
          return false
        }
        return (
          graphic.type === "circle" ||
          graphic.type === "circleP" ||
          graphic.type === "rectangle" ||
          graphic.type === "rectangleP" ||
          ((graphic.type === "polygon" ||
            graphic.type === "polygonP" ||
            graphic.type === "wall" ||
            graphic.type === "scrollWall" ||
            graphic.type === "water") &&
            graphic.positionsShow?.length > 2)
        )
      },
      callback: (e) => {
        const graphic = e.graphic
        const strArea = mars3d.MeasureUtil.formatArea(graphic.area)
        globalAlert("该对象的面积为:" + strArea)
      }
    }
  ])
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
  <title>graphic 数据图层 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <!-- 面板 -->
  <div class="infoview">
    <div>
      图层状态：
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkShow" class="styled" type="checkbox" checked />
        <label for="chkShow"> 显示隐藏 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkPopup" class="styled" type="checkbox" checked />
        <label for="chkPopup"> Popup绑定 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkTooltip" class="styled" type="checkbox" />
        <label for="chkTooltip"> Tooltip绑定 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkContextMenu" class="styled" type="checkbox" checked />
        <label for="chkContextMenu"> 右键菜单绑定 </label>
      </div>
    </div>

    <div>
      <span>点状(单个坐标)：</span>
      <a href="/editor-es5.html?id=graphic/entity/label" target="_blank" class="btn btn-default">文字</a>
      <a href="/editor-es5.html?id=graphic/entity/point" target="_blank" class="btn btn-default">点</a>
      <a href="/editor-es5.html?id=graphic/entity/billboard" target="_blank" class="btn btn-default">图标点</a>
      <a href="/editor-es5.html?id=graphic/entity/plane" target="_blank" class="btn btn-default">平面</a>
      <a href="/editor-es5.html?id=graphic/entity/box" target="_blank" class="btn btn-default">盒子</a>
      <a href="/editor-es5.html?id=graphic/entity/circle" target="_blank" class="btn btn-default">圆</a>
      <a href="/editor-es5.html?id=graphic/entity/cylinder" target="_blank" class="btn btn-default">圆锥</a>
      <a href="/editor-es5.html?id=graphic/entity/ellipsoid" target="_blank" class="btn btn-default">球</a>
      <a href="/editor-es5.html?id=graphic/entity/model" target="_blank" class="btn btn-default">小模型</a>
    </div>
    <div>
      <span>线面状(多个坐标)：</span>
      <a href="/editor-es5.html?id=graphic/entity/polyline" target="_blank" class="btn btn-default">线</a>
      <a href="/editor-es5.html?id=graphic/entity/polylineVolume" target="_blank" class="btn btn-default">管道</a>
      <a href="/editor-es5.html?id=graphic/entity/corridor" target="_blank" class="btn btn-default">走廊</a>
      <a href="/editor-es5.html?id=graphic/entity/wall" target="_blank" class="btn btn-default">墙</a>
      <a href="/editor-es5.html?id=graphic/entity/rectangle" target="_blank" class="btn btn-default">矩形</a>
      <a href="/editor-es5.html?id=graphic/entity/polygon" target="_blank" class="btn btn-default">面</a>
    </div>
  </div>

  <script src="/js/common.js"></script>
  <script src="/js/layer_state.js"></script>

  <script src="./map.js"></script>

  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    function initUI(options) {
      //图层管理的相关处理
      //2.在layer上绑定监听事件
      initLayerManager()
    }

    //在图层级处理一些事物
    function initLayerManager() {
      //可在图层上绑定popup,对所有加到这个图层的矢量数据都生效

      $("#chkPopup").change(function () {
        let val = $(this).is(":checked")

        bindPopup(graphicLayer, val)
      })

      //可在图层上绑定tooltip,对所有加到这个图层的矢量数据都生效
      $("#chkTooltip").change(function () {
        let val = $(this).is(":checked")
        bindTooltip(graphicLayer, val)
      })

      $("#chkContextMenu").change(function () {
        let val = $(this).is(":checked")

        bindRinghtMenu(graphicLayer, val)
      })

      $("#chkHasEdit").change(function () {
        let val = $(this).is(":checked")

        // graphicLayer.hasEdit = val //启用编辑
      })

      //显示隐藏
      $("#chkShow").change(function () {
        let val = $(this).is(":checked")
        isShowLayer(graphicLayer, val)
      })

      $("#btnClear").click(function () {
        // graphicLayer.clear()
      })

      $("#btnExpFile").click(function () {
        // window.layer.msg('该功能在开发完善中……')
        // return
        // if (graphicLayer.length === 0) {
        //   window.layer.msg("当前没有标注任何数据，无需保存！")
        //   return
        // }
        // let geojson = graphicLayer.toGeoJSON()
        // haoutil.file.downloadFile("我的标注.json", JSON.stringify(geojson))
      })

      $("#btnImpFile").click(function () {
        $("#input_draw_file").click()
      })

      function clearSelectFile() {
        if (!window.addEventListener) {
          document.getElementById("input_draw_file").outerHTML += "" //IE
        } else {
          document.getElementById("input_draw_file").value = "" //FF
        }
      }
    }
    //简化geojson的坐标
    function simplifyGeoJSON(geojson) {
      try {
        geojson = turf.simplify(geojson, { tolerance: 0.000001, highQuality: true, mutate: true })
      } catch (e) {
        //
      }
      return geojson
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { LayerState } from "@mars/components/MarsSample/LayerState.jsx"
import { MarsButton, MarsPannel, MarsTable, MarsIcon } from "@mars/components/MarsUI"
import { Row, Col, Space } from "antd"
import { useEffect, useState } from "react"
import "./entity.css"
import * as mapWork from "./map.js"
import { activate, disable } from "@mars/widgets/common/store/widget"

const list = {
  point: [
    { name: "文字", href: "editor-react.html?id=graphic/entity/label" },
    { name: "点", href: "editor-react.html?id=graphic/entity/point" },
    { name: "图标点", href: "editor-react.html?id=graphic/entity/billboard" },
    { name: "平面", href: "editor-react.html?id=graphic/entity/plane" },
    { name: "盒子", href: "editor-react.html?id=graphic/entity/box" },
    { name: "圆", href: "editor-react.html?id=graphic/entity/circle" },
    { name: "圆锥", href: "editor-react.html?id=graphic/entity/cylinder" },
    { name: "球", href: "editor-react.html?id=graphic/entity/ellipsoid" },
    { name: "小模型", href: "editor-react.html?id=graphic/entity/model" }
  ],
  polyline: [
    { name: "线", href: "editor-react.html?id=graphic/entity/polyline" },
    { name: "管道", href: "editor-react.html?id=graphic/entity/polylineVolume" },
    { name: "走廊", href: "editor-react.html?id=graphic/entity/corridor" },
    { name: "墙", href: "editor-react.html?id=graphic/entity/wall" },
    { name: "矩形", href: "editor-react.html?id=graphic/entity/rectangle" },
    { name: "面", href: "editor-react.html?id=graphic/entity/polygon" }
  ]
}

function UIComponent() {
  const [graphics, setGraphics] = useState([]) // 表格数据

  const [row, setRow] = useState([]) // 勾选的row

  // 列表名称
  const graphicColumns = [
    {
      title: "名称",
      dataIndex: "name",
      key: "name",
      align: "center"
    },
    {
      title: "操作",
      dataIndex: "caozuo",
      key: "caozuo",
      width: 60,
      align: "center",
      render: (comp: string, record: any) => {
        return (
          <>
            <Space>
              <MarsIcon icon="editor" color="#f2f2f2" onClick={(e) => startEditGraphic(e, record)} />
              <MarsIcon icon="delete" color="#f2f2f2" onClick={(e) => deleteGraphic(e, record)} />
            </Space>
          </>
        )
      }
    }
  ]

  useEffect(() => {
    const graphicLayer: any = getManagerLayer()
    const data = graphicLayer.graphics
    const result = data.map((item: any, index: number) => ({
      key: item.id,
      name: getGraphicName(item)
    }))

    let selectRow = result.map((item) => item.key)

    graphicLayer.on("addGraphic", function (event) {
      const item = event.graphic
      result.push({
        key: item.id,
        name: getGraphicName(item)
      })
      selectRow = result.map((item) => item.key)
    })

    graphicLayer.on("removeGraphic", function (event) {
      const graphicId = event.graphic.id
      const idx = result.findIndex((item) => item.key === graphicId)
      result.splice(idx, 1)
      setGraphics([...result])
    })

    setGraphics([...result])
    setRow(selectRow)
  }, [])

  let graphicIndex = 0
  function getGraphicName(graphic) {
    if (graphic?.style?.label?.text) {
      return `${graphic.type} - ${graphic.style.label.text}`
    }

    if (graphic.name) {
      return `${graphic.type} - ${graphic.name}`
    }
    if (graphic.attr.remark) {
      return `${graphic.type} - ${graphic.attr.remark}`
    }

    return `${graphic.type} - 未命名${++graphicIndex}`
  }

  // 表格行: 开始编辑graphic
  function startEditGraphic(e, record) {
    e.stopPropagation() // 阻止事件冒泡
    const graphicLayer = getManagerLayer()
    const graphic = graphicLayer.getGraphicById(record.key)
    activate({
      name: "GraphicEditor",
      data: {
        graphic: graphic
      }
    })
  }

  // 表格行: 删除graphic
  const deleteGraphic = (e, record) => {
    e.stopPropagation()

    const graphicLayer = getManagerLayer()
    const graphic = graphicLayer.getGraphicById(record.key)
    disable("GraphicEditor")
    graphic && graphic.remove(true)
  }

  // 点击行触发
  const customRow = (record: any) => {
    return {
      onClick: (e) => {
        e.stopPropagation()
        const graphicLayer = getManagerLayer()
        const graphic = graphicLayer.getGraphicById(record.key)
        graphic.flyTo()
      }
    }
  }

  return (
    <MarsPannel visible={true} right="10" top="10" width="420">
      <LayerState direction="horizontal"></LayerState>
      <Row className="f-mb loft-two">
        <Col span={4}>点状:</Col>
        <Col span={19}>
          <Space {...{ align: "end", direction: "horizontal", wrap: true }}>
            {list.point.map((item) => {
              return (
                <MarsButton key={item.name} href={item.href} target="_blank">
                  {item.name}
                </MarsButton>
              )
            })}
          </Space>
        </Col>
      </Row>

      <Row>
        <Col span={4}>线面状:</Col>
        <Col span={19}>
          <Space {...{ align: "end", direction: "horizontal", wrap: true }}>
            {list.polyline.map((item) => {
              return (
                <MarsButton key={item.name} href={item.href} target="_blank">
                  {item.name}
                </MarsButton>
              )
            })}
          </Space>
        </Col>
      </Row>

      <div className="f-pt">
        {/* @ts-ignore */}
        <MarsTable columns={graphicColumns} size="small" pagination={{ pageSize: 5 }} dataSource={graphics} onRow={(recode) => customRow(recode)} />
      </div>
    </MarsPannel>
  )
}

// 获取map.js中定义的需要管理的图层
function getManagerLayer() {
  return mapWork.graphicLayer
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="450">
    <layer-state />
    <div class="f-mb f-pt">
      <a-row>
        <a-col :span="4">点状:</a-col>
        <a-col :span="19">
          <div class="entity-button-contain" :key="item.name" v-for="item in list.point">
            <mars-button :href="item.href" target="_blank">{{ item.name }}</mars-button>
          </div>
        </a-col>
      </a-row>
    </div>
    <div>
      <a-row>
        <a-col :span="4">线面状:</a-col>
        <a-col :span="19">
          <div class="entity-button-contain" :key="item.name" v-for="item in list.polyline">
            <mars-button :href="item.href" target="_blank">{{ item.name }}</mars-button>
          </div>
        </a-col>
      </a-row>
    </div>


  <div class="f-mb">
    <mars-table
      :pagination="{ pageSize: 5 }"
      :customRow="graphicCustomRowObj"
      :row-selection="graphicRowSelection"
      :dataSource="graphicDataList"
      :columns="graphicColumns"
      size="small"
      bordered
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'caozuo'">
          <a-space>
            <mars-icon icon="editor" color="#f2f2f2" class="icon-vertical-a" @click.stop="startEditGraphic(record)" />
            <mars-icon icon="delete" color="#f2f2f2" class="icon-vertical-a" @click.stop="deleteGraphic(record)" />
          </a-space>
        </template>
        <template v-else>
          {{ record.name }}
        </template>
      </template>
    </mars-table>
  </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import LayerState from "@mars/components/mars-sample/layer-state.vue"
import { ref, onMounted } from "vue"
import * as mapWork from "./map.js"

const list = {
  point: [
    { name: "文字", href: "editor-vue.html?id=graphic/entity/label" },
    { name: "点", href: "editor-vue.html?id=graphic/entity/point" },
    { name: "图标点", href: "editor-vue.html?id=graphic/entity/billboard" },
    { name: "平面", href: "editor-vue.html?id=graphic/entity/plane" },
    { name: "盒子", href: "editor-vue.html?id=graphic/entity/box" },
    { name: "圆", href: "editor-vue.html?id=graphic/entity/circle" },
    { name: "圆锥", href: "editor-vue.html?id=graphic/entity/cylinder" },
    { name: "球", href: "editor-vue.html?id=graphic/entity/ellipsoid" },
    { name: "小模型", href: "editor-vue.html?id=graphic/entity/model" }
  ],
  polyline: [
    { name: "线", href: "editor-vue.html?id=graphic/entity/polyline" },
    { name: "管道", href: "editor-vue.html?id=graphic/entity/polylineVolume" },
    { name: "走廊", href: "editor-vue.html?id=graphic/entity/corridor" },
    { name: "墙", href: "editor-vue.html?id=graphic/entity/wall" },
    { name: "矩形", href: "editor-vue.html?id=graphic/entity/rectangle" },
    { name: "面", href: "editor-vue.html?id=graphic/entity/polygon" }
  ]
}

// 获取map.js中定义的需要管理的图层
function getManagerLayer() {
  return mapWork.graphicLayer
}

// 数据列表
interface GraphicTableItem {
  key: number
  name: string
}
const graphicDataList = ref<GraphicTableItem[]>([])
const rowKeys = ref<number[]>([]) // 勾选的row

// 列表名称
const graphicColumns = [
  {
    title: "名称",
    dataIndex: "name",
    key: "name",
    align: "center"
  },
  {
    title: "操作",
    dataIndex: "caozuo",
    key: "caozuo",
    width: 60,
    align: "center"
  }
]

const graphicRowSelection = {
  hideSelectAll: true,
  hideDefaultSelections: true,
  selectedRowKeys: rowKeys,
  onChange: (selectedRowKeys: number[]) => {
    rowKeys.value = selectedRowKeys // 使得点击之后选项改变
  },
  onSelect: (record: GraphicTableItem, selected: boolean) => {
    const graphicLayer = getManagerLayer()
    const graphic = graphicLayer.getGraphicById(record.key)
    if (graphic) {
      graphic.show = selected
    }
  }
}

onMounted(() => {
  const graphicLayer = getManagerLayer()

  const list = graphicLayer.graphics
  graphicDataList.value = list.map((item: any, index: number) => ({
    key: item.id,
    name: getGraphicName(item)
  }))
  rowKeys.value = graphicDataList.value.map((item) => item.key)

  graphicLayer.on("addGraphic", function (event) {
    const item = event.graphic
    graphicDataList.value.push({
      key: item.id,
      name: getGraphicName(item)
    })
    rowKeys.value = graphicDataList.value.map((item) => item.key)
  })

  graphicLayer.on("removeGraphic", function (event) {
    const graphicId = event.graphic.id
    const idx = graphicDataList.value.findIndex((item) => item.key === graphicId)
    graphicDataList.value.splice(idx, 1)
  })
})

let graphicIndex = 0
function getGraphicName(graphic) {
  if (graphic?.style?.label?.text) {
    return `${graphic.type} - ${graphic.style.label.text}`
  }

  if (graphic.name) {
    return `${graphic.type} - ${graphic.name}`
  }
  if (graphic.attr.remark) {
    return `${graphic.type} - ${graphic.attr.remark}`
  }

  return `${graphic.type} - 未命名${++graphicIndex}`
}

// 表格行: 点击含，飞行定位
const graphicCustomRowObj = (recode: any) => {
  return {
    onClick: () => {
      const graphicLayer = getManagerLayer()
      const graphic = graphicLayer.getGraphicById(recode.key)
      graphic.flyTo()
    }
  }
}

// 表格行: 开始编辑graphic
function startEditGraphic(record: GraphicTableItem) {
  const graphicLayer = getManagerLayer()
  const graphic = graphicLayer.getGraphicById(record.key)
  graphicLayer.startEditing(graphic)
}

// 表格行: 删除graphic
const deleteGraphic = (record: GraphicTableItem) => {
  const graphicLayer = getManagerLayer()
  const graphic = graphicLayer.getGraphicById(record.key)
  graphic && graphic.remove(true)
}

</script>
<style scoped lang="less">
.ant-col-4 {
  max-width: 11.666667%;
}
.entity-button-contain {
  float: left;
  .mars-button {
    margin-right: 8px;
    margin-bottom: 8px;
  }
}
</style>

```

