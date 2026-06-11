# KML/KMZ转GeoJson加载

> **分类路径**: 矢量图层 > GeoJson矢量图层  
> **Main 路径**: `layer-graphic/geojson/kml2json`  
> **缩略图**: `layerg-geojson-kml2json.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, kmlGeojson |
| resources | Kml2JsonLayer.js |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5376 |
| `index.less` | 59 |
| `index.tsx` | 3611 |
| `index.vue` | 3117 |
| `Kml2JsonLayer.js` | 2045 |
| `map.js` | 6918 |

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
      type: "kml2json",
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
      type: "kml2json",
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

// flyTo至目标
export function flyToEntity(entity) {
  map.flyTo(entity)
}

function removeLayer() {
  map.trackedEntity = null
  if (graphicLayer) {
    map.removeLayer(graphicLayer, true)
    graphicLayer = null
  }
}

// 示例：
export function shoRailway() {
  removeLayer()

  graphicLayer = new mars3d.layer.Kml2JsonLayer({
    url: "//data.mars3d.cn/file/kml/hftl.kml",
    symbol: function (attr, style, featue) {
      return {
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

  graphicLayer = new mars3d.layer.Kml2JsonLayer({
    name: "路线",
    url: "//data.mars3d.cn/file/kml/bslx.kmz",
    popup: "all",
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (event) {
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

  graphicLayer = new mars3d.layer.Kml2JsonLayer({
    name: "海上安全警告",
    url: "//data.mars3d.cn/file/kml/NAVWARN.kmz",
    symbol: function (attr, style, featue) {
      const geoType = featue.geometry?.type
      if (geoType === "Point") {
        return {
          image: "img/marker/point-red.png",
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          label: {
            text: attr.name,
            font_size: 18,
            color: "#ffffff",
            outline: true,
            outlineColor: "#000000",
            pixelOffsetY: -50,
            scaleByDistance: true,
            scaleByDistance_far: 990000,
            scaleByDistance_farValue: 0.3,
            scaleByDistance_near: 10000,
            scaleByDistance_nearValue: 1
          }
        }
      }
      return style
    },
    popup: "{description}",
    center: { lat: 4.112702, lng: 110.383709, alt: 3269095, heading: 7, pitch: -74 },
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

  graphicLayer = new mars3d.layer.Kml2JsonLayer({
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

  graphicLayer = new mars3d.layer.Kml2JsonLayer({
    name: "全球各国GDP",
    url: "//data.mars3d.cn/file/kml/gdpPerCapita2008.kmz",
    symbol: function (attr, style, featue) {
      const geoType = featue.geometry?.type
      if (geoType === "Point") {
        return {
          type: "label", // 指定用label渲染。
          text: attr.name,
          font_size: 18,
          color: "#ffffff",
          outline: true,
          outlineColor: "#000000"
        }
      } else if (geoType === "Polygon") {
        style.extrudedHeight = 1
        // style.diffHeight = featue.geometry?.coordinates[0][0][2]
      }

      return style
    },
    center: { lat: 12.46821, lng: 91.404177, alt: 18969935, heading: 359, pitch: -87 },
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
    <title>KML/KMZ解析加载(转GeoJson方式) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,ztree,mars3d"
    ></script>
    <link href="/css/style.css" rel="stylesheet" />

    <!-- KML/KMZ 转 GeoJSON 格式 -->
    <script src="/lib/kml/kml-geojson.js" type="text/javascript" ></script>
    <!-- Kml2JsonLayer图层封装 -->
    <script src="./Kml2JsonLayer.js" type="text/javascript" ></script>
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

      //===========================树控件处理============================

      treeEvent.on("tree", (e) => {
        initTree(e.treeData)
      })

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
        flyToEntity(graphic)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsTree } from "@mars/components/MarsUI"
import { useCallback, useMemo, useState } from "react"
import { Space } from "antd"
import "./index.less"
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

  const [checkedKeys, setCheckedKeys] = useState<any[]>([]) // 默认勾选的节点

  useMemo(() => {
    mapWork.treeEvent.on("tree", function (event: any) {
      initTree(event.treeData)
    })
  }, [])

  // 初始化树控件
  const initTree = useCallback(
    (event: any) => {
      const modelList = event

      const tree = []
      const selects: string[] = []
      for (let i = 0; i < modelList.length; i++) {
        const node = modelList[i].graphic

        if (node) {
          const nodeList: any = {
            title: node.name || "未命名",
            key: node.id
          }
          tree.push(nodeList)
          selects.push(nodeList.key)
          layersObj[nodeList.key] = node
        }
      }

      setTree([{ ...treeData[0], children: tree }])

      setCheckedKeys(selects)
    },
    [treeData]
  )

  const checkedChange = useCallback((keys: any, item: any) => {
    setCheckedKeys(keys)

    const node = item.node
    if (!node.children) {
      if (!node.checked) {
        layersObj[node.key].show = true
      } else {
        layersObj[node.key].show = false
      }
    } else {
      if (!node.checked) {
        node.children.forEach((element: any) => {
          layersObj[element.key].show = true
        })
      } else {
        node.children.forEach((element: any) => {
          layersObj[element.key].show = false
        })
      }
    }
  }, [])

  return (
    <>
      <MarsPannel visible={true} right={10} top={10} width={524}>
        <div className="f-mb">
          <Space>
            <MarsButton
              onClick={() => {
                setCheckedKeys([])
                mapWork.shoRailway()
              }}
            >
              铁路
            </MarsButton>
            <MarsButton
              onClick={() => {
                setCheckedKeys([])
                mapWork.showExpressway()
              }}
            >
              高速公路
            </MarsButton>
            <MarsButton
              onClick={() => {
                setCheckedKeys([])
                mapWork.showMeteorological()
              }}
            >
              气象等值面
            </MarsButton>
            <MarsButton
              onClick={() => {
                setCheckedKeys([])
                mapWork.showGDP()
              }}
            >
              国家GDP数据
            </MarsButton>
            <MarsButton
              onClick={() => {
                setCheckedKeys([])
                mapWork.showSafetyNotice()
              }}
            >
              海上安全通告
            </MarsButton>
          </Space>
        </div>
        <LayerState direction="horizontal"/>
      </MarsPannel>

      <MarsPannel visible={true} right={10} top={100}>
        <div className="pannel">
          <MarsTree treeData={treeData} checkedKeys={checkedKeys} defaultExpandAll onCheck={checkedChange}></MarsTree>
        </div>
      </MarsPannel>
    </>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" height="90">
    <a-space>
      <mars-button @click="shoRailway">铁路</mars-button>
      <mars-button @click="showExpressway">高速公路</mars-button>
      <mars-button @click="showMeteorological">气象等值面</mars-button>
      <mars-button @click="showGDP">国家GDP数据</mars-button>
      <mars-button @click="showSafetyNotice">海上安全通告</mars-button>
    </a-space>
    <div class="f-pt">
      <layer-state />
    </div>
  </mars-dialog>

  <mars-dialog :visible="true" right="10" top="120"  customClass="pannel">
    <mars-tree checkable :tree-data="treeData" @check="checkedChange" v-model:checkedKeys="selectedKeys" v-model:expandedKeys="expandedKeys">
      <template #title="{ title }">
        <span :title="title">{{ title }}</span>
      </template>
    </mars-tree>
  </mars-dialog>
</template>

<script setup lang="ts">
import { nextTick, ref } from "vue"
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
const selectedKeys = ref<string[]>([])
const expandedKeys = ref<any[]>([])
expandedKeys.value.push(0)

const layersObj: any = {}

mapWork.treeEvent.on("tree", (event: any) => {
  initTree(event)
})

const checkedChange = (_keys: string[], checkedNodes: any) => {
  const node = checkedNodes.node
  if (!node.children && node.checked) {
    layersObj[node.key].show = false
  }
  if (!node.children && !node.checked) {
    layersObj[node.key].show = true
  }

  if (node.id === -1 && node.checked) {
    node.children.forEach((element: any) => {
      layersObj[element.key].show = false
    })
  }
  if (node.id === -1 && !node.checked) {
    node.children.forEach((element: any) => {
      layersObj[element.key].show = true
    })
  }
  mapWork.flyToEntity()
}

// 初始化树控件
function initTree(event: any) {
  const modelList = event.treeData

  const tree = []
  const selects: string[] = []
  for (let i = 0; i < modelList.length; i++) {
    const node = modelList[i].graphic

    if (node) {
      const nodeList: any = {
        title: node.name || "未命名",
        key: node.id
      }
      tree.push(nodeList)
      selects.push(nodeList.key)
      layersObj[nodeList.key] = node
    }
  }
  treeData.value[0].children = tree

  nextTick(() => {
    selectedKeys.value = selects
  })
}

const shoRailway = () => {
  selectedKeys.value = []

  mapWork.shoRailway()
}
const showExpressway = () => {
  selectedKeys.value = []

  mapWork.showExpressway()
}
const showMeteorological = () => {
  selectedKeys.value = []

  mapWork.showMeteorological()
}
const showGDP = () => {
  selectedKeys.value = []

  mapWork.showGDP()
}
const showSafetyNotice = () => {
  selectedKeys.value = []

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

