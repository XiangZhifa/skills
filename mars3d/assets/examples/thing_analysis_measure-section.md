# 剖面分析

> **分类路径**: 空间分析 > 综合空间分析  
> **Main 路径**: `thing/analysis/measure-section`  
> **缩略图**: `thing-analysis-measure-section.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 7342 |
| `index.tsx` | 4634 |
| `index.vue` | 4474 |
| `map.js` | 3194 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let measureObj

export const mapOptions = {
  scene: {
    center: { lat: 30.715648, lng: 116.300527, alt: 10727, heading: 3, pitch: -25 }
  }
}

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map
  addMeasure()
}
/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addMeasure() {
  measureObj = new mars3d.thing.Measure({
    // 设置文本样式
    label: {
      color: "#ffffff",
      font_family: "楷体",
      font_size: 20
    }
  })
  map.addThing(measureObj)

  // 触发事件：开始分析前
  measureObj.on(mars3d.EventType.start, function (e) {
    // console.log("开始分析", e)
    showLoading()
  })

  // 触发事件：异步分析完成后
  measureObj.on(mars3d.EventType.end, function (e) {
    // console.log("分析结束", e)

    hideLoading()
    if (e.graphic?.type === mars3d.graphic.SectionMeasure.type) {
      eventTarget.fire("measureEnd", e)
    }
  })

  measureObj.on(mars3d.EventType.click, function (e) {
    // console.log("单击了对象", e)
    hideTipMarker()

    if (e.graphic?.type === mars3d.graphic.SectionMeasure.type) {
      eventTarget.fire("measureClick", { value: e.graphic?.measured })
    }
  })
}

export function removeAll() {
  measureObj.clear()
  hideTipMarker()
}

export function measureSection() {
  measureObj.section({
    // maxPointNum:2,
    splitNum: 300 // 插值次数
  })
}

export function calculation(params) {
  const len = mars3d.MeasureUtil.formatDistance(Number(params.axisValue))
  const hbgdStr = mars3d.MeasureUtil.formatDistance(Number(params.value))

  return { len, hbgdStr }
}

let tipGraphic
/**
 *  echart图表中的图标
 *
 * @export
 * @param {Array} point 坐标点
 * @param {number} z 海拔高度
 * @param {html} inthtml html
 * @returns {void}
 */
export function showTipMarker(point, z, inthtml) {
  const _position_draw = Cesium.Cartesian3.fromDegrees(point.lng, point.lat, z)

  if (!tipGraphic) {
    tipGraphic = new mars3d.graphic.BillboardEntity({
      name: "当前点",
      position: _position_draw,
      style: {
        image: "img/marker/mark-blue.png",
        scale: 1,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        scaleByDistance: new Cesium.NearFarScalar(10000, 1.0, 500000, 0.2)
      }
    }).addTo(map.graphicLayer)
    tipGraphic._setPositionsToCallback()
  }
  tipGraphic._position_draw = _position_draw
  tipGraphic.bindPopup(inthtml).openPopup()
}

export function hideTipMarker() {
  if (!tipGraphic) {
    return
  }
  tipGraphic.remove(true)
  tipGraphic = null
}

```


## index.html

