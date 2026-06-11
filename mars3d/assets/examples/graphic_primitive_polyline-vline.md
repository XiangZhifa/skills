# 柱状线

> **分类路径**: 矢量数据 > Primitive基础对象  
> **Main 路径**: `graphic/primitive/polyline-vline`  
> **缩略图**: `graphic-primitive-polyline-vline.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `f45_vline.css` | 4082 |
| `f45_vline.js` | 6016 |
| `index.html` | 5103 |
| `index.less` | 5490 |
| `index.tsx` | 9282 |
| `index.vue` | 14335 |
| `map.js` | 2697 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 3.74685, lng: 103.588387, alt: 14532035, heading: 0, pitch: -86 }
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

  map.basemap = 2017

  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/apidemo/population.json" })
    .then(function (data) {
      showData(data)
    })
    .catch(function (data) {
      console.log("ajax请求出错", data)
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}



function showData(data) {
  const heightScale = 2000000

  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("监听layer，单击了矢量对象", event)
  })

  // 在layer上绑定Popup弹窗
  graphicLayer.bindPopup(function (event) {
    const attr = event.graphic.attr || {}
    attr["类型"] = event.graphic.type
    attr["来源"] = "我是layer上绑定的Popup"
    attr["备注"] = "我支持鼠标交互"

    return mars3d.Util.getTemplateHtml({ title: "矢量图层", template: "all", attr: attr })
  })

  for (let x = 0; x < 1; x++) {
    const series = data[x]
    const coordinates = series[1]

    // Now loop over each coordinate in the series and create
    for (let i = 0; i < coordinates.length; i += 3) {
      const latitude = coordinates[i]
      const longitude = coordinates[i + 1]
      const height = coordinates[i + 2]

      // Ignore lines of zero height.
      if (height === 0) {
        continue
      }

      const color = Cesium.Color.fromHsl(0.6 - height * 0.5, 1.0, 0.5)
      const surfacePosition = Cesium.Cartesian3.fromDegrees(longitude, latitude, 0)
      const heightPosition = Cesium.Cartesian3.fromDegrees(longitude, latitude, height * heightScale)

      const graphic = new mars3d.graphic.PolylineEntity({
        positions: [surfacePosition, heightPosition],
        style: {
          width: 4,
          color: color
        },
        attr: { gdp: height }
      })
      graphicLayer.addGraphic(graphic)
    }
  }
}

```


## index.html

