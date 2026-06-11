# PBF矢量瓦片(Mapbox渲染)

> **分类路径**: 瓦片图层 > 标准瓦片服务  
> **Main 路径**: `layer-tile/type/pbf-mapbox`  
> **缩略图**: `layert-type-mapbox.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, cesium-pbf-mapbox |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2472 |
| `index.tsx` | 231 |
| `index.vue` | 217 |
| `map.js` | 1837 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 38.966548, lng: 114.742472, alt: 176062, heading: 25, pitch: -55 }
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

  globalNotify(
    "已知问题提示",
    `(1) 无数据区域mapbox-gl.js解析失败F12会有错误提示，但不影响使用。(2) 如果部分PBF数据未显示，需要扩展开发对应解析style代码。`
  )

  addPbfLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addPbfLayer() {
  // 在 lib\mars3d\thirdParty\pbf-mapbox\PbfLayer.js 中定义的
  const pbfLayer = new mars3d.layer.PbfLayer({
    url: "https://vstyles.mapplus.cn/v1.0/styles/bj_500_dz/style.json"
  })
  map.addLayer(pbfLayer)
}

// function addPbfLayer2() {
//   const host = "http://127.0.0.1"
//   const ak = "015asdfasdofjqwaoeirjtnmbv"

//   const pbfLayer = new mars3d.layer.PbfLayer({
//     url: `${host}/sj_vector/v6/api/style/1987/style.json?ak=${ak}`,
//     transformUrl: function (url) {
//       url = url.replace("sjtemp:/", host)
//       if (url.indexOf("ak") === -1) {
//         if (url.indexOf("?") === -1) {
//           url += `?ak=${ak}`
//         } else {
//           url += `&ak=${ak}`
//         }
//       }
//       return url
//     }
//   })
//   map.addLayer(pbfLayer)
// }

```


## index.html

```html
<!-- 2017-12-4 14:24:10 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
<!DOCTYPE html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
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
    <title>Mapbox | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="../lib/include-lib.js"
      libpath="../lib/"
      include="jquery,font-awesome,bootstrap,layer,localforage,haoutil,mars3d,mars3d-widget,cesium-pbf-mapbox"
    ></script>

    <link href="css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI() {
        activatePOIQuery(map)
      }

      //附加：激活POI查询widget，用于在底图上叠加显示数据
      function activatePOIQuery(map) {
        mars3d.widget.activate({
          map: map,
          name: "POI查询",
          uri: "widgets/queryBaiduPOI/widget.js"
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { activate } from "@mars/widgets/common/store/widget"
import { useEffect } from "react"

function UIComponent() {
  useEffect(() => {
    activate("SearchPoi")
  }, [])
  return null
}

export default UIComponent

```


## index.vue (Vue)

```vue
<script setup lang="ts">
import { onMounted } from "vue"
import { useWidget } from "@mars/widgets/common/store/widget"

const { activate } = useWidget()
onMounted(() => {
  activate("query-poi")
})
</script>

```