```html
<!-- 2017-12-4 14:24:12 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
    <title>剖面分析 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d,echarts"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .sectionChars {
        display: none;
        width: calc(100% - 300px);
        height: 200px;
        top: auto;
        left: 56px;
        bottom: 30px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <span style="color: #cad1d1">提示：单击下面按钮激活绘制，按提示操作即可。</span>
      <br />

      <input type="button" class="btn btn-primary" value="剖面" onclick="measureSection()" />
      <input type="button" class="btn btn-info" value="清除" id="clearAll" />
    </div>

    <div id="sectionChars" class="infoview sectionChars">
      <div id="echartsView1" style="width: 100%; height: 100%"></div>
    </div>

    <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
    <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let measureObj

      function initUI(options) {
        $("#clearAll").click(() => {
          removeAll()

          $("#sectionChars").hide()
          myChart1.clear()
        })

        // 图表自适应
        window.addEventListener("resize", function () {
          myChart1.resize()
        })
      }

      eventTarget.on("measureEnd", function (event) {
        setEchartsData(event)
      })

      eventTarget.on("measureClick", function (event) {
        if (event.value) {
          setEchartsData(event.value)
        }
      })

      let myChart1
      //剖面分析 图表
      function setEchartsData(data) {
        if (data == null || data.arrPoint == null) {
          return
        }

        let arrPoint = data.arrPoint

        $("#sectionChars").show()
        if (myChart1 == null) {
          myChart1 = echarts.init(document.getElementById("echartsView1"), "dark")
        }

        let option = {
          grid: {
            left: 10,
            right: 40,
            bottom: 10,
            top: 40,
            containLabel: true
          },
          dataZoom: [
            {
              type: "inside",
              throttle: 50
            }
          ],
          tooltip: {
            trigger: "axis",
            //position: function (point, params, dom, rect, size) {
            //    return [10, 20];
            //},
            formatter: function (params) {
              let inhtml = ""
              if (params.length === 0) {
                hideTipMarker()
                return inhtml
              }

              let hbgd = params[0].value //海拔高度
              let point = arrPoint[params[0].dataIndex] //所在经纬度
              let len = haoutil.str.formatLength(Number(params[0].axisValue))
              let hbgdStr = haoutil.str.formatLength(Number(params[0].value))

              inhtml = `当前位置<br />
                            距起点：${len}<br />
                            海拔：<span style='color:${params[0].color};'>${hbgdStr}</span><br />
                            经度：${point.lng}<br />
                            纬度：${point.lat}`

              showTipMarker(point, hbgd, inhtml)

              return inhtml
            }
          },
          xAxis: [
            {
              name: "行程",
              type: "category",
              nameTextStyle: { color: "rgb(255, 70, 131)" },
              boundaryGap: false,
              axisLine: {
                show: true
              },
              axisLabel: {
                show: true,
                formatter: "{value} 米"
              },
              data: data.arrLen
            }
          ],
          yAxis: [
            {
              name: "高程",
              nameTextStyle: { color: "rgb(255, 70, 131)" },
              type: "value",
              min: getMinZ(arrPoint),
              axisLabel: {
                formatter: "{value} 米"
              }
            }
          ],
          series: [
            {
              name: "高程值",
              type: "line",
              smooth: true,
              symbol: "none",
              sampling: "average",
              itemStyle: {
                normal: {
                  color: "rgb(255, 70, 131)"
                }
              },
              areaStyle: {
                normal: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: "rgb(255, 158, 68)"
                    },
                    {
                      offset: 1,
                      color: "rgb(255, 70, 131)"
                    }
                  ])
                }
              },
              data: data.arrHB
            }
          ]
        }

        myChart1.setOption(option)
      }

      function getMinZ(arr) {
        let minz = "dataMin"
        if (arr == null || arr.length === 0) {
          return minz
        }

        minz = arr[0].alt
        for (let i = 0; i < arr.length; i++) {
          if (arr[i].alt < minz) {
            minz = arr[i].alt
          }
        }
        return minz
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"
import { LocationTo } from "@mars/components/MarsSample/LocationTo"
import { useEffect, useMemo, useState } from "react"
import * as mapWork from "./map.js"
import * as echarts from "echarts"

let myChart1: echarts.ECharts

function UIComponent() {
  const [showEcharts, stateEchartShow] = useState(false)

  useMemo(() => {
    mapWork.eventTarget.on("measureEnd", function (event: any) {
      stateEchartShow(true)

      setTimeout(() => {
        setEchartsData(event) // 加载图表
      }, 100)
    })

    mapWork.eventTarget.on("measureClick", function (event: any) {
      if (event) {
        setEchartsData(event.value)
      }
    })
  }, [])

  useEffect(() => {
    myChart1 = echarts.init(document.getElementById("echartsView1"))
    // 图表自适应
    window.addEventListener("resize", function () {
      myChart1.resize()
    })
  }, [])

  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <Space>
          <MarsButton onClick={() => mapWork.measureSection()}>绘制线</MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.removeAll()
              myChart1.clear()

              stateEchartShow(false)
            }}
          >
            清除
          </MarsButton>
        </Space>
      </MarsPannel>
      <MarsPannel visible={showEcharts} left={56} width={"calc(100% - 280px)"} height={260} bottom={40}>
        <div id="echartsView1" style={{ width: "100%", height: "100%" }}></div>
      </MarsPannel>
      <LocationTo />
    </>
  )
}

export default UIComponent

function setEchartsData(data: any) {
  if (data == null || data.arrPoint == null) {
    return
  }
  const arrPoint = data.arrPoint
  let inhtml = ""

  const option = {
    grid: {
      left: 10,
      right: 40,
      bottom: 10,
      top: 40,
      containLabel: true
    },
    dataZoom: [
      {
        type: "inside",
        throttle: 50
      }
    ],
    tooltip: {
      trigger: "axis",
      // position: function (point, params, dom, rect, size) {
      //    return [10, 20];
      // },
      formatter: (params: any) => {
        if (params.length === 0) {
          mapWork.hideTipMarker()
          return inhtml
        }

        const hbgd = params[0].value // 海拔高度
        const point = arrPoint[params[0].dataIndex] // 所在经纬度
        const result = mapWork.calculation(params[0])

        inhtml = `当前位置<br />
                        距起点：${result.len}<br />
                        海拔：<span style='color:${params[0].color};'>${result.hbgdStr}</span><br />
                        经度：${point.lng}<br />
                        纬度：${point.lat}`

        mapWork.showTipMarker(point, hbgd, inhtml)

        return inhtml
      }
    },
    xAxis: [
      {
        name: "行程",
        type: "category",
        nameTextStyle: { color: "rgb(255, 70, 131)" },
        boundaryGap: false,
        axisLine: {
          show: true
        },
        axisLabel: {
          show: true,
          formatter: "{value} 米",
          color: "#fff"
        },
        data: data.arrLen
      }
    ],
    yAxis: [
      {
        name: "高程",
        nameTextStyle: { color: "rgb(255, 70, 131)" },
        type: "value",
        min: getMinZ(arrPoint),
        axisLabel: {
          formatter: "{value} 米",
          color: "#fff"
        }
      }
    ],
    series: [
      {
        name: "高程值",
        type: "line",
        smooth: true,
        symbol: "none",
        sampling: "average",
        itemStyle: {
          normal: {
            color: "rgb(255, 70, 131)"
          }
        },
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: "rgb(255, 158, 68)"
              },
              {
                offset: 1,
                color: "rgb(255, 70, 131)"
              }
            ])
          }
        },
        data: data.arrHB
      }
    ]
  }

  myChart1.setOption(option)
  myChart1.resize()
}

function getMinZ(arr: any) {
  let minz = "dataMin"
  if (arr == null || arr.length === 0) {
    return minz
  }

  minz = arr[0].alt
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].alt < minz) {
      minz = arr[i].alt
    }
  }
  return minz
}

```


