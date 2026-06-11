# 动画脚本演示

> **分类路径**: 可视化 > 虚拟仿真  
> **Main 路径**: `graphic/apply/steps`  
> **缩略图**: `graphic-apply-steps.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | /temp/css/divGraphic.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 16391 |
| `index.less` | 218 |
| `index.tsx` | 9171 |
| `index.vue` | 7128 |
| `m35_dhjb.js` | 25055 |
| `map.js` | 16901 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 属性参数，将覆盖config.json中的对应配置
export const mapOptions = {
  scene: {
    center: { lat: 36.045934, lng: 113.942816, alt: 1663, heading: 2, pitch: -25 }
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
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

let pointLayer
let textLayer
let polyLineLayer
let lineGraphic
let polyline1
let polyline2
let contourLine

// 山顶点
export function workPoint1Sdd() {
  clearPoint()
  clearLine()
  map.centerAt({ y: 36.061395, x: 113.94298, alt: 1903, heading: 0, pitch: -57.5 })
  const arrPoint = [
    [113.944168, 36.071057, 536.1],
    [113.939593, 36.072087, 510.42],
    [113.942957, 36.067383, 462.29],
    [113.949512, 36.07117, 460.67]
  ]

  pointLayer = createArrPoint(arrPoint) // 添加点
  textLayer = createArrText(arrPoint, "山顶点") // 添加注记
}

// 特征点：鞍部点
export function workPoint2Abd() {
  clearPoint()
  clearLine()
  // 视角定位
  map.centerAt(
    {
      y: 36.06062,
      x: 113.942836,
      z: 1351,
      heading: 0,
      pitch: -43.5
    },
    {
      complete: () => {
        startRotatePoint()
        setTimeout(() => {
          stopRotatePoint()
        }, 6000)
      }
    }
  )

  const arrPoint = [
    [113.943496, 36.068508, 449.63],
    [113.941962, 36.071444, 481.09],
    [113.948862, 36.071282, 453.99]
  ]
  pointLayer = createArrPoint(arrPoint)
  textLayer = createArrText(arrPoint, "鞍部点") // 添加注记
}

// 特征点：坡度变换点
export function workPoint3Pdbhd() {
  clearPoint()
  clearLine()
  // 视角定位
  map.centerAt({ y: 36.062523, x: 113.946202, z: 1343.59, heading: 353.6, pitch: -42, roll: 0 })

  const arrPoint = [
    [113.945927, 36.069593, 431.33],
    [113.94593, 36.073602, 427.86],
    [113.942159, 36.072318, 443.86],
    [113.940766, 36.0693, 389.26]
  ]
  pointLayer = createArrPoint(arrPoint)
  textLayer = createArrText(arrPoint, "坡度变换点") // 添加注记
}

// 特征点：山脚点
export function workPoint4Sjd() {
  clearPoint()
  clearLine()
  // 视角定位
  map.centerAt({ y: 36.05423, x: 113.945328, z: 1087.7, heading: 352.4, pitch: -25.4, roll: 360 })

  const arrPoint = [
    [113.944745, 36.063709, 350.32],
    [113.950068, 36.066712, 363.01],
    [113.936588, 36.065365, 351.94]
  ]
  pointLayer = createArrPoint(arrPoint)
  textLayer = createArrText(arrPoint, "山脚点") // 添加注记
}

// 特征点：山脚坡度变化点
export function workPoint5Sjpdbhd() {
  clearPoint()
  clearLine()
  // 视角定位
  map.centerAt({ y: 36.055819, x: 113.950153, z: 696.74, heading: 334.4, pitch: -13.2, roll: 359.9 })

  const arrPoint = [
    [113.948382, 36.068049, 414.36],
    [113.938975, 36.06497, 395.87],
    [113.941956, 36.064592, 365.89]
  ]
  pointLayer = createArrPoint(arrPoint)
  textLayer = createArrText(arrPoint, "山脚坡度变换点") // 添加注记
}

// 特征点：倾斜变换点
export function workPoint6Qxbhd() {
  clearPoint()
  clearLine()
  // 视角定位
  map.centerAt(
    { y: 36.064181, x: 113.94491, z: 1139.24, heading: 352.6, pitch: -41.2, roll: 360 },
    {
      complete: function () {
        startRotatePoint()
      }
    }
  )

  const arrPoint = [
    [113.941119, 36.070139, 415.86],
    [113.945836, 36.069939, 453.99],
    [113.942108, 36.072372, 443.98],
    [113.945918, 36.073087, 452.72]
  ]
  pointLayer = createArrPoint(arrPoint)
  textLayer = createArrText(arrPoint, "倾斜变换点") // 添加注记
}

// 特征线：山脊线
export function workLine1Sjx() {
  clearPoint()
  map.centerAt({
    y: 36.05982,
    x: 113.943515,
    z: 1534.08,
    heading: 354.6,
    pitch: -46.1,
    roll: 0
  })

  // 添加线
  const lineArr = [
    {
      point: [
        [113.944168, 36.071057, 536.1],
        [113.943975, 36.070229, 497.2],
        [113.943899, 36.0693, 467.49],
        [113.943496, 36.068508, 449.63]
      ]
    },
    {
      point: [
        [113.944168, 36.071057, 536.1],
        [113.943383, 36.071112, 517.51],
        [113.94277, 36.071261, 495.99],
        [113.941962, 36.071444, 481.09]
      ]
    },
    {
      point: [
        [113.944168, 36.071057, 536.1],
        [113.945999, 36.071174, 506.33],
        [113.946798, 36.071624, 506.06],
        [113.948012, 36.071508, 485.02],
        [113.948862, 36.071282, 453.99]
      ]
    },
    {
      point: [
        [113.939593, 36.072087, 510.42],
        [113.941962, 36.071444, 481.09]
      ]
    },
    {
      point: [
        [113.942957, 36.067383, 462.29],
        [113.943496, 36.068508, 449.63]
      ]
    },
    {
      point: [
        [113.939593, 36.072087, 510.42],
        [113.93902, 36.071731, 506.14],
        [113.938092, 36.071371, 492.84],
        [113.937261, 36.07093, 493.41],
        [113.936637, 36.070518, 477.11]
      ]
    },
    {
      point: [
        [113.944168, 36.071057, 536.1],
        [113.944119, 36.07132, 538.46],
        [113.943971, 36.071771, 534.68],
        [113.944034, 36.072314, 524.35],
        [113.944123, 36.073456, 477.01],
        [113.944412, 36.074636, 432.25]
      ]
    },
    {
      point: [
        [113.939593, 36.072087, 510.42],
        [113.939058, 36.072637, 507.68],
        [113.938715, 36.073519, 506.89],
        [113.937723, 36.07391, 483.06]
      ]
    }
  ]

  polyLineLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(polyLineLayer)

  for (let i = 0; i < lineArr.length; i++) {
    const item = lineArr[i]

    const line = new mars3d.graphic.PolylineEntity({
      positions: item.point,
      style: {
        width: 5,
        clampToGround: true,
        materialType: mars3d.MaterialType.LineFlow,
        materialOptions: {
          color: Cesium.Color.YELLOW,
          speed: 3, // 控制速度
          url: "img/textures/line-color-yellow.png"
        }
      },
      tooltip: "山脊线"
    })
    polyLineLayer.addGraphic(line)
  }

  setTimeout(() => {
    if (polyLineLayer) {
      polyLineLayer.eachGraphic((graphic) => {
        delete graphic.style.material
        graphic.setStyle({
          material: Cesium.Color.YELLOW
        })
      })
    }
  }, 4000)
}

// 特征线：山谷线
export function workLine2Sgx() {
  clearPoint()
  map.centerAt({ y: 36.05648, x: 113.944653, z: 2092, heading: 354.4, pitch: -44.6 })

  // 添加线
  const lineArr = [
    {
      point: [
        [113.941971, 36.073964, 403.46],
        [113.941941, 36.073397, 414.46],
        [113.942012, 36.072802, 427.98],
        [113.94214, 36.072218, 445.57],
        [113.941901, 36.071582, 482.41],
        [113.941634, 36.071088, 468.32],
        [113.941371, 36.070708, 446.86],
        [113.941284, 36.070435, 431.69],
        [113.94103, 36.069954, 408.35],
        [113.941016, 36.06991, 406.56],
        [113.940603, 36.069227, 385.57],
        [113.939335, 36.067923, 367.22]
      ]
    },
    {
      point: [
        [113.946025, 36.074151, 403.28],
        [113.945954, 36.073467, 433.98],
        [113.945871, 36.072436, 484.02],
        [113.94603, 36.07161, 507.66],
        [113.946168, 36.071048, 501.99],
        [113.945904, 36.070101, 468.17],
        [113.945797, 36.069853, 447.03],
        [113.946002, 36.069094, 406.59],
        [113.946279, 36.067475, 378.83]
      ]
    }
  ]

  polyLineLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(polyLineLayer)

  for (let i = 0; i < lineArr.length; i++) {
    const item = lineArr[i]

    const line = new mars3d.graphic.PolylineEntity({
      positions: item.point,
      style: {
        width: 5,
        clampToGround: true,
        materialType: mars3d.MaterialType.LineFlow,
        materialOptions: {
          color: Cesium.Color.AQUA,
          speed: 3, // 控制速度
          url: "img/textures/line-color-yellow.png"
        }
      },
      tooltip: "山谷线"
    })
    polyLineLayer.addGraphic(line)
  }

  setTimeout(() => {
    if (polyLineLayer) {
      polyLineLayer.eachGraphic((graphic) => {
        delete graphic.style.material
        graphic.setStyle({
          material: new Cesium.PolylineDashMaterialProperty({
            color: Cesium.Color.AQUA,
            dashLength: 10.0
          })
        })
      })
    }
  }, 4000)
}

// 特征线：俯瞰
export function workLine3Fk() {
  clearPoint()
  map.centerAt({ y: 36.070613, x: 113.943032, z: 3059, heading: 0.6, pitch: -88.9 })
}

// 绘制过程：计算通过点
export function workDgx1Point() {
  clearPoint()
  map.centerAt({ y: 36.06874, x: 113.948078, z: 811.62, heading: 292.6, pitch: -39.6 })

  const arrPoint = [
    [113.944168, 36.071057, 536.1],
    [113.94405, 36.070572, 519.49],
    [113.943981, 36.070254, 498.84],
    [113.943944, 36.069863, 480.01]
  ]
  pointLayer = createArrPoint(arrPoint)

  const labelText = ["b", "m", "g", "f", "h"]
  pointLayer.eachGraphic((graphic, index) => {
    graphic.setStyle({
      label: {
        text: labelText[index] || "",
        color: "yellow",
        font_size: 30
      }
    })
  })

  lineGraphic = new mars3d.graphic.PolylineEntity({
    positions: [
      [113.944168, 36.071057, 536.1],
      [113.94405, 36.070572, 519.49],
      [113.943981, 36.070254, 498.84],
      [113.943944, 36.069863, 480.01]
    ],
    style: {
      width: 5,
      clampToGround: true,
      materialType: mars3d.MaterialType.LineFlow,
      materialOptions: {
        color: Cesium.Color.MAGENTA,
        speed: 3, // 控制速度
        url: "img/textures/line-color-yellow.png"
      }
    }
  })
  map.graphicLayer.addGraphic(lineGraphic)
}

// 绘制过程：等高线绘制
export function workDgx2Line() {
  clearPoint()
  map.centerAt({ lat: 36.069792, lng: 113.944474, alt: 1708, heading: 357, pitch: -82 })

  const arrPoint = [
    [113.946061, 36.070867, 500.37],
    [113.943193, 36.070854, 499.86],
    [113.943335, 36.072232, 500.31],
    [113.94469, 36.072746, 499.44],
    [113.946753, 36.072311, 499.98],
    [113.945146, 36.071556, 519.6],
    [113.944671, 36.072169, 519.95],
    [113.943607, 36.071978, 519.48],
    [113.94405, 36.070572, 519.49],
    [113.944739, 36.070756, 520.55]
  ]
  pointLayer = createArrPoint(arrPoint)

  polyline1 = new mars3d.graphic.PolylineEntity({
    positions: [
      [113.945146, 36.071556, 519.6],
      [113.945021, 36.071174, 520.26],
      [113.945016, 36.070846, 519.28],
      [113.944739, 36.070756, 520.55],
      [113.944624, 36.070604, 520.01],
      [113.944312, 36.070527, 519.49],
      [113.94405, 36.070572, 519.49],
      [113.943976, 36.070636, 520.27],
      [113.943861, 36.070697, 520.12],
      [113.943354, 36.071204, 520],
      [113.943607, 36.071978, 519.48],
      [113.943847, 36.072224, 520.7],
      [113.943889, 36.072331, 520.5],
      [113.944011, 36.072474, 520.19],
      [113.944671, 36.072169, 519.95],
      [113.94511, 36.071581, 520.05],
      [113.945146, 36.071556, 519.6]
    ],
    style: {
      width: 3,
      color: "#ff0000",
      clampToGround: true,
      closure: true
    }
  })
  map.graphicLayer.addGraphic(polyline1)

  polyline2 = new mars3d.graphic.PolylineEntity({
    positions: [
      [113.946061, 36.070867, 500.37],
      [113.945214, 36.070585, 500.84],
      [113.944658, 36.070309, 500.26],
      [113.943981, 36.070254, 498.84],
      [113.943577, 36.070474, 499.95],
      [113.943193, 36.070854, 499.86],
      [113.942839, 36.071247, 498.53],
      [113.942921, 36.071562, 499.55],
      [113.943109, 36.071823, 500],
      [113.943335, 36.072232, 500.31],
      [113.94356, 36.072587, 501.02],
      [113.943696, 36.072889, 499.57],
      [113.944123, 36.073112, 496.9],
      [113.94469, 36.072746, 499.44],
      [113.944974, 36.072371, 501.42],
      [113.945401, 36.071963, 500.52],
      [113.945867, 36.071986, 500.11],
      [113.946358, 36.071794, 500.05],
      [113.946546, 36.071771, 500.47],
      [113.946515, 36.071902, 500.13],
      [113.94662, 36.072107, 499.93],
      [113.946618, 36.072232, 500.05],
      [113.946753, 36.072311, 499.98],
      [113.947247, 36.072043, 499.98],
      [113.947433, 36.071534, 499.67],
      [113.946848, 36.071405, 500.22],
      [113.946155, 36.070912, 499.86],
      [113.946061, 36.070867, 500.37]
    ],
    style: {
      width: 3,
      color: "#ff0000",
      clampToGround: true,
      closure: true
    }
  })
  map.graphicLayer.addGraphic(polyline2)
}

// 绘制过程：等高线结果
export function workDgx3End() {
  clearPoint()
  map.setCameraView(
    { y: 36.064736, x: 113.935567, z: 1276.68, heading: 52.4, pitch: -44.5, roll: 0, duration: 3 },
    {
      complete() {
        startRotatePoint(new Cesium.Cartesian3.fromDegrees(113.942685, 36.07012, 461.53))
      }
    }
  )

  contourLine = new mars3d.thing.ContourLine({
    positions: [
      [113.941558, 36.078396, 370.6],
      [113.932244, 36.069158, 376.55],
      [113.942587, 36.061319, 320],
      [113.952388, 36.071267, 379.63],
      [113.941558, 36.078396, 370.6]
    ],
    spacing: 20,
    width: 1.5,
    color: Cesium.Color.RED
  })
  map.addThing(contourLine)
}

// 创建点 公共方法
export function createArrPoint(arrPoint) {
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  for (let i = 0; i < arrPoint.length; i++) {
    const item = arrPoint[i]

    const graphic = new mars3d.graphic.PointEntity({
      position: item,
      style: {
        color: "#ffffff",
        opacity: 0.9,
        outline: true,
        outlineColor: "#ff0000",
        outlineWidth: 2,
        visibleDepth: true,
        clampToGround: true,
        pixelSize: 10,
        label: {
          text: item[2] + "",
          font_size: 18,
          font_family: "楷体",
          color: Cesium.Color.AZURE,
          outline: true,
          outlineColor: Cesium.Color.BLACK,
          outlineWidth: 2,
          horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(-10, -10) // 偏移量
        }
      }
    })
    graphicLayer.addGraphic(graphic)
  }
  return graphicLayer
}

// 创建文本指示  公共方法
export function createArrText(arrPoint, name) {
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  for (let i = 0; i < arrPoint.length; i++) {
    const item = arrPoint[i]

    // 文字注记
    const graphic = new mars3d.graphic.DivGraphic({
      position: item,
      style: {
        html: `<div class="marsImgPanel1">
                <div class="title">${name}</div>
            </div >`,
        clampToGround: true,
        horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM
      }
    })
    graphicLayer.addGraphic(graphic)
  }
  return graphicLayer
}

// 绕点飞行
let rotatePoint
export function startRotatePoint(center) {
  if (!rotatePoint) {
    rotatePoint = new mars3d.thing.RotatePoint({
      direction: false, // 方向 true逆时针，false顺时针
      time: 50 // 给定飞行一周所需时间(单位 秒)，控制速度
    })
    map.addThing(rotatePoint)
  }
  // 开启旋转
  rotatePoint.start(center)
}

export function stopRotatePoint() {
  if (rotatePoint) {
    rotatePoint.stop()
  }
}

// 清除页面
export function clear() {
  clearPoint()
  clearLine()
}

export function clearPoint() {
  pointLayer && pointLayer.destroy()
  textLayer && textLayer.destroy()
  pointLayer = null
  textLayer = null
  stopRotatePoint()
}

export function clearLine() {
  polyLineLayer && polyLineLayer.destroy()
  lineGraphic && lineGraphic.remove()
  polyline1 && polyline1.remove()
  polyline2 && polyline2.remove()
  contourLine && map.removeThing(contourLine, true)
  lineGraphic = null
  polyline1 = null
  polyline2 = null
  contourLine = null
  polyLineLayer = null
  stopRotatePoint()
}

// 停止视角定位操作
export function cancelFlight() {
  map.cancelFlight()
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
    <title>动画脚本演示 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,bootstrap,bootstrap-checkbox,font-awesome,web-icons,jstree,layer,haoutil,nprogress,toastr,admui,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <link href="/css/divGraphic.css" rel="stylesheet" />
    <style>
      .viewResult {
        top: 10px;
        left: 10px;
        bottom: auto;
        right:  auto;
        max-width: 420px;
        overflow: auto;
        font-size: 28px;
      }

      .contentUl {
        padding: 0;
        text-align: left;
        font-size: 20px;
        margin-left: 10px;
      }

      .btn i {
        margin-right: 5px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div id="viewReset" class="infoview" style="overflow: auto; top: 10px">
      <div class="btn-group">
        <button id="btn_start" type="button" class="btn btn-primary"><i class="fa fa-play-circle-o"></i>开始</button>
        <button id="btn_pause" type="button" class="btn btn-primary" style="display: none"><i class="fa fa-pause-circle-o"></i>暂停</button>
        <button id="btn_proceed" type="button" class="btn btn-primary" style="display: none"><i class="fa fa-play-circle-o"></i>继续</button>
        <button id="btn_stop" type="button" class="btn btn-primary" style="display: none"><i class="fa fa-stop-circle-o"></i>停止</button>
      </div>

      <ul id="treeOverlays" style="padding: 0"></ul>
      <br />
      总时长: <span id="alltimes">0s</span> &nbsp;&nbsp;
      <br />
      当前:&nbsp;&nbsp;<span id="thisStep">无</span> &nbsp;&nbsp;
      <span id="thistimes"></span>
    </div>

    <script src="/js/common.js"></script>

    <script src="./m35_dhjb.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let isPlay = false
      let isPause = false
      let totalTimes = ""
      let currentWork = ""
      let counter = 0
      let selectedKeys
      let animations = []
      let currentIndex
      let timer
      let interval

      //UI界面相关
      function initUI() {
        initEditorJS(map)

        $("#btn_start").click(function () {
          dataWork.start()
          // play()
        })

        $("#btn_pause").click(function () {
          dataWork.pause()

          pause()
        })

        $("#btn_proceed").click(function () {
          dataWork.proceed()

          $("#btn_start").hide()
          $("#btn_pause").show()
          $("#btn_proceed").hide()
          $("#btn_stop").show()
        })

        $("#btn_stop").click(function () {
          stop()
        })

        let i = 0
        let time = 0
        treeData.forEach((item) => {
          animations = animations.concat(
            item.children.map((it) => {
              time += it.times
              it.index = i
              i++

              return it
            })
          )
        })
        console.log(animations)
        totalTimes = `${Math.floor(time / 60)}分${time % 60}秒`

        map.on(mars3d.EventType.keydown, (event) => {
          switch (event.keyCode) {
            default:
              break
            case "1".charCodeAt(0): //播放、暂停切换
              if (dataWork._isStart) {
                $("#btn_pause").click()
              } else {
                $("#btn_proceed").click()
              }
              break
            case "2".charCodeAt(0): //停止
              $("#btn_stop").click()
              break
            case "3".charCodeAt(0): //绑定和解绑键盘(控制器)控制
              map.keyboardRoam.enabled = !map.keyboardRoam.enabled
              if (map.keyboardRoam.enabled) {
                haoutil.msg("已开启键盘控制")
              } else {
                haoutil.msg("已关闭键盘控制，您可以鼠标进行操作了！")
              }
              break
          }
        })
      }

      const play = () => {
        this.isPlay = true
        this.isPause = false
        start()

        $("#btn_start").hide()
        $("#btn_pause").show()
        $("#btn_proceed").hide()
        $("#btn_stop").show()
      }

      const pause = () => {
        clearTimeout(timer)
        this.currentIndex--
        cancelFlight()
        stopRotatePoint()
        this.isPause = true

        $("#btn_start").hide()
        $("#btn_pause").hide()
        $("#btn_proceed").show()
        $("#btn_stop").show()
      }

      const stop = () => {
        this.isPlay = false
        this.isPause = false
        this.currentIndex = 0
        cancelFlight()
        stopRotatePoint()
        clear()
        clearTimeout(timer)
        clearInterval(interval)
        dataWork.stop()

        $("#btn_start").show()
        $("#btn_pause").hide()
        $("#btn_stop").hide()
        $("#btn_proceed").hide()

        $("#thisStep").html("无")
        $("#thistimes").html("")
        $("#treeOverlays").jstree("deselect_all", true)
      }

      const start = () => {
        if (timer) {
          clearTimeout(timer)
        }
        if (interval) {
          clearInterval(interval)
        }
        if (currentIndex < animations.length) {
          const animate = animations[currentIndex]
          selectedKeys = [animate.key]
          currentWork = `${animate.title}(${animate.times}秒)`
          counter = animate.times
          countOn()
          animate.widget()
          currentIndex++
          timer = setTimeout(() => {
            start()
          }, animate.times * 1000)
        } else {
          stop()
        }
      }

      function countOn() {
        interval = setInterval(() => {
          counter--
          if (counter <= 0) {
            clearInterval(interval)
          }
        }, 1000)
      }

      const treeData = [
        {
          title: "特征点",
          key: "01",
          children: [
            {
              title: "山顶点",
              key: "01-01",
              times: 6,
              widget() {
                workPoint1Sdd()
              }
            },
            {
              title: "鞍部点",
              key: "01-02",
              times: 10,
              widget() {
                workPoint2Abd()
              }
            },
            {
              title: "坡度变换点",
              key: "01-03",
              times: 6,
              widget() {
                workPoint3Pdbhd()
              }
            },
            {
              title: "山脚点",
              key: "01-04",
              times: 6,
              widget() {
                workPoint4Sjd()
              }
            },
            {
              title: "山脚坡度变换点",
              key: "01-05",
              times: 6,
              widget() {
                workPoint5Sjpdbhd()
              }
            },
            {
              title: "倾斜变换点",
              key: "01-06",
              times: 6,
              widget() {
                workPoint6Qxbhd()
              }
            }
          ]
        },
        {
          title: "特征线",
          key: "02",
          children: [
            {
              title: "山脊线",
              key: "02-01",
              times: 6,
              widget() {
                workLine1Sjx()
              }
            },
            {
              title: "山谷线",
              key: "02-02",
              times: 8,
              widget() {
                workLine2Sgx()
              }
            },
            {
              title: "俯瞰",
              key: "02-03",
              times: 5,
              widget() {
                workLine3Fk()
              }
            }
          ]
        },
        {
          title: "绘制过程",
          key: "03",
          children: [
            {
              title: "计算通过点",
              key: "03-01",
              times: 6,
              widget() {
                workDgx1Point()
              }
            },
            {
              title: "等高线绘制",
              key: "03-02",
              times: 6,
              widget() {
                workDgx2Line()
              }
            },
            {
              title: "等高线结果",
              key: "03-03",
              times: 10,
              widget() {
                workDgx3End()
              }
            }
          ]
        }
      ]

      // //数据处理，及自动播放
      let dataWork = {
        alltimes: 0,
        arrNode: [],
        analysisData: function (arr) {
          for (let i = 0; i < arr.length; i++) {
            let item = arr[i]
            // item.state = { disabled: true }; //前端播放时禁用单击

            if (item.widget) {
              item.index = this.arrNode.length //this.getNextId();
              item.id = item.index
              item.times = item.times || 60
              item.text = item.text + "(" + item.times + "秒)"
              item.icon = "fa fa-tag"
              this.arrNode.push(item)
              this.alltimes += item.times
            }

            if (item.children) {
              this.analysisData(item.children)
            }
          }
        },
        steptimes: 0,
        initData: function (data) {
          this.analysisData(data)
          $("#alltimes").html(haoutil.str.formatTime(this.alltimes))

          setInterval(() => {
            if (!this._isStart) {
              return
            }
            this.steptimes++
            $("#thistimes").html(this.steptimes + "秒")
          }, 1000)

          $("#treeOverlays").jstree({
            core: {
              data: data,
              themes: {
                name: "default-dark",
                dots: true,
                icons: true
              }
            }
          })

          $("#treeOverlays").on("changed.jstree", (e, data) => {
            let node = data.node.original
            if (node && node.widget) {
              this.start(node)
            }
          })
        },
        _isStart: false,
        selectdNode: null,
        //开始
        start: function (node) {
          this.stop()

          $("#btn_start").hide()
          $("#btn_pause").show()
          $("#btn_proceed").hide()
          $("#btn_stop").show()

          this._isStart = true
          map.clock.shouldAnimate = true
          dataWork.activateNode(node || this.arrNode[0])
        },
        //暂停
        pause: function () {
          $("#btn_start").hide()
          $("#btn_pause").hide()
          $("#btn_proceed").show()
          $("#btn_stop").show()

          this._isStart = false
          map.cancelFlight()
          JB.stopRotatePoint()

          map.clock.shouldAnimate = false

          if (this.timeIdx && this.timeIdx != -1) {
            clearTimeout(this.timeIdx)
            this.timeIdx = -1
          }
        },
        //   //继续
        proceed: function () {
          $("#btn_start").hide()
          $("#btn_pause").show()
          $("#btn_proceed").hide()
          $("#btn_stop").show()

          map.clock.shouldAnimate = true

          let node = this.selectdNode
          if (node) {
            let that = this

            this.steptimes = 0
            node.widget.disable()
            node.widget.activate()

            this.timeIdx = setTimeout(function () {
              node.widget.disable()
              that.activateNextNode(node.index)
            }, node.times * 1000)
          } else {
            this.start()
          }
          this._isStart = true
        },

        //停止
        stop: function () {
          this.pause()
          $("#btn_start").show()
          $("#btn_pause").hide()
          $("#btn_stop").hide()
          $("#btn_proceed").hide()

          $("#thisStep").html("无")
          $("#thistimes").html("")
          $("#treeOverlays").jstree("deselect_all", true)

          if (this.selectdNode) {
            this.selectdNode.widget.disable()
          }
          dataWork.selectdNode = null
          this._isStart = false

          JB.closePanel()
        },
        activateNode: function (node) {
          this.selectdNode = node
          $("#stopRoate").val("暂停")
          this.steptimes = 0
          $("#thisStep").html(node.text)
          $("#treeOverlays").jstree("deselect_all", true)
          $("#treeOverlays").jstree("select_node", node.id, true)
          node.widget.activate(node)

          // $("#treeOverlays").jstree().close_all(); //收起树

          let that = this
          this.timeIdx = setTimeout(function () {
            node.widget.disable()
            that.activateNextNode(node.index)
          }, node.times * 1000)
        },
        activateNextNode: function (index) {
          index++
          if (index < 0 || index >= this.arrNode.length) {
            this.stop()
            this.selectdNode = null
            return
          }
          let node = this.arrNode[index]
          this.activateNode(node)
        }
      }

      //通用方法 脚本列表
      let JB = {
        showPanel(html) {
          $("#viewResult").remove()
          let innerHTML = `<div id="viewResult" class="infoview viewResult" >
            ${html}
        </div>`
          $("body").append(innerHTML)
        },
        closePanel() {
          $("#viewResult").remove()
        },
        playMP3(src) {
          let mp3 = new Audio(src)
          mp3.play() //播放 mp3这个音频对象
          return mp3
        },
        //绕点飞行
        startRotatePoint(center) {
          if (!this.rotatePoint) {
            this.rotatePoint = new mars3d.thing.RotatePoint({
              direction: false, //方向 true逆时针，false顺时针
              time: 50 //给定飞行一周所需时间(单位 秒)，控制速度
            })
            map.addThing(this.rotatePoint)
          }
          //开启旋转
          this.rotatePoint.start(center)
        },
        stopRotatePoint() {
          if (this.rotatePoint) {
            this.rotatePoint.stop()
          }
        }
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsIcon, MarsPannel, MarsTree } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useMemo, useRef, useState } from "react"
import * as mapWork from "./map.js"
import "./index.less"

let timer: any = null
let interval: any = null
let currentIndex = 0
let animations: any[] = []

let step = 0

function UIComponent() {
  const treeData: any[] = [
    {
      title: "特征点",
      key: "01",
      children: [
        {
          title: "山顶点",
          key: "01-01",
          times: 6,
          index: 0,
          widget() {
            mapWork.workPoint1Sdd()
          }
        },
        {
          title: "鞍部点",
          key: "01-02",
          times: 10,
          index: 1,
          widget() {
            mapWork.workPoint2Abd()
          }
        },
        {
          title: "坡度变换点",
          key: "01-03",
          times: 6,
          index: 2,
          widget() {
            mapWork.workPoint3Pdbhd()
          }
        },
        {
          title: "山脚点",
          key: "01-04",
          times: 6,
          index: 3,
          widget() {
            mapWork.workPoint4Sjd()
          }
        },
        {
          title: "山脚坡度变换点",
          key: "01-05",
          times: 6,
          index: 4,
          widget() {
            mapWork.workPoint5Sjpdbhd()
          }
        },
        {
          title: "倾斜变换点",
          key: "01-06",
          times: 6,
          index: 5,
          widget() {
            mapWork.workPoint6Qxbhd()
          }
        }
      ]
    },
    {
      title: "特征线",
      key: "02",
      children: [
        {
          title: "山脊线",
          key: "02-01",
          times: 6,
          index: 6,
          widget() {
            mapWork.workLine1Sjx()
          }
        },
        {
          title: "山谷线",
          key: "02-02",
          times: 8,
          index: 7,
          widget() {
            mapWork.workLine2Sgx()
          }
        },
        {
          title: "俯瞰",
          key: "02-03",
          times: 5,
          index: 8,
          widget() {
            mapWork.workLine3Fk()
          }
        }
      ]
    },
    {
      title: "绘制过程",
      key: "03",
      children: [
        {
          title: "计算通过点",
          key: "03-01",
          times: 6,
          index: 9,
          widget() {
            mapWork.workDgx1Point()
          }
        },
        {
          title: "等高线绘制",
          key: "03-02",
          times: 10,
          index: 10,
          widget() {
            mapWork.workDgx2Line()
          }
        },
        {
          title: "等高线结果",
          key: "03-03",
          times: 11,
          index: 11,
          widget() {
            mapWork.workDgx3End()
          }
        }
      ]
    }
  ]

  const [selectedKeys, setSelectedKeys] = useState<any[]>([]) // 选中的节点

  const [isPause, setIsPause] = useState(false)
  const [isPlay, setIsPlay] = useState(false)

  const [totalTimes, setTotalTimes] = useState<any>() // 总时间

  const [currentWork, setCurrentWork] = useState<any>()

  const [counter, setCount] = useState<number>(0)
  // const counter = useRef<number>(0)
  // let counter = 0

  const [showComputer, setShowComputer] = useState(false)
  const [contourDraw, setContourDraw] = useState(false)

  useMemo(() => {
    let i = 0
    let time = 0
    treeData.forEach((item) => {
      animations = animations.concat(
        item.children.map((it: any) => {
          time += it.times
          it.index = i
          i++
          return it
        })
      )
    })
    const allTime = `${Math.floor(time / 60)}分${time % 60}秒`
    setTotalTimes(allTime)
  }, [])

  // 开始播放
  const play = () => {
    setIsPlay(true)
    setIsPause(false)
    start()
  }

  const start = () => {
    if (timer) {
      clearTimeout(timer)
    }
    if (interval) {
      clearInterval(interval)
    }
    if (currentIndex < animations.length) {
      const animate = animations[currentIndex]
      setSelectedKeys([animate.key])
      const current = `${animate.title}(${animate.times}秒)`
      setCurrentWork(current)
      step = animate.times
      setCount(step)
      countOn()
      animate.widget()
      currentIndex++
      timer = setTimeout(() => {
        start()
      }, animate.times * 1000)

      if (currentIndex === 10) {
        setShowComputer(true)
        setContourDraw(false)
      } else if (currentIndex === 11) {
        setShowComputer(false)
        setContourDraw(true)
      } else {
        setShowComputer(false)
        setContourDraw(false)
      }
    } else {
      stop()
    }
  }

  //   暂停
  const pause = () => {
    clearTimeout(timer)
    currentIndex--
    mapWork.cancelFlight()
    mapWork.stopRotatePoint()
    setIsPause(true)
  }

  // 停止
  const stop = () => {
    setIsPlay(false)
    setIsPause(false)
    currentIndex = 0
    mapWork.cancelFlight()
    mapWork.stopRotatePoint()
    mapWork.clear()
    clearTimeout(timer)
    clearInterval(interval)
  }

  function countOn() {
    interval = setInterval(() => {
      step--
      setCount(step)
      if (step <= 0) {
        clearInterval(interval)
      }
    }, 1000)
  }

  // 点击子节点
  const onSelect = (selectedKeys: any, selectedNode: any) => {
    currentIndex = selectedNode.node.index
    play()
  }

  // 自定义渲染节点
  const renderNode = (node: any) => {
    return (
      <>
        {node.times ? (
          <span>
            {node.title} ({node.times}秒)
          </span>
        ) : (
          <span>{node.title}</span>
        )}
      </>
    )
  }

  return (
    <>
      <MarsPannel visible={true} top={10} right={10} width={230}>
        <div className="f-mb">
          <Space>
            {!isPlay || isPause ? (
              <MarsButton onClick={play}>
                <Space>
                  <MarsIcon icon="handle-triangle" className="icon-vertical-a"></MarsIcon>
                  <span>{isPause ? "继续" : "开始"}</span>
                </Space>
              </MarsButton>
            ) : (
              ""
            )}

            {isPlay && !isPause ? (
              <MarsButton onClick={pause}>
                <MarsIcon icon="handle-triangle" className="icon-vertical-a"></MarsIcon>
                <span>暂停</span>
              </MarsButton>
            ) : (
              ""
            )}

            {isPlay ? (
              <MarsButton onClick={stop}>
                <MarsIcon icon="power" className="icon-vertical-a"></MarsIcon>
                <span>停止</span>
              </MarsButton>
            ) : (
              ""
            )}
          </Space>
        </div>

        <div className="f-mb">
          <MarsTree
            treeData={treeData}
            selectedKeys={selectedKeys}
            defaultExpandAll={true}
            checkable={false}
            selectable={true}
            onSelect={onSelect}
            titleRender={renderNode}
          ></MarsTree>
        </div>

        {isPlay ? (
          <div>
            <h3 className="f-mb show-time">总时长：{totalTimes}</h3>
            <h3 className="f-mb show-time">
              当前: {currentWork}&nbsp;{counter}秒
            </h3>
          </div>
        ) : (
          ""
        )}
      </MarsPannel>
      {showComputer ? (
        <MarsPannel visible={true} top={10} left={10} width={400}>
          等高线计算过程展示 <br />
          <ul className="contentUl">
            <li>完成地性线的连接工作后，即可在同一坡度的两相邻点之间内插出每整米高程的等高线通过点。</li>
            <li>前提：相邻点等坡度, 原理：比例内插</li>

            <li>
              <img src="img/jiaoben/dgx1.jpg" alt="" style={{ height: "150px" }} />
            </li>
            <li>
              假设ab间的坡度是均匀的，则根据a和b点间的高差为6.4m，ab线上图上的平距为48mm，由a点到22m等高线的高差为0.8m，由b点到27m等高线的高差为0.6m，则由a点到22m等高线及由b点到27m等高线的线长，x1和x2可以根据相似三角形状原理得到如下关系式
            </li>
            <li>
              <img src="img/jiaoben/dgx2.jpg" alt="" style={{ height: "80px" }} />
            </li>
          </ul>
        </MarsPannel>
      ) : null}
      {contourDraw ? (
        <MarsPannel visible={true} top={10} left={10} width={400}>
          <Space wrap>
            等高线通过点绘制 <br />
            <img src="img/jiaoben/dgx3.jpg" alt="" style={{ width: "100%" }} />
          </Space>
        </MarsPannel>
      ) : null}
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <mars-button v-if="!isPlay || isPause" @click="play">
        <a-space>
          <mars-icon icon="handle-triangle" class="icon-vertical-a" />
          <span>{{ isPause ? "继续" : "开始" }}</span>
        </a-space>
      </mars-button>
      <mars-button v-if="isPlay && !isPause" @click="pause">
        <a-space>
          <mars-icon icon="pause-one" class="icon-vertical-a" />
          <span>暂停</span>
        </a-space>
      </mars-button>
      <mars-button v-if="isPlay" @click="stop">
        <a-space>
          <mars-icon icon="power" class="icon-vertical-a" />
          <span>停止</span>
        </a-space>
      </mars-button>
    </a-space>
    <mars-tree class="f-mb" :tree-data="treeData" v-model:selectedKeys="selectedKeys" :defaultExpandAll="true" :selectable="true">
      <template #title="{ title, isLeaf, dataRef }">
        <span @click="startBegin(dataRef)" v-if="isLeaf" type="link">{{ title }}({{ dataRef.times }}秒)</span>
        <span v-else>{{ title }}</span>
      </template>
    </mars-tree>
    <template v-if="isPlay">
      <h3 class="f-mb show-time">总时长：{{ totalTimes }}</h3>
      <h3 class="f-mb show-time">当前: {{ currentWork }}&nbsp;{{ counter }}秒</h3>
    </template>
  </mars-dialog>

  <mars-dialog :visible="showComputer" left="10" top="10" width="400">
    等高线计算过程展示 <br />
    <ul class="contentUl">
      <li>完成地性线的连接工作后，即可在同一坡度的两相邻点之间内插出每整米高程的等高线通过点。</li>
      <li>前提：相邻点等坡度, 原理：比例内插</li>
      <li><img src="/img/jiaoben/dgx1.jpg" style="height: 150px" /></li>
      <li>
        假设ab间的坡度是均匀的，则根据a和b点间的高差为6.4m，ab线上图上的平距为48mm，由a点到22m等高线的高差为0.8m，由b点到27m等高线的高差为0.6m，则由a点到22m等高线及由b点到27m等高线的线长，x1和x2可以根据相似三角形状原理得到如下关系式
      </li>
      <li><img src="/img/jiaoben/dgx2.jpg" style="height: 80px" /></li>
    </ul>
  </mars-dialog>

  <mars-dialog :visible="contourDraw" left="10" top="10" width="400">
    等高线通过点绘制 <br /><img src="/img/jiaoben/dgx3.jpg" style="width: 100%" />
  </mars-dialog>
</template>
<script lang="ts" setup>
import { onMounted, ref } from "vue"
import * as mapWork from "./map.js"

const isPlay = ref(false)
const isPause = ref(false)
const totalTimes = ref("")
const currentWork = ref("")
const counter = ref(0)
const selectedKeys = ref<any[]>([])
let animations: any[] = []
let currentIndex = 0
let timer: any = null
let interval: any = null

const showComputer = ref(false)
const contourDraw = ref(false)

const play = () => {
  isPlay.value = true
  isPause.value = false
  start()
}
const pause = () => {
  clearTimeout(timer)
  currentIndex--
  mapWork.cancelFlight()
  mapWork.stopRotatePoint()
  isPause.value = true
}
const stop = () => {
  isPlay.value = false
  isPause.value = false
  currentIndex = 0
  mapWork.cancelFlight()
  mapWork.stopRotatePoint()
  mapWork.clear()
  clearTimeout(timer)
  clearInterval(interval)
}

const start = () => {
  if (timer) {
    clearTimeout(timer)
  }
  if (interval) {
    clearInterval(interval)
  }
  if (currentIndex < animations.length) {
    const animate = animations[currentIndex]
    selectedKeys.value = [animate.key]
    currentWork.value = `${animate.title}(${animate.times}秒)`
    counter.value = animate.times
    countOn()
    animate.widget()
    currentIndex++
    timer = setTimeout(() => {
      start()
    }, animate.times * 1000)

    if (currentIndex === 10) {
      showComputer.value = true
      contourDraw.value = false
    } else if (currentIndex === 11) {
      showComputer.value = false
      contourDraw.value = true
    } else {
      showComputer.value = false
      contourDraw.value = false
    }
  } else {
    stop()
  }
}

const startBegin = (item: any) => {
  currentIndex = item.index
  play()
}

function countOn() {
  interval = setInterval(() => {
    counter.value--
    if (counter.value <= 0) {
      clearInterval(interval)
    }
  }, 1000)
}

const treeData: any[] = [
  {
    title: "特征点",
    key: "01",
    children: [
      {
        title: "山顶点",
        key: "01-01",
        times: 6,
        widget() {
          mapWork.workPoint1Sdd()
        }
      },
      {
        title: "鞍部点",
        key: "01-02",
        times: 10,
        widget() {
          mapWork.workPoint2Abd()
        }
      },
      {
        title: "坡度变换点",
        key: "01-03",
        times: 6,
        widget() {
          mapWork.workPoint3Pdbhd()
        }
      },
      {
        title: "山脚点",
        key: "01-04",
        times: 6,
        widget() {
          mapWork.workPoint4Sjd()
        }
      },
      {
        title: "山脚坡度变换点",
        key: "01-05",
        times: 6,
        widget() {
          mapWork.workPoint5Sjpdbhd()
        }
      },
      {
        title: "倾斜变换点",
        key: "01-06",
        times: 6,
        widget() {
          mapWork.workPoint6Qxbhd()
        }
      }
    ]
  },
  {
    title: "特征线",
    key: "02",
    children: [
      {
        title: "山脊线",
        key: "02-01",
        times: 6,
        widget() {
          mapWork.workLine1Sjx()
        }
      },
      {
        title: "山谷线",
        key: "02-02",
        times: 8,
        widget() {
          mapWork.workLine2Sgx()
        }
      },
      {
        title: "俯瞰",
        key: "02-03",
        times: 5,
        widget() {
          mapWork.workLine3Fk()
        }
      }
    ]
  },
  {
    title: "绘制过程",
    key: "03",
    children: [
      {
        title: "计算通过点",
        key: "03-01",
        times: 6,
        widget() {
          mapWork.workDgx1Point()
        }
      },
      {
        title: "等高线绘制",
        key: "03-02",
        times: 6,
        widget() {
          mapWork.workDgx2Line()
        }
      },
      {
        title: "等高线结果",
        key: "03-03",
        times: 10,
        widget() {
          mapWork.workDgx3End()
        }
      }
    ]
  }
]

onMounted(() => {
  let i = 0
  let time = 0
  treeData.forEach((item) => {
    animations = animations.concat(
      item.children.map((it: any) => {
        time += it.times
        it.index = i
        i++
        return it
      })
    )
  })
  totalTimes.value = `${Math.floor(time / 60)}分${time % 60}秒`
})
</script>

<style scoped lang="less">
.show-time {
  color: @mars-base-color;
}

.contentUl {
  padding: 0;
  text-align: left;
  font-size: 20px;
  margin-left: 10px;
}

.btn i {
  margin-right: 5px;
}
</style>

```

