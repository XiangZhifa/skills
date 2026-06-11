# 行政区突出展示2

> **分类路径**: 矢量数据 > 综合应用案例  
> **Main 路径**: `graphic/apply/district2`  
> **缩略图**: `graphic-apply-district2.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |
| resources | district2.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `district2.css` | 1003 |
| `index.html` | 3360 |
| `map.js` | 6284 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
const color = "#363635"
export const mapOptions = {
  scene: {
    center: { lat: 25.845231, lng: 117.57678, alt: 488175, heading: 358, pitch: -42 },
    showSun: false,
    showMoon: false,
    showSkyBox: false,
    showSkyAtmosphere: false,
    fog: false,
    backgroundColor: color, // 天空背景色
    globe: {
      baseColor: color, // 地球地面背景色
      showGroundAtmosphere: false,
      enableLighting: false
    }
  },
  control: {
    baseLayerPicker: false
  },
  terrain: { show: false },
  basemaps: [],
  layers: []
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 添加矢量图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 添加对象
  addAnhui(graphicLayer)
  addCenterCity(graphicLayer)
  addOutCircle(graphicLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 添加安徽省底图和墙
function addAnhui() {
  // 安徽省卫星底图
  const tileLayer = new mars3d.layer.XyzLayer({
    url: "//data.mars3d.cn/tile/anhui/{z}/{x}/{y}.png",
    minimumLevel: 0,
    maximumLevel: 12,
    rectangle: { xmin: 114.883371, xmax: 119.649144, ymin: 29.395253, ymax: 34.650809 }
  })
  map.addLayer(tileLayer)

  // 安徽省边界线墙
  const anhuiWall = new mars3d.layer.GeoJsonLayer({
    name: "安徽省边界墙",
    url: "//data.mars3d.cn/file/geojson/areas/340000.json",
    // 自定义解析数据
    onCreateGraphic: function (options) {
      const points = options.positions[0] // 坐标
      const attr = options.attr // 属性信息

      console.log("边界墙原始坐标", points)

      mars3d.PolyUtil.computeSurfaceLine({
        map: map,
        positions: points,
        has3dtiles: false,
        splitNum: 300
      }).then((result) => {
        console.log("边界墙插值计算完成坐标", result.positions)

        const graphic = new mars3d.graphic.WallPrimitive({
          positions: result.positions,
          style: {
            addHeight: -15000,
            diffHeight: 15000, // 墙高
            materialType: mars3d.MaterialType.Image2,
            materialOptions: {
              image: "./img/textures/fence-top.png",
              color: "rgba(0,255,255,0.6)"
            }
            // renderState: Cesium.RenderState.fromCache({
            //   blending: Cesium.BlendingState.ALPHA_BLEND,
            //   depthTest: {
            //     enabled: true,
            //     func: Cesium.DepthFunction.LESS
            //   },
            //   cull: {
            //     enabled: true,
            //     face: Cesium.CullFace.BACK
            //   },
            //   depthMask: true
            // })
          },
          attr: attr
        })
        anhuiWall.addGraphic(graphic)
      })
    }
  })
  map.addLayer(anhuiWall)

  // 安徽各市边界线和名称
  const shiLayer = new mars3d.layer.GeoJsonLayer({
    name: "安徽各市边界线",
    url: "//data.mars3d.cn/file/geojson/areas/340000_full.json",
    symbol: {
      type: "polyline",
      styleOptions: {
        color: "rgba(255,255,255,0.3)",
        width: 2,
        label: {
          text: "{name}",
          position: "center",
          font_size: 18,
          color: "black",
          font_family: "楷体",
          outline: true,
          outlineColor: "#f1f3f4",
          outlineWidth: 3,
          // 视距的设置
          scaleByDistance: true,
          scaleByDistance_far: 20000000,
          scaleByDistance_farValue: 0.1,
          scaleByDistance_near: 1000,
          scaleByDistance_nearValue: 1
        }
      },
      styleField: "name",
      styleFieldOptions: {
        合肥市: { color: "rgba(0,255,255,0.3)" }
      }
    },
    popup: "{name}"
  })
  map.addLayer(shiLayer)
}

// 添加示范城市的相关对象
function addCenterCity(graphicLayer) {
  const point = [117.234218, 31.814155, 0]

  // divgraphic标注
  const divgraphic = new mars3d.graphic.DivGraphic({
    position: point,
    style: {
      html: `<div class="marsBlackPanel">
                <div class="marsBlackPanel-text">示范城市</div>
            </div>`,
      horizontalOrigin: Cesium.HorizontalOrigin.LEFT, // 横向定位
      verticalOrigin: Cesium.VerticalOrigin.CENTER // 垂直定位
    }
  })
  graphicLayer.addGraphic(divgraphic)

  // 圆形动态扩散图
  const cicle = new mars3d.graphic.CirclePrimitive({
    position: point,
    style: {
      radius: 16000,
      materialType: mars3d.MaterialType.CircleWave,
      materialOptions: {
        color: "rgba(0,255,255,0.6)",
        count: 2,
        speed: 10
      }
    }
  })
  graphicLayer.addGraphic(cicle)
}

// 添加周边的圆圈刻度尺等对象
function addOutCircle(graphicLayer) {
  const arrImg = [
    {
      // 刻度
      image: "./img/icon/calib.png",
      positions: [
        [113.564329, 35.654741],
        [120.802219, 28.844016]
      ]
    },
    {
      // 刻度尺
      image: "./img/icon/calib-value.png",
      positions: [
        [114.162597, 29.256489],
        [120.216593, 35.055444]
      ]
    },
    {
      // 方向
      image: "./img/icon/calib-dir.png",
      positions: [
        [114.162597, 29.256489],
        [120.216593, 35.055444]
      ]
    }
  ]

  for (let i = 0; i < arrImg.length; i++) {
    const item = arrImg[i]
    const graphic = new mars3d.graphic.RectanglePrimitive({
      positions: item.positions,
      style: {
        materialType: mars3d.MaterialType.Image2,
        materialOptions: {
          image: item.image,
          opacity: 0.4
        }
      }
    })
    graphicLayer.addGraphic(graphic)
  }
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
    <title>行政区突出展示 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />

    <style type="text/css">
      /**一个简单文本DIV面板**/
      .marsBlackPanel {
        min-width: 90px;
        min-height: 35px;
        position: absolute;
        left: 16px;
        bottom: 31px;
        cursor: default;
        border-radius: 4px;
        opacity: 0.96;
        border: 1px solid #14171c;
        box-shadow: 0px 2px 21px 0px rgba(33, 34, 39, 0.55);
        border-radius: 4px;
        box-sizing: border-box;
        background: linear-gradient(0deg, #1e202a 0%, #0d1013 100%);
      }

      .marsBlackPanel::before {
        content: "";
        width: calc(100% + 22px);
        height: 39px;
        position: absolute;
        bottom: -39px;
        left: -22px;
        background: url(img/icon/popupLbl.png) 0px 0px no-repeat;
        background-position: 0px 0px;
      }

      .marsBlackPanel-text {
        width: 100%;
        height: 100%;
        text-align: center;
        padding: 1px 20px;
        font-size: 14px;
        font-family: "MicrosoftYaHei";
        font-weight: 400;
        color: #ffffff;
        line-height: 33px;
        border: 1px solid #ffffff4f;
        -webkit-box-sizing: border-box;
        box-sizing: border-box;
        white-space: nowrap;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <!-- <div class="infoview"> </div> -->

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```

