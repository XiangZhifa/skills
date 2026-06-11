# 图上标绘

> **分类路径**: 矢量数据 > 编辑及控制  
> **Main 路径**: `layer-graphic/draw/draw`  
> **缩略图**: `layerg-draw-draw.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, kmlGeojson, terraformer |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 11875 |
| `index.tsx` | 8453 |
| `index.vue` | 9394 |
| `map.js` | 16725 |

## map.js

```javascript
import * as mars3d from "mars3d"
// import kgUtil from "kml-geojson"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

export const mapOptions = {
  // scene: {
  //   center: { lat: 30.846849, lng: 116.335307, alt: 739, heading: 360, pitch: -45 }
  // },
  control: {
    infoBox: false
  },
  layers: [
    {
      name: "合肥市",
      type: "geojson",
      url: "//data.mars3d.cn/file/geojson/areas/340100_full.json",
      symbol: {
        styleOptions: {
          fill: true,
          randomColor: true, // 随机色
          opacity: 0.3,
          outline: true,
          outlineStyle: {
            color: "#FED976",
            width: 3,
            opacity: 1
          },
          highlight: {
            opacity: 0.9
          }
        }
      },
      popup: "{name}",
      flyTo: true,
      show: true
    }
  ]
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

  graphicLayer = new mars3d.layer.GraphicLayer({
    // isRestorePositions: true,
    hasEdit: true,
    isAutoEditing: true // 绘制完成后是否自动激活编辑
  })
  map.addLayer(graphicLayer)

  // 在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("监听layer，单击了矢量对象", event)
  })

  // 绑定layer标绘相关事件监听(可以自行加相关代码实现业务需求，此处主要做示例)
  graphicLayer.on(mars3d.EventType.drawStart, function (e) {
    console.log("开始绘制", e)
  })
  graphicLayer.on(mars3d.EventType.drawAddPoint, function (e) {
    console.log("绘制过程中增加了点", e)
  })
  graphicLayer.on(mars3d.EventType.drawRemovePoint, function (e) {
    console.log("绘制过程中删除了点", e)
  })
  graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
    console.log("创建完成", e)
  })
  graphicLayer.on(mars3d.EventType.editStart, function (e) {
    console.log("开始编辑", e)
  })
  graphicLayer.on(mars3d.EventType.editMovePoint, function (e) {
    console.log("编辑修改了点", e)
  })
  graphicLayer.on(mars3d.EventType.editAddPoint, function (e) {
    console.log("编辑新增了点", e)
  })
  graphicLayer.on(mars3d.EventType.editRemovePoint, function (e) {
    console.log("编辑删除了点", e)
  })
  graphicLayer.on(mars3d.EventType.editStop, function (e) {
    console.log("停止编辑", e)
  })
  graphicLayer.on(mars3d.EventType.removeGraphic, function (e) {
    console.log("删除了对象", e)
  })

  bindLayerContextMenu() // 在图层绑定右键菜单,对所有加到这个图层的矢量数据都生效

  loadDemoData()

  // 自定义提示
  // mars3d.Lang["_单击开始绘制"][0] = "新的提示内容";
  // mars3d.Lang["_单击增加点右击删除点"][0] = "新的提示内容";
  // mars3d.Lang["_双击完成绘制"][0] = "";
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function drawPoint() {
  // graphicLayer.isContinued = true
  graphicLayer.startDraw({
    type: "point",
    style: {
      pixelSize: 12,
      color: "#3388ff",
      label: {
        // 不需要文字时，去掉label配置即可
        text: "可以同时支持文字",
        font_size: 20,
        color: "#ffffff",
        outline: true,
        outlineColor: "#000000",
        pixelOffsetY: -20
      }
    }
  })
}

export function drawMarker() {
  graphicLayer.startDraw({
    type: "billboard",
    style: {
      image: "img/marker/mark-red.png",
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      label: {
        // 不需要文字时，去掉label配置即可
        text: "可以同时支持文字",
        font_size: 26,
        color: "#ffffff",
        outline: true,
        outlineColor: "#000000",
        pixelOffsetY: -60
      }
    }
  })
}

export function drawLabel() {
  graphicLayer.startDraw({
    type: "label",
    style: {
      text: "火星科技三维地球",
      color: "#0081c2",
      font_size: 50,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2
    }
  })
}

export function startDrawModel() {
  graphicLayer.startDraw({
    type: "model",
    style: {
      scale: 10,
      url: "//data.mars3d.cn/gltf/mars/firedrill/xiaofangche.gltf"
    }
  })
}

