# xyz金字塔瓦片

> **分类路径**: 瓦片图层 > 标准瓦片服务  
> **Main 路径**: `layer-tile/type/xyz`  
> **缩略图**: `layert-type-xyz.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6343 |
| `index.tsx` | 308 |
| `index.vue` | 241 |
| `map.js` | 4065 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 29.968111, lng: 106.437663, alt: 8098707, heading: 5, pitch: -88 }
  },
  // 方式1：在创建地球前的参数中配置
  basemaps: [
    {
      name: "电子地图",
      icon: "img/basemaps/google_vec.png",
      type: "xyz",
      url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      subdomains: "abc",
      show: true
    },
    {
      name: "影像地图",
      icon: "img/basemaps/gaode_img.png",
      type: "xyz",
      url: "//data.mars3d.cn/tile/googleImg/{z}/{x}/{y}.jpg",
      maximumLevel: 12
    },
    {
      name: "EPSG4490影像",
      icon: "img/basemaps/tdt_img.png",
      type: "xyz",
      url: "http://t3.tianditu.gov.cn/img_c/wmts?service=WMTS&version=1.0.0&request=GetTile&tilematrix={z}&layer=img&style=default&tilerow={y}&tilecol={x}&tilematrixset=c&format=tiles&tk=6c99c7793f41fccc4bd595b03711913e",
      crs: "EPSG:4490" // 标识坐标系
    }
  ]
}

// xyz图层url所支持的字符串模版:
// {z}: 切片方案中切片的级别。零级是四叉树金字塔的根。
// {x}:切片方案中的图块X坐标，其中0是最西端的图块。
// {y}: 切片方案中的图块Y坐标，其中0是最北的图块。
// {s}:可用的子域之一，用于克服浏览器对每个主机的并发请求数的限制。
// {reverseX}: 切片方案中的图块X坐标，其中0是最东的图块。
// {reverseY}:切片方案中的图块Y坐标，其中0是最南端的图块。
// {reverseZ}:在切片方案中切片的级别，其中级别0是四叉树金字塔的最大级别。为了使用reverseZ，必须定义maximumLevel。
// {westDegrees}: 瓦片图块在测地角度上的西边缘。
// {southDegrees}:瓦片图块在测地角度上的南边缘。
// {eastDegrees}:以大地测量度表示的图块的东边缘。
// {northDegrees}: 瓦片图块在测地角度上的北边缘。
// {westProjected}:图块方案的墨卡托投影坐标中图块的西边缘。
// {southProjected}: 图块方案的墨卡托投影坐标中图块的南边缘。
// {eastProjected}: :图块方案的墨卡托投影坐标中图块的东边缘。
// {northProjected}:图块方案的墨卡托投影坐标中图块的北边缘。
// {width}:每个图块的宽度（以像素为单位）。
// {height}: 每个图块的高度（以像素为单位）。

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 叠加的图层
let tileLayer

export function addTileLayer() {
  removeTileLayer()

  // 方式2：在创建地球后调用addLayer添加图层(直接new对应type类型的图层类)
  tileLayer = new mars3d.layer.XyzLayer({
    url: "//data.mars3d.cn/tile/dizhiChina/{z}/{x}/{y}.png",
    minimumLevel: 0,
    maximumLevel: 10,
    rectangle: { xmin: 69.706929, xmax: 136.560941, ymin: 15.831038, ymax: 52.558005 },
    opacity: 0.7,
    center: { lat: 22.43392, lng: 113.23887, alt: 8157553, heading: 354, pitch: -82 },
    flyTo: true
  })
  map.addLayer(tileLayer)

  // 该方法演示地图内部需要设置偏移量时如何加载
  // tileLayer = new mars3d.layer.XyzLayer({
  //   url: "'url'&z={z_2}&y={y}&x={x}",
  //   customTags: {
  //     z_2: function (imageryProvider, x, y, level) {
  //       return level - 2
  //     }
  //   }
  // })
  // map.addLayer(tileLayer)
}

export function removeTileLayer() {
  if (tileLayer) {
    map.removeLayer(tileLayer, true)
    tileLayer = null
  }
}

```


## index.html

