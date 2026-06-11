# 卫星成像过程

> **分类路径**: 矢量数据 > 综合应用案例  
> **Main 路径**: `graphic/apply/statelliteFoot`  
> **缩略图**: `graphic-apply-statelliteFoot.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 1999 |
| `map.js` | 6092 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    // 此处参数会覆盖config.json中的对应配置
    center: { lat: 40, lng: 111.833884, alt: 20000000, heading: 0, pitch: -90 },
    cameraController: {
      zoomFactor: 3.0,
      minimumZoomDistance: 1,
      maximumZoomDistance: 300000000,
      constrainedAxis: false // 解除在南北极区域鼠标操作限制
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

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  showLoading()

  const czml = Cesium.CzmlDataSource.load("//data.mars3d.cn/file/czml/satellite-one.czml")
  czml
    .then(function (dataSource) {
      hideLoading()

      map.dataSources.add(dataSource)

      const satelliteEntity = dataSource.entities.values[0]

      const swathWidth = swathWidthDict[satelliteEntity.id]
      satelliteFoot.start(satelliteEntity, swathWidth)
    })
    .catch(function (error) {
      globalAlert(error, "加载数据出错")
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 多个卫星时可以可配置【卫星地面投射圆半径，足迹宽度】
const swathWidthDict = {
  "Satellite/CBERS 4": 650000.0
}

// 地球观测的轨道预测,包含绘制卫星到地球的足迹功能。
const satelliteFoot = {
  start: function (entity, instrumentFOV) {
    if (!instrumentFOV) {
      // 默认值；
      instrumentFOV = 2000 * 1000
    }

    const secondMultiplier = instrumentFOV / 250000.0 // 每间隔多少公里进行显示一次足迹。
    const intervalBetweenFootPrints = 40 * secondMultiplier // setInterval间隔脚印的时长
    const numberOfFootPrintsAtAtime = parseInt(90 / Math.ceil(secondMultiplier)) * 5 // 保持足迹的数量个数

    const point = mars3d.LngLatPoint.fromCartesian(entity.position, map.clock.currentTime)
    this.drawOneFoot(point, instrumentFOV)

    let timeLast = map.clock.currentTime.secondsOfDay + intervalBetweenFootPrints

    map.on(mars3d.EventType.clockTick, (event) => {
      const sxTimes = Math.abs(map.clock.currentTime.secondsOfDay - timeLast) // 剩下时长

      if (sxTimes < 1 || sxTimes > intervalBetweenFootPrints) {
        timeLast = map.clock.currentTime.secondsOfDay + intervalBetweenFootPrints

        if (graphicLayer.length >= numberOfFootPrintsAtAtime) {
          graphicLayer.clear()
        }

        const point = mars3d.LngLatPoint.fromCartesian(entity.position, map.clock.currentTime)
        this.drawOneFoot(point, instrumentFOV)
      }
    })
  },

  // 绘制一个足迹
  drawOneFoot: function (point, instrumentFOV) {
    if (!point || !point.valid()) {
      return
    }

    // 卫星到地面的垂直线
    this._drawLineGroundToSatellite(point)

    // 投射圆锥体
    this._drawInstrumentFootPrintSwathWidth(instrumentFOV, point)

    // 在地球表面上绘制可见足迹椭圆
    this._drawVisibleFootPrint(point)
  },

  // 卫星到地面的垂直线,point: 卫星在天空中的位置
  _drawLineGroundToSatellite: function (point) {
    const groundPoint = Cesium.Cartesian3.fromDegrees(point.lng, point.lat, 0.0)

    const point1 = new mars3d.graphic.PointPrimitive({
      position: point,
      style: {
        pixelSize: 2,
        color: Cesium.Color.RED
      }
    })
    graphicLayer.addGraphic(point1)

    const point2 = new mars3d.graphic.PointPrimitive({
      position: groundPoint,
      style: {
        pixelSize: 2,
        color: Cesium.Color.RED
      }
    })
    graphicLayer.addGraphic(point2)

    // const primitiveLine = new mars3d.graphic.PolylinePrimitive({
    //   positions: [point, groundPoint],
    //   style: {
    //     width: 1,
    //     color: Cesium.Color.YELLOW
    //   }
    // })
    // graphicLayer.addGraphic(primitiveLine)
  },
  // 投射圆锥体
  _drawInstrumentFootPrintSwathWidth: function (instrumentFOV, point) {
    const graphic = new mars3d.graphic.CylinderPrimitive({
      name: "视锥体",
      position: Cesium.Cartesian3.fromDegrees(point.lng, point.lat, point.alt / 2),
      style: {
        length: point.alt,
        topRadius: 0.0,
        bottomRadius: instrumentFOV,
        color: Cesium.Color.GREEN.withAlpha(0.3),
        outline: true,
        outlineColor: Cesium.Color.RED.withAlpha(0.5)
      }
    })
    graphicLayer.addGraphic(graphic)
  },
  // 在地球表面上绘制可见足迹椭圆（红色外圈线）
  _drawVisibleFootPrint: function (point) {
    const groundPoint = Cesium.Cartesian3.fromDegrees(point.lng, point.lat, 0.0)

    const radiusOfEarth = Cesium.Cartesian3.distance(new Cesium.Cartesian3(0, 0, 0), groundPoint)
    const satToOrignEarth = radiusOfEarth + point.alt // point to origin of earth
    const groundPointToSatPointToTangentAngle = Cesium.Math.toDegrees(Math.asin(radiusOfEarth / satToOrignEarth))
    const groundPointToOriginToTangentAngle = 90.0 - groundPointToSatPointToTangentAngle
    const distanceAlongGround = Cesium.Math.TWO_PI * radiusOfEarth * (groundPointToOriginToTangentAngle / 360.0)

    const graphic = new mars3d.graphic.CirclePrimitive({
      name: "可视卫星范围（45度）",
      position: groundPoint,
      style: {
        radius: distanceAlongGround,
        color: "#ff0000",
        opacity: 0.1,
        outline: true,
        outlineColor: "#ff0000"
      }
    })
    graphicLayer.addGraphic(graphic)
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
    <title>卫星成像过程 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```

