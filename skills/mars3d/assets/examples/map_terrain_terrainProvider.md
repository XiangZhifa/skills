# terrain 三维地形

> **分类路径**: 快速开始 > 场景参数化  
> **Main 路径**: `map/terrain/terrainProvider`  
> **缩略图**: `map-terrain-terrainProvider.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5413 |
| `index.tsx` | 1598 |
| `index.vue` | 1495 |
| `map.js` | 4681 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

/**
 * 合并属性参数，可覆盖config.json中的对应配置
 * @type {object}
 */
export const mapOptions = {
  // 方式1：在创建地球前的传参中配置 terrain 参数[目前1个球只支持1个地形服务]
  terrain: {
    url: "http://data.mars3d.cn/terrain",
    show: true
  },
  control: {
    baseLayerPicker: true,
    terrainProviderViewModels: getTerrainProviderViewModelsArr() // 自baseLayerPicker面板的地形可选数组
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

  map.on(mars3d.EventType.terrainLoadSuccess, function (event) {
    console.log("地形服务加载完成", event)
  })
  map.on(mars3d.EventType.terrainLoadError, function (event) {
    console.log("地形服务加载失败", event)
  })

  // 方式2：在创建地球后更新terrainProvider(用 mars3d.layer.createTerrainProvider工厂方法创建)[目前1个球只支持1个地形服务]
  map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
    url: "http://data.mars3d.cn/terrain"
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function radioTerrain(type) {
  switch (type) {
    case "none": // 无地形
      map.terrainProvider = mars3d.LayerUtil.getNoTerrainProvider()
      break
    case "xyz": // 标准xyz服务
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        url: "http://data.mars3d.cn/terrain"
      })
      break
    case "arcgis": // ArcGIS地形服务
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        type: "arcgis",
        url: "https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer"
      })
      break
    case "ion": // cesium官方ion在线服务
      globalMsg("ION服务在国外，加载略慢，请耐心等候。")
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        type: "ion",
        requestWaterMask: true,
        requestVertexNormals: true
      })
      break
    case "gee": // 谷歌地球企业服务
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        type: "gee",
        url: "http://www.earthenterprise.org/3d",
        proxy: "//server.mars3d.cn/proxy/"
      })
      break
    case "vr": // vr地形服务
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        type: "vr",
        url: "https://www.vr-theworld.com/vr-theworld/tiles1.0.0/73/"
      })
      break
    default:
  }
}

// 可以开启和关闭地形
export function enabledTerrain(val) {
  map.hasTerrain = val
}

// 是否开启三角网
export function enabledTerrainSJW(val) {
  map.scene.globe._surface.tileProvider._debug.wireframe = val
}

function getTerrainProviderViewModelsArr() {
  return [
    new Cesium.ProviderViewModel({
      name: "无地形",
      tooltip: "WGS84标准球体",
      iconUrl: "img/basemaps/TerrainEllipsoid.png",
      creationFunction: function () {
        return mars3d.LayerUtil.getNoTerrainProvider()
      }
    }),
    new Cesium.ProviderViewModel({
      name: "中国地形",
      tooltip: "由 火星科技 提供的中国国内地形",
      iconUrl: "img/basemaps/TerrainSTK.png",
      creationFunction: function () {
        return mars3d.LayerUtil.createTerrainProvider({
          url: "http://data.mars3d.cn/terrain"
        })
      }
    }),
    new Cesium.ProviderViewModel({
      name: "ArcGIS地形",
      tooltip: "由 火星科技 提供的中国国内地形",
      iconUrl: "img/basemaps/TerrainSTK.png",
      creationFunction: function () {
        return mars3d.LayerUtil.createTerrainProvider({
          type: "arcgis",
          url: "https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer"
        })
      }
    }),
    new Cesium.ProviderViewModel({
      name: "全球地形",
      tooltip: "由 Cesium官方 提供的高分辨率全球地形",
      iconUrl: "img/basemaps/TerrainSTK.png",
      creationFunction: function () {
        return mars3d.LayerUtil.createTerrainProvider({
          type: "ion",
          requestWaterMask: true,
          requestVertexNormals: true
        })
      }
    })
  ]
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
    <title>地形服务 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .infoview {
        width: 160px;
      }
      .radio-info {
        margin-left: 20px;
      }

      .checkbox-primary {
        margin-left: 20px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <table class="mars-table">
        <tbody>
          <tr>
            <td>单选:</td>
          </tr>
          <tr>
            <td>
              <div class="radio radio-info radio-inline">
                <input type="radio" id="radioTerrain1" name="radioTerrain" value="none" />
                <label for="radioTerrain1">无地形 </label>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="radio radio-info radio-inline">
                <input type="radio" id="radioTerrain2" name="radioTerrain" value="xyz" checked />
                <label for="radioTerrain2">标准服务</label>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="radio radio-info radio-inline" title="目前演示的是mars3d部署的地形服务">
                <input type="radio" id="radioTerrain3" name="radioTerrain" value="ion" />
                <label for="radioTerrain3">Ion在线服务</label>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="radio radio-info radio-inline">
                <input type="radio" id="radioTerrain4" name="radioTerrain" value="arcgis" />
                <label for="radioTerrain4">ArcGIS服务</label>
              </div>
              <!-- <div class="radio radio-info radio-inline">
                  <input type="radio" id="radioTerrain6" name="radioTerrain" value="vr" >
                  <label for="radioTerrain6">VR服务</label>
                  </div> -->
            </td>
          </tr>
        </tbody>
      </table>

      <table class="mars-table">
        <tbody>
          <tr>
            <td>调试：</td>
          </tr>

          <tr>
            <td>
              <div class="checkbox checkbox-primary checkbox-inline">
                <input id="chkTerrain" class="styled" type="checkbox" checked />
                <label for="chkTerrain"> 开启地形 </label>
              </div>
            </td>
          </tr>

          <tr>
            <td>
              <div class="checkbox checkbox-primary checkbox-inline">
                <input id="chkWireframe" class="styled" type="checkbox" />
                <label for="chkWireframe"> 地形三角网 </label>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //按按钮切换
        $('input:radio[name="radioTerrain"]').change(function () {
          let type = $(this).val()

          radioTerrain(type)
        })

        $("#chkTerrain").change(function () {
          let val = $(this).is(":checked")

          //可以开启和关闭地形
          enabledTerrain(val)
        })

        $("#chkWireframe").change(function () {
          let val = $(this).is(":checked")

          //三角网
          enabledTerrainSJW(val)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsGui } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"

import * as mapWork from "./map.js"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "radio",
      field: "type",
      label: "单选",
      value: "xyz",
      options: [
        {
          label: "无地形",
          value: "none"
        },
        {
          label: "标准服务",
          value: "xyz"
        },
        {
          label: "lon在线服务",
          value: "ion"
        },
        {
          label: "ArcGIS服务",
          value: "arcgis"
        }
      ],
      change(value) {
        mapWork.radioTerrain(value)
      }
    },

    {
      type: "checkbox",
      field: "type2",
      label: "调试",
      value: ["1"],
      options: [
        {
          label: "开启地形",
          value: "1"
        },
        {
          label: "地形三角网",
          value: "2"
        }
      ],
      change(value) {
        mapWork.enabledTerrain(
          value.find((item) => {
            return item === "1"
          })
        )
        mapWork.enabledTerrainSJW(
          value.find((item) => {
            return item === "2"
          })
        )
      }
    }
  ]

  return (
    <MarsPannel visible={true} top={10} right={10} width={190}>
      <MarsGui
        options={options}
        formProps={{
          labelCol: { span: 6 }
        }}
      ></MarsGui>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="200">
    <mars-gui :options="options"></mars-gui>
  </mars-dialog>
</template>

<script lang="ts" setup>
// import { reactive } from "vue"
// import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/mars-ui/mars-gui"

const options: GuiItem[] = [
  {
    type: "radio",
    field: "type",
    label: "单选",
    value: "xyz",
    show(data) {
      return data.speed !== "2"
    },
    data: [
      {
        label: "无地形",
        value: "none"
      },
      {
        label: "标准服务",
        value: "xyz"
      },
      {
        label: "lon在线服务",
        value: "ion"
      },
      {
        label: "ArcGIS服务",
        value: "arcgis"
      }
    ],
    change(value) {
      mapWork.radioTerrain(value)
    }
  },
  {
    type: "checkbox",
    field: "type",
    label: "调试",
    value: ["1"],
    data: [
      {
        label: "开启地形",
        value: "1"
      },
      {
        label: "地形三角网",
        value: "2"
      }
    ],
    change(value) {
      mapWork.enabledTerrain(
        value.find((item) => {
          return item === "1"
        })
      )
      mapWork.enabledTerrainSJW(
        value.find((item) => {
          return item === "2"
        })
      )
    }
  }
]
</script>

<style lang="less" scoped></style>

```