## index.vue (Vue)

```vue
<template>
  <!-- UI面板 -->
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <mars-button @click="measureSection">绘制线</mars-button>
      <mars-button @click="clear">清除</mars-button>
    </a-space>
  </mars-dialog>

  <!-- ecahrt图表 -->
  <mars-dialog v-model:visible="isShow" left="70" right="70" bottom="40" z-index="100">
    <div class="echatsView">
      <div id="echartsView1" style="width: 100%; height: 100%"></div>
    </div>
  </mars-dialog>

  <location-to />
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue"
import LocationTo from "@mars/components/mars-sample/location-to.vue"
import * as echarts from "echarts"
import * as mapWork from "./map.js"

const isShow = ref<boolean>(false)

let myChart1: echarts.ECharts

// 图表自适应
window.onresize = function () {
  myChart1.resize()
}

onMounted(() => {
  myChart1 = echarts.init(document.getElementById("echartsView1")!)
})

mapWork.eventTarget.on("measureEnd", function (event: any) {
  isShow.value = true
  nextTick(() => {
    setEchartsData(event)
  })
})

mapWork.eventTarget.on("measureClick", function (event: any) {
  if (event.value) {
    nextTick(() => {
      setEchartsData(event.value)
    })
  }
})

const measureSection = () => {
  mapWork.measureSection()
}

const clear = () => {
  mapWork.removeAll()
  isShow.value = false
  myChart1.clear()
}

function setEchartsData(data: any) {
  if (data == null || data.arrPoint == null) {
    return
  }
  const arrPoint = data.arrPoint
  let inhtml = ""

  const option = {
    grid: {
      left: 10,
      right: 40,
      bottom: 10,
      top: 40,
      containLabel: true
    },
    dataZoom: [
      {
        type: "inside",
        throttle: 50
      }
    ],
    tooltip: {
      trigger: "axis",
      // position: function (point, params, dom, rect, size) {
      //    return [10, 20];
      // },
      formatter: (params: any) => {
        if (params.length === 0) {
          mapWork.hideTipMarker()
          return inhtml
        }

        const hbgd = params[0].value // 海拔高度
        const point = arrPoint[params[0].dataIndex] // 所在经纬度
        const result = mapWork.calculation(params[0])

        inhtml = `当前位置<br />
                      距起点：${result.len}<br />
                      海拔：<span style='color:${params[0].color};'>${result.hbgdStr}</span><br />
                      经度：${point.lng}<br />
                      纬度：${point.lat}`

        mapWork.showTipMarker(point, hbgd, inhtml)

        return inhtml
      }
    },
    xAxis: [
      {
        name: "行程",
        type: "category",
        nameTextStyle: { color: "rgb(255, 70, 131)" },
        boundaryGap: false,
        axisLine: {
          show: true
        },
        axisLabel: {
          show: true,
          formatter: "{value} 米",
          color: "#fff"
        },
        data: data.arrLen
      }
    ],
    yAxis: [
      {
        name: "高程",
        nameTextStyle: { color: "rgb(255, 70, 131)" },
        type: "value",
        min: getMinZ(arrPoint),
        axisLabel: {
          formatter: "{value} 米",
          color: "#fff"
        }
      }
    ],
    series: [
      {
        name: "高程值",
        type: "line",
        smooth: true,
        symbol: "none",
        sampling: "average",
        itemStyle: {
          normal: {
            color: "rgb(255, 70, 131)"
          }
        },
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: "rgb(255, 158, 68)"
              },
              {
                offset: 1,
                color: "rgb(255, 70, 131)"
              }
            ])
          }
        },
        data: data.arrHB
      }
    ]
  }

  myChart1.setOption(option)
  myChart1.resize()
}

function getMinZ(arr: any) {
  let minz = "dataMin"
  if (arr == null || arr.length === 0) {
    return minz
  }

  minz = arr[0].alt
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].alt < minz) {
      minz = arr[i].alt
    }
  }
  return minz
}
</script>
<style scoped lang="less">
.echatsView {
  width: 100%;
  height: 240px;
}
</style>

```

