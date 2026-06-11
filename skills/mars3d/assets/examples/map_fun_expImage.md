# 场景出图(导出图片)

> **分类路径**: 地球场景控制 > 场景背景控制  
> **Main 路径**: `map/fun/expImage`  
> **缩略图**: `map-fun-expImage.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | /temp/css/divGraphic.css, /lib/dom2img/dom-to-image.js |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3727 |
| `index.tsx` | 1618 |
| `index.vue` | 1172 |
| `map.js` | 8704 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.309522, lng: 116.275765, alt: 69659, heading: 0, pitch: -45 }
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

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 三维模型
  const tilesetLayer = new mars3d.layer.TilesetLayer({
    url: "//data.mars3d.cn/3dtiles/qx-simiao/tileset.json",
    position: { alt: 80.6 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024
  })
  map.addLayer(tilesetLayer)

  // 创建DIV数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  addGraphic_06(graphicLayer)
  addGraphic_08(graphicLayer)
  addGraphic_09(graphicLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 查看场景出图
export function showMapImg() {
  return map.expImage({ download: false }).then((result) => {
    return result.image
  })
}

// 下载场景出图
export function downLoad() {
  map.expImage()
}

// 下载场景缩略图
export function downLoad2() {
  map.expImage({
    height: 300, // 指定 高度 或 宽度(指定1种就行，对应的自动缩放)
    download: true
  })
}

export function downLoadDiv() {
  const mapDom = map.container
  const filterNode = document.getElementsByClassName("cesium-viewer-cesiumWidgetContainer")
  function filter(node) {
    return node !== filterNode[0]
  }

  map.expImage({ download: false }).then((result) => {
    // eslint-disable-next-line no-undef
    domtoimage
      .toPng(mapDom, { filter: filter })
      .then(function (baseUrl) {
        mergeImage(result.image, baseUrl, result.width, result.height).then((base64) => {
          mars3d.Util.downloadBase64Image("场景出图_含DIV.png", base64) // 下载图片
        })
      })
      .catch(function (error) {
        console.error(error)
      })
  })
}

// 合并2张图片
function mergeImage(base1, base2, width, height) {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d")

    const image = new Image() // MAP图片
    image.crossOrigin = "Anonymous" // 支持跨域图片
    image.onload = () => {
      ctx.drawImage(image, 0, 0, width, height)

      const image2 = new Image() // div图片
      image2.crossOrigin = "Anonymous" // 支持跨域图片
      image2.onload = () => {
        ctx.drawImage(image2, 0, 0, width, height)

        // 合并后的图片
        const base64 = canvas.toDataURL("image/png")
        resolve(base64)
      }
      image2.src = base2
    }
    image.src = base1
  })
}

// 内置扩展的动态文本 DivBoderLabel
function addGraphic_06(graphicLayer) {
  const graphic = new mars3d.graphic.DivBoderLabel({
    position: [116.460722, 31.140888, 781],
    style: {
      text: "火星科技Mars3D平台",
      font_size: 15,
      font_family: "微软雅黑",
      color: "#ccc",
      boderColor: "#15d1f2"
    }
  })
  graphicLayer.addGraphic(graphic)
}

// 类似popup/toolitp的自定义html
function addGraphic_08(graphicLayer) {
  const graphic = new mars3d.graphic.Popup({
    position: [116.146461, 31.380152, 395.1],
    style: {
      html: `这里可以放入任意html代码<br /> Popup和Tooltip也是继承自DivGraphic`,
      closeButton: false,
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 200000), // 按视距距离显示

      // 高亮时的样式
      highlight: {
        type: mars3d.EventType.click,
        className: "mars-popup-highlight"
      }
    }
  })
  graphicLayer.addGraphic(graphic)
}

// 倾斜指向左下角的面板样式
function addGraphic_09(graphicLayer) {
  const graphic = new mars3d.graphic.DivGraphic({
    position: [116.138686, 31.101009, 1230],
    style: {
      html: `<div class="marsTiltPanel marsTiltPanel-theme-red">
          <div class="marsTiltPanel-wrap">
              <div class="area">
                  <div class="arrow-lt"></div>
                  <div class="b-t"></div>
                  <div class="b-r"></div>
                  <div class="b-b"></div>
                  <div class="b-l"></div>
                  <div class="arrow-rb"></div>
                  <div class="label-wrap">
                      <div class="title">火星水厂</div>
                      <div class="label-content">
                          <div class="data-li">
                              <div class="data-label">实时流量：</div>
                              <div class="data-value"><span id="lablLiuliang" class="label-num">39</span><span class="label-unit">m³/s</span>
                              </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">水池液位：</div>
                              <div class="data-value"><span id="lablYeWei"  class="label-num">10.22</span><span class="label-unit">m</span>
                              </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">水泵状态：</div>
                              <div class="data-value">
                                <span id="lablSBZT1"  class="label-tag data-value-status-1" alt="中间状态">1号</span>
                                <span id="lablSBZT2"  class="label-tag data-value-status-0" alt="关闭状态">2号</span>
                                </div>
                          </div>
                          <div class="data-li">
                              <div class="data-label">出水阀门：</div>
                              <div class="data-value">
                                <span id="lablCSFM1"   class="label-tag data-value-status-1" alt="中间状态">1号</span>
                                <span id="lablCSFM2"   class="label-tag data-value-status-2" alt="打开状态">2号</span>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
              <div class="b-t-l"></div>
              <div class="b-b-r"></div>
          </div>
          <div class="arrow" ></div>
      </div>`,
      horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 200000), // 按视距距离显示
      scaleByDistance: new Cesium.NearFarScalar(1000, 1.0, 200000, 0.2),
      clampToGround: true
    },
    attr: { remark: "示例9" },
    pointerEvents: false // false时不允许拾取和触发任意鼠标事件，但可以穿透div缩放地球
  })
  graphicLayer.addGraphic(graphic)

  // 刷新局部DOM,不影响面板的其他控件操作
  // [建议读取到后端接口数据后主动去修改DOM，比下面演示的实时刷新效率高些]
  graphic.on(mars3d.EventType.postRender, function (event) {
    const container = event.container // popup对应的DOM

    const lablLiuliang = container.querySelector("#lablLiuliang")
    if (lablLiuliang) {
      lablLiuliang.innerHTML = (Math.random() * 100).toFixed(0) // 测试的随机数
    }

    const lablYeWei = container.querySelector("#lablYeWei")
    if (lablYeWei) {
      lablYeWei.innerHTML = mars3d.Util.formatDate(new Date(), "ss.S") // 测试的随机数
    }
  })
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
    <title>场景出图(导出图片) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <script type="text/javascript" src="/lib/dom2img/dom-to-image.js"></script>

    <link href="/css/style.css" rel="stylesheet" />
    <link href="/css/divGraphic.css" rel="stylesheet" />
    <style>
      .infoview {
        width: 213px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div class="f-mb">
        <input type="button" class="btn btn-primary" id="showMapImg" value="查看场景出图" />
      </div>
      <div class="f-mb">
        <input type="button" class="btn btn-primary" id="downLoad2" value="下载场景缩略图" />
      </div>
      <div class="f-mb">
        <input type="button" class="btn btn-primary" id="downLoad" value="下载场景出图" />
      </div>
      <div class="f-mb">
        <input type="button" class="btn btn-primary" id="downLoadDiv" value="下载场景出图(含DIV部分)" />
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 查看场景出图
        $("#showMapImg").click(function () {
          showMapImg().then((image) => {
            //回调
            window.layer.open({
              type: 1,
              title: "场景出图",
              skin: "layer-mars-dialog animation-scale-up",
              resize: true,
              area: ["50%", "60%"], //宽高
              content: "<img src=" + image + ' style="width:100%;">'
            })
          })
        })

        $("#downLoad").click(function () {
          downLoad()
        })

        $("#downLoad2").click(function () {
          downLoad2()
        })

        $("#downLoadDiv").click(function () {
          downLoadDiv()
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { useState } from "react"
import * as mapWork from "./map.js"
import { MarsButton, MarsPannel, MarsDialog } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent(props) {
  const [showImage, setShowImageValue] = useState(false)
  const [imges, setImageValue] = useState("")

  return (
    <>
      <MarsPannel visible={true} right="10" top="10" width={200}>
        <Space wrap>
          <MarsButton
            onClick={() => {
              mapWork.showMapImg().then((image) => {
                setImageValue(image)
                setShowImageValue(true)
              })
            }}
          >
            查看场景出图(弹窗)
          </MarsButton>

          <MarsButton
            onClick={() => {
              mapWork.downLoad()
            }}
          >
            下载场景出图
          </MarsButton>

          <MarsButton
            onClick={() => {
              mapWork.downLoad2()
            }}
          >
            下载场景缩略图
          </MarsButton>

          <MarsButton
            onClick={() => {
              mapWork.downLoadDiv()
            }}
          >
            下载场景出图(含DIV部分)
          </MarsButton>
        </Space>
      </MarsPannel>

      <MarsDialog visible={showImage} onClose={() => setShowImageValue(false)} left="25%" top="30%" width="50%" title="查看场景出图">
        <img alt="查看场景出图" src={imges} style={{ width: "100%", height: "100%" }} />
      </MarsDialog>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="220">
    <mars-button @click="showMapImg">查看场景出图(弹窗)</mars-button>

    <mars-button @click="downLoad">下载场景出图</mars-button>
    <mars-button @click="downLoad2">下载场景缩略图</mars-button>

    <mars-button @click="downLoadDiv">下载场景出图(含DIV部分)</mars-button>
  </mars-dialog>

  <mars-dialog  left="100" right="100" top="50" bottom="60" title="场景出图" v-model:visible="showImg">
    <img :src="imges" style="width: 100%; height: 100%" />
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const showImg = ref<boolean>(false)

const imges = ref()

const showMapImg = () => {
  mapWork.showMapImg().then((image) => {
    imges.value = image
    showImg.value = true
  })
}

const downLoad = () => {
  mapWork.downLoad()
}
const downLoad2 = () => {
  mapWork.downLoad2()
}

const downLoadDiv = () => {
  mapWork.downLoadDiv()
}
</script>
<style scoped lang="less">
.mars-button {
  margin-right: 8px;
  margin-bottom: 8px;
}
</style>

```

