# 动态时序图片(雷达图)

> **分类路径**: 瓦片图层 > 图层参数及控制  
> **Main 路径**: `layer-tile/manage/tile-alpha`  
> **缩略图**: `layert-manage-tile-alpha.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2006 |
| `map.js` | 4030 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 28.118943, lng: 114.834765, alt: 4038547, heading: 351, pitch: -83 }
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

  showImages()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// ImageLayer的方式
function showImages() {
  const urlArr = [
    "//data.mars3d.cn/file/img/radar/201906211112.PNG",
    "//data.mars3d.cn/file/img/radar/201906211124.PNG",
    "//data.mars3d.cn/file/img/radar/201906211130.PNG",
    "//data.mars3d.cn/file/img/radar/201906211136.PNG",
    "//data.mars3d.cn/file/img/radar/201906211142.PNG"
  ]

  const arrTileLayer = []
  for (let i = 0, len = urlArr.length; i < len; i++) {
    const tileLayer = new mars3d.layer.ImageLayer({
      url: urlArr[i],
      rectangle: { xmin: 73.16895, xmax: 134.86816, ymin: 12.2023, ymax: 54.11485 },
      alpha: 0
    })
    map.addLayer(tileLayer)
    arrTileLayer.push(tileLayer)
  }

  let step = 0
  const alphaStep = 0.01
  let idxTimer

  function changeRadarAlpha(time) {
    if (step > arrTileLayer.length - 1) {
      step = 0
      arrTileLayer[arrTileLayer.length - 1].alpha = 0
    }
    const layer1 = arrTileLayer[step]
    const layer2 = arrTileLayer[step + 1]
    if (!layer1 || !layer2) {
      return
    }
    layer1.alpha = 1
    layer2.alpha = 0

    clearInterval(idxTimer)
    idxTimer = window.setInterval(function () {
      layer1.alpha -= alphaStep
      layer2.alpha += alphaStep

      if (layer1.alpha < alphaStep) {
        layer1.alpha = 0
        step++
        changeRadarAlpha(time)
      }
    }, time * 1000 * alphaStep)
  }

  changeRadarAlpha(1)
}

//  RectangleEntity的方式
// function showImages2() {
//   const urlArr = [
//     "//data.mars3d.cn/file/img/radar/201906211112.PNG",
//     "//data.mars3d.cn/file/img/radar/201906211124.PNG",
//     "//data.mars3d.cn/file/img/radar/201906211130.PNG",
//     "//data.mars3d.cn/file/img/radar/201906211136.PNG",
//     "//data.mars3d.cn/file/img/radar/201906211142.PNG"
//   ]
//   const arrMaterial = []
//   for (let i = 0, len = urlArr.length; i < len; i++) {
//     const material = new mars3d.material.Image2MaterialProperty({
//       image: urlArr[i],
//       opacity: 0.0
//     })
//     const graphic = new mars3d.graphic.RectangleEntity({
//       positions: [
//         [73.16895, 13.2023],
//         [134.86816, 55.11485]
//       ],
//       style: {
//         material: material,
//         clampToGround: true
//       }
//     })
//     map.graphicLayer.addGraphic(graphic)
//     arrMaterial.push(material)
//   }

//   let step = 0
//   const alphaStep = 0.01
//   let idxTimer
//   function changeRadarAlpha(time) {
//     if (step > arrMaterial.length - 1) {
//       step = 0
//       arrMaterial[arrMaterial.length - 1].alpha = 0
//     }
//     const material1 = arrMaterial[step]
//     const material2 = arrMaterial[step + 1]
//     if (!material1 || !material2) {
//       return
//     }
//     material1.opacity = 1
//     material2.opacity = 0

//     clearInterval(idxTimer)
//     idxTimer = window.setInterval(function () {
//       material1.opacity -= alphaStep
//       material2.opacity += alphaStep

//       if (material1.opacity < alphaStep) {
//         material1.opacity = 0
//         step++
//         changeRadarAlpha(time)
//       }
//     }, time * 1000 * alphaStep)
//   }

//   changeRadarAlpha(1)
// }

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
    <title>动态时序图片(雷达图) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

