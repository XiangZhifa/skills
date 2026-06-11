# 矢量瓦片方式加载GeoJson

> **分类路径**: 矢量图层 > 其他矢量图层  
> **Main 路径**: `layer-graphic/file/weiVectorTile-geojson`  
> **缩略图**: `layerg-file-weiVectorTile-geojson.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |
| libs | mars3d, cesium-weiVectorTile |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2157 |
| `map.js` | 4469 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 27.689337, lng: 118.112448, alt: 762174, heading: 358, pitch: -62 }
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
  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/geojson/areas/340000_full.json" })
    .then(function (geojson) {
      showBJXLine(geojson.features[0])
    })
    .catch(function () {
      globalAlert("Json文件加载失败！")
    })

  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/geojson/areas/340000_full.json" })
    .then(function (geojson) {
      showGeoJsonVectorTile(geojson)
    })
    .catch(function () {
      globalAlert("Json文件加载失败！")
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

/**
 * API文档，参考lib\mars3d\thirdParty\weiVectorTile\Document.rar（解压Document.rar）
 *
 * @param {Array} geojson 获取得到的数据 数组对象
 * @returns {void} 无
 */
function showGeoJsonVectorTile(geojson) {
  const tileLayer = new mars3d.layer.WeiVectorTileLayer({
    source: geojson,
    zIndex: 2,
    removeDuplicate: false,
    allowPick: true, // 允许单击
    defaultStyle: {
      // 参考api文档的Cesium.VectorStyle类
      tileCacheSize: 200,

      fill: true, // 是否填充，仅面数据有效。
      fillColor: "rgba(0,255,255,0.1)",

      outline: true, // 是否显示边，仅面数据有效。
      outlineColor: "rgba(138,138,138,1)",
      lineWidth: 2,

      showMaker: false,

      showCenterLabel: true, // 是否显示文本，仅对线和面数据有效
      centerLabelPropertyName: "name",
      fontColor: "rgba(255,255,255,1)",
      fontSize: 23,
      fontFamily: "楷体",
      labelOffsetX: -10,
      labelOffsetY: -5
    },
    minimumLevel: 1,
    maximumLevel: 20,
    simplify: false,
    styleFilter: function (feature, style, x, y, level) {
      if (level < 6) {
        style.fontSize = level * 2
      } else {
        style.fontSize = 23
      }

      if (feature.properties && feature.properties.name && feature.properties.name === "合肥市") {
        style.fillColor = Cesium.Color.YELLOW.withAlpha(0.2)
      }
      return style
    },
    // 以下为mars3d参数,API参考http://mars3d.cn/api/BaseTileLayer.html#.ConstructorOptions
    maxLength: -1,
    popup: "all"
  })
  map.addLayer(tileLayer)

  tileLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

function showBJXLine(feature) {
  // 缓冲区
  let bufferedOuter = turf.buffer(feature, 2000, {
    units: "meters"
  })
  let bufferedInner = turf.buffer(feature, 1000, {
    units: "meters"
  })

  bufferedInner = turf.difference(bufferedInner, feature)

  bufferedOuter = turf.difference(bufferedOuter, bufferedInner)

  bufferedInner = turf.featureCollection([bufferedInner])
  bufferedOuter = turf.featureCollection([bufferedOuter])

  const tileLayer = new mars3d.layer.WeiVectorTileLayer({
    source: bufferedOuter,
    zIndex: 99,
    removeDuplicate: false,
    defaultStyle: {
      outlineColor: "rgba(209,204,226,1)",
      lineWidth: 2,
      outline: true,
      fill: true,
      fillColor: "rgba(209,204,226,1)",
      tileCacheSize: 200,
      showMaker: false,
      showCenterLabel: false
    },
    maximumLevel: 20,
    minimumLevel: 5,
    simplify: false
  })
  map.addLayer(tileLayer)

  const tileLayer2 = new mars3d.layer.WeiVectorTileLayer({
    source: bufferedInner,
    zIndex: 99,
    removeDuplicate: false,
    defaultStyle: {
      outlineColor: "rgba(185,169,199,1)",
      lineWidth: 2,
      outline: true,
      fill: true,
      fillColor: "rgba(185,169,199,1)",
      tileCacheSize: 200,
      showMaker: false,
      showCenterLabel: false
    },
    maximumLevel: 20,
    minimumLevel: 5,
    simplify: false
  })
  map.addLayer(tileLayer2)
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
  <title>矢量瓦片方式加载GeoJson | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <!--需要引入额外的第3方插件js-->
  <script src="/lib/mars3d/thirdParty/weiVectorTile/CesiumVectorTile.min.js"></script>
  <script src="/lib/mars3d/thirdParty/weiVectorTile/WeiVectorTileLayer.js"></script>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>

</body>

</html>

```

