# 旋转的地球

> **分类路径**: 地球场景控制 > 相机及视角控制  
> **Main 路径**: `map/fun/earth-rotate`  
> **缩略图**: `map-fun-earth-rotate.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4890 |
| `index.less` | 1611 |
| `index.tsx` | 3082 |
| `index.vue` | 4135 |
| `map.js` | 3396 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 26.520735, lng: 99.609792, alt: 23891502.7, heading: 93.3, pitch: -80.8, roll: 266.7 },
    clock: {
      multiplier: 200 // 速度
    }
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

  // 按shift键+鼠标左键 拖拽 地球到合适区域，通过下面代码获取视角参数，拷贝到mapOptions的center参数中。
  const center = JSON.stringify(map.getCameraView({ simplify: false }))
  console.log("center视角为：", center)

  startRotate()

  getGeojsonStart()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

let previousTime

export function startRotate() {
  stopRotate()
  previousTime = map.clock.currentTime.secondsOfDay
  map.on(mars3d.EventType.clockTick, map_onClockTick)
}
export function stopRotate() {
  map.off(mars3d.EventType.clockTick, map_onClockTick)
}
// 地球旋转
function map_onClockTick() {
  const spinRate = 1

  const currentTime = map.clock.currentTime.secondsOfDay
  const delta = (currentTime - previousTime) / 1000
  previousTime = currentTime
  map.scene.camera.rotate(Cesium.Cartesian3.UNIT_Z, -spinRate * delta)
}

// 加载 演示数据
export function getGeojsonStart() {
  startRotate()
  // 获取演示数据并加载
  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/geojson/areas/100000_full.json" })
    .then(function (json) {
      addDemoGraphics(json)
    })
    .catch(function (error) {
      console.log("加载JSON出错", error)
    })
}

function addDemoGraphics(geojson) {
  const center = Cesium.Cartesian3.fromDegrees(117.203932, 31.856794, 31.8)
  // 公司位置 矢量对象标记
  const lightCone = new mars3d.graphic.LightCone({
    position: center,
    style: {
      color: "rgba(0,255,255,0.9)",
      radius: 80000, // 底部半径
      height: 1000000 // 椎体高度
    },
    show: true
  })
  map.graphicLayer.addGraphic(lightCone)

  const arr = mars3d.Util.geoJsonToGraphics(geojson) // 解析geojson
  const lineMaterial = mars3d.MaterialUtil.createMaterial(mars3d.MaterialType.LineFlow, {
    image: "img/textures/line-color-yellow.png",
    color: new Cesium.Color(255 / 255, 201 / 255, 38 / 255, 0.5),
    speed: 9
  })
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i].attr
    if (item.name) {
      const thisPoint = Cesium.Cartesian3.fromDegrees(item.center[0], item.center[1])
      const positions = mars3d.PolyUtil.getLinkedPointList(center, thisPoint, 40000, 100) // 计算曲线点
      const graphic = new mars3d.graphic.PolylinePrimitive({
        positions: positions,
        style: {
          width: 2,
          material: lineMaterial // 动画线材质
        },
        attr: item
      })
      graphic.bindTooltip(`合肥 - ${item.name}`)
      map.graphicLayer.addGraphic(graphic)
    }
  }
}

```


## index.html

