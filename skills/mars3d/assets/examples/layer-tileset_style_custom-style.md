# 自定义BIM属性及样式 Demo

> **分类路径**: 3DTiles三维模型 > 样式及效果设置  
> **Main 路径**: `layer-tileset/style/custom-style`  
> **缩略图**: `layer3d-style-custom-style.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2013 |
| `map.js` | 2615 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tilesetLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.658282, lng: 117.070076, alt: 521, heading: 94, pitch: -33 }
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

  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "石化工厂",
    url: "//data.mars3d.cn/3dtiles/max-shihua/tileset.json",
    position: { lng: 117.077158, lat: 31.659116, alt: 24.6 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    highlight: { type: "click", outlineEffect: true, width: 8, color: "#FFFF00" },
    popup: "all"
  })
  map.addLayer(tilesetLayer)

  // 从数据库读取属性后，按下面格式组织好赋值即可[不适合大模型]
  tilesetLayer.setProperties("id", [
    {
      id: "55a7cf9c71f1c9c495413f934dd1a158",
      name: "大烟囱1 - 我是setProperties更新的", // 修改原有属性
      column1: "我是setProperties更新的", // 新增的属性
      testStyle: true // 新增的属性
    },
    {
      id: "559cb990c9dffd8675f6bc2186971dc2",
      name: "大烟囱2 - 我是setProperties更新的", // 修改原有属性
      column1: "我是setProperties更新的", // 新增的属性
      testStyle: true // 新增的属性
    }
  ])

  // setTimeout(() => {
  //   tilesetLayer.setProperties()// 清除所有
  //   tilesetLayer.setProperties("id", [
  //     {
  //       id: "55a7cf9c71f1c9c495413f934dd1a158"
  //     }
  //   ])
  // }, 5000)

  // style回调方法
  tilesetLayer.style = function (event) {
    const attr = event.properties

    // 下面可以根据属性做各类判断后返回不同颜色，隐藏的可以透明度为0
    if (attr.testStyle) {
      return "rgba(255,0,0,1)"
    }
    if (attr.id === "f106b7f99d2cb30c3db1c3cc0fde9ccb") {
      return "rgba(0,255,255,1)"
    }
    if (attr.name === "Obj3d66-771819-1-938") {
      return "rgba(0,255,0,1)"
    }

    return "rgba(255,255,255,0.7)"
  }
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
    <title>自定义BIM属性及样式 Demo | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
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