```html
<!-- 2017-12-4 14:24:10 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
  <title>xyz金字塔瓦片 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-slider,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
  <style>
    .flatTable {
      border: 1px solid rgba(255, 255, 255, 0.5);
    }

    .flatTable tr td,
    th {
      border: 1px solid rgba(255, 255, 255, 0.5);
      text-align: center;
    }

    .title {
      text-align: center;
      font-size: 14px;
    }
  </style>
</head>

<body class="dark">
  <div id="mars3dContainer" class="mars3d-container"></div>

  <div class="infoview">
    <input id="btnAddLayer" type="button" class="btn btn-primary" value="叠加图层" onclick="addTileLayer()" />
    <input id="btnRemoveLayer" type="button" class="btn btn-primary" value="移除图层" onclick="removeTileLayer()" />

    <input id="showTable" class="styled" type="checkbox" checked value="显示列表">显示列表</input>

    <!-- 操作单个记录 -->
    <div id="layerTable">
      <table class="mars-table flatTable">
        <thead>
          <th>名称</th>
          <th>编辑</th>
        </thead>
        <tbody id="tbPoly"></tbody>
      </table>

      <div id="showEditor">
        <h4 class="title" id="layerName">底图参数</h4>
        <table class="mars-table">
          <tbody>
            <tr>
              <td>状态</td>
              <td>
                <input id="show" class="styled" type="checkbox" checked value="显示">显示</input>
              </td>
            </tr>
            <tr>
              <td>亮度</td>
              <td>
                <input id="brightness" title="亮度" />
              </td>
            </tr>
            <tr>
              <td>对比度</td>
              <td>
                <input id="contrast" title="对比度" />
              </td>
            </tr>
            <tr>
              <td>色彩</td>
              <td>
                <input id="hue" title="色彩" />
              </td>
            </tr>
            <tr>
              <td>饱和度</td>
              <td>
                <input id="saturation" title="饱和度" />
              </td>
            </tr>
            <tr>
              <td>伽马值</td>
              <td>
                <input id="gamma" title="伽马值" />
              </td>
            </tr>
            <tr>
              <td>透明度</td>
              <td>
                <input id="opacity" title="透明度" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script src="/js/tile_layer_state.js"></script>

  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式
    //xyz图层url所支持的字符串模版:
    // {z}: 切片方案中切片的级别。零级是四叉树金字塔的根。
    // {x}:切片方案中的图块X坐标，其中0是最西端的图块。
    // {y}: 切片方案中的图块Y坐标，其中0是最北的图块。
    // {s}:可用的子域之一，用于克服浏览器对每个主机的并发请求数的限制。
    // {reverseX}: 切片方案中的图块X坐标，其中0是最东的图块。
    // {reverseY}:切片方案中的图块Y坐标，其中0是最南端的图块。
    // {reverseZ}:在切片方案中切片的级别，其中级别0是四叉树金字塔的最大级别。为了使用reverseZ，必须定义maximumLevel。
    // {westDegrees}: 瓦片图块在测地角度上的西边缘。
    // {southDegrees}:瓦片图块在测地角度上的南边缘。
    // {eastDegrees}:以大地测量度表示的图块的东边缘。
    // {northDegrees}: 瓦片图块在测地角度上的北边缘。
    // {westProjected}:图块方案的墨卡托投影坐标中图块的西边缘。
    // {southProjected}: 图块方案的墨卡托投影坐标中图块的南边缘。
    // {eastProjected}: :图块方案的墨卡托投影坐标中图块的东边缘。
    // {northProjected}:图块方案的墨卡托投影坐标中图块的北边缘。
    // {width}:每个图块的宽度（以像素为单位）。
    // {height}: 每个图块的高度（以像素为单位）。

    let $table
    const tileLayerList = []
    let thisLayer = null // 选中的图层

    function initUI() {
      // 是否显示表格
      $("#showTable").change(function () {
        let val = $(this).is(":checked")
        // 隐藏显示表格
        if (val) {
          $("#layerTable").show()
        } else {
          $("#layerTable").hide()
        }
      })

      initTable()
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsPannel } from "@mars/components/MarsUI"
import { TileLayerState } from "@mars/components/MarsSample/TileLayerState"

function UIComponent() {
  return (
    <MarsPannel visible={true} right={10} top={10}>
      <TileLayerState /> 
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <tile-layer-state />
  </mars-dialog>
</template>

<script lang="ts" setup>
import TileLayerState from "@mars/components/mars-sample/tile-layer-state.vue"
</script>

```

