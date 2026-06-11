# 动态散点图 全省经济指标

> **分类路径**: 可视化 > ECharts支持  
> **Main 路径**: `layer-other/echarts/effectScatter-anhui`  
> **缩略图**: `layero-echarts-effectScatter-anhui.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |
| libs | mars3d, mars3d-echarts |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2060 |
| `map.js` | 5001 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 28.348014, lng: 118.789746, alt: 840941, heading: 350, pitch: -66 }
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

  // 创建Echarts图层
  createEchartsLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function createEchartsLayer() {
  const options = getEchartsOption()
  options.clampToGround = true // 计算贴地高度
  const echartsLayer = new mars3d.layer.EchartsLayer(options)
  map.addLayer(echartsLayer)

  // 图表自适应
  window.addEventListener("resize", function () {
    echartsLayer.resize()
  })
}

/**
 *echart图层
 *
 * @return {option} echart图表的数据
 */
function getEchartsOption() {
  const data = [
    {
      name: "六安市",
      value: 112,
      location: [116.3123, 31.8329]
    },
    {
      name: "安庆市",
      value: 424,
      location: [116.7517, 30.5255]
    },
    {
      name: "滁州市",
      value: 76,
      location: [118.1909, 32.536]
    },
    {
      name: "宣城市",
      value: 45,
      location: [118.8062, 30.6244]
    },
    {
      name: "阜阳市",
      value: 234,
      location: [115.7629, 32.9919]
    },
    {
      name: "宿州市",
      value: 110,
      location: [117.5208, 33.6841]
    },
    {
      name: "黄山市",
      value: 98,
      location: [118.0481, 29.9542]
    },
    {
      name: "巢湖市",
      value: 71,
      location: [117.7734, 31.4978]
    },
    {
      name: "亳州市",
      value: 165,
      location: [116.1914, 33.4698]
    },
    {
      name: "池州市",
      value: 12,
      location: [117.3889, 30.2014]
    },
    {
      name: "合肥市",
      value: 232,
      location: [117.29, 32.0581]
    },
    {
      name: "蚌埠市",
      value: 123,
      location: [117.4109, 33.1073]
    },
    {
      name: "芜湖市",
      value: 73,
      location: [118.3557, 31.0858]
    },
    {
      name: "淮北市",
      value: 16,
      location: [116.6968, 33.6896]
    },
    {
      name: "淮南市",
      value: 75,
      location: [116.7847, 32.7722]
    },
    {
      name: "马鞍山市",
      value: 45,
      location: [118.6304, 31.5363]
    },
    {
      name: "铜陵市",
      value: 93,
      location: [117.9382, 30.9375]
    }
  ]

  // 纬度做偏移处理,避免重叠
  if (data.length > 1) {
    data.sort(function (a, b) {
      return b.location[1] - a.location[1]
    })
    for (let i = 1; i < data.length; i++) {
      const thisItem = data[i].location

      let ispy = false
      for (let j = 0; j < i; j++) {
        const lastItem = data[j].location
        const offX = Math.abs(lastItem[0] - thisItem[0])
        const offY = Math.abs(lastItem[1] - thisItem[1])
        if (offX < 0.025 && offY < 0.005) {
          ispy = true
          break
        }
      }

      if (ispy) {
        thisItem[1] -= 0.006 // 偏移纬度
      }
    }
  }

  let sum = 0
  const dataVals = []
  for (let i = 0; i < data.length; i++) {
    sum += data[i].value

    dataVals.push({
      name: data[i].name,
      value: data[i].location.concat(data[i].value)
    })
  }

  const option = {
    animation: false,
    backgroundColor: "rgba(0, 0, 0, 0.4)",

    tooltip: {
      trigger: "item"
    },
    series: [
      {
        type: "effectScatter",
        coordinateSystem: "mars3dMap",
        data: dataVals,
        symbolSize: function (val) {
          if (sum === 0) {
            return 8
          }

          const num = (val[2] / sum) * 150
          return Math.max(num, 8)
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
          fontSize: "18",
          show: true
        },
        tooltip: {
          formatter: function (params, ticket, callback) {
            if (params.value[2] <= 0) {
              return params.name
            } else {
              return params.name + " ： " + params.value[2]
            }
          }
        },
        itemStyle: {
          color: "#ffff00",
          shadowBlur: 60,
          shadowColor: "#cccccc"
        },
        zlevel: 1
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
    <title>散点图 全省经济指标| Echarts扩展支持 | 三维地图 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d,mars3d-echarts"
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

