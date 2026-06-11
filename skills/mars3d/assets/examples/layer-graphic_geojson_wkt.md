# WKT转GeoJson加载

> **分类路径**: 矢量图层 > GeoJson矢量图层  
> **Main 路径**: `layer-graphic/geojson/wkt`  
> **缩略图**: `layerg-geojson-wkt.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | terraformer, mars3d |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4415 |
| `index.tsx` | 2602 |
| `index.vue` | 2169 |
| `map.js` | 2469 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象
// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: -10.999882, lng: -0.258788, alt: 8711459, heading: 10, pitch: -85 }
  }
}

export const treeEvent = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map

  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/apidemo/airport.json" })
    .then(function (json) {
      addOrbitList(json)
    })
    .catch(function (e) {
      console.log("加载出错", e)
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}
/**
 * 数据列表
 *
 * @param {Array} arr 拿到的json数据
 * @returns {void} 无
 */
function addOrbitList(arr) {
  const features = []
  for (let i = 0, len = arr.length; i < len; i++) {
    const item = arr[i]

    const geojson = getPoint(item)
    if (geojson) {
      features.push(geojson)
    }
  }

  graphicLayer = new mars3d.layer.GeoJsonLayer({
    data: features,
    crs: "EPSG:3857", // 标识数据的坐标系
    symbol: {
      styleOptions: {
        randomColor: true,
        outline: true,
        outlineColor: "#ffffff"
      }
    },
    popup: "all",
    flyTo: true
  })

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)
    const data = event.list
    treeEvent.fire("tree", { data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })

  map.addLayer(graphicLayer)
}

/**
 * WKT格式转换geojson
 *
 * @param {object} item 所有的数据
 * @return {object} new mars3d.layer.GeoJsonLayer对象中data属性需要的参数
 */
function getPoint(item) {
  if (!item.geometry) {
    return null
  }

  const geojson = Terraformer.WKT.parse(item.geometry) // WKT格式转换geojson

  return {
    type: "Feature",
    geometry: geojson,
    properties: item
  }
}

```


## index.html

