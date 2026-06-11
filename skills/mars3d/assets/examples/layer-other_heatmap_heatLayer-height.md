# 高度热力图

> **分类路径**: 可视化 > 普通可视化  
> **Main 路径**: `layer-other/heatmap/heatLayer-height`  
> **缩略图**: `layero-heatmap-heatLayer-height.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-heatmap |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `heatLayer_height.css` | 2914 |
| `heatLayer_height.js` | 5266 |
| `index.html` | 3516 |
| `index.less` | 3156 |
| `index.tsx` | 7134 |
| `index.vue` | 9745 |
| `map.js` | 2258 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let heatLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.80232, lng: 117.206907, alt: 1996, heading: 39, pitch: -22 }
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
  map.basemap = 2017 // 蓝色底图

  // 图层1
  const arrPoints = getRandomPoints(1000) // 测试点数据，实际开发时换掉
  showHeatMap(arrPoints, 300)

  // 图层2
  const arrPoints2 = getRandomPoints(1000) // 测试点数据，实际开发时换掉
  showHeatMap(arrPoints2, 800)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function showHeatMap(arrPoints, height) {
  // 热力图 图层
  heatLayer = new mars3d.layer.HeatLayer({
    positions: arrPoints,
    rectangle: rectangle,
    // 以下为热力图本身的样式参数，可参阅api：https://www.patrick-wied.at/static/heatmapjs/docs.html
    heatStyle: {
      radius: 40,
      blur: 0.85
    },
    // 以下为矩形矢量对象的样式参数
    style: {
      height: height
    }
  })
  map.addLayer(heatLayer)
}

// 更新数据
export function btnUpdate() {
  const arr = getRandomPoints(1000)
  heatLayer.setPositions(arr, true)
}

const rectangle = {
  xmin: 117.226189,
  xmax: 117.245831,
  ymin: 31.828858,
  ymax: 31.842967
}

// 获取bbox矩形区域内的count个随机点
function getRandomPoints(count) {
  const arr = []
  const arrPoint = turf.randomPoint(count, { bbox: [rectangle.xmin, rectangle.ymin, rectangle.xmax, rectangle.ymax] }).features // 随机点
  for (let i = 0; i < arrPoint.length; i++) {
    const item = arrPoint[i].geometry.coordinates
    const val = Math.floor(Math.random() * 100) // 热力值
    arr.push({ lng: item[0], lat: item[1], value: val })
  }
  return arr
}

```


## index.html