```html
<!-- 2017-12-7 14:56:03 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
<!DOCTYPE html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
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
    <title>柱状线 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d,mars3d-echarts"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <link href="/css/UnidreamLED.css" rel="stylesheet" />

    <link href="./f45_vline.css" rel="stylesheet"  />
    <script src="./f45_vline.js"></script>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="populationView">
      <!-- 实有人口 -->
      <div class="realPopulation">
        <div class="populationView_text">
          <span class="firstBox text_population">实有人口</span>
          <span class="firstBox text_icon">/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/</span>
        </div>

        <div class="container">
          <div class="comment populationNumber">
            <span class="columnar"></span>
            <span class="number">250685</span>
            <p class="text-num">实有人口（人）</p>
          </div>

          <div class="comment birthRate">
            <span class="columnar"></span>
            <span class="number">12.6%</span>
            <p class="text-num">人口出生率</p>
          </div>

          <div class="comment deathRate">
            <span class="columnar"></span>
            <span class="number">57.0%</span>
            <p class="text-num">人口死亡率</p>
          </div>
        </div>
        <div id="population" class="population"></div>
      </div>

      <!-- 人口结构 -->
      <div class="populationStructure">
        <div class="populationView_text">
          <span class="firstBox text_population">人口结构</span>
          <span class="firstBox text_icon">/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/</span>
        </div>
        <div class="male">
          <span class="genderIcon genderIcon-nan1"></span>
          <span>男性</span>
        </div>
        <div class="female">
          <span class="genderIcon genderIcon-nv1"></span>
          <span>女性</span>
        </div>
        <div id="structure" class="structure"></div>
      </div>

      <!-- 老龄化分析 -->
      <div class="aging">
        <div class="populationView_text">
          <span class="firstBox text_population">老龄化分析</span>
          <span class="firstBox text_icon">/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/</span>
        </div>
        <span class="man_icon genderIcon genderIcon-nan"></span>
        <span class="woman_icon genderIcon genderIcon-nv"></span>
        <div class="man_display">
          <span class="genderIcon genderIcon-nan"></span>
          <span>38.53%</span>
        </div>
        <div class="woman_display">
          <span class="genderIcon genderIcon-nv"></span>
          <span>61.49%</span>
        </div>

        <div id="agingAnalysis" class="agingAnalysis"></div>
      </div>
    </div>


    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //Echart图表 f45_vline.js
        // eslint-disable-next-line no-undef
        initEcharts()
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsIcon } from "@mars/components/MarsUI"
import * as echarts from "echarts"
import { useEffect } from "react"
import "./index.less"

// 实有人口
function initRealPopulation(dom: any) {
  const realEcharts = echarts.init(dom)
  const realPopulationOption = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow"
      }
    },
    grid: {
      top: "30%",
      left: "3%",
      right: "4%",
      bottom: "-10%",
      containLabel: true
    },
    xAxis: {
      type: "value",
      boundaryGap: [0, 0.5],
      show: false
    },
    yAxis: {
      type: "category",
      data: ["常住人口", "流动人口"],
      axisLabel: {
        show: true,
        color: "#fff" // 坐标轴文字颜色}
      },
      axisLine: {
        show: false
      }
    },
    series: [
      {
        type: "bar",
        label: {
          show: true,
          color: "#fff",
          fontSize: 10
        },
        data: [130365, 52729],
        itemStyle: {
          borderRadius: [15, 15, 15, 15],
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            {
              offset: 0,
              color: "#4d68ee" // 0%处的颜色
            },
            {
              offset: 0.6,
              color: "#25b1f5" // 50%处的颜色
            },
            {
              offset: 1,
              color: "#01f5ff" // 100%处的颜色
            }
          ])
        }
      }
    ]
  }
  realEcharts.setOption(realPopulationOption)

  window.addEventListener("resize", function () {
    realEcharts.resize()
  })
}
// 人口结构
function initPopulationStructure(dom: any) {
  const structureEcharts = echarts.init(dom)
  const structureOption = {
    tooltip: {
      trigger: "item"
    },
    legend: {
      textStyle: {
        color: "#fff"
      },

      top: "8%",
      left: "center",
      icon: "circle",
      itemWidth: 10
    },
    color: ["#a20bd1", "#b2ba00", "#49ad00", "#03dfa7", "#8185b3", "#4c67eb", "#ab7900"],
    series: [
      {
        name: "男性",
        type: "pie",
        radius: ["60%", "40%"],
        center: ["25%", "65%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "inner",
          formatter: "{d}%",
          fontSize: 10
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "10",
            fontWeight: "bold",
            color: "#fff"
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 1048, name: "0-0.6" },
          { value: 735, name: "0.6-2" },
          { value: 580, name: "3-6" },
          { value: 484, name: "7-14" },
          { value: 300, name: "15-35" },
          { value: 300, name: "36-60" },
          { value: 300, name: "61以上" }
        ]
      },
      {
        name: "女性",
        type: "pie",
        radius: ["60%", "40%"],
        center: ["75%", "65%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "inner",
          formatter: "{d}%",
          fontSize: 10
        },
        data: [
          { value: 148, name: "0-0.6" },
          { value: 735, name: "0.6-2" },
          { value: 580, name: "3-6" },
          { value: 484, name: "7-14" },
          { value: 300, name: "15-35" },
          { value: 300, name: "36-60" },
          { value: 300, name: "61以上" }
        ]
      }
    ]
  }
  structureEcharts.setOption(structureOption)

  window.addEventListener("resize", function () {
    structureEcharts.resize()
  })
}

// 人口老龄化分析
function initAging(dom: any) {
  const agingEcharts = echarts.init(dom)
  const agingOption = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "shadow" // 默认为直线，可选为：'line' | 'shadow'
      },
      formatter: function (params: any) {
        return "女性：" + params[0].value + "<br/>男性：" + Math.abs(params[1].value)
      }
    },
    color: ["#c145c5", "#21b8f6"],
    grid: {
      x: 0,
      y: 0,
      x2: 0,
      y2: 0,
      top: "10%",
      left: "10%",
      containLabel: true
    },
    xAxis: [
      {
        type: "value",
        axisTick: {
          show: false
        },
        show: false
      }
    ],
    yAxis: [
      {
        type: "category",
        data: ["60-65岁", "65-70岁", "70-75岁", "75-80岁", "80岁以上"],
        axisLabel: {
          color: "#fff" // 坐标轴文字颜色
        }
      }
    ],

    series: [
      {
        type: "bar",
        stack: "总量",
        label: {
          show: false
        },
        emphasis: {
          focus: "series"
        },

        data: [700, 300, 330, 160, 70],
        barCategoryGap: "50%",
        itemStyle: {
          borderRadius: [15, 15, 15, 15]
        }
      },
      {
        type: "bar",
        stack: "总量",
        label: {
          show: false,
          position: "left"
        },
        emphasis: {
          focus: "series"
        },
        data: [-800, -400, -350, -200, -100],
        itemStyle: {
          borderRadius: [15, 15, 15, 15]
        }
      }
    ]
  }
  agingEcharts.setOption(agingOption)

  window.addEventListener("resize", function () {
    agingEcharts.resize()
  })
}

function UIComponent() {
  useEffect(() => {
    const realPopulationDom = document.getElementById("population")
    const populationStructureDom = document.getElementById("structure")
    const agingDom = document.getElementById("agingAnalysis")

    initRealPopulation(realPopulationDom)
    initPopulationStructure(populationStructureDom)
    initAging(agingDom)
  })

  return (
    <MarsPannel visible={true} top={10} right={10} bottom={"auto"} width={386}>
      <div className="populationView">
        {/* 实有人口 */}
        <div className="realPopulation">
          <div className="populationView_text">
            <span className="firstBox text_population">实有人口</span>
            <span className="firstBox text_icon">
              /&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/
            </span>
          </div>

          <div className="container">
            <div className="comment populationNumber">
              <span className="columnar"></span>
              <span className="number">250685</span>
              <p className="text-num">实有人口（人）</p>
            </div>

            <div className="comment birthRate">
              <span className="columnar"></span>
              <span className="number">12.6%</span>
              <p className="text-num">人口出生率</p>
            </div>

            <div className="comment deathRate">
              <span className="columnar"></span>
              <span className="number">57.0%</span>
              <p className="text-num">人口死亡率</p>
            </div>
          </div>
          <div id="population" className="population"></div>
        </div>

        {/* 人口结构 */}
        <div className="populationStructure">
          <div className="populationView_text">
            <span className="firstBox text_population">人口结构</span>
            <span className="firstBox text_icon">
              /&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/
            </span>
          </div>
          <div className="male">
            <MarsIcon icon="boy-two" width="35" color="#00f6ff" />
            <span>男性</span>
          </div>
          <div className="female">
            <MarsIcon icon="girl" width="35" color="#ff6ac4" />
            <span>女性</span>
          </div>
          <div id="structure" className="structure"></div>
        </div>

        {/* 老龄化分析 */}
        <div className="aging">
          <div className="populationView_text">
            <span className="firstBox text_population">老龄化分析</span>
            <span className="firstBox text_icon">
              /&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/
            </span>
          </div>
          <span className="man_icon">
            <MarsIcon icon="boy-two" width="35" color="#00f6ff" />
          </span>
          <span className="woman_icon">
            <MarsIcon icon="girl" width="35" color="#ff6ac4" />
          </span>
          <div className="man_display">
            <MarsIcon icon="boy-two" color="#00f6ff" />
            <span>38.53%</span>
          </div>
          <div className="woman_display">
            <MarsIcon icon="girl" color="#ff6ac4" />
            <span>61.49%</span>
          </div>

          <div id="agingAnalysis" className="agingAnalysis"></div>
        </div>
      </div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" bottom="auto" width="386">
    <div class="populationView">
      <!-- 实有人口 -->
      <div class="realPopulation">
        <div class="populationView_text">
          <span class="firstBox text_population">实有人口</span>
          <span class="firstBox text_icon">/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/</span>
        </div>

        <div class="container">
          <div class="comment populationNumber">
            <span class="columnar"></span>
            <span class="number">250685</span>
            <p class="text-num">实有人口（人）</p>
          </div>

          <div class="comment birthRate">
            <span class="columnar"></span>
            <span class="number">12.6%</span>
            <p class="text-num">人口出生率</p>
          </div>

          <div class="comment deathRate">
            <span class="columnar"></span>
            <span class="number">57.0%</span>
            <p class="text-num">人口死亡率</p>
          </div>
        </div>
        <div id="population" class="population"></div>
      </div>

      <!-- 人口结构 -->
      <div class="populationStructure">
        <div class="populationView_text">
          <span class="firstBox text_population">人口结构</span>
          <span class="firstBox text_icon">/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/</span>
        </div>
        <div class="male">
          <mars-icon icon="boy-two" width="35" color="#00f6ff" />
          <span>男性</span>
        </div>
        <div class="female">
          <mars-icon icon="girl" width="35" color="#ff6ac4" />
          <span>女性</span>
        </div>
        <div id="structure" class="structure"></div>
      </div>

      <!-- 老龄化分析 -->
      <div class="aging">
        <div class="populationView_text">
          <span class="firstBox text_population">老龄化分析</span>
          <span class="firstBox text_icon">/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/&nbsp;/</span>
        </div>
        <span class="man_icon">
          <mars-icon icon="boy-two" width="35" color="#00f6ff" />
        </span>
        <span class="woman_icon">
          <mars-icon icon="girl" width="35" color="#ff6ac4" />
        </span>
        <div class="man_display">
          <mars-icon icon="boy-two" color="#00f6ff" />
          <span>38.53%</span>
        </div>
        <div class="woman_display">
          <mars-icon icon="girl" color="#ff6ac4" />
          <span>61.49%</span>
        </div>

        <div id="agingAnalysis" class="agingAnalysis"></div>
      </div>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted } from "vue"

import * as echarts from "echarts"

onMounted(() => {
  const realPopulationDom = document.getElementById("population")
  const populationStructureDom = document.getElementById("structure")
  const agingDom = document.getElementById("agingAnalysis")

  initRealPopulation(realPopulationDom)
  initPopulationStructure(populationStructureDom)
  initAging(agingDom)
})

// 实有人口
function initRealPopulation(dom: any) {
  const realEcharts = echarts.init(dom)
  const realPopulationOption = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow"
      }
    },
    grid: {
      top: "30%",
      left: "3%",
      right: "4%",
      bottom: "-10%",
      containLabel: true
    },
    xAxis: {
      type: "value",
      boundaryGap: [0, 0.5],
      show: false
    },
    yAxis: {
      type: "category",
      data: ["常住人口", "流动人口"],
      axisLabel: {
        show: true,
        color: "#fff" // 坐标轴文字颜色}
      },
      axisLine: {
        show: false
      }
    },
    series: [
      {
        type: "bar",
        label: {
          show: true,
          color: "#fff",
          fontSize: 10
        },
        data: [130365, 52729],
        itemStyle: {
          borderRadius: [15, 15, 15, 15],
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            {
              offset: 0,
              color: "#4d68ee" // 0%处的颜色
            },
            {
              offset: 0.6,
              color: "#25b1f5" // 50%处的颜色
            },
            {
              offset: 1,
              color: "#01f5ff" // 100%处的颜色
            }
          ])
        }
      }
    ]
  }
  realEcharts.setOption(realPopulationOption)

  window.addEventListener("resize", function () {
    realEcharts.resize()
  })
}
// 人口结构
function initPopulationStructure(dom: any) {
  const structureEcharts = echarts.init(dom)
  const structureOption = {
    tooltip: {
      trigger: "item"
    },
    legend: {
      textStyle: {
        color: "#fff"
      },

      top: "8%",
      left: "center",
      icon: "circle",
      itemWidth: 10
    },
    color: ["#a20bd1", "#b2ba00", "#49ad00", "#03dfa7", "#8185b3", "#4c67eb", "#ab7900"],
    series: [
      {
        name: "男性",
        type: "pie",
        radius: ["60%", "40%"],
        center: ["25%", "65%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "inner",
          formatter: "{d}%",
          fontSize: 10
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "10",
            fontWeight: "bold",
            color: "#fff"
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 1048, name: "0-0.6" },
          { value: 735, name: "0.6-2" },
          { value: 580, name: "3-6" },
          { value: 484, name: "7-14" },
          { value: 300, name: "15-35" },
          { value: 300, name: "36-60" },
          { value: 300, name: "61以上" }
        ]
      },
      {
        name: "女性",
        type: "pie",
        radius: ["60%", "40%"],
        center: ["75%", "65%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "inner",
          formatter: "{d}%",
          fontSize: 10
        },
        data: [
          { value: 148, name: "0-0.6" },
          { value: 735, name: "0.6-2" },
          { value: 580, name: "3-6" },
          { value: 484, name: "7-14" },
          { value: 300, name: "15-35" },
          { value: 300, name: "36-60" },
          { value: 300, name: "61以上" }
        ]
      }
    ]
  }
  structureEcharts.setOption(structureOption)

  window.addEventListener("resize", function () {
    structureEcharts.resize()
  })
}

// 人口老龄化分析
function initAging(dom: any) {
  const agingEcharts = echarts.init(dom)
  const agingOption = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "shadow" // 默认为直线，可选为：'line' | 'shadow'
      },
      formatter: function (params: any) {
        return "女性：" + params[0].value + "<br/>男性：" + Math.abs(params[1].value)
      }
    },
    color: ["#c145c5", "#21b8f6"],
    grid: {
      x: 0,
      y: 0,
      x2: 0,
      y2: 0,
      top: "10%",
      left: "10%",
      containLabel: true
    },
    xAxis: [
      {
        type: "value",
        axisTick: {
          show: false
        },
        show: false
      }
    ],
    yAxis: [
      {
        type: "category",
        data: ["60-65岁", "65-70岁", "70-75岁", "75-80岁", "80岁以上"],
        axisLabel: {
          color: "#fff" // 坐标轴文字颜色
        }
      }
    ],

    series: [
      {
        type: "bar",
        stack: "总量",
        label: {
          show: false
        },
        emphasis: {
          focus: "series"
        },

        data: [700, 300, 330, 160, 70],
        barCategoryGap: "50%",
        itemStyle: {
          borderRadius: [15, 15, 15, 15]
        }
      },
      {
        type: "bar",
        stack: "总量",
        label: {
          show: false,
          position: "left"
        },
        emphasis: {
          focus: "series"
        },
        data: [-800, -400, -350, -200, -100],
        itemStyle: {
          borderRadius: [15, 15, 15, 15]
        }
      }
    ]
  }
  agingEcharts.setOption(agingOption)

  window.addEventListener("resize", function () {
    agingEcharts.resize()
  })
}
</script>
<style scoped lang="less">
.genderIcon {
  font-family: "GenderIcon" !important;
  font-size: 30px;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.genderIcon-nan:before {
  content: "\e6a6";
}
.genderIcon-nv:before {
  content: "\e6a7";
}
.genderIcon-nan1:before {
  content: "\e6c2";
}
.genderIcon-nv1:before {
  content: "\e6c3";
}
.populationView {
  height: calc(100% - 80px);
}
.realPopulation{
  width: 100%;
  /* height: 35.5%; */
  border: 1px solid rgb(11, 59, 75);
  margin-bottom: 1.066667rem;
  background: linear-gradient(to left, #3897cf, #3897cf) left top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) right top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) left bottom no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left bottom no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat, linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat;
  background-size: 1px 20px, 20px 1px, 1px 20px, 20px 1px;
  background-color: rgba(0, 0, 0, 0.3);
}
.populationStructure{
width: 100%;
  /* height: 35.5%; */
  border: 1px solid rgb(11, 59, 75);
  margin-bottom: 1.066667rem;
  background: linear-gradient(to left, #3897cf, #3897cf) left top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) right top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) left bottom no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left bottom no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat, linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat;
  background-size: 1px 20px, 20px 1px, 1px 20px, 20px 1px;
  background-color: rgba(0, 0, 0, 0.3);
}
.aging {
  width: 100%;
  /* height: 35.5%; */
  border: 1px solid rgb(11, 59, 75);
  background: linear-gradient(to left, #3897cf, #3897cf) left top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right top no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) right top no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) left bottom no-repeat, linear-gradient(to bottom, #3897cf, #3897cf) left bottom no-repeat,
    linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat, linear-gradient(to left, #3897cf, #3897cf) right bottom no-repeat;
  background-size: 1px 20px, 20px 1px, 1px 20px, 20px 1px;
  background-color: rgba(0, 0, 0, 0.3);
}
.populationView_text {
  margin-top: 20px;
  padding-left: 6px;
  width: 100%;
  height: 20px;
}
.firstBox {
  margin-left: 10px;
}
.text_icon {
  font-weight: bold;
  color: rgb(6, 84, 123);
}

/* 实有人口数据显示样式 */
.comment {
  position: absolute;
  top: 40px;
  left: 10px;
  width: 33%;
  height: 80px;
}
.populationNumber {
  left: 10px;
}
.birthRate {
  left: 133px;
}
.deathRate {
  left: 266px;
}

.columnar {
  float: left;
  display: block;
  margin-top: 16px;
  width: 8px;
  height: 50px;
  background-color: #0e6de9;
}
.birthRate .columnar {
  background-color: #00af6d;
}

.deathRate .columnar {
  background-color: #b150d9;
}
.number {
  display: block;
  margin-left: 20px;
  margin-top: 10px;
  font-size: 26px;
  color: #1ae9f1;
  font-family: "UnidreamLED", "Helvetica Neue", Helvetica, Arial, sans-serif;
}
.text-num {
  display: block;
  position: absolute;
  left: 20px;
  bottom: 0;
}
/* 人口结构样式 */
.male {
  position: absolute;
  top: 435px;
  left: 21%;
  width: 8%;
  height: 8%;
  text-align: center;
  border-radius: 20px;
  font-size: 10px;
}
.female {
  position: absolute;
  top: 440px;
  left: 68.5%;
  width: 8%;
  height: 8%;
  text-align: center;
  border-radius: 20px;
  font-size: 10px;
}
.genderIcon-nan1 {
  color: #00f6ff;
}
.genderIcon-nv1 {
  color: #ff6ac4;
}
/* 老龄化分析样式 */
.man_icon {
  position: relative;
  top: 10%;
  left: 25%;
  width: 8%;
  height: 8%;
  color: rgb(43, 167, 244);
}
.woman_icon {
  position: relative;
  top: 10%;
  left: 37%;
  width: 8%;
  height: 8%;
  color: rgb(201, 25, 199);
}

.man_display {
  position: absolute;
  top: 620px;
  left: 70%;
  width: 100px;
  font-size: 17px;
  text-align: center;
  border: 1px solid rgb(43, 167, 244);
  color: rgb(43, 167, 244);
  background-color: rgba(21, 180, 192, 0.3);
  border-radius: 4px;
  padding: 5px;
  * {
    vertical-align: middle;
  }
  :deep(svg) {
    font-size: 25px;
    vertical-align: middle;
  }
}
.woman_display {
  position: absolute;
  top: 670px;
  left: 70%;
  width: 100px;
  font-size: 17px;
  border: 1px solid rgb(201, 25, 199);
  text-align: center;
  color: rgb(201, 25, 199);
  background-color: rgba(201, 25, 199, 0.3);
  border-radius: 4px;
  padding: 5px;
  * {
    vertical-align: middle;
  }
  :deep(svg) {
    font-size: 25px;
    vertical-align: middle;
  }
}

/* echarts 图表容器 */
.population {
  margin-top: 55px;
  width: 100%;
  height: 125px;
}
.structure {
  margin-top: -13px;
  width: 100%;
  height: 300px;
}
.agingAnalysis {
  width: 58%;
  height: 150px;
}
</style>

```

