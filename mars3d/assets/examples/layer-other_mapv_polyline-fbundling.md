# 强边界图

> **分类路径**: 可视化 > MapV支持  
> **Main 路径**: `layer-other/mapv/polyline-fbundling`  
> **缩略图**: `layero-mapv-polyline-fbundling.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |
| libs | mars3d, mars3d-mapv |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2005 |
| `map.js` | 3446 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 29.808307, lng: 110.597446, alt: 7852846, heading: 353, pitch: -86 }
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

  // 创建mapv图层
  createMapvLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function createMapvLayer() {
  const nodeData = {
    0: {
      x: 108.154518,
      y: 36.643346
    },
    1: {
      x: 121.485124,
      y: 31.235317
    }
  }

  const edgeData = [
    {
      source: "1",
      target: "0"
    }
  ]

  const citys = [
    "北京",
    "天津",
    "上海",
    "重庆",
    "石家庄",
    "太原",
    "呼和浩特",
    "哈尔滨",
    "长春",
    "沈阳",
    "济南",
    "南京",
    "合肥",
    "杭州",
    "南昌",
    "福州",
    "郑州",
    "武汉",
    "长沙",
    "广州",
    "南宁",
    "西安",
    "银川",
    "兰州",
    "西宁",
    "乌鲁木齐",
    "成都",
    "贵阳",
    "昆明",
    "拉萨",
    "海口"
  ]

  // 自定义数据
  for (let i = 1; i < 500; i++) {
    const cityCenter = this.mapv.utilCityCenter.getCenterByCityName(citys[parseInt(Math.random() * citys.length)])
    nodeData[i] = {
      x: cityCenter.lng - 5 + Math.random() * 10,
      y: cityCenter.lat - 5 + Math.random() * 10
    }
    edgeData.push({
      source: ~~(i * Math.random()),
      target: "0"
    })
  }

  const fbundling = this.mapv.utilForceEdgeBundling().nodes(nodeData).edges(edgeData)

  const results = fbundling()

  const data = []
  const timeData = []

  for (let i = 0; i < results.length; i++) {
    const line = results[i]
    const coordinates = []
    for (let j = 0; j < line.length; j++) {
      coordinates.push([line[j].x, line[j].y])
      timeData.push({
        geometry: {
          type: "Point",
          coordinates: [line[j].x, line[j].y]
        },
        count: 1,
        time: j
      })
    }
    data.push({
      geometry: {
        type: "LineString",
        coordinates: coordinates
      }
    })
  }

  const options1 = {
    strokeStyle: "rgba(55, 50, 250, 0.3)",
    globalCompositeOperation: "lighter",
    shadowColor: "rgba(55, 50, 250, 0.5)",
    shadowBlur: 10,
    lineWidth: 1.0,
    draw: "simple",
    data: data // 数据
  }

  // 创建MapV图层
  const mapVLayer1 = new mars3d.layer.MapVLayer(options1)
  map.addLayer(mapVLayer1)


  const options2 = {
    fillStyle: "rgba(255, 250, 250, 0.9)",
    globalCompositeOperation: "lighter",
    size: 1.5,
    animation: {
      type: "time",
      stepsRange: {
        start: 0,
        end: 100
      },
      trails: 1,
      duration: 5
    },
    draw: "simple",
    data: timeData // 数据
  }

  // 创建MapV图层
  const mapVLayer2 = new mars3d.layer.MapVLayer(options2)
  map.addLayer(mapVLayer2)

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
    <title>强边界图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

