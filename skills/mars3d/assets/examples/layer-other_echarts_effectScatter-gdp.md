# 动态散点图 全国城市GDP态势

> **分类路径**: 可视化 > ECharts支持  
> **Main 路径**: `layer-other/echarts/effectScatter-gdp`  
> **缩略图**: `layero-echarts-effectScatter-gdp.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-echarts |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2758 |
| `index.tsx` | 587 |
| `index.vue` | 661 |
| `map.js` | 8280 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 13.474941, lng: 117.364073, alt: 2774097, heading: 6, pitch: -62 }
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
  map = mapInstance // 记录首次创建的map
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

let echartsLayer
export function createEchartsLayer(val) {
  const options = getEchartsOption()
  options.clampToGround = true // 计算贴地高度

  options.pointerEvents = val

  echartsLayer = new mars3d.layer.EchartsLayer(options)
  map.addLayer(echartsLayer)

  window.addEventListener("resize", function () {
    echartsLayer.resize()
  })
}

// 启用echars交互
export function chkPointerEvents(val) {
  echartsLayer.pointerEvents = val
}

/**
 *echart图层
 *
 * @return {option} echart图表的数据
 */
function getEchartsOption() {
  const data = [
    {
      name: "上海",
      value: 19780
    },
    {
      name: "珠海",
      value: 2186
    },
    {
      name: "三亚",
      value: 1135
    },
    {
      name: "惠州",
      value: 1973
    },
    {
      name: "海口",
      value: 2568
    },
    {
      name: "合肥",
      value: 4039
    },
    {
      name: "南京",
      value: 6959
    },
    {
      name: "杭州",
      value: 5632
    },
    {
      name: "苏州",
      value: 6707
    },
    {
      name: "无锡",
      value: 3393
    },
    {
      name: "昆山",
      value: 1894
    },
    {
      name: "广州",
      value: 15769
    },
    {
      name: "深圳",
      value: 8259
    },
    {
      name: "佛山",
      value: 5741
    },
    {
      name: "东莞",
      value: 3030
    },
    {
      name: "福州",
      value: 4542
    },
    {
      name: "厦门",
      value: 3329
    },
    {
      name: "南宁",
      value: 3157
    },
    {
      name: "郑州",
      value: 6690
    },
    {
      name: "武汉",
      value: 8678
    },
    {
      name: "长沙",
      value: 5303
    },
    {
      name: "南昌",
      value: 3025
    },
    {
      name: "北京",
      value: 20259
    },
    {
      name: "长春",
      value: 3016
    },
    {
      name: "大连",
      value: 3202
    },
    {
      name: "沈阳",
      value: 4540
    },
    {
      name: "哈尔滨",
      value: 3141
    },
    {
      name: "天津",
      value: 8626
    },
    {
      name: "济南",
      value: 4361
    },
    {
      name: "青岛",
      value: 6667
    },
    {
      name: "太原",
      value: 4080
    },
    {
      name: "石家庄",
      value: 6137
    },
    {
      name: "西安",
      value: 6991
    },
    {
      name: "成都",
      value: 13873
    },
    {
      name: "重庆",
      value: 13283
    },
    {
      name: "昆明",
      value: 4633
    }
  ]

  const geoCoordMap = {
    上海: [121.48, 31.22],
    珠海: [113.52, 22.3],
    三亚: [109.31, 18.14],
    惠州: [114.4, 23.09],
    海口: [110.35, 20.02],
    合肥: [117.27, 31.86],
    南京: [118.78, 32.04],
    杭州: [120.19, 30.26],
    苏州: [120.62, 31.32],
    无锡: [120.29, 31.59],
    昆山: [120.95, 31.39],
    广州: [113.23, 23.16],
    深圳: [114.07, 22.62],
    佛山: [113.11, 23.05],
    东莞: [113.75, 23.04],
    福州: [119.3, 26.08],
    厦门: [118.1, 24.46],
    南宁: [108.33, 22.84],
    郑州: [113.65, 34.76],
    武汉: [114.31, 30.52],
    长沙: [113, 28.21],
    南昌: [115.89, 28.68],
    北京: [116.46, 39.92],
    长春: [125.35, 43.88],
    大连: [121.62, 38.92],
    沈阳: [123.38, 41.8],
    哈尔滨: [126.63, 45.75],
    天津: [117.2, 39.13],
    济南: [117, 36.65],
    青岛: [120.33, 36.07],
    太原: [112.53, 37.87],
    石家庄: [114.48, 38.03],
    西安: [108.95, 34.27],
    成都: [104.06, 30.67],
    重庆: [106.54, 29.59],
    昆明: [102.73, 25.04]
  }

  // 在echart图表中展示图点
  const convertData = function (data) {
    const res = []
    for (let i = 0; i < data.length; i++) {
      const geoCoord = geoCoordMap[data[i].name]
      if (geoCoord) {
        res.push({
          name: data[i].name,
          value: geoCoord.concat(data[i].value)
        })
      }
    }
    return res
  }

  // 图表的数字从大到小向下排序
  data.sort(function (a, b) {
    return a.value - b.value
  })

  const categoryData = []
  const barData = []
  let sum = 0
  const count = data.length

  for (let i = 0; i < count; i++) {
    categoryData.push(data[i].name)
    barData.push(data[i].value)
    sum += data[i].value
  }

  const option = {
    animation: false,
    backgroundColor: "rgba(17, 19, 42, 0.3)",
    title: [
      {
        text: "散点图态势",
        subtext: "san dian tu taishi",
        left: "center",
        textStyle: {
          color: "#fff"
        },
        subtextStyle: {
          color: "yellow",
          fontWeight: "bold"
        }
      },
      {
        id: "statistic",
        text: count ? "平均: " + parseInt((sum / count).toFixed(4)) : "",
        right: 120,
        top: 40,
        width: 100,
        textStyle: {
          color: "#fff"
        },
        fontSize: 16
      }
    ],

    tooltip: {
      trigger: "item"
    },
    grid: {
      right: 40,
      top: 100,
      bottom: 40,
      width: "30%"
    },
    xAxis: {
      type: "value",
      scale: true,
      position: "top",
      boundaryGap: false,
      splitLine: {
        show: false
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        margin: 2,
        color: "#aaa"
      }
    },
    yAxis: {
      type: "category",
      nameGap: 16,
      axisLine: {
        show: true,
        lineStyle: {
          color: "#ddd"
        }
      },
      axisTick: {
        show: false,
        lineStyle: {
          color: "#ddd"
        }
      },
      axisLabel: {
        interval: 0,
        color: "#ddd"
      },
      data: categoryData
    },
    series: [
      {
        // 散点图
        type: "scatter",
        coordinateSystem: "mars3dMap",
        data: convertData(data),
        symbolSize: function (val) {
          const size = (val[2] / 500) * 1.5
          return Math.max(size, 8)
        },
        label: {
          formatter: "{b}",
          position: "right",
          show: false
        },
        itemStyle: {
          color: "#FF8C00",
          position: "right",
          show: true
        }
      },
      {
        // 特效散点图
        type: "effectScatter",
        coordinateSystem: "mars3dMap",
        data: convertData(data),
        symbolSize: function (val) {
          const size = val[2] / 500
          return Math.max(size, 8)
        },
        showEffectOn: "render",
        rippleEffect: {
          brushType: "stroke"
        },
        hoverAnimation: true,
        label: {
          formatter: "{b}",
          position: "right",
          color: "inherit",
          show: true
        },
        itemStyle: {
          color: "#f4e925",
          shadowBlur: 50,
          shadowColor: "#EE0000"
        },
        zlevel: 1
      },
      {
        id: "bar",
        zlevel: 2,
        type: "bar",
        symbol: "none",
        itemStyle: {
          color: "#ddb926"
        },
        data: data
      }
    ]
  }

  return option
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
    <title>散点图 态势| Echarts扩展支持 | 三维地图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d,mars3d-echarts"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>
  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview infoview-left">
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkPointerEvents" class="styled" type="checkbox" />
        <label for="chkPointerEvents"> 启用Echars交互 </label>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 创建Echarts图层
        createEchartsLayer($("#chkPointerEvents").is(":checked"))

        $("#chkPointerEvents").change(function () {
          let val = $(this).is(":checked")
          chkPointerEvents(val)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsCheckbox, MarsPannel } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useEffect } from "react"

function UIComponent() {
  useEffect(() => {
    // 创建Echarts图层
    mapWork.createEchartsLayer(true)
  }, [])

  return (
    <MarsPannel visible={true} left="10" top="10" height={43} width={148}>
      <MarsCheckbox
        onChange={(e) => {
          mapWork.chkPointerEvents(e.target.checked)
        }}
      >
        启用Echars交互
      </MarsCheckbox>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" zIndex="999" left="10" top="10">
    <a-checkbox v-model:checked="pointerEvents" @change="chkPointerEvents"> 启用Echars交互 </a-checkbox>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import * as mapWork from "./map.js"

const pointerEvents = ref(false)

onMounted(() => {
  // 创建Echarts图层
  mapWork.createEchartsLayer(pointerEvents.value)
})

// 状态控制
const chkPointerEvents = () => {
  mapWork.chkPointerEvents(pointerEvents.value)
}
</script>
<style scoped lang="less">
.infoView {
  left: 10px;
  width: 155px;
}
</style>

```

