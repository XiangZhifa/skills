# 民航航线(OD线)

> **分类路径**: 矢量数据 > Primitive大数据对象  
> **Main 路径**: `graphic/combine/polyline-odline-flights`  
> **缩略图**: `graphic-combine-polyline-odline-flights.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2000 |
| `index.tsx` | 225 |
| `index.vue` | 5940 |
| `map.js` | 5328 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 28.059099, lng: 120.440855, alt: 5467418, heading: 343, pitch: -75 }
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

  map.basemap = "黑色底图"

  addDemoGraphics()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addDemoGraphics() {
  Cesium.Resource.fetchJson("//data.mars3d.cn/file/apidemo/flights.json").then(function (data) {
    const airports = data.airports.map(function (item) {
      return {
        name: item[0],
        country: item[2],
        point: Cesium.Cartesian3.fromDegrees(item[3], item[4])
      }
    })

    const routesGroupByAirline = {}
    data.routes.forEach(function (route) {
      const airline = data.airlines[route[0]]
      const airlineName = airline[0]
      if (!routesGroupByAirline[airlineName]) {
        routesGroupByAirline[airlineName] = []
      }
      routesGroupByAirline[airlineName].push(route)
    })

    const routes = routesGroupByAirline["Air China"]

    const routePaths = []
    routes.forEach(function (route, index) {
      const start = airports[route[1]]
      const end = airports[route[2]]

      routePaths.push({
        startName: start.name,
        startPoint: start.point,
        endName: end.name,
        endPoint: end.point
      })
    })

    initPath(routePaths)
  })
}

function initPath(routePaths) {
  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("监听layer，单击了矢量对象", event)
  })

  // 在layer上绑定Popup弹窗
  graphicLayer.bindPopup(function (event) {
    const attr = event.graphic.attr
    if (!attr) {
      return false
    }
    return mars3d.Util.getTemplateHtml({ title: "航线", template: "{startName} - {endName}", attr: attr })
  })

  const arrData = []
  routePaths.forEach(function (item, index) {
    const positions = mars3d.PolyUtil.getLinkedPointList(item.startPoint, item.endPoint, 5000, 30)

    arrData.push({
      positions: positions,
      style: {
        width: 2.0,
        materialType: mars3d.MaterialType.ODLine,
        materialOptions: {
          color: new Cesium.Color(0.8 * Math.random() + 0.2, 0.5 * Math.random() + 0.5, 0.1, 1.0),
          bgColor: new Cesium.Color(0.8, 0.8, 0.2, 0.2),
          startTime: 10.0 * Math.random(),
          speed: 2 + 1.0 * Math.random(),
          bidirectional: 2
        }
      },
      attr: item
    })
  })

  // 多个线对象的合并渲染。
  const graphic = new mars3d.graphic.PolylineCombine({
    instances: arrData
  })
  graphicLayer.addGraphic(graphic)
}

export function getAirData() {
  // 每年度航班统计
  const AirNum = [
    {
      year: "2000年", // 年份
      domestic: 1032, // 国内航班
      international: 133 // 国际航班
    },
    {
      year: "2010年",
      domestic: 1078,
      international: 302
    },
    {
      year: "2017年",
      domestic: 3615,
      international: 803
    },
    {
      year: "2018年",
      domestic: 4096,
      international: 849
    },
    {
      year: "2019年",
      domestic: 4568,
      international: 953
    }
  ]

  // 国内机场航线数字
  const routeNum = [
    {
      airport: "合肥新桥机场",
      routeNum: 116
    },
    {
      airport: "北京大兴机场",
      routeNum: 126
    },
    {
      airport: "湖北机场",
      routeNum: 106
    },
    {
      airport: "上海虹桥机场",
      routeNum: 102
    },
    {
      airport: "深圳宝安国际机场",
      routeNum: 120
    }
  ]

  return {
    guoji: 895, // 国际航线条数
    guonei: 4686, // 国内航线条数
    flight: AirNum,
    route: routeNum
  }
}

// 按单个线渲染，效率差些
/* function initPath(routePaths) {
  // 创建矢量数据图层
  let graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  routePaths.forEach(function (item, index) {
    const positions = mars3d.PolyUtil.getLinkedPointList(item.startPoint, item.endPoint, 5000, 30)

    let graphic = new mars3d.graphic.PolylinePrimitive({
      positions: positions,
      style: {
        width: 2.0,
         materialType:mars3d.MaterialType.ODLine, {
          color: new Cesium.Color(0.8 * Math.random() + 0.2, 0.5 * Math.random() + 0.5, 0.1, 1.0),
          bgColor: new Cesium.Color(0.8, 0.8, 0.2, 0.2),
          startTime: 10.0 * Math.random(),
          speed: 2 + 1.0 * Math.random(),
          bidirectional: 2
        })
      }
    })
    graphicLayer.addGraphic(graphic)
  })
} */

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
    <title>民航航线(OD线) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"

function UIComponent() {
  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
      </MarsPannel>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="360">
    <div class="chart">
      <div class="chartOne" id="chartOne">
        <h6>航线条数</h6>

        <div class="hx">
          <div class="_item_row _item_full_box_width justify-between">
            <mars-icon icon="airplane" :width="30" class="icon" />
            <div class="row1_right">
              <div class="right_title">{{ guonei }}(条)</div>
              <div class="right_sub_title">国内航班</div>
            </div>

            <mars-icon icon="take-off" :width="35" class="icon" />
            <airplane theme="outline" size="43" fill="#333" />
            <div class="row1_right">
              <div class="right_title">{{ guoji }}(条)</div>
              <div class="right_sub_title">国际航班</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="chartTwo" id="chartTwo">
      <h6>国内机场航线数</h6>
      <div id="ul_GNHX" class="chartTwo_ulgnhx"></div>
    </div>
    <div class="chartThree" id="chartThree">
      <h6>年度航班统计</h6>
      <div id="ul_HBTJ" class="chartThree_ulhbtj"></div>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from "vue"
import * as echarts from "echarts"
import * as mapWork from "./map.js"

const guoji = ref()
const guonei = ref()
let GNHX
let HBTJ

let route = [] // 国内机场航线数据
let flight = []

onMounted(() => {
  const airData = mapWork.getAirData()
  GNHX = document.getElementById("ul_GNHX")
  HBTJ = document.getElementById("ul_HBTJ")

  guonei.value = airData.guonei
  guoji.value = airData.guoji

  route = airData.route
  flight = airData.flight

  initCharts_Two()
  initCharts_Three()
})

function initCharts_Two() {
  const airportData = [] // 机场数据
  route.forEach((item) => {
    airportData.push({
      name: item.airport,
      value: item.routeNum
    })
  })
  const myChart = echarts.init(GNHX)
  const option = {
    tooltip: {
      trigger: "item",
      formatter: "机场名：{b}<br/> 航线：{c}"
    },
    // legend: {
    //   orient: "horizontal",
    //   top: "0.1%",
    //   textStyle: {
    //     color: "#ffffff"
    //   }
    // },
    series: [
      {
        type: "pie",
        radius: "50%",
        label: {
          show: true
        },

        data: airportData
      }
    ]
  }
  myChart.setOption(option)
}

function initCharts_Three() {
  const year = []
  const domestic = [] // 国内航班
  const international = [] // 国际航班

  flight.forEach((item) => {
    year.push(item.year)
    domestic.push(item.domestic)
    international.push(item.international)
  })

  const myChart = echarts.init(HBTJ)

  const option = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow"
      }
    },
    grid: {
      left: "8%",
      right: "0%",
      bottom: "6%",
      containLabel: true
    },
    xAxis: [
      {
        type: "category",
        data: year,
        axisTick: {
          alignWithLabel: true
        }
      }
    ],
    yAxis: [
      {
        type: "value"
      }
    ],
    series: [
      {
        name: "国内航班",
        type: "bar",
        barWidth: "30%",
        data: domestic
      },
      {
        name: "国际航班",
        type: "bar",
        barWidth: "30%",
        data: international
      }
    ]
  }

  myChart.setOption(option)

  window.addEventListener("resize", function () {
    myChart.resize()
  })
}
</script>
<style scoped lang="less">
.chartOne,
.chartTwo,
.chartThree {
  width: 100%;
  height: 300px;
  margin-bottom: 20px;
  position: relative;
  border: 1px solid #17366c;
  background: linear-gradient(to left, #3897cf, #3897cf) left top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) right top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) left bottom no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left bottom no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat, linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat;
  background-size: 1px 20px, 20px 1px, 1px 20px, 20px 1px;
  background-color: rgba(0, 0, 0, 0.1);

  h6 {
    margin-top: 5px;
    width: 10px;
    height: 5px;
  }
  .chartTwo .chartTwo_ulgnhx,
  .chartThree_ulhbtj {
    height: 100%;
    width: 91%;
    float: left;
    margin-top: 15px;
    font-size: 15px;
  }
  .chartTwo_ulgnhx,
  chartThree_ulhbtj {
    width: 84%;
    height: 90%;
    position: absolute;
    left: 13%;
    bottom: 5px;
  }
}

.chartOne {
  height: 96px;
}

._item_row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  text-align: left;
}
._item_full_box_width {
  width: 100%;
}

.right_title {
  font-size: 1.4rem;
  font-weight: bold;
  color: #febc04;
  line-height: 3rem;
  background: linear-gradient(180deg, #e5be38 0%, #ff882e 100%);
  -webkit-background-clip: text;
  white-space: nowrap;
  -webkit-text-fill-color: transparent;
  font-family: "UnidreamLED", "Helvetica Neue", Helvetica, Arial, sans-serif;
}
.right_sub_title {
  font-size: 0.85rem;
  color: #d8d8d8;
  line-height: 1;
  white-space: nowrap;
  background: linear-gradient(180deg, #e5be38 0%, #ff882e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.row1_right {
  margin-left: 0.6rem;
  text-align: left;
}
.row1 {
  // width: 100px;
  align-items: center;
  display: flex;
  margin-bottom: 1.15rem;
}
.icon {
  margin-left: 28px;
}
h6 {
  margin-left: 10px;
}
</style>

```

