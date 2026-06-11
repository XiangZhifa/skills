# 高压电线(自动计算线)

> **分类路径**: 矢量数据 > Primitive基础对象  
> **Main 路径**: `graphic/primitive/polyline-tower`  
> **缩略图**: `graphic-primitive-polyline-tower.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | echarts, mars3d |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4400 |
| `index.tsx` | 3263 |
| `index.vue` | 3109 |
| `map.js` | 7102 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象
export const echartTarget = new mars3d.BaseClass()

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 29.526546, lng: 119.823425, alt: 803, heading: 178, pitch: -27 },
    fxaa: true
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

  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/apidemo/tower.json" })
    .then(function (res) {
      showData(res.data)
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

function showData(arrdata) {
  let polylines1 = []
  let polylines2 = []
  let polylines3 = []
  let polylines4 = []
  let polylines5 = []
  const polylinesTB = []
  for (let i = 0; i < arrdata.length; i++) {
    const item = arrdata[i]

    // 所在经纬度坐标及海拔高度
    const longitude = Number(item.longitude)
    const latitude = Number(item.latitude)
    const height = Number(item.height)

    const originPoint = {
      longitude: longitude,
      latitude: latitude,
      height: height
    }
    const position = Cesium.Cartesian3.fromDegrees(originPoint.longitude, originPoint.latitude, originPoint.height)

    // 计算电线塔转角角度
    const degree = parseInt(item.degree)

    // 5条线路坐标
    const hpr = new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(degree), 0, 0)
    const newPoint1 = mars3d.PointUtil.getPositionByHprAndOffset(position, new Cesium.Cartesian3(0.341789, 16.837972, 50.717621), hpr)
    const newPoint2 = mars3d.PointUtil.getPositionByHprAndOffset(position, new Cesium.Cartesian3(0.34241, -16.838163, 50.717617), hpr)
    const newPoint3 = mars3d.PointUtil.getPositionByHprAndOffset(position, new Cesium.Cartesian3(-0.025005, 0.022878, 39.540545), hpr)
    const newPoint4 = mars3d.PointUtil.getPositionByHprAndOffset(position, new Cesium.Cartesian3(-0.024999, 15.009109, 39.303012), hpr)
    const newPoint5 = mars3d.PointUtil.getPositionByHprAndOffset(position, new Cesium.Cartesian3(-0.025001, -15.009585, 39.301099), hpr)

    polylinesTB.push(newPoint3) // 图标显示的点

    if (i === 0) {
      polylines1.push(newPoint1)
      polylines2.push(newPoint2)
      polylines3.push(newPoint3)
      polylines4.push(newPoint4)
      polylines5.push(newPoint5)
    } else {
      const angularityFactor = -5000
      const num = 50
      let positions = mars3d.PolyUtil.getLinkedPointList(polylines1[polylines1.length - 1], newPoint1, angularityFactor, num) // 计算曲线点
      polylines1 = polylines1.concat(positions)

      positions = mars3d.PolyUtil.getLinkedPointList(polylines2[polylines2.length - 1], newPoint2, angularityFactor, num) // 计算曲线点
      polylines2 = polylines2.concat(positions)

      positions = mars3d.PolyUtil.getLinkedPointList(polylines3[polylines3.length - 1], newPoint3, angularityFactor, num) // 计算曲线点
      polylines3 = polylines3.concat(positions)

      positions = mars3d.PolyUtil.getLinkedPointList(polylines4[polylines4.length - 1], newPoint4, angularityFactor, num) // 计算曲线点
      polylines4 = polylines4.concat(positions)

      positions = mars3d.PolyUtil.getLinkedPointList(polylines5[polylines5.length - 1], newPoint5, angularityFactor, num) // 计算曲线点
      polylines5 = polylines5.concat(positions)
    }

    const html = mars3d.Util.getTemplateHtml({
      title: "塔杆",
      template: [
        { field: "roadName", name: "所属线路" },
        { field: "towerId", name: "杆塔编号" },
        { field: "杆塔型号", name: "杆塔型号" },
        { field: "杆塔性质", name: "杆塔性质" },
        { field: "杆塔类型", name: "杆塔类型" },
        { field: "投运日期", name: "投运日期" },
        { field: "杆塔全高", name: "杆塔全高" },
        { field: "设计单位", name: "设计单位" },
        { field: "施工单位", name: "施工单位" },
        { field: "height", name: "海拔高度" }
      ],
      attr: item
    })

    drawWireTowerModel(position, degree, html)
  }

  // 绘制路线
  drawGuideLine(polylines1, "#ffffff")
  drawGuideLine(polylines2, "#ffffff")
  drawGuideLine(polylines3)
  drawGuideLine(polylines4, "#ff0000")
  drawGuideLine(polylines5, "#0000ff")

  // 绘制断面图echarts图表
  computeSurfacePointsHeight(polylinesTB)
}

// 绘制电线塔模型
function drawWireTowerModel(position, degree, inthtml) {
  const modelUrls = ["tower.glb", "V.glb", "vertical01.glb", "vertical02.glb"]
  for (let j = 0; j < modelUrls.length; j++) {
    const graphic = new mars3d.graphic.ModelPrimitive({
      position: position,
      style: {
        url: "//data.mars3d.cn/gltf/mars/tower/" + modelUrls[j],
        heading: degree,
        scale: 1,
        distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 4000.0)
      }
    })
    graphicLayer.addGraphic(graphic)

    graphic.bindPopup(inthtml)
  }
}

function drawGuideLine(positions, color) {
  const graphic = new mars3d.graphic.PolylinePrimitive({
    positions: positions,
    style: {
      width: 4,
      color: color
    }
  })
  graphicLayer.addGraphic(graphic)
}

// 绘制断面图echarts图表
function computeSurfacePointsHeight(polylines5) {
  // 绘制断面图
  mars3d.PolyUtil.computeSurfacePoints({
    scene: map.scene,
    positions: polylines5 // 需要计算的源路线坐标数组
  }).then((result) => {
    const heightArry = []
    const heightTDArray = []
    let distanceArray
    for (let i = 0; i < polylines5.length; i++) {
      const item = polylines5[i]
      const carto = Cesium.Cartographic.fromCartesian(item)

      const height = mars3d.Util.formatNum(carto.height) // 设计高度  当小数点后面的数字一致时，会省略小数点，不显示
      const tdHeight = mars3d.Util.formatNum(Cesium.Cartographic.fromCartesian(result.positions[i]).height) // 地面高度
      heightArry.push(height)
      heightTDArray.push(tdHeight)

      // 距离数组
      const positionsLineFirst = result.positions[0]
      distanceArray = result.positions.map(function (data) {
        return Math.round(Cesium.Cartesian3.distance(data, positionsLineFirst)) // 计算两点之间的距离,返回距离
      })
    }
    echartTarget.fire("addEchart", { heightArry, heightTDArray, distanceArray })
  })
}

```