```html
<!-- 2017-12-4 14:24:12 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
  <title>旋转的地球 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />

  <!--btnbar-->
  <link href="example/map/fun/earth-rotate/btnbar/btnbar.css" rel="stylesheet" />
  <script src="example/map/fun/earth-rotate/btnbar/btnbar.js"></script>
</head>

<body class="dark">
  <div id="mars3dContainer" class="mars3d-container"></div>

  <div class="infoview infoview-left">
    <input type="button" onclick="startRotate()"  class="btn btn-primary" value="开始" />
    <input type="button" onclick="stopRotate()" class="btn btn-primary" value="停止" />
  </div>

  <div class="infoview infoview-js">
    <div class="infoview_panel">
      <div class="infoview_panel_scroll">
        <div class="title">合肥火星科技有限公司</div>
        <div>
          <label>公司简介:</label>
          <span>合肥火星科技有限公司（简称：火星科技），于2017年在安徽合肥成立，自成立以来，公司致力于三维可视化技术和GIS地理信息技术的研究与探索，公司耕耘在军工、航天、仿真、智慧城市等行业领域，主营业务模式围绕Mars2D、Mars3D系列平台级产品展开，持续为客户提供着自主可控、专业高效、具备可视化行业前沿科技的产品解决方案与服务。</span>
        </div>
        <div>
          <label>公司资质:</label>
          <span></span>
          公司围绕三维可视化领域已取得软件著作权和专利30多项，属于国家高新技术企业、“双软”认定企业、合肥市大数据企业、中国软件协会认定的AAA
          信用企业、已通过ISO9001质量管理体系认证。</span>
        </div>
        <div>
          <label>主要产品:</label>
          <span>Mars3D是火星科技研发的一款基于 WebGL
            技术实现的三维客户端开发平台，基于Cesium优化提升与B/S架构设计，支持多行业扩展的轻量级高效能GIS开发平台，能够免安装、无插件地在浏览器中高效运行，并可快速接入与使用多种GIS数据和三维模型，呈现三维空间的可视化，完成平台在不同行业的灵活应用。</span>
        </div>
      </div>
    </div>
  </div>

  <script src="/js/common.js"></script>
<script src="./map.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    function initUI(options) {
      //下侧的按钮
      // eslint-disable-next-line no-undef
      btnbar.init([
        {
          name: "公司官网",
          click: function () {
            location.href = "http://mars3d.cn/"
            haoutil.msg("你单击了功能按钮-公司简介")
          }
        },
        {
          name: "公司项目",
          click: function () {
            location.href = "http://mars3d.cn/template.html"
            haoutil.msg("你单击了功能按钮-公司项目")
          }
        },
        {
          name: "开发教程",
          click: function () {
            location.href = "http://mars3d.cn/doc.html"
            haoutil.msg("你单击了功能按钮-公司产品")
          }
        }
      ])
    }
    </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { useEffect, useRef, useState } from "react"
import * as mapWork from "./map.js"
import { MarsButton, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"
import "./index.less"

function UIComponent(props) {
  return (
    <>
      <MarsPannel visible={true} right="10" top="10">
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.startRotate()
            }}
          >
            重新播放
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.stopRotate()
            }}
          >
            停止动画
          </MarsButton>
        </Space>
      </MarsPannel>

      <div className="infoview-js">
        <div className="infoview_panel">
          <div className="infoview_panel_scroll">
            <div className="title">合肥火星科技有限公司</div>
            <div>
              <label>公司简介:</label>
              <span>
                合肥火星科技有限公司（简称：火星科技），于2017年在安徽合肥成立，自成立以来，公司致力于三维可视化技术和GIS地理信息技术的研究与探索，公司耕耘在军工、航天、仿真、智慧城市等行业领域，主营业务模式围绕Mars2D、Mars3D系列平台级产品展开，持续为客户提供着自主可控、专业高效、具备可视化行业前沿科技的产品解决方案与服务。
              </span>
            </div>
            <div>
              <label>公司资质:</label>
              <span>
                公司围绕三维可视化领域已取得软件著作权和专利30多项，属于国家高新技术企业、“双软”认定企业、合肥市大数据企业、中国软件协会认定的AAA
                信用企业、已通过ISO9001质量管理体系认证。
              </span>
            </div>
            <div>
              <label>主要产品:</label>
              <span>
                Mars3D是火星科技研发的一款基于 WebGL
                技术实现的三维客户端开发平台，基于Cesium优化提升与B/S架构设计，支持多行业扩展的轻量级高效能GIS开发平台，能够免安装、无插件地在浏览器中高效运行，并可快速接入与使用多种GIS数据和三维模型，呈现三维空间的可视化，完成平台在不同行业的灵活应用。
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="btnBar">
        <MarsButton className="btnbar_item" href="http://marsgis.cn/about.html?index=0" target="_blank">
          公司简介
        </MarsButton>
        <MarsButton className="btnbar_item" href="http://mars3d.cn/template.html" target="_blank">
          公司项目
        </MarsButton>
        <MarsButton className="btnbar_item" href="http://mars3d.cn/example.html" target="_blank">
          主要产品
        </MarsButton>
      </div>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="auto">
    <a-space>
      <mars-button @click="startRotate">开始</mars-button>
      <mars-button @click="stopRotate">停止</mars-button>
    </a-space>
  </mars-dialog>

  <div class="infoview-js">
    <div class="infoview_panel">
      <div class="infoview_panel_scroll">
        <div class="title">合肥火星科技有限公司</div>
        <div>
          <label>公司简介:</label>
          <span
            >合肥火星科技有限公司（简称：火星科技），于2017年在安徽合肥成立，自成立以来，公司致力于三维可视化技术和GIS地理信息技术的研究与探索，公司耕耘在军工、航天、仿真、智慧城市等行业领域，主营业务模式围绕Mars2D、Mars3D系列平台级产品展开，持续为客户提供着自主可控、专业高效、具备可视化行业前沿科技的产品解决方案与服务。</span
          >
        </div>
        <div>
          <label>公司资质:</label>
          <span>
            公司围绕三维可视化领域已取得软件著作权和专利30多项，属于国家高新技术企业、“双软”认定企业、合肥市大数据企业、中国软件协会认定的AAA
            信用企业、已通过ISO9001质量管理体系认证。</span
          >
        </div>
        <div>
          <label>主要产品:</label>
          <span
            >Mars3D是火星科技研发的一款基于 WebGL
            技术实现的三维客户端开发平台，基于Cesium优化提升与B/S架构设计，支持多行业扩展的轻量级高效能GIS开发平台，能够免安装、无插件地在浏览器中高效运行，并可快速接入与使用多种GIS数据和三维模型，呈现三维空间的可视化，完成平台在不同行业的灵活应用。</span
          >
        </div>
      </div>
    </div>
  </div>

  <div class="btnBar">
    <mars-button class="btnbar_item" href="http://marsgis.cn/about.html?index=0" target="_blank">公司简介</mars-button>
    <mars-button class="btnbar_item" href="http://mars3d.cn/template.html" target="_blank">公司项目</mars-button>
    <mars-button class="btnbar_item" href="http://mars3d.cn/example.html" target="_blank">主要产品</mars-button>
  </div>
</template>

<script setup lang="ts">
import * as mapWork from "./map.js"

// 开始
const startRotate = () => {
  mapWork.startRotate()
}
// 停止
const stopRotate = () => {
  mapWork.stopRotate()
}
</script>
<style scoped lang="less">
.infoview-js {
  position: absolute;
  right: 10px;
  top: 80px;
  width: 30%;
  height: 80%;
  border: none;
  overflow-x: hidden;
  overflow-y: auto;
}
.infoview_panel {
  height: 100%;
  width: 100%;
  color: #ffffff;
  padding: 10px;
  background: url("/img/btnBar/infoBox.png") no-repeat;
  background-size: 100% 100%;
  margin-right: 5px;
  span {
    font-size: 20px !important;
  }
  label {
    color: #03dae7;
    display: inline-block;
    margin-bottom: 5px;
    font-weight: bold;
    line-height: 35px;
    font-size: 20px !important;
  }
  .title {
    color: #ffec48;
    font-size: 28px;
    text-align: center;
    font-weight: bold;
    line-height: 50px;
  }
}
.btnBar {
  bottom: 40px;
  left: 10%;
  position: absolute;

  .mars-button:not([disabled]) {
    &:hover {
      color: @mars-base-color;
      background: url("/img/btnBar/button_select.png") no-repeat !important ;
    }
    &:focus {
      color: @mars-base-color;
      background: url("/img/btnBar/button_select.png") no-repeat !important ;
    }
  }
}

.btnbar_item {
  font: 16px "Microsoft YaHei";
  color: rgba(255, 255, 255, 1);
  pointer-events: auto;
  display: inline-block;
  width: 170px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  border: none;
  background: url("/img/btnBar/button.png") no-repeat;
  background-size: 100% 100%;
  margin-right: 40px;
}
.infoview_panel_scroll {
  height: 98%;
  width: 99%;
  overflow-y: auto;
}
</style>

```

