# 多语言支持

> **分类路径**: 快速开始 > 场景参数化  
> **Main 路径**: `map/options/lang`  
> **缩略图**: `map-options-lang.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3611 |
| `index.less` | 107 |
| `index.tsx` | 1896 |
| `index.vue` | 1888 |
| `map.js` | 3424 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

let drawLayer
let measure

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  control: {
    homeButton: true,
    sceneModePicker: true,
    navigationHelpButton: true,
    infoBox: false,
    vrButton: true,
    fullscreenButton: true,
    geocoder: true,
    baseLayerPicker: true,
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true, // 是否显示时间线控件

    contextmenu: { hasDefault: true }, // 涉及到多语言的模块：右键菜单
    compass: { top: "10px", left: "5px" },
    distanceLegend: { left: "180px", bottom: "30px" },
    locationBar: {
      fps: true,
      template:
        "<div>lng:{lng}</div> <div>lat:{lat}</div> <div>alt：{alt} m</div> <div>level：{level}</div><div>heading：{heading}°</div> <div>pitch：{pitch}°</div><div>cameraHeight：{cameraHeight}m</div>"
    }
  },
  lang: mars3d.LangType.EN // 使用英文
}

export const eventTarget = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance

  map.toolbar.style.bottom = "55px" // 修改toolbar控件的样式

  // 涉及到多语言的模块：标绘提示
  drawLayer = new mars3d.layer.GraphicLayer({
    hasEdit: true,
    isAutoEditing: true // 绘制完成后是否自动激活编辑
  })
  map.addLayer(drawLayer)

  drawLayer.bindContextMenu([
    {
      text: map.getLangText("_删除"),
      icon: "fa fa-trash-o",
      show: (event) => {
        const graphic = event.graphic
        if (!graphic || graphic.isDestroy) {
          return false
        } else {
          return true
        }
      },
      callback: (e) => {
        const graphic = e.graphic
        if (!graphic) {
          return
        }
        const parent = graphic.parent // 右击是编辑点时
        drawLayer.removeGraphic(graphic)
        if (parent) {
          drawLayer.removeGraphic(parent)
        }
      }
    }
  ])

  // 涉及到多语言的模块：图上量算
  measure = new mars3d.thing.Measure({
    // 可设置文本样式
    label: {
      color: "#ffffff",
      font_family: "楷体",
      font_size: 20,
      background: false
    }
  })
  map.addThing(measure)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function distance() {
  drawLayer.stopDraw()
  measure.distance()
}

export function area() {
  drawLayer.stopDraw()
  measure.area()
}

export function height() {
  drawLayer.stopDraw()
  measure.heightTriangle()
}

export function coordinate() {
  drawLayer.stopDraw()
  measure.point()
}
export function angle() {
  drawLayer.stopDraw()
  measure.angle()
}

/**
 *开始标绘
 *
 * @export startDraw
 * @param { string } type 矢量数据类型
 * @returns {void} 无
 */
export function startDraw(type) {
  measure.stopDraw()
  drawLayer.startDraw({
    type: type,
    style: {
      color: "#00ffff",
      opacity: 0.6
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
    <title>多语言支持 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      Tip: The default language is Chinese中文简体, you can switch to English, etc.
      <div>
        Plot:
        <input type="button" class="btn btn-primary" value="point" onclick=" startDraw('point')" />
        <input type="button" class="btn btn-primary" value="polyline" onclick=" startDraw('polyline')" />
        <input type="button" class="btn btn-primary" value="polygon" onclick=" startDraw('polygon')" />
        <input type="button" class="btn btn-primary" value="circle" onclick="startDraw('circle')" />
        <input type="button" class="btn btn-primary" value="rectangle" onclick="startDraw('rectangle')" />
        <input type="button" class="btn btn-primary" value="wall" onclick=" startDraw('wall')" />
        <input type="button" class="btn btn-primary" value="cylinder" onclick="startDraw('cylinder')" />
      </div>

      <div>
        Measurement:
        <input type="button" class="btn btn-primary" value="distance" onclick="distance()" />
        <input type="button" class="btn btn-primary" value="area" onclick="area()" />
        <input type="button" class="btn btn-primary" value="height" id="height" />
        <input type="button" class="btn btn-primary" value="coordinate" onclick="coordinate()" />
        <input type="button" class="btn btn-primary" value="angle" onclick="angle()" />
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      function initUI(options) {
        $("#height").click(function () {
          height()
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { Row, Col } from "antd"
import * as mapWork from "./map.js"
import "./index.less"

// 创建地图
const typeArrPlot = ["rectangle", "polyline", "polygon", "cylinder", "point", "circle", "wall"]

function UIComponent() {
  const onStartDraw = (e: any) => {
    mapWork.startDraw(e)
  }

  const onClickDistance = () => {
    mapWork.distance()
  }

  const onClickArea = () => {
    mapWork.area()
  }

  const onClickHeight = () => {
    mapWork.height()
  }

  const onClickCoordinate = () => {
    mapWork.coordinate()
  }

  const onClickAngle = () => {
    mapWork.angle()
  }

  return (
    <MarsPannel visible={true} top={10} right={10} width={355}>
      <div className="f-mb">Tip: The default language is Chinese中文简体, you can switch to English, etc.</div>

      <div className="lang-button-contain">
        <Row>
          <Col span={8}>Plot:</Col>
          <Col span={16}>
            {typeArrPlot.map((item, index) => {
              return (
                <MarsButton key={index} onClick={() => onStartDraw(item)}>
                  {item}
                </MarsButton>
              )
            })}
          </Col>
        </Row>
      </div>

      <div className="f-pt lang-button-contain">
        <Row>
          <Col span={8}>Measurement:</Col>
          <Col span={16}>
            <MarsButton onClick={onClickCoordinate}>coordinate</MarsButton>
            <MarsButton onClick={onClickDistance}>distance</MarsButton>
            <MarsButton onClick={onClickHeight}>height</MarsButton>
            <MarsButton onClick={onClickArea}>area</MarsButton>
            <MarsButton onClick={onClickAngle}>angle</MarsButton>{" "}
          </Col>
        </Row>
      </div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="355">
    <div class="f-mb">Tip: The default language is Chinese中文简体, you can switch to English, etc.</div>

    <div class="f-mb">
      <a-row>
        <a-col :span="7">Plot:</a-col>
        <a-col :span="17">
          <div class="lang-button-contain">
            <mars-button :key="item" v-for="item in typeArrPlot" @click="onStartDraw(item)">
              {{ item }}
            </mars-button>
          </div>
        </a-col>
      </a-row>
    </div>
    <div class="f-mb">
      <a-row>
        <a-col :span="7">Measurement:</a-col>
        <a-col :span="17">
          <div class="lang-button-contain">
            <mars-button size="middle" @click="onClickCoordinate">coordinate</mars-button>
            <mars-button size="middle" @click="onClickDistance">distance</mars-button>
            <mars-button size="middle" @click="onClickHeight">height</mars-button>
            <mars-button size="middle" @click="onClickArea">area</mars-button>
            <mars-button size="middle" @click="onClickAngle">angle</mars-button>
          </div>
        </a-col>
      </a-row>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import * as mapWork from "./map.js"

const typeArrPlot = ["rectangle", "polyline", "polygon", "cylinder", "point", "circle", "wall"]

const onStartDraw = (e: any) => {
  mapWork.startDraw(e)
}

const onClickDistance = () => {
  mapWork.distance()
}
const onClickArea = () => {
  mapWork.area()
}
const onClickHeight = () => {
  mapWork.height()
}
const onClickCoordinate = () => {
  mapWork.coordinate()
}
const onClickAngle = () => {
  mapWork.angle()
}
</script>
<style lang="less" scoped>
.lang-button-contain {
  .mars-button {
    margin-right: 8px;
    margin-bottom: 8px;
  }
}
</style>

```

