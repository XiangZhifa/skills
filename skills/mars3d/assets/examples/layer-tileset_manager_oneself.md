# 单模型场景(无地球)

> **分类路径**: 3DTiles三维模型 > 模型编辑控制  
> **Main 路径**: `layer-tileset/manager/oneself`  
> **缩略图**: `layer3d-manager-oneself.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4177 |
| `index.tsx` | 1589 |
| `index.vue` | 1358 |
| `map.js` | 3230 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tiles3dLayer

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = function (option) {
  option = {
    scene: {
      center: { lat: 33.597401, lng: 119.031399, alt: 514, heading: 0, pitch: -46 },
      showSun: false,
      showMoon: false,
      showSkyBox: false,
      showSkyAtmosphere: false,
      fog: false,
      backgroundColor: "#363635", // 天空背景色
      globe: {
        baseColor: "#363635", // 地球地面背景色
        showGroundAtmosphere: false,
        enableLighting: false
      },
      cameraController: {
        zoomFactor: 1.5,
        minimumZoomDistance: 0.1,
        maximumZoomDistance: 200000,
        enableCollisionDetection: false
      }
    },
    control: {
      baseLayerPicker: false,
      sceneModePicker: false,
      locationBar: {
        fps: true,
        template: "<div>经度:{lng}</div> <div>纬度:{lat}</div><div>方向：{heading}°</div> <div>俯仰角：{pitch}°</div>"
      }
    },
    layers: [
      {
        name: "网格线",
        type: "grid",
        color: "#ffffff",
        alpha: 0.03,
        cells: 2,
        show: true
      }
    ]
  }
  delete option.terrain
  delete option.basemaps

  return option
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function changeColor(color) {
  const clr = Cesium.Color.fromCssColorString(color)
  map.scene.backgroundColor = clr // 空间背景色
  map.scene.globe.baseColor = clr // 地表背景色

  document.body.style.backgroundColor = color
}

function removeLayer() {
  if (tiles3dLayer) {
    map.removeLayer(tiles3dLayer, true)
    tiles3dLayer = null
  }
}

// 当前页面业务相关
export function showModel(_url) {
  removeLayer()
  if (!_url) {
    return
  }

  tiles3dLayer = new mars3d.layer.TilesetLayer({
    url: _url,
    maximumScreenSpaceError: 1,
    flyTo: true
  })
  map.addLayer(tiles3dLayer)

  // 单击事件
  tiles3dLayer.on(mars3d.EventType.load, function (event) {
    console.log("模型加载完成", event)

    // 限定缩放级别
    map.scene.screenSpaceCameraController.maximumZoomDistance = tiles3dLayer.boundingSphere.radius * 5

    // 模型不可以拖拽移动位置，可放大缩小，旋转
    // const center = tiles3dLayer.center.toCartesian()
    // const offset = new Cesium.HeadingPitchRange(0, 0, tiles3dLayer.boundingSphere.radius)
    // map.camera.lookAt(center, offset)

    // 自动贴地处理
    tiles3dLayer.clampToGround(10)
  })
}

export function flyTo() {
  tiles3dLayer.flyTo()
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
    <title>单模型场景(无地球) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.minicolors,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,admui,mars3d,localforage"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview infoview-left">
      <table class="mars-table">
        <tr>
          <td>模型URL：</td>
          <td>
            <input id="txtModel" type="text" value="//data.mars3d.cn/3dtiles/qx-simiao/tileset.json" class="form-control" style="width: 500px" />
          </td>
          <td>
            <input type="button" class="btn btn-primary" value="加载模型" onclick="showMd()" />
          </td>
        </tr>
        <tr>
          <td>背景颜色：</td>
          <td>
            <input type="text" id="txtColor" class="form-control" style="width: 100px" value="#363635" />
          </td>
          <td>
            <input type="button" class="btn btn-primary" value="视角复位" onclick="flyTo()" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式
      let url
      function initUI(options) {
        let color = $("#txtColor").val()
        $("#txtColor").minicolors({
          position: "bottom left",
          control: "saturation",
          change: function (color) {
            changeColor(color)

            // map.setSceneOptions({
            //   backgroundColor: color, //天空背景色
            //   globe: {
            //     baseColor: color, //地球地面背景色
            //   },
            // })

            $("body").css("background", color)
          }
        })

        //历史记录模型地址
        localforage.getItem("g20_onlyModel").then(function (lasturl) {
          if (lasturl) {
            $("#txtModel").val(lasturl)
            url = lasturl
          } else {
            url = "//data.mars3d.cn/3dtiles/qx-simiao/tileset.json"
            $("#txtModel").val(url)
          }
        })

        setTimeout(showMd, 1000)
      }

      //当前页面业务相关
      function showMd() {
        let url = $("#txtModel").val()
        localforage.setItem("g20_onlyModel", url)

        showModel(url)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { useState, useEffect } from "react"
import * as mapWork from "./map.js"
import { MarsPannel, MarsButton, MarsFormItem, MarsInput, MarsColor } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent(props) {
  const [layerUrl, setLayerUrl] = useState("//data.mars3d.cn/3dtiles/qx-simiao/tileset.json")

  useEffect(() => {
    // // 历史记录模型地址
    const modelUrl = localStorage.getItem("onlyModel")
    if (modelUrl) {
      setLayerUrl(modelUrl)
    }

    setTimeout(() => {
      mapWork.showModel(modelUrl || layerUrl)
    }, 500)
  }, [])

  return (
    <MarsPannel visible={true} right="10" top="10">
      <MarsFormItem label="图层URL">
        <MarsInput
          value={layerUrl}
          onChange={(data) => {
            setLayerUrl(data.target.value)
          }}
        ></MarsInput>
      </MarsFormItem>

      <MarsFormItem label="背景颜色">
        <MarsColor
          value={"#363635"}
          onChange={(data) => {
            mapWork.changeColor(data)
          }}
        ></MarsColor>
      </MarsFormItem>

      <Space>
        <MarsButton
          onClick={() => {
            mapWork.showModel(layerUrl)
            localStorage.setItem("onlyModel", layerUrl)
          }}
        >
          加载模型
        </MarsButton>

        <MarsButton
          onClick={() => {
            mapWork.flyTo()
          }}
        >
          视角复位
        </MarsButton>
      </Space>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">模型URL:</span>
        <mars-input v-model:value="url"></mars-input>
        <mars-button @click="showModel">加载模型</mars-button>
      </a-space>
    </div>

    <a-form>
      <a-form-item label="背景颜色">
        <mars-color-picker v-model:value="color" @change="changeColor" />
      </a-form-item>
      <a-form-item label="视角复位">
        <mars-button @click="flyTo">视角定位至模型</mars-button>
      </a-form-item>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue"
import * as mapWork from "./map.js"

const url = ref<any>()
const color = ref("#363635")

onMounted(() => {
  // 历史记录模型地址
  const modelUrl = localStorage.getItem("onlyModel")
  if (modelUrl) {
    url.value = modelUrl
  } else {
    url.value = "//data.mars3d.cn/3dtiles/qx-simiao/tileset.json"
  }
  setTimeout(() => {
    mapWork.showModel(url.value)
  }, 1000)
})

const changeColor = (e) => {
  mapWork.changeColor(color.value)
}

const showModel = () => {
  mapWork.showModel(url.value)
  localStorage.setItem("onlyModel", url.value)
}
const flyTo = () => mapWork.flyTo()
</script>

```

