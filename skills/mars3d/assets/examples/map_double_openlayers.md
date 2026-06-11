# 二三维联动(与openlayers)

> **分类路径**: 地球场景控制 > 视图切换和对比  
> **Main 路径**: `map/double/openlayers`  
> **缩略图**: `map-double-openlayers.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |
| libs | olcesium, mars3d |
| resources | map.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3762 |
| `map.css` | 963 |
| `map.js` | 2285 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.841977, lng: 117.141788, alt: 1043, heading: 90, pitch: -51 },
    fxaa: true,
    baseLayerPicker: false,
    sceneModePicker: false
  },
  layers: [
    {
      type: "geojson",
      name: "示例数据",
      url: "//data.mars3d.cn/file/geojson/mars3d-draw.json",
      popup: "{type} {name}",
      show: true
    },
    {
      type: "3dtiles",
      name: "测试模型",
      url: "//data.mars3d.cn/3dtiles/bim-daxue/tileset.json",
      position: { lng: 116.313536, lat: 31.217297, alt: 80 },
      scale: 100,
      show: true
    }
  ]
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 修改3d地图的样式
  const dom3d = document.getElementById("centerDiv3D")
  dom3d.style.left = "50%"
  dom3d.style.width = "50%"

  // 创建2d地图
  const mapDiv = mars3d.DomUtil.create("div", "", document.body)
  mapDiv.setAttribute("id", "centerDiv2D")
  mapDiv.style.width = "50%"

  const map2ds = mars3d.DomUtil.create("div", "", mapDiv)
  map2ds.setAttribute("id", "map2d")
  map2ds.setAttribute("class", "mars2d-container")

  const tileWorldImagery = new ol.layer.Tile({
    source: new ol.source.XYZ({
      url: "https://webrd01.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}",
      crossOrigin: "Anonymous"
    })
  })

  const map2d = new ol.Map({
    target: "map2d",
    projection: "EPSG:3857",
    layers: [tileWorldImagery],

    view: new ol.View({
      center: ol.proj.fromLonLat([134.364805, 26.710497]),
      zoom: 4,
      minZoom: 2
    })
  })

  // 联动控制器
  const ol3d = new olcs.OLCesium({ map: map2d, viewer: map.viewer })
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
    <title>二三维联动(与openlayers) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,turf,olcesium,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      #centerDiv2D {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        margin: 0;
        padding: 0;
      }
      #map2d {
        height: 100%;
        width: 100%;
        margin: 0;
        padding: 0;
      }

      #centerDiv3D {
        position: absolute;
        top: 0;
        right: 0;
        height: 100%;
        width: 100%;
        margin: 0;
        padding: 0;
      }

      /* 兼容屏幕大小 美观显示状态栏信息 */
      @media screen and (max-width: 2400px) {
        .mars3d-locationbar-content > div {
          margin-right: 15px;
        }
      }
      @media screen and (max-width: 2000px) {
        .cesium-performanceDisplay-ms,
        .cesium-performanceDisplay-fps,
        .mars3d-locationbar-content > .hide1000 {
          display: none;
        }
        .mars3d-locationbar-content > div {
          margin-right: 10px;
        }
      }
      @media screen and (max-width: 1400px) {
        .mars3d-locationbar-content > .hide700 {
          display: none;
        }
      }
      @media screen and (max-width: 1200px) {
        .mars3d-locationbar {
          display: none;
        }
      }
    </style>
  </head>

  <body class="dark">
    <div id="centerDiv3D">
      <div id="mars3dContainer" class="mars3d-container"></div>
    </div>

    <!-- 面板 -->
    <!-- <div class="infoview" style="left: auto; right: 10px">
      <input type="button" class="btn btn-primary" value="分屏" onclick="mapManager.viewTo23D();" />
      <input type="button" class="btn btn-primary" value="仅2D" onclick="mapManager.viewTo2d();" />
      <input type="button" class="btn btn-primary" value="仅3D" onclick="mapManager.viewTo3d();" />
    </div> -->

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```