## index.html

```html
<!-- 2017-12-6 14:11:44 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
    <title>高压电线(自动计算线) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,echarts,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div id="section" style="width: 500px; height: 200px"></div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {}

      echartTarget.on("addEchart", function (data) {
        drawHeightToDistanceEcharts(data.heightArry, data.heightTDArray, data.distanceArray)
        console.log("调用了", data)
      })

      function drawHeightToDistanceEcharts(heightArry, heightTDArray, distanceArray) {
        let myChart = echarts.init(document.getElementById("section"), "dark")

        let option = {
          title: {
            text: "断面图",
            left: 25
          },
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "cross"
            }
          },
          toolbox: {
            show: false,
            feature: {
              saveAsImage: {}
            }
          },
          legend: {
            data: ["地形高程", "电线高程"]
          },
          grid: {
            left: 50,
            width: 425,
            top: 50,
            bottom: 30
          },
          xAxis: {
            type: "category",
            boundaryGap: false,
            data: distanceArray
          },
          yAxis: {
            type: "value",
            axisLabel: {
              formatter: "{value} 米"
            },
            axisPointer: {
              snap: true
            }
          },
          dataZoom: {
            start: 80,
            type: "inside"
          },
          series: [
            {
              name: "地形高程",
              type: "line",
              smooth: true,
              itemStyle: {
                normal: {
                  color: "rgb(255, 255, 0)"
                }
              },
              data: heightTDArray
            },
            {
              name: "电线高程",
              type: "line",
              smooth: true,
              itemStyle: {
                normal: {
                  color: "rgb(255, 70, 131)"
                }
              },
              data: heightArry,
              markPoint: undefined
            }
          ]
        }
        myChart.setOption(option, true)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"
import * as echarts from "echarts"
import { useMemo } from "react"
import * as mapWork from "./map.js"

// 获取的dom元素
function drawHeightToDistanceEcharts(heightArry: any[], heightTDArray: any[], distanceArray: any[]) {
  const myChart = echarts.init(document.getElementById("section")!)

  const option = {
    title: {
      text: "断面图",
      left: 25,
      textStyle: {
        fontSize: 18,
        color: "#ffaf15" // 主标题文字颜色
      }
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross"
      },
      lineStyle: {
        color: "#fff"
      }
    },
    toolbox: {
      show: false,
      feature: {
        saveAsImage: {}
      }
    },
    legend: {
      data: ["地形高程", "电线高程"],
      textStyle: {
        color: "#fff"
      }
    },
    grid: {
      left: 50,
      width: 425,
      top: 50,
      bottom: 30
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: distanceArray,
      axisLabel: {
        show: true,
        lineStyle: {
          color: "#86b96f" // 更改坐标轴颜色
        },
        textStyle: {
          color: "#86b96f" // 更改坐标轴文字颜色
        }
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: "#86b96f"
        }
      },
      splitLine: {
        // 修改背景线条样式
        show: true, // 是否展示
        lineStyle: {
          color: "#555"
        }
      },
      axisTick: {
        show: true,
        lineStyle: {
          color: "#86b96f"
        }
      }
    },
    yAxis: {
      type: "value",
      axisLabel: {
        formatter: "{value} 米",
        show: true,
        lineStyle: {
          color: "#86b96f" // 更改坐标轴颜色
        },
        textStyle: {
          color: "#fff" // 更改坐标轴文字颜色
        }
      },
      axisPointer: {
        snap: true
      },
      splitLine: {
        // 修改背景线条样式
        show: true, // 是否展示
        lineStyle: {
          color: "#555"
        }
      }
    },
    dataZoom: {
      start: 80,
      type: "inside"
    },
    series: [
      {
        name: "地形高程",
        type: "line",
        smooth: true,
        itemStyle: {
          normal: {
            color: "rgb(255, 255, 0)"
          }
        },
        data: heightTDArray
      },
      {
        name: "电线高程",
        type: "line",
        smooth: true,
        itemStyle: {
          normal: {
            color: "rgb(255, 70, 131)"
          }
        },
        data: heightArry
      }
    ]
  }
  myChart.setOption(option, true)
}

function UIComponent() {
  useMemo(() => {
    mapWork.echartTarget.on("addEchart", function (event: any) {
      drawHeightToDistanceEcharts(event.heightArry, event.heightTDArray, event.distanceArray)
    })
  }, [])

  return (
    <MarsPannel visible={true} top={10} right={10}>
      <div id="section" style={{ width: " 500px", height: "200px" }}></div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div id="section" style="width: 500px; height: 200px"></div>
  </mars-dialog>
</template>

<script setup lang="ts">
import * as echarts from "echarts"
import * as mapWork from "./map.js"

mapWork.echartTarget.on("addEchart", function (event: any) {
  drawHeightToDistanceEcharts(event.heightArry, event.heightTDArray, event.distanceArray)
})

// 获取的dom元素
function drawHeightToDistanceEcharts(heightArry: any[], heightTDArray: any[], distanceArray: any[]) {
  const myChart = echarts.init(document.getElementById("section")!)

  const option = {
    title: {
      text: "断面图",
      left: 25,
      textStyle: {
        fontSize: 18,
        color: "#ffaf15" // 主标题文字颜色
      }
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross"
      },
      lineStyle: {
        color: "#fff"
      }
    },
    toolbox: {
      show: false,
      feature: {
        saveAsImage: {}
      }
    },
    legend: {
      data: ["地形高程", "电线高程"],
      textStyle: {
        color: "#fff"
      }
    },
    grid: {
      left: 50,
      width: 425,
      top: 50,
      bottom: 30
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: distanceArray,
      axisLabel: {
        show: true,
        lineStyle: {
          color: "#86b96f" // 更改坐标轴颜色
        },
        textStyle: {
          color: "#86b96f" // 更改坐标轴文字颜色
        }
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: "#86b96f"
        }
      },
      splitLine: {
        // 修改背景线条样式
        show: true, // 是否展示
        lineStyle: {
          color: "#555"
        }
      },
      axisTick: {
        show: true,
        lineStyle: {
          color: "#86b96f"
        }
      }
    },
    yAxis: {
      type: "value",
      axisLabel: {
        formatter: "{value} 米",
        show: true,
        lineStyle: {
          color: "#86b96f" // 更改坐标轴颜色
        },
        textStyle: {
          color: "#fff" // 更改坐标轴文字颜色
        }
      },
      axisPointer: {
        snap: true
      },
      splitLine: {
        // 修改背景线条样式
        show: true, // 是否展示
        lineStyle: {
          color: "#555"
        }
      }
    },
    dataZoom: {
      start: 80,
      type: "inside"
    },
    series: [
      {
        name: "地形高程",
        type: "line",
        smooth: true,
        itemStyle: {
          normal: {
            color: "rgb(255, 255, 0)"
          }
        },
        data: heightTDArray
      },
      {
        name: "电线高程",
        type: "line",
        smooth: true,
        itemStyle: {
          normal: {
            color: "rgb(255, 70, 131)"
          }
        },
        data: heightArry
      }
    ]
  }
  myChart.setOption(option, true)
}
</script>

```