export function drawPolyline(clampToGround) {
  // map.highlightEnabled = false
  // map.popup.enabled = false

  graphicLayer.startDraw({
    type: "polyline",
    style: {
      color: clampToGround ? "#ffff00" : "#3388ff",
      width: 3,
      clampToGround: clampToGround
    }
  })
  // .then(() => {
  //   map.highlightEnabled = true
  //   map.popup.enabled = true
  // })
}

export function drawPolygon(clampToGround) {
  graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: clampToGround ? "#ffff00" : "#3388ff",
      opacity: 0.5,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2.0,
      clampToGround: clampToGround
    }
  })
}

export function drawCurve(clampToGround) {
  graphicLayer.startDraw({
    type: "curve",
    style: {
      color: clampToGround ? "#ffff00" : "#3388ff",
      width: 3,
      clampToGround: clampToGround
    }
  })
}

export function drawCorridor(clampToGround) {
  graphicLayer.startDraw({
    type: "corridor",
    style: {
      color: clampToGround ? "#ffff00" : "#3388ff",
      opacity: 0.6,
      width: 500,
      clampToGround: clampToGround
    }
  })
}

export function drawEllipse(clampToGround) {
  graphicLayer.startDraw({
    type: "circle",
    style: {
      color: clampToGround ? "#ffff00" : "#3388ff",
      opacity: 0.6,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2.0,
      clampToGround: clampToGround
    }
  })
}

export function drawRectangle(clampToGround) {
  graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: clampToGround ? "#ffff00" : "#3388ff",
      opacity: 0.6,
      outline: true,
      outlineColor: "#ffffff",
      outlineWidth: 2.0,
      clampToGround: clampToGround
    }
  })
}

export function draPlane() {
  graphicLayer.startDraw({
    type: "plane",
    style: {
      color: "#00ff00",
      opacity: 0.8,
      plane_normal: "x",
      dimensions_x: 1000.0,
      dimensions_y: 1000.0
    }
  })
}

export function draWall(closure) {
  graphicLayer.startDraw({
    type: "wall",
    style: {
      color: "#00ff00",
      opacity: 0.8,
      diffHeight: 400,
      closure: closure // 是否闭合
    }
  })
}

export function drawBox() {
  graphicLayer.startDraw({
    type: "box",
    style: {
      color: "#00ff00",
      opacity: 0.6,
      dimensions_x: 1000.0,
      dimensions_y: 1000.0,
      dimensions_z: 1000.0
    }
  })
}

export function drawCylinder() {
  graphicLayer.startDraw({
    type: "cylinder",
    style: {
      fill: true,
      color: "#00ff00",
      opacity: 0.6,
      length: 1000
    }
  })
}

export function drawEllipsoid() {
  graphicLayer.startDraw({
    type: "ellipsoid",
    style: {
      fill: true,
      color: "#00ff00",
      opacity: 0.6
    }
  })
}

export function drawExtrudedPolygon() {
  graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#00ff00",
      opacity: 0.6,
      diffHeight: 300
    }
  })
}

export function drawExtrudedRectangle() {
  graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#00ff00",
      opacity: 0.6,
      diffHeight: 300
    }
  })
}

