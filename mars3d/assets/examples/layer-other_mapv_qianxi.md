# 迁徙图综合展示

> **分类路径**: 可视化 > MapV支持  
> **Main 路径**: `layer-other/mapv/qianxi`  
> **缩略图**: `layero-mapv-qianxi.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |
| libs | mars3d, mars3d-mapv |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2002 |
| `map.js` | 5575 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 22.126801, lng: 119.173814, alt: 4100099, heading: 351, pitch: -74 }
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

  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/geojson/mapvchina.json" })
    .then(function (data) {
      createMapvLayer(data)
    })
    .catch(function (error) {
      console.log("加载JSON出错", error)
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 创建mapv图层
function createMapvLayer(geojson) {
  const geojsonDataSet = this.mapv.geojson.getDataSet(geojson)

  const to = "北京"
  const qianxi = new this.mapv.DataSet([
    {
      from: "河北",
      count: 354551,
      to: to
    },
    {
      from: "天津",
      count: 97323,
      to: to
    },
    {
      from: "山东",
      count: 28664,
      to: to
    },
    {
      from: "山西",
      count: 16650,
      to: to
    },
    {
      from: "辽宁",
      count: 14379,
      to: to
    },
    {
      from: "河南",
      count: 10980,
      to: to
    },
    {
      from: "内蒙古自治区",
      count: 9603,
      to: to
    },
    {
      from: "江苏",
      count: 4536,
      to: to
    },
    {
      from: "上海",
      count: 3556,
      to: to
    },
    {
      from: "广东",
      count: 2600,
      to: to
    }
  ])

  const lineData = []
  const pointData = []
  const textData = []
  const timeData = []

  const citys = {}

  const qianxiData = qianxi.get()
  for (let i = 0; i < qianxiData.length; i++) {
    const fromCenter = this.mapv.utilCityCenter.getCenterByCityName(qianxiData[i].from)
    const toCenter = this.mapv.utilCityCenter.getCenterByCityName(qianxiData[i].to)
    if (!fromCenter || !toCenter) {
      continue
    }
    citys[qianxiData[i].from] = qianxiData[i].count
    citys[qianxiData[i].to] = 100
    pointData.push({
      geometry: {
        type: "Point",
        coordinates: [fromCenter.lng, fromCenter.lat]
      }
    })
    pointData.push({
      geometry: {
        type: "Point",
        coordinates: [toCenter.lng, toCenter.lat]
      }
    })
    textData.push({
      geometry: {
        type: "Point",
        coordinates: [fromCenter.lng, fromCenter.lat]
      },
      text: qianxiData[i].from
    })
    textData.push({
      geometry: {
        type: "Point",
        coordinates: [toCenter.lng, toCenter.lat]
      },
      text: qianxiData[i].to
    })

    const curve = this.mapv.utilCurve.getPoints([fromCenter, toCenter])

    for (let j = 0; j < curve.length; j++) {
      timeData.push({
        geometry: {
          type: "Point",
          coordinates: curve[j]
        },
        count: 1,
        time: j
      })
    }

    lineData.push({
      geometry: {
        type: "LineString",
        coordinates: curve
        // coordinates: [[fromCenter.lng, fromCenter.lat], [toCenter.lng, toCenter.lat]]
      },
      count: 30 * Math.random()
    })
  }

  const data = geojsonDataSet.get({
    filter: function (item) {
      if (!citys[item.name]) {
        return false
      }

      item.count = citys[item.name]
      return true
    }
  })

  const geojsonOptions = {
    gradient: {
      0: "rgba(55, 50, 250, 0.4)",
      1: "rgba(55, 50, 250, 1)"
    },
    max: 354551,
    draw: "intensity",
    depthTest: false,
    data: data // 数据
  }
  const mapVLayer = new mars3d.layer.MapVLayer(geojsonOptions) // 创建MapV图层
  map.addLayer(mapVLayer)

  const textOptions = {
    draw: "text",
    font: "14px Arial",
    fillStyle: "white",
    shadowColor: "yellow",
    shadowBlue: 10,
    zIndex: 11,
    shadowBlur: 10,
    data: textData // 数据
  }
  const textmapVLayer = new mars3d.layer.MapVLayer(textOptions) // 创建MapV图层
  map.addLayer(textmapVLayer)

  const lineOptions = {
    strokeStyle: "rgba(255, 250, 50, 0.8)",
    shadowColor: "rgba(255, 250, 50, 1)",
    shadowBlur: 20,
    lineWidth: 2,
    zIndex: 100,
    draw: "simple",
    data: lineData // 数据
  }
  const linemapVLayer = new mars3d.layer.MapVLayer(lineOptions) // 创建MapV图层
  map.addLayer(linemapVLayer)

  const pointOptions = {
    fillStyle: "rgba(254,175,3,0.7)",
    shadowColor: "rgba(55, 50, 250, 0.5)",
    shadowBlur: 10,
    size: 5,
    zIndex: 10,
    draw: "simple",
    data: pointData // 数据
  }
  const pointmapVLayer = new mars3d.layer.MapVLayer(pointOptions) // 创建MapV图层
  map.addLayer(pointmapVLayer)

  const timeOptions = {
    fillStyle: "rgba(255, 250, 250, 0.5)",
    zIndex: 200,
    size: 2.5,
    animation: {
      type: "time",
      stepsRange: {
        start: 0,
        end: 50
      },
      trails: 10,
      duration: 2
    },
    draw: "simple",
    data: timeData // 数据
  }
  const timemapVLayer = new mars3d.layer.MapVLayer(timeOptions) // 创建MapV图层
  map.addLayer(timemapVLayer)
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
    <title>迁徙图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d,mars3d-mapv"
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

