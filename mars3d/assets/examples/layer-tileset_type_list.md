# 3dtiles图层

> **分类路径**: 3DTiles三维模型 > 各类3dtiles模型  
> **Main 路径**: `layer-tileset/type/list`  
> **缩略图**: `layer3d-type-list.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | city.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `city.css` | 1575 |
| `digital-city.js` | 8429 |
| `index.html` | 6643 |
| `index.tsx` | 4290 |
| `index.vue` | 3813 |
| `map.js` | 2561 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tilesetClip
let queryGaodePOI

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.623553, lng: 117.322405, alt: 123536, heading: 359, pitch: -81 }
  },
  control: {
    baseLayerPicker: false
  }
}

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  queryTilesetData()
  queryGaodePOI = new mars3d.query.GaodePOI()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function createLayer(layers) {
  return mars3d.LayerUtil.create(layers) // 创建图层
}

// 添加矢量数据图层
export function addLayer(layer) {
  map.addLayer(layer)
  layer.flyTo()
}

// 取消勾选移除图层
export function removeLayer(layer) {
  map.removeLayer(layer)
}

// export function cutModel(layer) {
//   // 3d模型裁剪
//   const tilesetPlanClip = new mars3d.thing.TilesetClip({
//     layer: layer,
//     clipOutSide: true, // 外裁剪
//     positions: [
//       [117.196484, 31.803549],
//       [117.196484, 31.835931],
//       [117.247038, 31.835931],
//       [117.247038, 31.803549]
//     ]
//   })
//   map.addThing(tilesetPlanClip)
// }

export function cutModel(layer) {
  // 3d模型裁剪
  tilesetClip = new mars3d.thing.TilesetClip({
    layer: layer,
    clipOutSide: false, // 内裁剪
    positions: [
      [117.217052, 31.828226, 33],
      [117.226442, 31.826613, 36.3],
      [117.226796, 31.807994, 21.8],
      [117.209922, 31.808607, 34.8],
      [117.209823, 31.816096, 23.9],
      [117.214736, 31.816278, 34],
      [117.214412, 31.82334, 33.6],
      [117.216856, 31.823559, 28.4]
    ]
  })
  map.addThing(tilesetClip)
}

// 数据获取
function queryTilesetData() {
  mars3d.Util.fetchJson({ url: "config/tileset.json" })
    .then(function (arr) {
      const modelData = arr.layers
      eventTarget.fire("loadTypeList", { modelData })
    })
    .catch(function (error) {
      console.log("加载JSON出错", error)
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
    <title>3dtiles图层 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,ztree,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <link href="./city.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview" style="overflow: auto; top: 5px; max-height: calc(100% - 90px)">
      <ul id="treeOverlays" class="ztree"></ul>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        mars3d.Util.fetchJson({ url: "../config/tileset.json" })
          .then(function (data) {
            initTree(data.layers)
          })
          .catch(function (error) {
            console.log("加载JSON出错", error)
          })
      }

      //===========================树控件处理============================
      let layers = []
      let layersObj = {}

      function initTree(layers) {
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
            onDblClick: treeOverlays_onDblClick
          }
        }

        let zNodes = []
        for (let i = layers.length - 1; i >= 0; i--) {
          let layerOptions = layers[i]
          layerOptions.flyTo = true
          let layer = mars3d.LayerUtil.create(layerOptions) //创建图层

          let node = _getNodeConfig(layer)
          if (node) {
            zNodes.push(node)
          }
        }
        $.fn.zTree.init($("#treeOverlays"), setting, zNodes)
      }

      function _getNodeConfig(layer) {
        if (layer == null || layer.isPrivate) {
          return
        }

        let item = layer.options

        if (item.name == "未命名") {
          return
        }

        let node = {
          id: layer.id,
          pId: layer.pid,
          name: layer.name
        }

        if (layer.hasEmptyGroup) {
          //空数组
          node.icon = "/lib/jquery/ztree/css/mars/images/folder.png"
          node.open = item.open == null ? true : item.open
          layersObj[node.id] = layer
        } else if (layer.hasChildLayer) {
          //有子节点的数组
          node.icon = "/lib/jquery/ztree/css/mars/images/layerGroup.png"
          node.open = item.open == null ? true : item.open
          layersObj[node.id] = layer
        } else {
          node.icon = "/lib/jquery/ztree/css/mars/images/layer.png"
          node.checked = layer.isAdded && layer.show

          if (layer.parent) {
            node._parentId = layer.parent.id
          }

          //记录图层
          layersObj[node.id] = layer
        }
        return node
      }

      function treeOverlays_onCheck(e, treeId, chktreeNode) {
        let treeObj = $.fn.zTree.getZTreeObj(treeId)
        //获得所有改变check状态的节点
        let changedNodes = treeObj.getChangeCheckedNodes()

        haoutil.array.remove(changedNodes, chktreeNode)
        changedNodes.push(chktreeNode)

        for (let i = changedNodes.length - 1; i >= 0; i--) {
          let treeNode = changedNodes[i]
          treeNode.checkedOld = treeNode.checked

          if (treeNode.check_Child_State == 1) {
            // 0:无子节点被勾选,  1:部分子节点被勾选,  2:全部子节点被勾选, -1:不存在子节点 或 子节点全部设置为 nocheck = true
            continue
          }

          let layer = layersObj[treeNode.id]
          if (layer == null) {
            continue
          }

          //显示隐藏透明度设置view
          if (treeNode.checked) {
            $("#" + treeNode.tId + "_range").show()
          } else {
            $("#" + treeNode.tId + "_range").hide()
          }

          updateLayerShow(layer, treeNode.checked)
        }
      }

      //更新图层:显示隐藏状态
      function updateLayerShow(layer, show) {
        layer.show = show

        if (show) {
          if (!layer.isAdded) {
            map.addLayer(layer)
          }
          // layer.flyTo();
        } else {
          if (layer.isAdded) {
            map.removeLayer(layer)
          }
        }
      }

      function treeOverlays_onDblClick(event, treeId, treeNode) {
        if (treeNode == null || treeNode.id == null) {
          return
        }
        let layer = layersObj[treeNode.id]
        if (layer == null || !layer.layer) {
          haoutil.msg("图层尚未加载，需要加载后才能定位！")
          return
        }

        layer.flyTo()
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsTree } from "@mars/components/MarsUI"
import { useEffect, useState, useCallback } from "react"
import * as mapWork from "./map.js"
const layersObj: any = {}
let tianLayer
let state = false

function renderChildNode(keys: string[], children: any[]) {
  children.forEach((child) => {
    const layer = layersObj[child.key]
    if (layer) {
      if (!layer.isAdded) {
        mapWork.addLayer(layer)
      }

      if (keys.indexOf(child.key) !== -1) {
        layer.show = true
      } else {
        layer.show = false
      }
      if (child.children) {
        renderChildNode(keys, child.children)
      }
    }
  })
}
function UIComponent() {
  const [treeData, setTree] = useState<any[]>([])
  const [expandedKeys, setExpandedKeys] = useState<any[]>([]) // 默认展开的节点
  const [checkedKeys, setCheckedKeys] = useState<any[]>([]) // 默认勾选的节点

  useEffect(() => {
    mapWork.eventTarget.on("loadTypeList", function (event: any) {
      initTree(event.modelData)
    })
  }, [])

  const findChild = useCallback((parent: any, list: any[]) => {
    const expandedKeys = []
    const checkedKeys = []

    return list
      .filter((item: any) => item.pid === parent.id)
      .map((item: any) => {
        const node: any = {
          title: item.name,
          key: item.id,
          id: item.id,
          pId: item.pid 
        }
        const nodeLayer = mapWork.createLayer(item) // 创建图层
        layersObj[item.id] = nodeLayer
        node.children = findChild(node, list)

        expandedKeys.push(node.key)
        setExpandedKeys(expandedKeys)

        if (item.isAdded && item.show) {
          checkedKeys.push(node.key)
          setCheckedKeys(checkedKeys)
        }
        return node
      })
  }, [])

  // 初始化树
  const initTree = useCallback(
    (modelList: any) => {
      const dataKeys: any = []
      const layers = modelList
      const treeData = []

      // 遍历出config.json中所有的basempas和layers
      for (let i = layers.length - 1; i >= 0; i--) {
        const layer = mapWork.createLayer(mapWork.createLayer(layers[i])) // 创建图层
        if (layer && layer.pid === 20) {
          const node: any = {
            title: layer.name,
            key: layer.id,
            id: layer.id,
            pId: layer.pid 
          }
          node.children = findChild(node, layers)

          treeData.push(node)
          setTree(treeData)

          dataKeys.push(node.key)
          setExpandedKeys(dataKeys)
        }
      }
    },
    [findChild]
  )

  const checkedChange = useCallback((keys: string[], item: any) => {
    setCheckedKeys(keys)

    const node = item.node
    const layer = layersObj[node.key]
    const isChildern = node.children

    if (layer && !layer.show) {
      layer.show = true
    }

    // 增添模型
    if (isChildern.length === 0 && !node.checked) {
      mapWork.addLayer(layer)

      if (node.title === "合肥市区") {
        // 城市白模
        tianLayer = layer
        if (state === true) {
          // 判断倾斜摄影天鹅湖模型存在，重新切割防止重叠
          mapWork.cutModel(layer)
        }
      }

      if (node.title === "合肥天鹅湖" && !node.checked) {
        // 倾斜摄影天鹅湖
        state = true
        if (tianLayer) {
          mapWork.cutModel(tianLayer)
        }
      }
    }

    // 处理子节点
    if (item.node.children && item.node.children.length) {
      renderChildNode(keys, item.node.children)
    }

    // 删除模型
    if (isChildern.length === 0 && node.checked) {
      // mapWork.removeLayer(layer)
      layer.show = false
      if (node.title === "合肥天鹅湖") {
        state = false
      }
    }
  }, [])

  return (
    <MarsPannel visible={true} right={10} top={10}>
      <MarsTree
        treeData={treeData}
        onCheck={checkedChange}
        onExpand={(expandedKeysValue) => {
          setExpandedKeys(expandedKeysValue)
        }}
        checkedKeys={checkedKeys}
        expandedKeys={expandedKeys}
      ></MarsTree>
    </MarsPannel>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="240" customClass="layer-tree">
    <mars-tree checkable :tree-data="treeData" v-model:expandedKeys="expandedKeys" v-model:checkedKeys="checkedKeys" @check="checkedChange">
      <template #title="{ title }">
        <span>{{ title }}</span>
      </template>
    </mars-tree>
  </mars-dialog>
</template>
<script lang="ts" setup>
import { ref } from "vue"
import * as mapWork from "./map.js"

const treeData = ref<any[]>([])

const expandedKeys = ref<string[]>([])

const checkedKeys = ref<string[]>([])

const layersObj: any = {}

const state = ref(false)
const state2 = ref(false)

let treeModelData: any = {}
let tianLayer // 暂存天鹅湖模型

mapWork.eventTarget.on("loadTypeList", function (event: any) {
  treeModelData = event.modelData
  initTree()
})

const checkedChange = (_keys: string[], item: any) => {
  const node = item.node
  const layer = layersObj[node.key]
  const isChildern = node.children
  console.log("node", node)

  if (layer && !layer.show) {
    layer.show = true
  }

  // 增添模型
  if (isChildern.length === 0 && !node.checked) {
    mapWork.addLayer(layer)

    if (node.title === "合肥市区") {
      // 城市白模
      tianLayer = layer
      state2.value = true
      if (state.value === true) {
        // 判断倾斜摄影天鹅湖模型存在，重新切割防止重叠
        mapWork.cutModel(layer)
      }
    }

    if (node.title === "合肥天鹅湖" && !node.checked) {
      // 倾斜摄影天鹅湖
      state.value = true
      if (state2.value === true) {
        mapWork.cutModel(tianLayer)
      }
    }
  }

  // 处理子节点
  if (item.node.children && item.node.children.length) {
    renderChildNode(_keys, item.node.children)
  }

  // 删除模型
  if (isChildern.length === 0 && node.checked) {
    layer.show = false

    if (node.title === "合肥天鹅湖") {
      state.value = false
    }

    if (node.title === "合肥市区") {
      state2.value = false
    }
  }
}

function renderChildNode(keys: string[], children: any[]) {
  children.forEach((child) => {
    const layer = layersObj[child.key]
    if (layer) {
      if (!layer.isAdded) {
        mapWork.addLayer(layer)
      }

      if (keys.indexOf(child.key) !== -1) {
        layer.show = true
      } else {
        layer.show = false
      }
      if (child.children) {
        renderChildNode(keys, child.children)
      }
    }
  })
}

function initTree() {
  const layers = treeModelData
  // 遍历出config.json中所有的basempas和layers
  for (let i = layers.length - 1; i >= 0; i--) {
    const layer = mapWork.createLayer(mapWork.createLayer(layers[i])) // 创建图层
    if (layer && layer.pid === 20) {
      const node: any = {
        title: layer.name,
        key: layer.id,
        id: layer.id,
        pId: layer.pid
      }
      node.children = findChild(node, layers)
      treeData.value.push(node)
      expandedKeys.value.push(node.key)
    }
  }
}

function findChild(parent: any, list: any[]) {
  return list
    .filter((item: any) => item.pid === parent.id)
    .map((item: any) => {
      const node: any = {
        title: item.name,
        key: item.id,
        id: item.id,
        pId: item.pid
      }
      const nodeLayer = mapWork.createLayer(item) // 创建图层
      layersObj[item.id] = nodeLayer
      node.children = findChild(node, list)
      expandedKeys.value.push(node.key)
      if (item.isAdded && item.show) {
        checkedKeys.value.push(node.key)
      }
      return node
    })
}
</script>

<style lang="less" scoped>
.layer-tree {
  vertical-align: top !important;
}
</style>

```