export function drawExtrudedCircle() {
  graphicLayer.startDraw({
    type: "circle",
    style: {
      color: "#00ff00",
      opacity: 0.6,
      diffHeight: 300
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
          graphic.type === "polygon" ||
          graphic.type === "polygonP" ||
          graphic.type === "scrollWall" ||
          graphic.type === "water"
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

/**
 * 设置是否仅在模型上标绘
 * @param {Boolean} value 是否仅在模型上标绘
 * @returns {void}
 */
export function updateOnlyPickModelPosition(value) {
  map.onlyPickModelPosition = value
}

/**
 * 打开geojson文件
 *
 * @export
 * @param {FileInfo} file 文件
 * @returns {void} 无
 */
export function openGeoJSON(file) {
  const fileName = file.name
  const fileType = fileName?.substring(fileName.lastIndexOf(".") + 1, fileName.length).toLowerCase()

  if (fileType === "json" || fileType === "geojson") {
    const reader = new FileReader()
    reader.readAsText(file, "UTF-8")
    reader.onloadend = function (e) {
      let geojson = this.result
      geojson = simplifyGeoJSON(geojson) // 简化geojson的点
      graphicLayer.loadGeoJSON(geojson, {
        flyTo: true
      })
    }
  } else if (fileType === "kml") {
    const reader = new FileReader()
    reader.readAsText(file, "UTF-8")
    reader.onloadend = function (e) {
      const strkml = this.result
      kgUtil.toGeoJSON(strkml).then((geojson) => {
        geojson = simplifyGeoJSON(geojson) // 简化geojson的点
        console.log("kml2geojson", geojson)

        graphicLayer.loadGeoJSON(geojson, {
          flyTo: true
        })
      })
    }
  } else if (fileType === "kmz") {
    // 加载input文件控件的二进制流
    kgUtil.toGeoJSON(file).then((geojson) => {
      geojson = simplifyGeoJSON(geojson) // 简化geojson的点
      console.log("kmz2geojson", geojson)

      graphicLayer.loadGeoJSON(geojson, {
        flyTo: true
      })
    })
  } else {
    globalMsg("暂不支持 " + fileType + " 文件类型的数据！")
  }
}

// 简化geojson的坐标
function simplifyGeoJSON(geojson) {
  try {
    geojson = turf.simplify(geojson, { tolerance: 0.000001, highQuality: true, mutate: true })
  } catch (e) {
    //
  }
  return geojson
}

// 点击保存GeoJSON
export function saveGeoJSON() {
  if (graphicLayer.length === 0) {
    globalMsg("当前没有标注任何数据，无需保存！")
    return
  }
  const geojson = graphicLayer.toGeoJSON()
  mars3d.Util.downloadFile("我的标注.json", JSON.stringify(geojson))
}

// 点击保存KML
export function saveKML() {
  if (graphicLayer.length === 0) {
    globalMsg("当前没有标注任何数据，无需保存！")
    return
  }
  let geojsonObject = graphicLayer.toGeoJSON()
  if (geojsonObject == null) {
    return null
  }

  geojsonObject = JSON.parse(JSON.stringify(geojsonObject))

  const kml = kgUtil.toKml(geojsonObject, {
    name: "Mars3D标绘数据",
    documentName: "Mars3D标绘数据文件",
    documentDescription: "标绘数据 by mars3d.cn",
    simplestyle: true
  })

  mars3d.Util.downloadFile("我的标注.kml", kml)
}

// 点击保存WKT
export function saveWKT() {
  if (graphicLayer.length === 0) {
    globalMsg("当前没有标注任何数据，无需保存！")
    return
  }
  let geojsonObject = graphicLayer.toGeoJSON()
  if (geojsonObject == null) {
    return null
  }
  geojsonObject = JSON.parse(JSON.stringify(geojsonObject))

  const arrWKT = []
  let index = 0
  geojsonObject.features.forEach((feature) => {
    const attr = feature.properties
    const style = feature.properties.style

    const wkt = Terraformer.WKT.convert(feature.geometry) // geojson转换WKT格式 ,terraformer库
    arrWKT.push({
      id: ++index,
      name: attr.name || "",
      remark: attr.remark || "",
      style: style,
      wkt: wkt
    })
  })
  mars3d.Util.downloadFile("我的标注wkt.txt", JSON.stringify(arrWKT))
}

// 加载演示数据
function loadDemoData() {
  // if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
  //   // 本地不显示历史数据
  //   return
  // }

  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/geojson/mars3d-draw.json" }).then(function (json) {
    graphicLayer.loadGeoJSON(json, { clear: true, flyTo: true })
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
    <title>图上标绘 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,web-icons,bootstrap,bootstrap-checkbox,layer,toastr,haoutil,terraformer,mars3d,mars3d-widget"
    ></script>

    <!-- KML/KMZ 转 GeoJSON 格式 -->
    <script type="text/javascript" src="/lib/kml/kml-geojson.js"></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .infoview div {
        margin-bottom: 5px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div>
        图层状态：
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkShow" class="styled" type="checkbox" checked />
          <label for="chkShow"> 显示隐藏 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkPopup" class="styled" type="checkbox" />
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

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkHasEdit" class="styled" type="checkbox" checked />
          <label for="chkHasEdit"> 是否编辑 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline" title="屏蔽拾取地形坐标，避免穿透3dtiles模型">
          <input id="chk_onlyPickModelPosition" class="styled" type="checkbox" />
          <label for="chk_onlyPickModelPosition"> 仅在3dtiles上标绘 </label>
        </div>
      </div>

      <div>
        图层管理：
        <input id="btnClear" type="button" class="btn btn-danger" value="清除" />
        <input id="btnImpFile" type="button" class="btn btn-primary" value="打开" />

        <input id="btnExpFile" type="button" class="btn btn-warning" value="保存GeoJSON" title="保存为GeoJSON文件" />
        <input id="btnSaveKML" type="button" class="btn btn-warning" value="另存KML" />
        <input id="btnSaveWKT" type="button" class="btn btn-warning" value="另存WKT" />

        <input id="input_draw_file" type="file" accept=".json,.geojson,.kml,.kmz" style="display: none" />
      </div>

      <div>
        单个点类：
        <input type="button" class="btn btn-primary" value="点" onclick="drawPoint()" />
        <input type="button" class="btn btn-primary" value="图标点" onclick="drawMarker()" />
        <input type="button" class="btn btn-primary" value="文字" onclick="drawLabel()" />
        <input type="button" class="btn btn-primary" value="小模型" onclick="startDrawModel()" />
      </div>

      <div>
        二维空间：
        <input type="button" class="btn btn-primary" value="线" onclick="drawPolyline(false)" />
        <input type="button" class="btn btn-primary" value="曲线" onclick="drawCurve(false)" />
        <input type="button" class="btn btn-primary" value="走廊" onclick="drawCorridor(false)" />
        <input type="button" class="btn btn-primary" value="面" onclick="drawPolygon(false)" />
        <input type="button" class="btn btn-primary" value="圆" onclick="drawEllipse(false)" />
        <input type="button" class="btn btn-primary" value="矩形" onclick="drawRectangle(false)" />
        <input type="button" class="btn btn-primary" value="平面" onclick="draPlane()" />
      </div>

      <div>
        二维贴地：
        <input type="button" class="btn btn-primary" value="线" onclick="drawPolyline(true)" />
        <input type="button" class="btn btn-primary" value="曲线" onclick="drawCurve(true)" />
        <input type="button" class="btn btn-primary" value="走廊" onclick="drawCorridor(true)" />
        <input type="button" class="btn btn-primary" value="面" onclick="drawPolygon(true)" />
        <input type="button" class="btn btn-primary" value="圆" onclick="drawEllipse(true)" />
        <input type="button" class="btn btn-primary" value="矩形" onclick="drawRectangle(true)" />
      </div>

      <div>
        三维空间：
        <input type="button" class="btn btn-primary" value="墙" onclick="draWall(false)" />
        <input type="button" class="btn btn-primary" value="闭合墙" onclick="draWall(true)" />
        <input type="button" class="btn btn-primary" value="面立体" onclick="drawExtrudedPolygon()" />
        <input type="button" class="btn btn-primary" value="矩形立体" onclick="drawExtrudedRectangle()" />
        <input type="button" class="btn btn-primary" value="盒子" onclick="drawBox()" />
        <input type="button" class="btn btn-primary" value="圆柱" onclick="drawExtrudedCircle()" />
        <input type="button" class="btn btn-primary" value="圆锥" onclick="drawCylinder()" />
        <input type="button" class="btn btn-primary" value="球" onclick="drawEllipsoid()" />
      </div>
    </div>

    <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
    <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //图层管理的相关处理

        $("#chk_onlyPickModelPosition").change(function () {
          let val = $(this).is(":checked")

          //控制鼠标只取模型上的点，忽略地形上的点的拾取
          updateOnlyPickModelPosition(val)
        })

        $("#btnSaveKML").click(function () {
          saveKML()
        })

        $("#btnSaveWKT").click(function () {
          saveWKT()
        })

        initLayerManager()
      }

      //在图层级处理一些事物
      function initLayerManager() {
        $("#chkPopup").change(function () {
          let val = $(this).is(":checked")

          if (val) {
            bindLayerPopup()
          } else {
            graphicLayer.unbindPopup()
          }
        })

        //可在图层上绑定tooltip,对所有加到这个图层的矢量数据都生效
        $("#chkTooltip").change(function () {
          let val = $(this).is(":checked")
          if (val) {
            graphicLayer.bindTooltip("我是layer上绑定的Tooltip")
          } else {
            graphicLayer.unbindTooltip()
          }
        })

        //可在图层绑定右键菜单,对所有加到这个图层的矢量数据都生效
        // bindLayerContextMenu(graphicLayer);
        $("#chkContextMenu").change(function () {
          let val = $(this).is(":checked")
          if (val) {
            bindLayerContextMenu()
          } else {
            graphicLayer.unbindContextMenu(true)
          }
        })

        $("#chkHasEdit").change(function () {
          let val = $(this).is(":checked")
          graphicLayer.hasEdit = val //启用编辑
        })

        $("#chkShow").change(function () {
          let val = $(this).is(":checked")

          graphicLayer.show = val //显示隐藏
        })

        $("#btnClear").click(function () {
          graphicLayer.clear()
        })

        $("#btnExpFile").click(function () {
          // window.layer.msg('该功能在开发完善中……')
          // return

          if (graphicLayer.length === 0) {
            window.layer.msg("当前没有标注任何数据，无需保存！")
            return
          }

          let geojson = graphicLayer.toGeoJSON()
          haoutil.file.downloadFile("我的标注.json", JSON.stringify(geojson))
        })

        $("#btnImpFile").click(function () {
          $("#input_draw_file").click()
        })

        $("#input_draw_file").change(function (e) {
          let file = this.files[0]
          openGeoJSON(file)
        })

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

      // 属性面板
      //附加：激活属性编辑widget【非必需，可以注释该方法内部代码】
      let timeTik

      function showEditor(e) {
        const graphic = e.graphic
        clearTimeout(timeTik)

        if (!graphic._conventStyleJson) {
          graphic.options.style = graphic.toJSON().style //因为示例中的样式可能有复杂对象，需要转为单个json简单对象
          graphic._conventStyleJson = true //只处理一次
        }

        let plotAttr = mars3d.widget.getClass("widgets/plotAttr/widget.js")
        if (plotAttr && plotAttr.isActivate) {
          plotAttr.startEditing(graphic, graphic.coordinates)
        } else {
          mars3d.widget.activate({
            map: map,
            uri: "widgets/plotAttr/widget.js",
            name: "属性编辑",
            graphic: graphic,
            lonlats: graphic.coordinates
          })
        }
      }

      function stopEditing() {
        timeTik = setTimeout(function () {
          mars3d.widget.disable("widgets/plotAttr/widget.js")
        }, 200)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsGui } from "@mars/components/MarsUI"
import { Space, Upload } from "antd"
import { useEffect } from "react"
import * as mapWork from "./map.js"
import { LocationTo } from "@mars/components/MarsSample/LocationTo"
import { activate, disable, updateWidget, isActive } from "@mars/widgets/common/store/widget"

interface FileItem {
  uid: string
  name?: string
  status?: string
  response?: string
  url?: string
}

interface FileInfo {
  file: FileItem
  fileList: FileItem[]
}

function UIComponent() {
  useEffect(() => {
    // @ts-ignore
    const mars3d = window.mars3d
    // 矢量数据创建完成
    // mapWork.graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
    //   activate({
    //     name: "GraphicEditor",
    //     data: { graphic: e.graphic }
    //   })
    // })
    // 修改了矢量数据
    mapWork.graphicLayer.on(
      [mars3d.EventType.editStart, mars3d.EventType.editMovePoint, mars3d.EventType.editStyle, mars3d.EventType.editRemovePoint],
      function (e) {
        if (isActive("GraphicEditor")) {
          updateWidget("GraphicEditor", { graphic: e.graphic })
        } else {
          activate({
            name: "GraphicEditor",
            data: { graphic: e.graphic }
          })
        }
      }
    )
    // 停止编辑
    mapWork.graphicLayer.on([mars3d.EventType.editStop, mars3d.EventType.removeGraphic], function (e) {
      setTimeout(() => {
        if (!mapWork.graphicLayer.isEditing) {
          disable("GraphicEditor")
        }
      }, 100)
    })
  }, [])

  return (
    <>
      <MarsPannel visible={true} right="10" top="10" width="345px">
        <MarsGui
          options={[
            {
              type: "checkbox",
              field: "control",
              label: "图层管理",
              value: ["show", "bindmenu", "iseditable"],
              options: [
                {
                  label: "显示隐藏",
                  value: "show"
                },
                {
                  label: "Popup绑定",
                  value: "bindpopup"
                },
                {
                  label: "Tooltip绑定",
                  value: "bindtooltip"
                },
                {
                  label: "右键菜单绑定",
                  value: "bindmenu"
                },
                {
                  label: "是否编辑",
                  value: "iseditable"
                },
                {
                  label: "仅在Tiles上拾取",
                  value: "only3dtiles"
                }
              ],
              change(data) {
                onChangeShow(data.includes("show"))
                onChangePopup(data.includes("bindpopup"))
                onChangeTooltip(data.includes("bindtooltip"))
                onChangeContextMenu(data.includes("bindmenu"))
                onChangeHasEdit(data.includes("iseditable"))
                onChangeOnlyPickModel(data.includes("only3dtiles"))
              }
            },
            {
              type: "custom",
              label: "数据管理",
              element: (
                <Space wrap>
                  <MarsButton onClick={() => mapWork.graphicLayer.clear()}>清除</MarsButton>
                  <Upload
                    multiple={false}
                    name="file"
                    accept="json,geojson,kml,kmz"
                    showUploadList={false}
                    onChange={onClickOpenJson}
                    beforeUpload={() => false}
                  >
                    <MarsButton>打开</MarsButton>
                  </Upload>
                  <MarsButton onClick={() => mapWork.saveGeoJSON()}>保存GeoJSON</MarsButton>
                  <MarsButton onClick={() => mapWork.saveKML()}>另存KML</MarsButton>
                  <MarsButton onClick={() => mapWork.saveWKT()}>另存WKT</MarsButton>
                </Space>
              )
            },
            {
              type: "custom",
              label: "单个点类",
              element: (
                <Space wrap>
                  <MarsButton onClick={() => mapWork.drawPoint()}>点</MarsButton>
                  <MarsButton onClick={() => mapWork.drawLabel()}>文字</MarsButton>
                  <MarsButton onClick={() => mapWork.drawMarker()}>图标点</MarsButton>
                  <MarsButton onClick={() => mapWork.startDrawModel()}>小模型</MarsButton>
                </Space>
              )
            },
            {
              type: "custom",
              label: "二维空间",
              element: (
                <Space wrap>
                  <MarsButton onClick={() => mapWork.drawPolyline(false)}>线</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon(false)}>面</MarsButton>
                  <MarsButton onClick={() => mapWork.drawEllipse(false)}>圆</MarsButton>
                  <MarsButton onClick={() => mapWork.drawRectangle(false)}>矩形</MarsButton>
                  <MarsButton onClick={() => mapWork.draPlane()}>平面</MarsButton>
                  <MarsButton onClick={() => mapWork.drawCurve(false)}>曲线</MarsButton>
                  <MarsButton onClick={() => mapWork.drawCorridor(false)}>走廊</MarsButton>
                </Space>
              )
            },
            {
              type: "custom",
              label: "二维贴地",
              element: (
                <Space wrap>
                  <MarsButton onClick={() => mapWork.drawPolyline(true)}>线</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon(true)}>面</MarsButton>
                  <MarsButton onClick={() => mapWork.drawEllipse(true)}>圆</MarsButton>
                  <MarsButton onClick={() => mapWork.drawCurve(true)}>曲线</MarsButton>
                  <MarsButton onClick={() => mapWork.drawCorridor(true)}>走廊</MarsButton>
                  <MarsButton onClick={() => mapWork.drawRectangle(true)}>矩形</MarsButton>
                </Space>
              )
            },
            {
              type: "custom",
              label: "三维空间",
              element: (
                <Space wrap>
                  <MarsButton onClick={() => mapWork.drawEllipsoid()}>球</MarsButton>
                  <MarsButton onClick={() => mapWork.draWall(false)}>墙</MarsButton>
                  <MarsButton onClick={() => mapWork.drawBox()}>盒子</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedCircle()}>圆柱</MarsButton>
                  <MarsButton onClick={() => mapWork.drawCylinder()}>圆锥</MarsButton>
                  <MarsButton onClick={() => mapWork.draWall(true)}>闭合墙</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon()}>面立体</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedRectangle()}>矩形立体</MarsButton>
                </Space>
              )
            }
          ]}
        ></MarsGui>
      </MarsPannel>
      <LocationTo />
    </>
  )
}

// 打开GeoJSON
function onClickOpenJson(info: FileInfo) {
  mapWork.openGeoJSON(info.file)
}

// 显示隐藏
function onChangeShow(enabledShowHide) {
  mapWork.graphicLayer.show = enabledShowHide
}

// 是否绑定Popup
function onChangePopup(enabledPopup: boolean) {
  if (enabledPopup) {
    mapWork.bindLayerPopup()
  } else {
    mapWork.graphicLayer.unbindPopup()
  }
}

// 是否绑定Tooltip
function onChangeTooltip(enabledTooltip: boolean) {
  if (enabledTooltip) {
    mapWork.graphicLayer.bindTooltip("我是layer上绑定的Tooltip")
  } else {
    mapWork.graphicLayer.unbindTooltip()
  }
}

// 是否绑定右键菜单
function onChangeContextMenu(enabledRightMenu: boolean) {
  if (enabledRightMenu) {
    mapWork.bindLayerContextMenu()
  } else {
    mapWork.graphicLayer.unbindContextMenu(true)
  }
}

// 是否可编辑
function onChangeHasEdit(enabledEdit: boolean) {
  mapWork.graphicLayer.hasEdit = enabledEdit
}

// 是否仅在Tiles上拾取
function onChangeOnlyPickModel(onlyPickModelPosition: boolean) {
  mapWork.updateOnlyPickModelPosition(onlyPickModelPosition)
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="345">
    <div>
      <a-row>
        <a-col :span="5">图层管理:</a-col>
        <a-col :span="19">
          <a-space>
            <a-checkbox v-model:checked="enabledShowHide" @change="onChangeShow">显示隐藏</a-checkbox>
            <a-checkbox v-model:checked="enabledPopup" @change="onChangePopup">Popup绑定</a-checkbox>
            <a-checkbox v-model:checked="enabledTooltip" @change="onChangeTooltip">Tooltip绑定</a-checkbox>
            <a-checkbox v-model:checked="enabledRightMenu" @change="onChangeContextMenu">右键菜单绑定</a-checkbox>
            <a-checkbox v-model:checked="enabledEdit" @change="onChangeHasEdit">是否编辑</a-checkbox>
            <a-checkbox v-model:checked="onlyPickModelPosition" @change="onChangeOnlyPickModel">
              <span title="屏蔽拾取地形坐标，避免穿透3dtiles模型">仅在Tiles上拾取</span>
            </a-checkbox>
          </a-space>
        </a-col>
      </a-row>
    </div>
    <div class="f-pt">
      <a-row>
        <a-col :span="5">数据管理:</a-col>
        <a-col :span="19">
          <a-space>
            <mars-button @click="onClickClear">清除</mars-button>
            <a-upload
              :multiple="false"
              name="file"
              accept="json,geojson,kml,kmz"
              :showUploadList="false"
              @change="onClickOpenJson"
              :beforeUpload="() => false"
            >
              <mars-button>打开</mars-button>
            </a-upload>
            <mars-button @click="onClickSaveJson">保存GeoJSON</mars-button>
            <mars-button @click="onClickSaveKml">另存KML</mars-button>
            <mars-button @click="onClickSaveWKT">另存WKT</mars-button>
          </a-space>
        </a-col>
      </a-row>
    </div>
    <div class="f-pt">
      <a-row>
        <a-col :span="5">单个点类:</a-col>
        <a-col :span="19">
          <a-space>
            <mars-button @click="drawPoint">点</mars-button>
            <mars-button @click="drawLabel">文字</mars-button>
            <mars-button @click="drawMarker">图标点</mars-button>
            <mars-button @click="onClickStartDarw">小模型</mars-button>
          </a-space>
        </a-col>
      </a-row>
    </div>
    <div class="f-pt">
      <a-row>
        <a-col :span="5">二维空间:</a-col>
        <a-col :span="19">
          <a-space>
            <mars-button @click="drawPolyline(false)">线</mars-button>
            <mars-button @click="drawPolygon(false)">面</mars-button>
            <mars-button @click="drawEllipse(false)">圆</mars-button>
            <mars-button @click="drawRectangle(false)">矩形</mars-button>
            <mars-button @click="draPlane">平面</mars-button>
            <mars-button @click="drawCurve(false)">曲线</mars-button>
            <mars-button @click="drawCorridor(false)">走廊</mars-button>
          </a-space>
        </a-col>
      </a-row>
    </div>
    <div class="f-pt">
      <a-row>
        <a-col :span="5">二维贴地:</a-col>
        <a-col :span="19">
          <a-space>
            <mars-button @click="drawPolyline(true)">线</mars-button>
            <mars-button @click="drawPolygon(true)">面</mars-button>
            <mars-button @click="drawEllipse(true)">圆</mars-button>
            <mars-button @click="drawCurve(true)">曲线</mars-button>
            <mars-button @click="drawCorridor(true)">走廊</mars-button>
            <mars-button @click="drawRectangle(true)">矩形</mars-button>
          </a-space>
        </a-col>
      </a-row>
    </div>
    <div class="f-pt">
      <a-row>
        <a-col :span="5">三维空间:</a-col>
        <a-col :span="19">
          <a-space>
            <mars-button @click="drawEllipsoid">球</mars-button>
            <mars-button @click="draWall(false)">墙</mars-button>
            <mars-button @click="drawBox">盒子</mars-button>
            <mars-button @click="drawExtrudedCircle">圆柱</mars-button>
            <mars-button @click="drawCylinder">圆锥</mars-button>
            <mars-button @click="draWall(true)">闭合墙</mars-button>
            <mars-button @click="drawExtrudedPolygon">面立体</mars-button>
            <mars-button @click="drawExtrudedRectangle">矩形立体</mars-button>
          </a-space>
        </a-col>
      </a-row>
    </div>
  </mars-dialog>
  <location-to />
</template>

<script lang="ts" setup>
import LocationTo from "@mars/components/mars-sample/location-to.vue"
import { ref, markRaw, onMounted } from "vue"
import { useWidget } from "@mars/widgets/common/store/widget"
import * as mapWork from "./map.js"

interface FileItem {
  uid: string
  name?: string
  status?: string
  response?: string
  url?: string
}

interface FileInfo {
  file: FileItem
  fileList: FileItem[]
}

// 显示隐藏
const enabledShowHide = ref(true)
const onChangeShow = () => {
  mapWork.graphicLayer.show = enabledShowHide.value
}

// 是否绑定Popup
const enabledPopup = ref(false)
const onChangePopup = () => {
  if (enabledPopup.value) {
    mapWork.bindLayerPopup()
  } else {
    mapWork.graphicLayer.unbindPopup()
  }
}

// 是否绑定Tooltip
const enabledTooltip = ref(false)
const onChangeTooltip = () => {
  if (enabledTooltip.value) {
    mapWork.graphicLayer.bindTooltip("我是layer上绑定的Tooltip")
  } else {
    mapWork.graphicLayer.unbindTooltip()
  }
}

// 是否绑定右键菜单
const enabledRightMenu = ref(true)
const onChangeContextMenu = () => {
  if (enabledRightMenu.value) {
    mapWork.bindLayerContextMenu()
  } else {
    mapWork.graphicLayer.unbindContextMenu(true)
  }
}

// 是否可编辑
const enabledEdit = ref(true)
const onChangeHasEdit = () => {
  mapWork.graphicLayer.hasEdit = enabledEdit.value
}

// 是否仅在3dtiles上标绘
const onlyPickModelPosition = ref(false)
const onChangeOnlyPickModel = () => {
  mapWork.updateOnlyPickModelPosition(onlyPickModelPosition.value)
}

// 点击清除按钮
const onClickClear = () => {
  mapWork.graphicLayer.clear()
}

// 点击保存GeoJSON
const onClickSaveJson = () => {
  mapWork.saveGeoJSON()
}

// 打开GeoJSON
const onClickOpenJson = (info: FileInfo) => {
  mapWork.openGeoJSON(info.file)
}

// 点击保存KML
const onClickSaveKml = () => {
  mapWork.saveKML()
}

// 点击保存WKT
const onClickSaveWKT = () => {
  mapWork.saveWKT()
}

function drawPoint() {
  mapWork.drawPoint()
}

function drawMarker() {
  mapWork.drawMarker()
}

function drawLabel() {
  mapWork.drawLabel()
}

function onClickStartDarw() {
  mapWork.startDrawModel()
}

function drawPolyline(clampToGround: boolean) {
  mapWork.drawPolyline(clampToGround)
}

function drawPolygon(clampToGround: boolean) {
  mapWork.drawPolygon(clampToGround)
}

function drawCurve(clampToGround: boolean) {
  mapWork.drawCurve(clampToGround)
}

function drawCorridor(clampToGround: boolean) {
  mapWork.drawCorridor(clampToGround)
}

function drawEllipse(clampToGround: boolean) {
  mapWork.drawEllipse(clampToGround)
}

function drawRectangle(clampToGround: boolean) {
  mapWork.drawRectangle(clampToGround)
}

function draPlane() {
  mapWork.draPlane()
}

function draWall(closure: boolean) {
  mapWork.draWall(closure)
}

function drawBox() {
  mapWork.drawBox()
}

function drawCylinder() {
  mapWork.drawCylinder()
}

function drawEllipsoid() {
  mapWork.drawEllipsoid()
}

function drawExtrudedPolygon() {
  mapWork.drawExtrudedPolygon()
}

function drawExtrudedRectangle() {
  mapWork.drawExtrudedRectangle()
}

function drawExtrudedCircle() {
  mapWork.drawExtrudedCircle()
}

// 数据编辑属性面板 相关处理
const { activate, disable, isActivate, updateWidget } = useWidget()
onMounted(() => {
  const mars3d = window.mapWork.mars3d
  // 矢量数据创建完成
  mapWork.graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
    if (enabledEdit.value) {
      showEditor(e)
    }
  })
  // 修改了矢量数据
  mapWork.graphicLayer.on(
    [mars3d.EventType.editStart, mars3d.EventType.editMovePoint, mars3d.EventType.editStyle, mars3d.EventType.editRemovePoint],
    function (e) {
      showEditor(e)
    }
  )
  // 停止编辑
  mapWork.graphicLayer.on([mars3d.EventType.editStop, mars3d.EventType.removeGraphic], function (e) {
    setTimeout(() => {
      if (!mapWork.graphicLayer.isEditing) {
        disable("graphic-editor")
      }
    }, 100)
  })
})

const showEditor = (e: any) => {
  const graphic = e.graphic
  if (!graphic._conventStyleJson) {
    graphic.options.style = graphic.toJSON().style // 因为示例中的样式可能有复杂对象，需要转为单个json简单对象
    graphic._conventStyleJson = true // 只处理一次
  }

  if (!isActivate("graphic-editor")) {
    activate({
      name: "graphic-editor",
      data: {
        graphic: markRaw(graphic)
      }
    })
  } else {
    updateWidget("graphic-editor", {
      data: {
        graphic: markRaw(graphic)
      }
    })
  }
}
</script>
<style scoped lang="less">
:deep(.ant-space) {
  flex-wrap: wrap;
}
</style>

```