```html
﻿<!DOCTYPE html>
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
    <title>高度热力图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,echarts,mars3d,mars3d-heatmap"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />

    <link href="./heatLayer_height.css" rel="stylesheet" />
    <script src="./heatLayer_height.js"></script>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 图例面板 -->
    <div style="position: absolute; bottom: 30px; left: 50px">
      <img src="/img/legend/heatmap.png" height="200px" />
    </div>

    <!-- 统计图表 -->
    <div class="chart">
      <div class="chartOne">
        <h6>分类统计</h6>
        <ul id="ulFLTJ" class="chartList"></ul>
      </div>
      <div class="chartTwo" id="chartTwo">
        <h6>分资金来源统计</h6>
        <div id="ul_ZJLY" class="chartTwo_ulzjly"></div>
      </div>
      <div class="chartThree" id="chartThree">
        <h6>分年度统计</h6>
        <button type="button" name="项目数" value="xms" id="btnNDTJ_xms">项目数</button>
        <button type="button" name="占地数" value="zds" id="btnNDTJ_zds">占地数</button>
        <button type="button" name="资金量" value="zjl" id="btnNDTJ_zjl">资金量</button>
        <div id="ul_ NDTJ" class="chartThree_ulndtj"></div>
      </div>
    </div>

    <div class="infoview infoview-left">
      <input type="button" class="btn btn-primary" id="btnUpdate" value="更新数据" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // eslint-disable-next-line no-undef
        initCharts() //在heatLayer_height.js中引入
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsPannel } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useEffect } from "react"
import * as echarts from "echarts"
import "./index.less"

const chartsData = {
  fltj: [
    { name: "公共文化", xms: 160, zds: 10, zjl: 645 },
    { name: "公共教育", xms: 848, zds: 580, zjl: 10 },
    { name: "医疗卫生", xms: 370, zds: 10, zjl: 150560 },
    { name: "公共体育", xms: 91, zds: 0, zjl: 182 },
    { name: "社会保障", xms: 233, zds: 10, zjl: 808 },
    { name: "基层公共服务", xms: 20, zds: 10, zjl: 10 }
  ],
  zjly: [
    { name: "省级", value: 88 },
    { name: "市级", value: 127 },
    { name: "区县级", value: 175 },
    { name: "街道级", value: 270 },
    { name: "社会资本", value: 42 }
  ],
  ndtj: {
    xms: [
      { name: "2013", value: 1 },
      { name: "2014", value: 2 },
      { name: "2015", value: 6 },
      { name: "2016", value: 36 },
      { name: "2017", value: 85 },
      { name: "2018", value: 10 },
      { name: "2019年", value: 17 }
    ],
    zds: [
      { name: "2013", value: 10 },
      { name: "2014", value: 20 },
      { name: "2015", value: 30 },
      { name: "2016", value: 40 },
      { name: "2017", value: 50 },
      { name: "2018", value: 60 }
    ],
    zjl: [
      { name: "2013", value: 55600 },
      { name: "2014", value: 95600 },
      { name: "2015", value: 162896 },
      { name: "2016", value: 195761 },
      { name: "2017", value: 87068 },
      { name: "2018", value: 68393 }
    ]
  }
}
function UIComponent() {
  useEffect(() => {
    // 分资金来源统计
    initCharts_Two(chartsData.zjly, document.getElementById("ul_ZJLY"))
    // 分年度统计
    histogram(chartsData.ndtj.xms, "个")
  }, [])

  return (
    <>
      <div className="divPanel">
        <img src="/img/legend/heatmap.png" alt="" />
      </div>
      <MarsPannel visible={true} left={10} top={10} width="100">
        <MarsButton onClick={() => mapWork.btnUpdate()}>更新数据</MarsButton>
      </MarsPannel>
      {/* <!-- echarts图表 --> */}
      <div className="chart">
        <div className="chartOne">
          <h6>分类统计</h6>
          <ul className="chartList">
            {chartsData.fltj.map((item, index) => (
              <li key={index}>
                <div className="title">{item.name}</div>
                <div className="conter">
                  <span>{item.xms}</span>个， 投资<span>{item.zds}</span>亿，占地<span>{item.zjl}</span>亩
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="chartTwo" id="chartTwo">
          <h6>分资金来源统计</h6>
          <div id="ul_ZJLY" className="chartTwo_ulzjly"></div>
        </div>

        <div className="chartThree" id="chartThree">
          <h6>分年度统计</h6>
          <button
            onClick={() => {
              refreshData(chartsData.ndtj.xms, "个")
            }}
          >
            项目数
          </button>
          <button
            onClick={() => {
              refreshData(chartsData.ndtj.zds, "亩")
            }}
          >
            占地数
          </button>
          <button
            onClick={() => {
              refreshData(chartsData.ndtj.zjl, "亿")
            }}
          >
            资金量
          </button>
          <div id="ul_NDTJ" className="chartThree_ulndtj"></div>
        </div>
      </div>
    </>
  )
}

// chartTwo  Echart圆形  分类资金来源
function initCharts_Two(arr: any, ZJLY: any) {
  const data = []
  for (let i = 0; i < arr.length; i++) {
    const object: any = {}
    object.name = arr[i].name
    object.value = arr[i].value
    data[i] = object
  }

  const myChart = echarts.init(ZJLY)
  const option = {
    tooltip: {
      trigger: "item",
      formatter: "{b}<br/>{c}"
    },
    // 图例 的相关设置
    legend: {
      orient: "vertical",
      left: "right",
      textStyle: {
        color: "#fff"
      }
    },
    // 图形的设置
    series: [
      {
        // name: '访问来源',
        type: "pie",
        radius: "80%",
        right: "20%",
        // 图形上文本标签的样式设置
        label: {
          show: false
        },
        color: [
          "#37A2DA",
          "#32C5E9",
          "#67E0E3",
          "#9FE6B8",
          "#FFDB5C",
          "#ff9f7f",
          "#fb7293",
          "#E062AE",
          "#E690D1",
          "#e7bcf3",
          "#9d96f5",
          "#8378EA",
          "#96BFFF"
        ],
        center: ["45%", "55%"],
        data: data, // 使用for循环添加
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          }
        }
      }
    ]
  }
  myChart.setOption(option)

  window.addEventListener("resize", function () {
    myChart.resize()
  })
}
// 项目、占地、资金    按钮点击切换
function histogram(arr: any, Word: string) {
  const arrName = []
  const arrValue = []
  for (let i = 0; i < arr.length; i++) {
    arrName[i] = arr[i].name
    arrValue[i] = arr[i].value
  }

  const myChart = echarts.init(document.getElementById("ul_NDTJ"))
  const option = {
    // xAxis和yAxis的nameTextStyle不起作用
    // 因此设置了字体的全局样式
    textStyle: {
      color: "#ccc"
    },
    title: {
      text: "单位:" + Word,
      // 全局样式对此不生效，
      textStyle: {
        color: "#fff"
      }
    },
    // 移入柱子时的阴影
    tooltip: {
      trigger: "axis",
      formatter: "{b}<br/>{c}" + Word,
      axisPointer: {
        type: "shadow"
      }
    },
    grid: {
      left: "5px",
      right: "0",
      bottom: "5px",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: arrName
    },
    yAxis: {
      type: "value"
    },
    series: [
      {
        // 柱子的相关设置
        itemStyle: {
          color: "rgb(0, 174, 255)"
        },
        barWidth: "20px",
        type: "bar",
        emphasis: {
          focus: "series"
        },
        data: arrValue
      }
    ]
  }
  myChart.setOption(option)

  window.addEventListener("resize", function () {
    myChart.resize()
  })
}

function refreshData(arr, word) {
  const arrName = []
  const arrValue = []
  for (let i = 0; i < arr.length; i++) {
    arrName[i] = arr[i].name
    arrValue[i] = arr[i].value
  }

  // 刷新数据
  const chart = echarts.getInstanceByDom(document.getElementById("ul_NDTJ"))
  const option = chart.getOption()
  option.title = {
    text: "单位:" + word,
    textStyle: {
      color: "#ccc"
    }
  }
  option.xAxis = {
    type: "category",
    data: arrName
  }
  option.series[0].data = arrValue
  chart.setOption(option)
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <!-- 图例面板 -->
  <div class="divPanel">
    <img src="/img/legend/heatmap.png" />
  </div>

  <!-- 按钮 -->
  <mars-dialog :visible="true" left="10" top="10">
    <mars-button @click="btnUpdate">更新数据</mars-button>
  </mars-dialog>

  <!-- echarts图表 -->
  <div class="chart">
    <div class="chartOne">
      <h6>分类统计</h6>
      <ul class="chartList">
        <li :key="item" v-for="item in fltjData">
          <div class="title">{{ item.name }}</div>
          <div class="conter">
            <span>{{ item.xms }}</span
            >个， 投资<span>{{ item.zds }}</span
            >亿，占地<span>{{ item.zjl }}</span
            >亩
          </div>
        </li>
      </ul>
    </div>
    <div class="chartTwo" id="chartTwo">
      <h6>分资金来源统计</h6>
      <div id="ul_ZJLY" class="chartTwo_ulzjly"></div>
    </div>

    <div class="chartThree" id="chartThree">
      <h6>分年度统计</h6>
      <button @click="btnNDTJ_xms(chartsData.ndtj)">项目数</button>
      <button @click="btnNDTJ_zds(chartsData.ndtj)">占地数</button>
      <button @click="btnNDTJ_zjl(chartsData.ndtj)">资金量</button>
      <div id="ul_NDTJ" class="chartThree_ulndtj"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue"
import * as echarts from "echarts"
import * as mapWork from "./map.js"

const fltjData = ref([])
let ZJLY
const NDTJ = ref()

onMounted(() => {
  ZJLY = document.getElementById("ul_ZJLY")
  NDTJ.value = document.getElementById("ul_NDTJ")
  // 分类统计
  fltjData.value = chartsData.fltj
  // 分资金来源统计
  initCharts_Two(chartsData.zjly, ZJLY)
  // 分年度统计
  initCharts_Three(chartsData.ndtj)
})
const btnUpdate = () => {
  mapWork.btnUpdate()
}

const chartsData = {
  fltj: [
    { name: "公共文化", xms: 160, zds: 10, zjl: 645 },
    { name: "公共教育", xms: 848, zds: 580, zjl: 10 },
    { name: "医疗卫生", xms: 370, zds: 10, zjl: 150560 },
    { name: "公共体育", xms: 91, zds: 0, zjl: 182 },
    { name: "社会保障", xms: 233, zds: 10, zjl: 808 },
    { name: "基层公共服务", xms: 20, zds: 10, zjl: 10 }
  ],
  zjly: [
    { name: "省级", value: 88 },
    { name: "市级", value: 127 },
    { name: "区县级", value: 175 },
    { name: "街道级", value: 270 },
    { name: "社会资本", value: 42 }
  ],
  ndtj: {
    xms: [
      { name: "2013", value: 1 },
      { name: "2014", value: 2 },
      { name: "2015", value: 6 },
      { name: "2016", value: 36 },
      { name: "2017", value: 85 },
      { name: "2018", value: 10 },
      { name: "2019年", value: 17 }
    ],
    zds: [
      { name: "2013", value: 10 },
      { name: "2014", value: 20 },
      { name: "2015", value: 30 },
      { name: "2016", value: 40 },
      { name: "2017", value: 50 },
      { name: "2018", value: 60 }
    ],
    zjl: [
      { name: "2013", value: 55600 },
      { name: "2014", value: 95600 },
      { name: "2015", value: 162896 },
      { name: "2016", value: 195761 },
      { name: "2017", value: 87068 },
      { name: "2018", value: 68393 }
    ]
  }
}

// chartTwo  Echart圆形  分类资金来源
function initCharts_Two(arr: any, ZJLY: any) {
  const data = []
  for (let i = 0; i < arr.length; i++) {
    const object: any = {}
    object.name = arr[i].name
    object.value = arr[i].value
    data[i] = object
  }

  const myChart = echarts.init(ZJLY)
  const option = {
    tooltip: {
      trigger: "item",
      formatter: "{b}<br/>{c}"
    },
    // 图例 的相关设置
    legend: {
      orient: "vertical",
      left: "right",
      textStyle: {
        color: "#fff"
      }
    },
    // 图形的设置
    series: [
      {
        // name: '访问来源',
        type: "pie",
        radius: "80%",
        right: "20%",
        // 图形上文本标签的样式设置
        label: {
          show: false
        },
        color: [
          "#37A2DA",
          "#32C5E9",
          "#67E0E3",
          "#9FE6B8",
          "#FFDB5C",
          "#ff9f7f",
          "#fb7293",
          "#E062AE",
          "#E690D1",
          "#e7bcf3",
          "#9d96f5",
          "#8378EA",
          "#96BFFF"
        ],
        center: ["45%", "55%"],
        data: data, // 使用for循环添加
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          }
        }
      }
    ]
  }
  myChart.setOption(option)

  window.addEventListener("resize", function () {
    myChart.resize()
  })
}

// chartThree   Echart柱状   年度统计
function initCharts_Three(arr: any) {
  histogram(arr.xms, "个")
}
// 分年度统计，按钮事件
function btnNDTJ_xms(arr: any) {
  histogram(arr.xms, "个")
}
function btnNDTJ_zds(arr: any) {
  histogram(arr.zds, "亩")
}
function btnNDTJ_zjl(arr: any) {
  histogram(arr.zjl, "亿")
}

// 项目、占地、资金    按钮点击切换
function histogram(arr: any, Word: string) {
  const arrName = []
  const arrValue = []
  for (let i = 0; i < arr.length; i++) {
    arrName[i] = arr[i].name
    arrValue[i] = arr[i].value
  }

  const myChart = echarts.init(NDTJ.value)
  const option = {
    // xAxis和yAxis的nameTextStyle不起作用
    // 因此设置了字体的全局样式
    textStyle: {
      color: "#ccc"
    },
    title: {
      text: "单位:" + Word,
      // 全局样式对此不生效，
      textStyle: {
        color: "#fff"
      }
    },
    // 移入柱子时的阴影
    tooltip: {
      trigger: "axis",
      formatter: "{b}<br/>{c}" + Word,
      axisPointer: {
        type: "shadow"
      }
    },
    grid: {
      left: "5px",
      right: "0",
      bottom: "5px",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: arrName
    },
    yAxis: {
      type: "value"
    },
    series: [
      {
        // 柱子的相关设置
        itemStyle: {
          color: "rgb(0, 174, 255)"
        },
        barWidth: "20px",
        type: "bar",
        emphasis: {
          focus: "series"
        },
        data: arrValue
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
.divPanel {
  position: absolute;
  bottom: 40px;
  left: 55px;
}
.divPanel img {
  width: 40px;
  height: 180px;
}
.infoView {
  left: 10px;
  width: 100px;
}

/* m10右侧统计图表1 */
.chart {
  position: absolute;
  right: 10px;
  top: 10px;
  height: 100%;
  font-size: 15px;
  border: none;
  color: #ffffff;
  background: none;
}
.chartOne,
.chartTwo,
.chartThree {
  width: 393px;
  height: 30%;
  margin-bottom: 6px;
  position: relative;
  border: 1px solid #17366c;
  background: linear-gradient(to left, #3897cf, #3897cf) left top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) right top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) left bottom no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left bottom no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat, linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat;
  background-size: 1px 20px, 20px 1px, 1px 20px, 20px 1px;
  background-color: rgba(0, 0, 0, 0.1);
  h6 {
    color: #ffffff;
  }

  button {
    padding: 2px 6px;
  }
}
.chart h6 {
  padding: 4px;
  width: 10px;
  margin-left: 5%;
  float: left;
  margin-top: 3%;
  font-size: 16px;
  line-height: 16px;
  text-align: center;
}
.chartOne h6::before {
  position: absolute;
  top: 10px;
  left: 6%;
  width: 20px;
  height: 2px;
  background: red;
  content: " ";
}
.chartTwo h6::before {
  position: absolute;
  top: 10px;
  left: 6%;
  width: 20px;
  height: 2px;
  background: red;
  content: " ";
}
.chartThree h6::before {
  position: absolute;
  top: 10px;
  left: 6%;
  width: 20px;
  height: 2px;
  background: red;
  content: " ";
}
.chartOne .chartList {
  height: 30%;
  width: 91%;
  float: left;
  margin-top: 15px;
  font-size: 15px;
}
.chartOne .title {
  float: left;
}
.chartOne .conter {
  float: right;
}
.chartOne .title {
  margin-right: 10px;
}
.chartOne .chartList li {
  height: 40px;
  width: 95%;
  margin-left: 23px;
  border-bottom: white 0.5px dashed;
  line-height: 50%;
  padding: 13px;
}
.chartOne .chartList li:hover {
  padding: 10px;
  background-color: rgba(0, 0, 0, 0.4);
}
.chartOne .chartList span {
  color: rgb(0, 174, 255);
}

/*chartTwo ul_ZJLY */
.chartTwo_ulzjly,
.chartThree_ulndtj {
  width: 84%;
  height: 90%;
  position: absolute;
  left: 13%;
  bottom: 5px;
}

/* chartThree ul_NDTJ */
.chartThree button {
  background: none;
  border: 0.06px solid rgb(0, 174, 255);
  z-index: 1000;
  font-size: 1rem;
}
.chartThree button:nth-child(2) {
  position: absolute;
  top: 10px;
  right: 160px;
}
.chartThree button:nth-child(3) {
  position: absolute;
  top: 10px;
  right: 90px;
}
.chartThree button:nth-child(4) {
  position: absolute;
  top: 10px;
  right: 15px;
  margin-right: 5px;
}

.chartThree button:active {
  background-color: rgb(19, 166, 224);
}
.chartThree button:visited {
  background-color: rgb(19, 166, 224);
}
</style>

```

