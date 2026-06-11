# WFS图层

> **分类路径**: 矢量图层 > WFS矢量数据服务  
> **Main 路径**: `layer-graphic/wfs/geoserver`  
> **缩略图**: `layerg-wfs-geoserver.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4950 |
| `index.tsx` | 334 |
| `index.vue` | 227 |
| `map.js` | 3778 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.798703, lng: 117.207366, alt: 2033, heading: 31, pitch: -29 }
  },
  terrain: {
    show: false
  },
  layers: [
    {
      name: "合肥教育点",
      type: "wfs",
      url: "//server.mars3d.cn/geoserver/mars/wfs",
      layer: "mars:hfjy",
      parameters: {
        // 支持所有wfs的参数
        maxFeatures: 500
      },
      minimumLevel: 13,
      debuggerTileInfo: false,
      symbol: {
        type: "billboardP",
        styleOptions: {
          image: "img/marker/mark-red.png",
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          scaleByDistance: true,
          scaleByDistance_far: 20000,
          scaleByDistance_farValue: 0.6,
          scaleByDistance_near: 1000,
          scaleByDistance_nearValue: 1,
          clampToGround: true,
          label: {
            text: "{项目名称}",
            font_size: 15,
            color: "#ffffff",
            outline: true,
            outlineColor: "#000000",
            pixelOffsetY: -30,
            distanceDisplayCondition: true,
            distanceDisplayCondition_far: 2000,
            distanceDisplayCondition_near: 0
          }
        }
      },
      popup: "all",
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
  map = mapInstance // 记录首次创建的map
  map.basemap = 2017 // 蓝色底图

  addWmsLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}
/**
 * WFS图层
 *
 * @returns {void} 无
 */
function addWmsLayer() {
  const changeLevel = 15

  // 瓦片图，参考用
  const tileLayer = new mars3d.layer.WmsLayer({
    name: "建筑物面WMS",
    type: "wms",
    url: "//server.mars3d.cn/geoserver/mars/wms",
    layers: "mars:hfjzw",
    crs: "EPSG:4326",
    parameters: {
      transparent: "true",
      format: "image/png"
    },
    maximumLevel: changeLevel - 1,
    maximumTerrainLevel: changeLevel - 1,
    popup: "名称：{NAME}<br />层数：{floor}",
    show: true
  })
  map.addLayer(tileLayer)

  const wfsLayer = new mars3d.layer.WfsLayer({
    name: "建筑物面WFS",
    url: "//server.mars3d.cn/geoserver/mars/wfs",
    layer: "mars:hfjzw",
    parameters: {
      // 支持所有wfs的参数
      maxFeatures: 210
    },
    minimumLevel: changeLevel,
    symbol: {
      type: "polygonP",
      styleOptions: {
        color: "#00469c",
        outline: false,
        opacity: 1
      }
    },
    buildings: {
      cloumn: "floor"
    },
    debuggerTileInfo: false,
    popup: "名称：{NAME}<br />层数：{floor}",
    show: true
  })
  map.addLayer(wfsLayer)

  // 绑定事件
  wfsLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })

  let timeTik
  wfsLayer.on(mars3d.EventType.update, function (event) {
    console.log(`图层内数据更新了`, event)

    clearTimeout(timeTik)
    timeTik = setTimeout(() => {
      if (!wfsLayer.isLoading) {
        console.log(`本批次数据加载完成`)
      }
    }, 1000)
  })
}

// 图层状态 在组件中进行管理的图层
export function getManagerLayer() {
  return map.getLayerByAttr("建筑物面WFS", "name")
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
  <title>WFS图层 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">
  <div id="mars3dContainer" class="mars3d-container"></div>
  <div class="infoview">
    <div>
      图层状态：
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkShow" class="styled" type="checkbox" checked />
        <label for="chkShow"> 显示隐藏 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkPopup" class="styled" type="checkbox" checked />
        <label for="chkPopup"> Popup绑定 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkTooltip" class="styled" type="checkbox" />
        <label for="chkTooltip"> Tooltip绑定 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkContextMenu" class="styled" type="checkbox" checked />
        <label for="chkContextMenu"> 右键菜单绑定 </label>
      </div>
    </div>

  </div>
  <script src="/js/common.js"></script>
  <script src="/js/layer_state.js"></script>

  <script src="./map.js"></script>

  <script type="text/javascript">
    //图层管理的相关处理
    //2.在layer上绑定监听事件
    function initUI() {
      initLayerManager()
    }

    function initLayerManager() {
      //可在图层上绑定popup,对所有加到这个图层的矢量数据都生效
      const graphicLayer = getManagerLayer()

      $("#chkPopup").change(function () {
        let val = $(this).is(":checked")

        bindPopup(graphicLayer, val)
      })

      //可在图层上绑定tooltip,对所有加到这个图层的矢量数据都生效
      $("#chkTooltip").change(function () {
        let val = $(this).is(":checked")
        bindTooltip(graphicLayer, val)
      })

      $("#chkContextMenu").change(function () {
        let val = $(this).is(":checked")

        bindRinghtMenu(graphicLayer, val)
      })

      $("#chkHasEdit").change(function () {
        let val = $(this).is(":checked")

        // graphicLayer.hasEdit = val //启用编辑
      })

      //显示隐藏
      $("#chkShow").change(function () {
        let val = $(this).is(":checked")
        console.log(val)
        isShowLayer(graphicLayer, val)
      })

      $("#btnClear").click(function () {
        // graphicLayer.clear()
      })

      $("#btnExpFile").click(function () {
        // window.layer.msg('该功能在开发完善中……')
        // return
        // if (graphicLayer.length === 0) {
        //   window.layer.msg("当前没有标注任何数据，无需保存！")
        //   return
        // }
        // let geojson = graphicLayer.toGeoJSON()
        // haoutil.file.downloadFile("我的标注.json", JSON.stringify(geojson))
      })

      $("#btnImpFile").click(function () {
        $("#input_draw_file").click()
      })

      function clearSelectFile() {
        if (!window.addEventListener) {
          document.getElementById("input_draw_file").outerHTML += "" //IE
        } else {
          document.getElementById("input_draw_file").value = "" //FF
        }
      }
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { LayerState } from "@mars/components/MarsSample/LayerState.jsx"
import { MarsPannel } from "@mars/components/MarsUI"

function UIComponent() {
  return (
    <MarsPannel visible={true} right="10" top="10" >
      <LayerState direction="horizontal"></LayerState>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <layer-state />
  </mars-dialog>
</template>

<script lang="ts" setup>
import LayerState from "@mars/components/mars-sample/layer-state.vue"
</script>

```

