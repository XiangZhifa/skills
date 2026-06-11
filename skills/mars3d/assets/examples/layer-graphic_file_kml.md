# KML图层(Cesium原生加载)

> **分类路径**: 矢量图层 > 其他矢量图层  
> **Main 路径**: `layer-graphic/file/kml`  
> **缩略图**: `layerg-file-kml.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4918 |
| `index.less` | 57 |
| `index.tsx` | 3408 |
| `index.vue` | 3387 |
| `map.js` | 5814 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.614035, lng: 117.292184, alt: 25686, heading: 0, pitch: -44 }
  },
  layers: [
    {
      name: "国境线",
      type: "kml",
      url: "//data.mars3d.cn/file/kml/countryboundary.kml",
      symbol: {
        styleOptions: {
          color: "#FED976",
          width: 2
        }
      },
      popup: "all",
      show: true
    },
    {
      name: "省界线",
      type: "kml",
      url: "//data.mars3d.cn/file/kml/province.kml",
      symbol: {
        styleOptions: {
          color: "#00FF00",
          width: 2
        }
      },
      popup: "all",
      show: true
    }
  ]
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
  shoRailway()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function removeLayer() {
  map.trackedEntity = null
  if (graphicLayer) {
    map.removeLayer(graphicLayer, true)
    graphicLayer = null
  }
}
// flyTo至目标
export function flyToEntity(entity) {
  map.flyTo(entity)
}

// 示例：
export function shoRailway() {
  removeLayer()

  graphicLayer = new mars3d.layer.KmlLayer({
    url: "//data.mars3d.cn/file/kml/hftl.kml",
    symbol: {
      styleOptions: {
        color: "#00ffff",
        opacity: 0.8,
        width: 3,
        arcType: Cesium.ArcType.GEODESIC,
        clampToGround: true,
        // 标记文字
        label: {
          text: "{name}",
          opacity: 1,
          font_size: 30,
          color: "#ffffff",

          font_family: "楷体",
          outline: true,
          outlineColor: "#000000",
          outlineWidth: 3,

          scaleByDistance: true,
          scaleByDistance_far: 20000,
          scaleByDistance_farValue: 0.1,
          scaleByDistance_near: 100,
          scaleByDistance_nearValue: 1,
          distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 20000)
        }
      }
    },
    center: { lat: 31.653222, lng: 117.273592, alt: 35183, heading: 358, pitch: -63 },
    popup: "all",
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)

    const data = event.list
    treeEvent.fire("tree", { treeData: data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showExpressway() {
  removeLayer()

  graphicLayer = new mars3d.layer.KmlLayer({
    name: "路线",
    url: "//data.mars3d.cn/file/kml/bslx.kmz",
    symbol: {
      styleOptions: {
        font_family: "楷体",
        arcType: Cesium.ArcType.GEODESIC,
        clampToGround: true
      }
    },
    popup: "all",
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)

    const data = event.list
    treeEvent.fire("tree", { treeData: data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showSafetyNotice() {
  removeLayer()

  graphicLayer = new mars3d.layer.KmlLayer({
    name: "海上安全警告",
    url: "//data.mars3d.cn/file/kml/NAVWARN.kmz",
    popup: "{description}",
    center: { lat: 3.851186, lng: 110.508244, alt: 3510625, heading: 7, pitch: -74 },
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)

    const data = event.list
    treeEvent.fire("tree", { treeData: data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showMeteorological() {
  removeLayer()

  graphicLayer = new mars3d.layer.KmlLayer({
    name: "气象数据",
    url: "//data.mars3d.cn/file/kml/dg8.kml",
    opacity: 0.7,
    popup: "all",
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)

    const data = event.list
    treeEvent.fire("tree", { treeData: data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showGDP() {
  removeLayer()

  graphicLayer = new mars3d.layer.KmlLayer({
    name: "全球各国GDP",
    url: "//data.mars3d.cn/file/kml/gdpPerCapita2008.kmz",
    center: { lat: 5.723953, lng: 90.735755, alt: 24143420, heading: 359, pitch: -87 },
    popup: "all",
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (event) {
    console.log("数据加载完成", event)

    const data = event.list
    treeEvent.fire("tree", { treeData: data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

```


