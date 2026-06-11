# 建筑物立体面

> **分类路径**: 矢量图层 > GeoJson矢量图层  
> **Main 路径**: `layer-graphic/geojson/buildings`  
> **缩略图**: `layerg-geojson-buildings.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | echarts, mars3d |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `echart-buildings.less` | 4740 |
| `geojson_buildings.css` | 4536 |
| `geojson_buildings.js` | 10915 |
| `index.html` | 4642 |
| `index.tsx` | 13569 |
| `index.vue` | 17755 |
| `map.js` | 2267 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.752136, lng: 117.269021, alt: 3782, heading: 338, pitch: -23 }
  },
  terrain: { show: false }
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map
  map.basemap = 2017 // 蓝色底图

  globalMsg("文件数据较大，正在加载数据，请稍等片刻……")
  showLoading()

  const colorHash = {
    10: "#FFEDA0",
    15: "#FED976",
    20: "#FEB24C",
    25: "#FD8D3C",
    30: "#FC4E2A",
    35: "#E31A1C",
    40: "#BD0026",
    450000: "#800026"
  }

  const geoJsonLayer = new mars3d.layer.GeoJsonLayer({
    name: "建筑物面",
    url: "//data.mars3d.cn/file/geojson/buildings-hf.json",
    symbol: {
      type: "polygonC", // 大数据面类型，效率高
      styleOptions: {
        color: "#0d3685",
        opacity: 1.0,
        outline: false
      },
      callback: function (attr, styleOpt) {
        const floor = Number(attr.floor || 1)
        const diffHeight = floor * 5
        for (const key in colorHash) {
          if (floor <= parseInt(key)) {
            return { height: 0, diffHeight: diffHeight, color: colorHash[key] }
          }
        }
        return { height: 0, diffHeight: diffHeight }
      }
    },
    popup: "all"
  })
  map.addLayer(geoJsonLayer)

  // 绑定事件
  geoJsonLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)

    hideLoading() // 关闭
  })

  // 在layer上绑定监听事件
  geoJsonLayer.on(mars3d.EventType.click, function (event) {
    const pickedItem = event.graphic.attr
    console.log("单击了合并对象中的单个值为", pickedItem)
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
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
  <meta name="author" content="火星科技 http://mars3d.cn " />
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
  <title>立体建筑物GeoJson图层 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,web-icons,bootstrap,layer,toastr,nprogress,haoutil,echarts,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
  <link href="/css/UnidreamLED.css" rel="stylesheet" />

  <link href="./geojson_buildings.css" rel="stylesheet" />
  <script src="./geojson_buildings.js"></script>
</head>

<body class="dark">
  <div id="mars3dContainer" class="mars3d-container"></div>

  <!-- 右侧图表面板-->
  <div class="achart_container">
    <div class="right_item">
      <div class="_item_top">
        <div class="_item_title">接入建筑栋数</div>
      </div>
      <div class="_item_row _item_full_box_width justify-between">
        <div class="row1 flex-1">
          <img src="./img/icon/监测建筑.png" alt="" class="icon" />
          <div class="row1_right">
            <div class="right_title">87</div>
            <div class="right_sub_title">监测建筑</div>
          </div>
        </div>
        <div class="row1 flex-1 ml">
          <img src="./img/icon/监测面积.png" alt="" class="icon" />
          <div class="row1_right">
            <div class="right_title">2021</div>
            <div class="right_sub_title">监测面积(万m²)</div>
          </div>
        </div>
      </div>
      <div class="_item_row" style="align-items: flex-start">
        <div class="row3">
          <div class="_item_row_box3">
            <div class="ring1">
              <div id="ring"></div>
            </div>
          </div>
        </div>
        <div class="row2 flex items-center">
          <div class="_item_row_box2">
            <div class="box2_item" count="64">办公建筑</div>
            <div class="box2_item1" count="1">综合建筑</div>
            <div class="box2_item2" count="4">商场建筑</div>
            <div class="box2_item3" count="10">宾馆饭店</div>
            <div class="box2_item4" count="1">医疗卫生</div>
            <div class="box2_item5" count="1">文化教育</div>
          </div>
        </div>
      </div>
    </div>
    <div class="right_item bg">
      <div class="right_item">
        <div class="_item_top">
          <div class="_item_title">各类建筑接入情况</div>
        </div>
        <div class="_item_full_box">
          <div class="bar">
            <div id="bar"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="right_item bg">
      <div class="right_item">
        <div class="_item_top">
          <div class="_item_title">能耗趋势</div>
        </div>
        <div class="_item_full_box">
          <div class="bar">
            <div id="line" class="bar_chart"></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    function initUI() {
      initEcharts()
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"
import * as echarts from "echarts"
import { useEffect } from "react"
import "./echart-buildings.less"

function initEcharts() {
  const domRing = document.getElementById("ring")

  // 饼形图
  const myChart = echarts.init(domRing)
  const option = {
    backgroundColor: "transparent",
    legend: {
      show: false,
      top: "0%",
      left: "center",
      icon: "roundRect",
      itemWidth: 8,
      textStyle: {
        fontSize: fontSize(0.68)
      }
    },

    series: [
      {
        type: "pie",
        radius: "80%",
        center: ["50%", "50%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderType: "solid",
          borderColor: "#ffffff"
        },
        emphasis: {
          scale: false,
          scaleSize: 2
        },
        label: {
          show: true,
          position: "center",
          lineHeight: 28,
          formatter: () => {
            return ""
          },
          emphasis: {
            formatter: (params: any) => {
              return "{p|" + params.data.name + "}\n{nm|" + params.data.value + "}"
            }
          },
          rich: {
            p: {
              width: 130,
              itemWidth: 100,
              color: "#fff",
              fontSize: fontSize(1),
              lineHeight: fontSize(1),
              fontWeight: "bold"
              //   backgroundColor: "rgba(15, 21, 70, 1)", // 覆盖index=0时的数据
            },
            nm: {
              width: 130,
              itemWidth: 100,
              color: "#fff",
              fontSize: fontSize(1.5),
              lineHeight: fontSize(1.625),
              fontWeight: "bold"
              //   backgroundColor: "rgba(15, 21, 70, 1)", // 覆盖index=0时的数据
            }
          }
        },
        labelLine: {
          show: false
        },
        data: [
          {
            value: 64,
            name: "办公建筑",
            itemStyle: {
              color: "rgba(14,227,247, 0.58)"
            }
          },
          {
            value: 1,
            name: "综合建筑",
            itemStyle: {
              color: "rgba(255,113,94, 0.58)"
            }
          },
          {
            value: 4,
            name: "商场建筑",
            itemStyle: {
              color: "rgba(254,  217,  118, 0.64)"
            }
          },
          {
            value: 10,
            name: "宾馆饭店",
            itemStyle: {
              color: "rgba(234,94,230, 0.64)"
            }
          },
          {
            value: 1,
            name: "医疗卫生",
            itemStyle: {
              color: "rgba(94, 225, 186, 0.58)"
            }
          },
          {
            value: 1,
            name: "文化教育",
            itemStyle: {
              color: "rgba(113, 204, 78, 0.58)"
            }
          }
        ]
      }
    ]
  }
  myChart.setOption(option)

  // 柱状图
  const domBar = document.getElementById("bar")
  const myChart2 = echarts.init(domBar, "dark")
  const option2 = {
    backgroundColor: "transparent",

    tooltip: {
      trigger: "axis",
      show: true,
      confine: true,
      textStyle: {
        align: "left"
      },
      formatter: function (item: any) {
        let html = `${item[0].name}:${item[0].data}`
        item.slice(1).forEach((s: any) => {
          if (s.seriesName.indexOf("series") === -1) {
            html += `<br/> ${s.seriesName}:${s.data}`
          }
        })
        return html
      },
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "none" // cross 默认为直线，可选为：'line' | 'shadow'
      }
    },
    legend: {
      show: false,
      top: "5%",
      left: "center",
      icon: "roundRect",
      itemWidth: 8,
      textStyle: {
        fontSize: fontSize(0.6875)
      }
    },
    grid: {
      left: "0%",
      right: "0%",
      top: "20%",
      bottom: "5%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: ["办公建筑", "综合建筑", "商场建筑", "宾馆饭店", "医疗卫生", "文化教育"],
      axisTick: {
        alignWithLabel: false,
        show: true,
        lineStyle: {
          color: "#ccc"
        }
      },
      axisLabel: {
        fontSize: fontSize(0.6875),
        interval: 0,
        padding: [10, 0, 0, 0]
      },
      axisLine: {
        lineStyle: {
          color: "#ccc"
        }
      },
      splitLine: {
        show: false
      },
      show: true
    },

    yAxis: {
      max: 70,
      name: "栋",
      nameTextStyle: {
        // color: "rgba(217, 35, 35, 1)",
        align: "right",
        verticalAlign: "middle",
        borderDashOffset: 0,
        padding: [6, 6, 6, 6]
      },
      axisLabel: {
        // color: '#ff0000',
        fontSize: fontSize(0.6875),
        interval: 0,
        padding: [0, 0, 0, 0]
      },
      splitLine: {
        show: false
      },
      axisLine: {
        lineStyle: {
          color: "#ccc"
        }
      },
      axisTick: {
        alignWithLabel: false,
        show: true,
        lineStyle: {
          color: "#ccc"
        }
      }
    },
    series: [
      {
        name: "dotted",
        type: "pictorialBar",
        symbol: "rect",
        barGap: "-100%",
        showBackground: true,
        itemStyle: {
          color: "rgba(14,227,247, 1)"
        },
        symbolRepeat: true,
        symbolSize: [12, 4],
        symbolMargin: 1,
        data: [64, 1, 4, 10, 1, 1],
        z: -8
      },
      {
        type: "bar",
        itemStyle: {
          color: "rgba(0,0,0,0.2)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -9,
        showBackground: true,

        data: [70, 70, 70, 70, 70, 70]
      }
    ]
  }
  myChart2.setOption(option2)

  // 折线图
  const domLine = document.getElementById("line")
  const myChart3 = echarts.init(domLine, "dark")
  const option3 = {
    backgroundColor: "transparent",

    tooltip: {
      trigger: "axis",
      show: true,
      confine: true,
      textStyle: {
        align: "left"
      },
      formatter: function (item: any) {
        let html = item[0].axisValue * 1 + "月"
        item.slice(0).forEach((s: any) => {
          if (s.seriesName.indexOf("series") === -1) {
            html += `<br/> ${s.seriesName}:${s.data}%`
          }
        })
        return html
        // return  '{b0}<br/>{a1}: {c1}<br/>{a2}: {c2}'
      },
      // formatter: '{b0}<br/>{a1}: {c1}<br/>{a2}: {c2}',
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "none" // 默认为直线，可选为：'line' | 'shadow'
      }
    },
    legend: {
      show: true,
      // data:[""]
      top: "0%",
      left: "center",
      icon: "circle",
      type: "scroll",
      itemHeight: fontSize(0.5),
      itemWidth: fontSize(0.5),
      textStyle: {
        fontSize: fontSize(0.6)
      }
    },
    grid: {
      left: "0%",
      right: "0%",
      top: "18%",
      bottom: "5%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"],
      axisTick: {
        alignWithLabel: false,
        show: true,
        lineStyle: {
          color: "#ccc"
        }
      },
      axisLine: {
        lineStyle: {
          color: "#ccc"
        }
      },
      axisLabel: {
        // X轴文字样式
        fontSize: fontSize(0.6875),
        interval: 0,
        padding: [10, 0, 0, 0]
      },
      splitLine: {
        show: false
      },
      show: true
    },
    yAxis: {
      // max:100,
      type: "value",
      name: "kwh",
      axisLabel: {
        fontSize: fontSize(0.6875),
        interval: 0,
        padding: [0, 0, 0, 0]
      },
      nameLocation: "end",
      nameTextStyle: {
        align: "right",
        verticalAlign: "middle",
        borderDashOffset: 0,
        padding: [6, 6, 6, 6]
      },
      splitLine: { show: false },
      axisLine: {
        lineStyle: {
          color: "#ccc"
        }
      },
      axisTick: {
        alignWithLabel: false,
        show: true,
        lineStyle: {
          color: "#ccc"
        }
      }
    },
    series: [
      {
        name: "办公建筑",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(14,227,247,1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [4, 3, 5, 4, 0]
      },
      {
        name: "综合建筑",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(255,113,94, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [0.8, 0.6, 1, 0.6, 0]
      },
      {
        name: "商场建筑",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(254,  217,  118, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [0.6, 0.5, 0.8, 0.4, 0]
      },
      {
        name: "宾馆饭店",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(234,94,230, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: []
      },
      {
        name: "医疗卫生",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(94, 225, 186, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [1, 1, 1]
      },
      {
        name: "文化教育",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(113, 204, 78, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [1, 2, 1, 1, 2]
      },
      {
        type: "bar",
        itemStyle: {
          color: "rgba(0,0,0,0.2)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -9,
        showBackground: true,
        data: [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]
      }
    ]
  }
  myChart3.setOption(option3)
}

function fontSize(res: number) {
  return res * 16
}

function UIComponent(props) {
  useEffect(() => {
    initEcharts()
  })
  return (
    <MarsPannel visible={true} top="40" right="10" bottom="75" width="450">
      <div className="bg">
        <div className="_item_top">
          <div className="_item_title">接入建筑栋数</div>
        </div>
        <div className="_item_row _item_full_box_width justify-between">
          <div className="row1 flex-1">
            <img src="/img/icon/监测建筑.png" alt="" className="icon" />
            <div className="row1_right">
              <div className="right_title">87</div>
              <div className="right_sub_title">监测建筑</div>
            </div>
          </div>
          <div className="row1 flex-1 ml">
            <img src="/img/icon/监测面积.png" alt="" className="icon" />
            <div className="row1_right">
              <div className="right_title">2021</div>
              <div className="right_sub_title">监测面积(万m²)</div>
            </div>
          </div>
        </div>
        <div className="_item_row" style={{ alignItems: "flex-start" }}>
          <div className="row3">
            <div className="_item_row_box3">
              <div className="ring1">
                <div id="ring"></div>
              </div>
            </div>
          </div>
          <div className="row2 flex items-center">
            <div className="_item_row_box2">
              <div className="box2_item">办公建筑</div>
              <div className="box2_item1">综合建筑</div>
              <div className="box2_item2">商场建筑</div>
              <div className="box2_item3">宾馆饭店</div>
              <div className="box2_item4">医疗卫生</div>
              <div className="box2_item5">文化教育</div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg">
        <div className="right_item">
          <div className="_item_top item_bottom">
            <div className="_item_title">各类建筑接入情况</div>
          </div>
          <div className="_item_full_box">
            <div className="bar">
              <div id="bar"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg container-last-chart">
        <div className="right_item">
          <div className="_item_top item_bottom">
            <div className="_item_title">能耗趋势</div>
          </div>
          <div className="_item_full_box">
            <div className="bar">
              <div id="line" className="bar_chart"></div>
            </div>
          </div>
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
  <mars-dialog :visible="true" top="10" right="10" bottom="40" width="450">
    <!-- 右侧图表面板-->
    <div class="bg">
      <div class="_item_top">
        <div class="_item_title">接入建筑栋数</div>
      </div>
      <div class="_item_row _item_full_box_width justify-between">
        <div class="row1 flex-1">
          <img src="/img/icon/监测建筑.png" alt="" class="icon" />
          <div class="row1_right">
            <div class="right_title">87</div>
            <div class="right_sub_title">监测建筑</div>
          </div>
        </div>
        <div class="row1 flex-1 ml">
          <img src="/img/icon/监测面积.png" alt="" class="icon" />
          <div class="row1_right">
            <div class="right_title">2021</div>
            <div class="right_sub_title">监测面积(万m²)</div>
          </div>
        </div>
      </div>
      <div class="_item_row" style="align-items: flex-start">
        <div class="row3">
          <div class="_item_row_box3">
            <div class="ring1">
              <div ref="ring" id="ring"></div>
            </div>
          </div>
        </div>
        <div class="row2 flex items-center">
          <div class="_item_row_box2">
            <div class="box2_item" count="64">办公建筑</div>
            <div class="box2_item1" count="1">综合建筑</div>
            <div class="box2_item2" count="4">商场建筑</div>
            <div class="box2_item3" count="10">宾馆饭店</div>
            <div class="box2_item4" count="1">医疗卫生</div>
            <div class="box2_item5" count="1">文化教育</div>
          </div>
        </div>
      </div>
    </div>
    <div class="bg">
      <div class="right_item">
        <div class="_item_top item_bottom">
          <div class="_item_title">各类建筑接入情况</div>
        </div>
        <div class="_item_full_box">
          <div class="bar">
            <div id="bar" ref="bar"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="bg container-last-chart">
      <div class="right_item">
        <div class="_item_top item_bottom">
          <div class="_item_title">能耗趋势</div>
        </div>
        <div class="_item_full_box">
          <div class="bar">
            <div id="line" ref="line" class="bar_chart"></div>
          </div>
        </div>
      </div>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue"
import * as echarts from "echarts"

const ring = ref()
const line = ref()
const bar = ref()

onMounted(() => {
  nextTick(() => {
    initEcharts()
  })
})

function initEcharts() {
  // 饼形图
  const myChart = echarts.init(ring.value)
  const option = {
    backgroundColor: "transparent",
    legend: {
      show: false,
      top: "0%",
      left: "center",
      icon: "roundRect",
      itemWidth: 8,
      textStyle: {
        fontSize: fontSize(0.68)
      }
    },

    series: [
      {
        type: "pie",
        radius: "80%",
        center: ["50%", "50%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderType: "solid",
          borderColor: "#ffffff"
        },
        emphasis: {
          scale: false,
          scaleSize: 2
        },
        label: {
          show: true,
          position: "center",
          lineHeight: 28,
          formatter: () => {
            return ""
          },
          emphasis: {
            formatter: (params: any) => {
              return "{p|" + params.data.name + "}" + "\n{nm|" + params.data.value + "}"
            }
          },
          rich: {
            p: {
              width: 130,
              itemWidth: 100,
              color: "#fff",
              fontSize: fontSize(1),
              lineHeight: fontSize(1),
              fontWeight: "bold"
              //   backgroundColor: "rgba(15, 21, 70, 1)", // 覆盖index=0时的数据
            },
            nm: {
              width: 130,
              itemWidth: 100,
              color: "#fff",
              fontSize: fontSize(1.5),
              lineHeight: fontSize(1.625),
              fontWeight: "bold"
              //   backgroundColor: "rgba(15, 21, 70, 1)", // 覆盖index=0时的数据
            }
          }
        },
        labelLine: {
          show: false
        },
        data: [
          {
            value: 64,
            name: "办公建筑",
            itemStyle: {
              color: "rgba(14,227,247, 0.58)"
            }
          },
          {
            value: 1,
            name: "综合建筑",
            itemStyle: {
              color: "rgba(255,113,94, 0.58)"
            }
          },
          {
            value: 4,
            name: "商场建筑",
            itemStyle: {
              color: "rgba(254,  217,  118, 0.64)"
            }
          },
          {
            value: 10,
            name: "宾馆饭店",
            itemStyle: {
              color: "rgba(234,94,230, 0.64)"
            }
          },
          {
            value: 1,
            name: "医疗卫生",
            itemStyle: {
              color: "rgba(94, 225, 186, 0.58)"
            }
          },
          {
            value: 1,
            name: "文化教育",
            itemStyle: {
              color: "rgba(113, 204, 78, 0.58)"
            }
          }
        ]
      }
    ]
  }
  myChart.setOption(option)

  // 柱状图
  const myChart2 = echarts.init(bar.value, "dark")
  const option2 = {
    backgroundColor: "transparent",

    tooltip: {
      trigger: "axis",
      show: true,
      confine: true,
      textStyle: {
        align: "left"
      },
      formatter: function (item: any) {
        let html = `${item[0].name}:${item[0].data}`
        item.slice(1).forEach((s: any) => {
          if (s.seriesName.indexOf("series") === -1) {
            html += `<br/> ${s.seriesName}:${s.data}`
          }
        })
        return html
      },
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "none" // cross 默认为直线，可选为：'line' | 'shadow'
      }
    },
    legend: {
      show: false,
      top: "5%",
      left: "center",
      icon: "roundRect",
      itemWidth: 8,
      textStyle: {
        fontSize: fontSize(0.6875)
      }
    },
    grid: {
      left: "0%",
      right: "0%",
      top: "20%",
      bottom: "5%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: ["办公建筑", "综合建筑", "商场建筑", "宾馆饭店", "医疗卫生", "文化教育"],
      axisTick: {
        alignWithLabel: false,
        show: true,
        lineStyle: {
          color: "#ccc"
        }
      },
      axisLabel: {
        fontSize: fontSize(0.6875),
        interval: 0,
        padding: [10, 0, 0, 0]
      },
      axisLine: {
        lineStyle: {
          color: "#ccc"
        }
      },
      splitLine: {
        show: false
      },
      show: true
    },

    yAxis: {
      max: 70,
      name: "栋",
      nameTextStyle: {
        // color: "rgba(217, 35, 35, 1)",
        align: "right",
        verticalAlign: "middle",
        borderDashOffset: 0,
        padding: [6, 6, 6, 6]
      },
      axisLabel: {
        // color: '#ff0000',
        fontSize: fontSize(0.6875),
        interval: 0,
        padding: [0, 0, 0, 0]
      },
      splitLine: {
        show: false
      },
      axisLine: {
        lineStyle: {
          color: "#ccc"
        }
      },
      axisTick: {
        alignWithLabel: false,
        show: true,
        lineStyle: {
          color: "#ccc"
        }
      }
    },
    series: [
      {
        name: "dotted",
        type: "pictorialBar",
        symbol: "rect",
        barGap: "-100%",
        showBackground: true,
        itemStyle: {
          color: "rgba(14,227,247, 1)"
        },
        symbolRepeat: true,
        symbolSize: [12, 4],
        symbolMargin: 1,
        data: [64, 1, 4, 10, 1, 1],
        z: -8
      },
      {
        type: "bar",
        itemStyle: {
          color: "rgba(0,0,0,0.2)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -9,
        showBackground: true,

        data: [70, 70, 70, 70, 70, 70]
      }
    ]
  }
  myChart2.setOption(option2)

  // 折线图
  const myChart3 = echarts.init(line.value, "dark")
  const option3 = {
    backgroundColor: "transparent",

    tooltip: {
      trigger: "axis",
      show: true,
      confine: true,
      textStyle: {
        align: "left"
      },
      formatter: function (item: any) {
        let html = item[0].axisValue * 1 + "月"
        item.slice(0).forEach((s: any) => {
          if (s.seriesName.indexOf("series") === -1) {
            html += `<br/> ${s.seriesName}:${s.data}%`
          }
        })
        return html
        // return  '{b0}<br/>{a1}: {c1}<br/>{a2}: {c2}'
      },
      // formatter: '{b0}<br/>{a1}: {c1}<br/>{a2}: {c2}',
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "none" // 默认为直线，可选为：'line' | 'shadow'
      }
    },
    legend: {
      show: true,
      // data:[""]
      top: "0%",
      left: "center",
      icon: "circle",
      type: "scroll",
      itemHeight: fontSize(0.5),
      itemWidth: fontSize(0.5),
      textStyle: {
        fontSize: fontSize(0.6)
      }
    },
    grid: {
      left: "0%",
      right: "0%",
      top: "18%",
      bottom: "5%",
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"],
      axisTick: {
        alignWithLabel: false,
        show: true,
        lineStyle: {
          color: "#ccc"
        }
      },
      axisLine: {
        lineStyle: {
          color: "#ccc"
        }
      },
      axisLabel: {
        // X轴文字样式
        fontSize: fontSize(0.6875),
        interval: 0,
        padding: [10, 0, 0, 0]
      },
      splitLine: {
        show: false
      },
      show: true
    },
    yAxis: {
      // max:100,
      type: "value",
      name: "kwh",
      axisLabel: {
        fontSize: fontSize(0.6875),
        interval: 0,
        padding: [0, 0, 0, 0]
      },
      nameLocation: "end",
      nameTextStyle: {
        align: "right",
        verticalAlign: "middle",
        borderDashOffset: 0,
        padding: [6, 6, 6, 6]
      },
      splitLine: { show: false },
      axisLine: {
        lineStyle: {
          color: "#ccc"
        }
      },
      axisTick: {
        alignWithLabel: false,
        show: true,
        lineStyle: {
          color: "#ccc"
        }
      }
    },
    series: [
      {
        name: "办公建筑",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(14,227,247,1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [4, 3, 5, 4, 0]
      },
      {
        name: "综合建筑",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(255,113,94, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [0.8, 0.6, 1, 0.6, 0]
      },
      {
        name: "商场建筑",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(254,  217,  118, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [0.6, 0.5, 0.8, 0.4, 0]
      },
      {
        name: "宾馆饭店",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(234,94,230, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: []
      },
      {
        name: "医疗卫生",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(94, 225, 186, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [1, 1, 1]
      },
      {
        name: "文化教育",
        type: "line",
        symbol: "circle",
        symbolSize: 5,
        itemStyle: {
          color: "rgba(113, 204, 78, 1)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -8,
        data: [1, 2, 1, 1, 2]
      },
      {
        type: "bar",
        itemStyle: {
          color: "rgba(0,0,0,0.2)"
        },
        barGap: "-100%",
        barWidth: 12,
        z: -9,
        showBackground: true,
        data: [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]
      }
    ]
  }
  myChart3.setOption(option3)
}

function fontSize(res: number) {
  return res * 16
}
</script>
<style scoped lang="less">
.achart_container {
  position: absolute;
  padding: 10px;
  top: 0;
  right: 0;
  width: 29rem;
  height: 100%;
  background: linear-gradient(to right, rgba(84, 97, 117, 0.5), rgba(42, 52, 69, 1));
}

._item_top {
  position: relative;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.22rem;
}

.item_bottom {
  margin-bottom: -2rem;
}

._item_title {
  position: relative;
  height: 1.56rem;
  padding-left: 1.25rem;
  line-height: 1.56rem;
  font-size: 1.25rem;
  font-weight: 400;
  color: #ffffff;
  letter-spacing: 1px;
  margin-bottom: 0.7rem;
}

._item_title::before {
  content: "";
  width: 0.5rem;
  height: 1rem;
  background: rgba(229, 237, 255, 1);
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
}

._item_title::after {
  content: "";
  width: 26.5rem;
  height: 0.63rem;
  background: url("/img/icon/分割.png");
  background-repeat: no-repeat;
  position: absolute;
  left: 0;
  top: calc(100% + 0.13rem);
}

._item_row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  text-align: left;
}

._item_row_title {
  font-size: 0.88rem;
  font-weight: 400;
  color: #ffffff;
  line-height: 1.25rem;
  letter-spacing: 2px;
  text-shadow: 0px 0px 0px #02e1ff;
}

.row1 {
  width: 10rem;
  align-items: center;
  display: flex;
  margin-bottom: 1.19rem;
}

.icon {
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
}

.row1_right {
  margin-left: 0.75rem;
  text-align: left;
}

.ml {
  margin-left: 50px;
}

.right_title {
  font-size: 2rem;
  font-weight: bold;
  color: #febc04;
  line-height: 2rem;
  background: linear-gradient(180deg, #e5be38 0%, #ff882e 100%);
  -webkit-background-clip: text;
  white-space: nowrap;
  -webkit-text-fill-color: transparent;
  font-family: "UnidreamLED", "Helvetica Neue", Helvetica, Arial, sans-serif;
}

.right_sub_title {
  font-size: 0.88rem;
  color: #d8d8d8;
  line-height: 1;
  white-space: nowrap;
  background: linear-gradient(180deg, #e5be38 0%, #ff882e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

._item_full_box {
  width: 100%;
  height: 14rem;
  margin-top: 35px;
}

._item_full_box_width {
  width: 100%;
}

.row3 {
  flex: 1;
  position: relative;
}

._item_row_box3 {
  width: 12rem;
  height: 12rem;
}

._item_row_box2 {
  width: 10rem;
  margin-right: 40px;
  margin-top: 20px;
  transform: translateX(-1rem);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.box2_item,
.box2_item1,
.box2_item2,
.box2_item3,
.box2_item4,
.box2_item5 {
  position: relative;
  width: 100%;
  height: 1.5rem;
  font-size: 0.75rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  padding-left: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.box2_item::before,
.box2_item1::before,
.box2_item2::before,
.box2_item3::before,
.box2_item4::before,
.box2_item5::before {
  content: "";
  width: 0.5rem;
  height: 0.5rem;
  border: 0.06rem solid #ffffff;
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 0.5rem;
  transform: translateY(-50%);
}

.box2_item::before {
  background: rgba(14, 227, 247, 0.58);
}

.box2_item1::before {
  background: rgba(255, 113, 94, 0.58);
}

.box2_item2::before {
  background: rgba(254, 217, 118, 0.64);
}

.box2_item3::before {
  background: rgba(234, 94, 230, 0.64);
}

.box2_item4::before {
  background: rgba(94, 225, 186, 0.58);
}

.box2_item5::before {
  background: rgba(113, 204, 78, 0.58);
}

.box2_item::after,
.box2_item1::after,
.box2_item2::after,
.box2_item3::after,
.box2_item4::after,
.box2_item5::after {
  content: attr(count);
  font-size: 1rem;
  font-weight: 600;
  color: #87c1fa;
  position: absolute;
  top: 50%;
  right: 0.5rem;
  transform: translateY(-50%);
}

.box2_item:last-child {
  border-bottom: 1px solid rgba(255, 255, 255, 0);
}

.ring1 {
  width: 100%;
  height: 100%;
  padding-top: 1rem;
  overflow: hidden;
}

#ring {
  width: 100%;
  height: 100%;
}
.bar {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
}
.bar_chart {
  width: 100%;
  height: 100%;
}
#bar {
  width: 100%;
  height: 100%;
}
.container-last-chart {
  margin-top: 8px;
}
</style>

```

