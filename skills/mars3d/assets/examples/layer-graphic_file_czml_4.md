# 火箭发射过程

> **分类路径**: 可视化 > 虚拟仿真  
> **Main 路径**: `layer-graphic/file/czml`  
> **缩略图**: `layerg-file-czml-huojian.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, cesium-sensorVolumes |
| params | `data=huojian` |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5696 |
| `index.tsx` | 3224 |
| `index.vue` | 3380 |
| `map.js` | 6340 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.623244, lng: 123.508771, alt: 345435, heading: 0, pitch: -48 }
    // cameraController: {
    //   maximumZoomDistance: 500000000,
    // },
  },
  control: {
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true,
    compass: { top: "10px", left: "5px" }
  }
}

export const eventTarget = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map
  map.toolbar.style.bottom = "55px" // 修改toolbar控件的样式

  // url传入模型地址
  const type = mars3d.Util.getRequestByName("data")
  switch (type) {
    case "feiji":
      showAircraft()
      break
    case "chuanbo":
      showShip()
      break
    case "huojian":
      showRocket()
      break
    default:
      showAircraft()
      break
  }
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

// 示例：
export function showAircraft() {
  removeLayer()

  graphicLayer = new mars3d.layer.CzmlLayer({
    name: "飞行编队",
    url: "//data.mars3d.cn/file/czml/flight.czml",
    popup: "all",
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (data) {
    console.log("数据加载完成", data)
    eventTarget.fire("loadGraphicLayer", { data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showCar() {
  removeLayer()

  map.setCameraView({ lat: 40.893923, lng: 121.917192, alt: 691, heading: 64, pitch: -46 })

  graphicLayer = new mars3d.layer.CzmlLayer({
    name: "汽车",
    url: "//data.mars3d.cn/file/czml/car.czml"
    // flyTo: true,
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (data) {
    console.log("数据加载完成", data)
    eventTarget.fire("loadGraphicLayer", { data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showShip() {
  removeLayer()

  graphicLayer = new mars3d.layer.CzmlLayer({
    name: "船舶编队",
    url: "//data.mars3d.cn/file/czml/ship.czml",
    popup: "all",
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (data) {
    console.log("数据加载完成", data)
    eventTarget.fire("loadGraphicLayer", { data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showBDSatellite() {
  removeLayer()

  // 更新地球参数
  map.setSceneOptions({
    cameraController: {
      maximumZoomDistance: 500000000
    }
  })

  graphicLayer = new mars3d.layer.CzmlLayer({
    name: "北斗卫星",
    url: "//data.mars3d.cn/file/czml/satellite.czml",
    center: { lng: 10, lat: 111.833884, z: 150000000, heading: 0, pitch: -90, roll: 0 },
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (data) {
    console.log("数据加载完成", data)

    eventTarget.fire("loadGraphicLayer", { data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

export function showSatellite() {
  removeLayer()

  // 更新地球参数
  map.setSceneOptions({
    cameraController: {
      maximumZoomDistance: 500000000
    }
  })

  graphicLayer = new mars3d.layer.CzmlLayer({
    name: "卫星",
    url: "//data.mars3d.cn/file/czml/satellite-simple.czml",
    center: { lat: -20.236138, lng: -144.262661, alt: 41875827, heading: 339, pitch: -90 },
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (data) {
    console.log("数据加载完成", data)

    eventTarget.fire("loadGraphicLayer", { data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showRocket() {
  removeLayer()

  map.basemap = "ArcGIS影像"
  map.setCameraView({ lat: 28.561843, lng: -80.577575, alt: 630, heading: 359, pitch: -85 })

  graphicLayer = new mars3d.layer.CzmlLayer({
    name: "火箭发射",
    url: "//data.mars3d.cn/file/czml/space.czml",
    flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (data) {
    console.log("数据加载完成", data)
    // 火星发射时，锁定火箭模型对象
    map.trackedEntity = data.dataSource.entities.getById("Vulcan")

    eventTarget.fire("loadGraphicLayer", { data })
  })
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })
}

// 示例：
export function showFireDrill() {
  removeLayer()

  map.setCameraView({ lat: 32.891559, lng: 117.360875, alt: 378, heading: 18, pitch: -62 })

  graphicLayer = new mars3d.layer.CzmlLayer({
    name: "消防演练",
    url: "//data.mars3d.cn/file/czml/firedrill.czml"
    // flyTo: true
  })
  map.addLayer(graphicLayer)

  // 绑定事件
  graphicLayer.on(mars3d.EventType.load, function (data) {
    console.log("数据加载完成", data)
    eventTarget.fire("loadGraphicLayer", { data })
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
    <title>CZML图层 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,ztree,mars3d"
    ></script>

    <!--支持agi_conicSensor，agi_customPatternSensor和agi_rectangularSensor展示的czml插件-->
    <script src="/lib/mars3d/thirdParty/sensorVolumes/cesium-sensor-volumes.js"></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div id="viewSL" class="infoview">
      示例：
      <input type="button" class="btn btn-primary" value="飞机" onclick="showAircraft()" />
      <input type="button" class="btn btn-primary" value="船舶" onclick="showShip()" />
      <input type="button" class="btn btn-primary" value="汽车" onclick="showCar()" />
      <input type="button" class="btn btn-primary" value="卫星" onclick="showSatellite()" />
      <input type="button" class="btn btn-primary" value="北斗卫星" onclick="showBDSatellite()" />
      <input type="button" class="btn btn-primary" value="火箭发射" onclick="showRocket()" />
      <input type="button" class="btn btn-primary" value="消防演练" onclick="showFireDrill()" />
    </div>

    <div class="infoview" style="overflow: auto; right: 5px; left: auto; top: 80px; max-height: 88%">
      <button id="btnNoCheck" class="btn btn-primary" style="margin: 5px 20px; display: none">取消锁定</button>
      <ul id="treeOverlays" class="ztree"></ul>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        eventTarget.on("loadGraphicLayer", (e) => {
          initTree(e.data.list)
        })
      }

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

          node.open = true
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
import { getQueryString } from "@mars/utils/mars-util"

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

  const [showBtn, setShowBtn] = useState(false)
  const [checkedKeys, setCheckedKeys] = useState<any[]>([]) // 默认勾选的节点

  useMemo(() => {
    mapWork.eventTarget.on("loadGraphicLayer", function (event: any) {
      initTree(event.data.list)
    })

    // 隐藏button
    const isUrl = getQueryString("data") === ("CZML" || null)
    setShowBtn(isUrl)
  }, [])

  // 初始化树
  function initTree(modelList) {
    const children: any[] = []
    const dataKeys: any = []

    for (let i = 0; i < modelList.length; i++) {
      const node = modelList[i]._entity

      if (node) {
        const nodeList: any = {
          title: node.name,
          name: node.name,
          key: node.id
        }
        children.push(nodeList)
        dataKeys.push(nodeList.key)
        layersObj[nodeList.key] = node
      }
    }
    setTree([{ ...treeData[0], children: children }])
    setCheckedKeys(dataKeys)
  }

  const checkedChange = (keys: any, item: any) => {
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
  }

  return (
    <>
      <MarsPannel visible={true} right={10} top={10}>
        {showBtn ? (
          <div className="f-mb">
            <Space>
              <MarsButton onClick={() => mapWork.showAircraft()}>飞机</MarsButton>
              <MarsButton onClick={() => mapWork.showShip()}>船舶</MarsButton>
              <MarsButton onClick={() => mapWork.showCar()}>汽车</MarsButton>
              <MarsButton onClick={() => mapWork.showSatellite()}>卫星</MarsButton>
              <MarsButton onClick={() => mapWork.showBDSatellite()}>北斗卫星</MarsButton>
              <MarsButton onClick={() => mapWork.showRocket()}>火箭发射</MarsButton>
              <MarsButton onClick={() => mapWork.showFireDrill()}>消防演练</MarsButton>
            </Space>
          </div>
        ) : (
          ""
        )}

        <LayerState direction="horizontal"/>
      </MarsPannel>

      <MarsPannel visible={true} right={10} top={100} width={220}>
        <MarsTree treeData={treeData} checkedKeys={checkedKeys} defaultExpandAll={true} onCheck={checkedChange}></MarsTree>
      </MarsPannel>
    </>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog v-model:visible="isShow" right="10" top="10">
    <a-space>
      <mars-button @click="showAircraft">飞机</mars-button>
      <mars-button @click="showShip">船舶</mars-button>
      <mars-button @click="showCar">汽车</mars-button>
      <mars-button @click="showSatellite">卫星</mars-button>
      <mars-button @click="showBDSatellite">北斗卫星</mars-button>
      <mars-button @click="showRocket">火箭发射</mars-button>
      <mars-button @click="showFireDrill">消防演练</mars-button>
    </a-space>

    <div class="f-pt">
      <layer-state label="图层控制：" />
    </div>
  </mars-dialog>

  <mars-dialog :visible="true" right="10" top="110" width="220" customClass="layer-tree">
    <mars-tree checkable v-model:expandedKeys="expandedKeys" v-model:checkedKeys="selectedKeys" :tree-data="treeData" @check="checkedChange">
    </mars-tree>
  </mars-dialog>
</template>

<script setup lang="ts">
import { nextTick, ref } from "vue"
import LayerState from "@mars/components/mars-sample/layer-state.vue"
import { getQueryString } from "@mars/utils/mars-util"
import * as mapWork from "./map.js"

interface treeItem {
  title: string
  key: string
  children: treeItem[]
}

const treeData = ref<treeItem[]>([
  {
    title: "全部",
    key: "1",
    children: []
  }
])

const selectedKeys = ref<string[]>([])

const expandedKeys = ref<string[]>([])

const layersObj: any = {}

// 隐藏button
const isShow = ref()
isShow.value = getQueryString("data") === ("CZML" || null)

mapWork.eventTarget.on("loadGraphicLayer", function (event: any) {
  const modelList = event.data.list
  const tree = []
  const selects: string[] = []
  for (let i = 0; i < modelList.length; i++) {
    const node = modelList[i]._entity

    if (node) {
      const nodeList: any = {
        title: node.name,
        name: node.name,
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
})

const checkedChange = (keys: any, item: any) => {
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
}

const showAircraft = () => {
  selectedKeys.value = []
  mapWork.showAircraft()
}
const showShip = () => {
  selectedKeys.value = []

  mapWork.showShip()
}
const showCar = () => {
  selectedKeys.value = []

  mapWork.showCar()
}
const showSatellite = () => {
  selectedKeys.value = []

  mapWork.showSatellite()
}
const showBDSatellite = () => {
  selectedKeys.value = []

  mapWork.showBDSatellite()
}
const showRocket = () => {
  selectedKeys.value = []

  mapWork.showRocket()
}
const showFireDrill = () => {
  selectedKeys.value = []
  mapWork.showFireDrill()
}
</script>

<style lang="less" scoped>
.layer-tree {
  vertical-align: top !important;
}
</style>

```

