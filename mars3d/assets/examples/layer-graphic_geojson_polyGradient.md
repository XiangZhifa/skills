# 渐变行政区域面

> **分类路径**: 矢量图层 > GeoJson矢量图层  
> **Main 路径**: `layer-graphic/geojson/polyGradient`  
> **缩略图**: `layerg-geojson-polyGradient.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 1913 |
| `map.js` | 2563 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 26.339073, lng: 118.495643, alt: 937783, heading: 355, pitch: -58 }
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
  const geoJsonLayer = new mars3d.layer.GeoJsonLayer({
    name: "安徽各市",
    url: "//data.mars3d.cn/file/geojson/areas/340000_full.json",
    symbol: {
      type: "polygon",
      styleOptions: {
        materialType: mars3d.MaterialType.PolyGradient, // 重要参数，指定材质
        materialOptions: {
          color: "#3388cc",
          opacity: 0.7,
          alphaPower: 1.3
        },
        // 面中心点，显示文字的配置
        label: {
          text: "{name}", // 对应的属性名称
          opacity: 1,
          font_size: 25,
          color: "#fff",
          font_family: "楷体",
          outline: false,
          scaleByDistance: true,
          scaleByDistance_far: 20000000,
          scaleByDistance_farValue: 0.1,
          scaleByDistance_near: 1000,
          scaleByDistance_nearValue: 1
        }
      },
      callback: function (attr, styleOpt) {
        const randomHeight = (attr.childrenNum || 1) * 500 // 测试的高度
        return {
          materialOptions: {
            color: getColor()
          },
          height: 0,
          diffHeight: randomHeight
        }
      }
    },
    popup: "{name}"
  })
  map.addLayer(geoJsonLayer)

  // 绑定事件
  geoJsonLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)
  })
  geoJsonLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

const arrColor = ["rgb(15,176,255)", "rgb(18,76,154)", "#40C4E4", "#42B2BE", "rgb(51,176,204)", "#8CB7E5", "rgb(0,244,188)", "#139FF0"]

let index = 0
function getColor() {
  return arrColor[++index % arrColor.length]
}

```


## index.html

```html
<!-- 2017-12-7 14:56:03 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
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
  <title>渐变区域 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
</body>

</html>

```