```html
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
  <meta name="author" content="火星科技 http://mars3d.cn " />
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
  <title>WKT解析加载(转GeoJson方式) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,turf,ztree,terraformer,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <div class="infoview" style="overflow: auto; top: 50px; max-height: 90%">
    <ul id="treeOverlays" class="ztree"></ul>
  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    treeEvent.on("tree", (event) => {
      initTree(event.data, "airportName")
    })
    //===========================树控件处理============================
    let layersObj = {}

    function initTree(arr, nameColum = "name") {
      if (!arr || arr.length == 0) {
        return
      }
      //初始化树
      let setting = {
        check: {
          enable: true
        },
        data: {
          simpleData: {
            enable: true
          }
        },
        callback: {
          onCheck: treeOverlays_onCheck,
          onClick: treeOverlays_onClick
        }
      }

      let zNodes = []
      let pnode = {
        id: -1,
        name: "全部",
        type: "group",
        open: false,
        checked: true,
        icon: "/lib/jquery/ztree/css/mars/images/folder.png"
      }
      zNodes.push(pnode)

      for (let i = 0, len = arr.length; i < len; i++) {
        let item = arr[i]
        let name = item[nameColum] || "未命名"

        let node = {
          id: i,
          pId: pnode.id,
          name: name,
          checked: true,
          icon: "/lib/jquery/ztree/css/mars/images/layer.png"
        }
        zNodes.push(node)

        layersObj[i] = item.graphic
      }

      $.fn.zTree.destroy()
      $.fn.zTree.init($("#treeOverlays"), setting, zNodes)
    }

    function treeOverlays_onCheck(e, treeId) {
      let zTree = $.fn.zTree.getZTreeObj(treeId)

      //获得所有改变check状态的节点
      let changedNodes = zTree.getChangeCheckedNodes()
      if (changedNodes) {
        for (let i = 0; i < changedNodes.length; i++) {
          let treeNode = changedNodes[i]
          treeNode.checkedOld = treeNode.checked
          let graphic = layersObj[treeNode.id]
          if (graphic == null) {
            continue
          }
          let show = treeNode.checked
          //处理图层显示隐藏
          graphic.show = show
        }
      }
    }

    function treeOverlays_onClick(event, treeId, treeNode) {
      let graphic = layersObj[treeNode.id]
      if (graphic == null) {
        return
      }

      map.flyToGraphic(graphic)
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsTree } from "@mars/components/MarsUI"
import { useCallback, useMemo, useState } from "react"
import { LayerState } from "@mars/components/MarsSample/LayerState"
import * as mapWork from "./map.js"
const layersObj: any = {}

function UIComponent() {
  const [treeData, setTree] = useState<any[]>([
    {
      title: "全部",
      key: "0",
      id: -1,
      children: []
    }
  ])

  const [expandedKeys, setExpandedKeys] = useState<any[]>(["0"]) // 默认展开的节点
  const [checkedKeys, setCheckedKeys] = useState<any[]>([]) // 默认勾选的节点

  useMemo(() => {
    mapWork.treeEvent.on("tree", function (event: any) {
      initTree(event.data)
    })
  }, [])

  // 初始化树控件
  const initTree = useCallback(
    (event: any) => {
      const dataItems = event
      const children = []
      const selects: string[] = []

      // 遍历出所有的树状数据
      for (let i = 0; i < dataItems.length; i++) {
        const layer = dataItems[i]
        if (layer) {
          const key = "01-" + Math.random()
          children.push({
            title: layer.airportName,
            key: key,
            id: layer.graphic.id
          })

          if (layer.graphic.show) {
            selects.push(key)
          }
          layersObj[layer.graphic.id] = layer
        }
      }

      setTree([{ ...treeData[0], children: children }])

      setCheckedKeys(selects)
    },
    [treeData]
  )

  const checkedChange = useCallback((keys: any, checkedNodes: any) => {
    setCheckedKeys(keys)

    const show = checkedNodes.checked
    const entity = layersObj[checkedNodes.node.id]

    if (checkedNodes.node.id === -1) {
      Object.keys(layersObj).forEach((k) => {
        const layer = layersObj[k]
        layer.graphic.show = show
      })
      return
    }

    if (!show) {
      entity.graphic.show = show
    } else {
      entity.graphic.show = show
      entity.graphic.flyTo()
    }
  }, [])

  return (
    <>
      <MarsPannel visible={true} right={10} top={10}>
        <LayerState direction="horizontal"/>
      </MarsPannel>

      <MarsPannel visible={true} right={10} top={60} height={600} width={230}>
        <MarsTree
          treeData={treeData}
          onExpand={(expandedKeysValue) => setExpandedKeys(expandedKeysValue)}
          checkedKeys={checkedKeys}
          expandedKeys={expandedKeys}
          onCheck={checkedChange}
        ></MarsTree>
      </MarsPannel>
    </>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" >
    <layer-state />
  </mars-dialog>

  <mars-dialog :visible="true" right="10" top="64" width="250">
    <mars-tree checkable :tree-data="treeData" @check="checkedChange" v-model:checkedKeys="checkedKeys" v-model:expandedKeys="expandedKeys">
      <template #title="{ title }">
        <span class="tree-style" :title="title">{{ title }}</span>
      </template>
    </mars-tree>
  </mars-dialog>
</template>
<script lang="ts" setup>
import LayerState from "@mars/components/mars-sample/layer-state.vue"
import { nextTick, ref } from "vue"
import * as mapWork from "./map.js"

const treeData = ref<any[]>([
  {
    title: "全部",
    key: 0,
    id: -1,
    children: []
  }
])

const checkedKeys = ref<string[]>([])
const expandedKeys = ref<any[]>([])
expandedKeys.value.push(0)
let layersObj: any = {}

mapWork.treeEvent.on("tree", (event: any) => {
  initTree(event.data)
})

const checkedChange = (_keys: string[], checkedNodes: any) => {
  const show = checkedNodes.checked
  const entity = layersObj[checkedNodes.node.id]

  if (checkedNodes.node.id === -1) {
    Object.keys(layersObj).forEach((k) => {
      const layer = layersObj[k]
      layer.graphic.show = show
    })
    return
  }

  if (!show) {
    entity.graphic.show = show
  } else {
    entity.graphic.show = show
    entity.graphic.flyTo()
  }
}

function initTree(dataItems: any) {
  // 重置上一次的树状数据
  treeData.value[0].children = []
  layersObj = {}

  const children: any[] = []
  const dataKeys: any = []

  // 遍历出所有的树状数据
  for (let i = 0; i < dataItems.length; i++) {
    const layer = dataItems[i]
    if (layer) {
      const key = "01-" + Math.random()
      children.push({
        title: layer.airportName,
        key: key,
        id: layer.graphic.id
      })

      if (layer.graphic.show) {
        dataKeys.push(key)
      }
      layersObj[layer.graphic.id] = layer
    }
  }
  treeData.value[0].children = children

  nextTick(() => {
    checkedKeys.value = dataKeys
  })
}
</script>

```