## index.html

```html
<!-- 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
  <title>KML图层(Cesium原生加载) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,ztree,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>

  <div id="viewSL" class="infoview">
    示例：
    <input type="button" class="btn btn-primary" value="铁路" onclick="shoRailway()" />
    <input type="button" class="btn btn-primary" value="高速公路线" onclick="showExpressway()" />
    <input type="button" class="btn btn-primary" value="气象等值面" onclick="showMeteorological()" />

    <input type="button" class="btn btn-primary" value="国家GDP数据" onclick="showGDP()" />
    <input type="button" class="btn btn-primary" value="海上安全通告" onclick="showSafetyNotice()" />
  </div>

  <div class="infoview" style="overflow: auto; right: 5px; left: auto; top: 80px; max-height: 88%">
    <ul id="treeOverlays" class="ztree"></ul>
  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    treeEvent.on("tree", (event) => {
      initTree(event.treeData, "")
    })

    //===========================树控件处理============================
    let layersObj = {}

    function initTree(arr, nameColum = "name") {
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

        layersObj[i] = item._entity
      }

      $.fn.zTree.destroy()
      $.fn.zTree.init($("#treeOverlays"), setting, zNodes)
    }

    function treeOverlays_onCheck(e, treeId) {
      let zTree = $.fn.zTree.getZTreeObj(treeId)

      //获得所有改变check状态的节点
      let changedNodes = zTree.getChangeCheckedNodes()
      for (let i = 0; i < changedNodes.length; i++) {
        let treeNode = changedNodes[i]
        treeNode.checkedOld = treeNode.checked
        let entity = layersObj[treeNode.id]
        if (entity == null) {
          continue
        }
        let show = treeNode.checked
        //处理图层显示隐藏
        entity.show = show
        if (entity._labelEx) {
          entity._labelEx.show = show
        }
      }
    }

    function treeOverlays_onClick(event, treeId, treeNode) {
      let entity = layersObj[treeNode.id]
      if (entity == null) {
        return
      }

      map.flyTo(entity)
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsTree } from "@mars/components/MarsUI"
import { useMemo, useState } from "react"
import { Space } from "antd"
import { LayerState } from "@mars/components/MarsSample/LayerState"
import * as mapWork from "./map.js"
import "./index.less"
let layersObj: any = {}

const shoRailway = () => {
  mapWork.shoRailway()
}

const showExpressway = () => {
  mapWork.showExpressway()
}

const showMeteorological = () => {
  mapWork.showMeteorological()
}

const showGDP = () => {
  mapWork.showGDP()
}

const showSafetyNotice = () => {
  mapWork.showSafetyNotice()
}

function UIComponent() {
  const [treeData, setTree] = useState<any[]>([
    {
      title: "全部",
      key: "0",
      id: -1,
      children: []
    }
  ])

  const [expandedKeys, setExpandedKeys] = useState<any[]>([]) // 默认展开的节点
  const [checkedKeys, setCheckedKeys] = useState<any[]>([]) // 默认勾选的节点

  useMemo(() => {
    mapWork.treeEvent.on("tree", function (event: any) {
      initTree(event.treeData)
    })
  }, [])

  function initTree(dataItems) {
    layersObj = {}

    const children: any = []
    const dataKeys: any = []
    for (let i = 0; i < dataItems.length; i++) {
      const layer = dataItems[i]
      if (layer) {
        const key = "01-" + Math.random()
        children.push({
          title: layer.name || "未命名",
          key: key,
          id: layer._entity._id
        })

        if (layer._entity.show) {
          dataKeys.push(key)
        }
        layersObj[layer._entity._id] = layer._entity
      }
    }

    setTree([{ ...treeData[0], children: children }])
    setCheckedKeys(dataKeys)
  }

  const checkedChange = (keys: string[], checkedNodes: any) => {
    setCheckedKeys(keys)

    const show = checkedNodes.checked
    const entity = layersObj[checkedNodes.node.id]

    if (checkedNodes.node.id === -1) {
      Object.keys(layersObj).forEach((k) => {
        const layer = layersObj[k]
        layer.show = show
        if (layer._labelEx) {
          layer._labelEx.show = show
        }
      })
      return
    }

    // 处理图层显示隐藏
    entity.show = show
    if (entity._labelEx) {
      entity._labelEx.show = show
    }
    if (entity == null) {
      return
    }
    mapWork.flyToEntity()
  }

  const onExpand = (expandedKeysValue: any) => {
    setExpandedKeys(expandedKeysValue)
  }

  return (
    <>
      <MarsPannel visible={true} right={10} top={10} width={508}>
        <div className="f-mb">
          <Space>
            <MarsButton onClick={shoRailway}>铁路</MarsButton>
            <MarsButton onClick={showExpressway}>高速公路线</MarsButton>
            <MarsButton onClick={showMeteorological}>气象等值面</MarsButton>
            <MarsButton onClick={showGDP}>国家GDP数据</MarsButton>
            <MarsButton onClick={showSafetyNotice}>海上安全通告</MarsButton>
          </Space>
        </div>
        <LayerState direction="horizontal" />
      </MarsPannel>

      <MarsPannel visible={true} right={10} top={100} customClass="pannel">
        <MarsTree treeData={treeData} onExpand={onExpand} checkedKeys={checkedKeys} expandedKeys={["0"]} onCheck={checkedChange}></MarsTree>
      </MarsPannel>
    </>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-space>
      <mars-button @click="shoRailway">铁路</mars-button>
      <mars-button @click="showExpressway">高速公路线</mars-button>
      <mars-button @click="showMeteorological">气象等值面</mars-button>
      <mars-button @click="showGDP">国家GDP数据</mars-button>
      <mars-button @click="showSafetyNotice">海上安全通告</mars-button>
    </a-space>
    <div class="f-pt">
      <layer-state />
    </div>
  </mars-dialog>

  <mars-dialog :visible="true" right="10" top="110" width="220" customClass="pannel">
    <mars-tree checkable :tree-data="treeData" @check="checkedChange" v-model:checkedKeys="checkedKeys" v-model:expandedKeys="expandedKeys">
      <template #title="{ title }">
        <span :title="title">{{ title }}</span>
      </template>
    </mars-tree>
  </mars-dialog>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue"
import LayerState from "@mars/components/mars-sample/layer-state.vue"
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

onMounted(() => {
  initTree()
})

const checkedChange = (_keys: string[], checkedNodes: any) => {
  const show = checkedNodes.checked
  const entity = layersObj[checkedNodes.node.id]

  if (checkedNodes.node.id === -1) {
    Object.keys(layersObj).forEach((k) => {
      const layer = layersObj[k]
      layer.show = show
      if (layer._labelEx) {
        layer._labelEx.show = show
      }
    })
    return
  }

  // 处理图层显示隐藏
  entity.show = show
  if (entity._labelEx) {
    entity._labelEx.show = show
  }
  if (entity == null) {
    return
  }
  mapWork.flyToEntity()
}

function initTree() {
  mapWork.treeEvent.on("tree", function (event: any) {
    // 重置上一次的树状数据
    treeData.value[0].children = []
    layersObj = {}

    const children: any[] = []
    const dataKeys: any = []
    const dataItems = event.treeData

    // 遍历出所有的树状数据
    for (let i = 0; i < dataItems.length; i++) {
      const layer = dataItems[i]
      if (layer) {
        const key = "01-" + Math.random()
        children.push({
          title: layer.name || "未命名",
          key: key,
          id: layer._entity._id
        })

        if (layer._entity.show) {
          dataKeys.push(key)
        }
        layersObj[layer._entity._id] = layer._entity
      }
    }
    treeData.value[0].children = children
    nextTick(() => {
      checkedKeys.value = dataKeys
    })
  })
}

const shoRailway = () => {
  checkedKeys.value = []

  mapWork.shoRailway()
}
const showExpressway = () => {
  checkedKeys.value = []

  mapWork.showExpressway()
}
const showMeteorological = () => {
  checkedKeys.value = []

  mapWork.showMeteorological()
}
const showGDP = () => {
  checkedKeys.value = []

  mapWork.showGDP()
}
const showSafetyNotice = () => {
  checkedKeys.value = []

  mapWork.showSafetyNotice()
}
</script>
<style lang="less">
.pannel {
  max-height: 750px;
  overflow-y: auto;
}
</style>

```

