# 矢量数据Lod加载

> **分类路径**: 矢量图层 > WFS矢量数据服务  
> **Main 路径**: `layer-graphic/wfs/lod`  
> **缩略图**: `layerg-wfs-lod.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 1922 |
| `map.js` | 2324 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.563158, lng: 116.329235, alt: 16165, heading: 0, pitch: -45 }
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
  map.on(mars3d.EventType.load, () => {
    LodGraphicLayer()
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function LodGraphicLayer() {
  const lodGraphicLayer = new mars3d.layer.LodGraphicLayer({
    IdField: "id", // 数据的唯一主键 字段名称
    minimumLevel: 11, // 限定层级，只加载该层级下的数据。[与效率相关的重要参数]
    debuggerTileInfo: true,
    // 根据LOD分块信息去请求对应的Tile瓦块内的数据
    queryGridData: (grid) => {
      return mars3d.Util.fetchJson({
        url: "//server.mars3d.cn/server/pointRandom/",
        queryParameters: {
          xmin: grid.extent.xmin,
          ymin: grid.extent.ymin,
          xmax: grid.extent.xmax,
          ymax: grid.extent.ymax,
          count: 5
        }
      }).then(function (data) {
        grid.list = data // list标识回传数据
        return grid
      })
    },
    // 根据 attr属性 创建 矢量对象[必须返回Graphic对象]
    createGraphic(grid, attr) {
      const height = mars3d.PointUtil.getHeight(map.scene, Cesium.Cartesian3.fromDegrees(attr.x, attr.y))

      const graphic = new mars3d.graphic.ModelPrimitive({
        position: [attr.x, attr.y, height],
        style: {
          url: "//data.mars3d.cn/gltf/mars/leida.glb",
          scale: 1,
          minimumPixelSize: 40
        }
      })
      lodGraphicLayer.addGraphic(graphic)

      return graphic
    }
  })
  map.addLayer(lodGraphicLayer)

  lodGraphicLayer.on(mars3d.EventType.click, (event) => {
    console.log("你单击了对象", event)
  })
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
  <title>矢量数据Lod加载 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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

