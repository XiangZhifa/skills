# 图层管理

> **分类路径**: 瓦片图层 > 图层参数及控制  
> **Main 路径**: `layer-tile/manage/list`  
> **缩略图**: `layert-manage-list.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6194 |
| `index.tsx` | 3486 |
| `index.vue` | 2977 |
| `map.js` | 1255 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export const eventTarget = new mars3d.BaseClass()

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.623553, lng: 117.322405, alt: 123536, heading: 359, pitch: -81 }
  },
  control: {
    baseLayerPicker: false
  }
}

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

// 获取图层
export function getLayers() {
  return map.getLayers({
    basemaps: true, // 是否取config.json中的basempas
    layers: true // 是否取config.json中的layers
  })
}

export function addLayer(layer) {
  map.addLayer(layer)
}

// 用于 config.json 中 西藏垭口 图层的详情按钮 演示
window.showPopupDetails = (item) => {
  globalAlert(item.NAME)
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
    <title>图层管理 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,ztree,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>
    <!-- 面板 -->
    <div class="infoview" style="overflow: auto; top: 5px; height: calc(100% - 90px)">
      <ul id="treeOverlays" class="ztree"></ul>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        initTree()
      }

      //===========================树控件处理============================
      let layers = []
      let layersObj = {}

      function initTree() {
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
        layers = getLayers()

        //遍历出config.json中所有的basempas和layers
        for (let i = layers.length - 1; i >= 0; i--) {
          let node = _getNodeConfig(layers[i])
          if (node) {
            zNodes.push(node)
          }
        }

        //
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
            addLayer(layer)
            layer.flyTo()
          }
        } else {
          if (layer.isAdded) {
            layer.show = false
          }
        }
      }

      function treeOverlays_onDblClick(event, treeId, treeNode) {
        if (treeNode == null || treeNode.id == null) {
          return
        }
        let layer = layersObj[treeNode.id]
        if (layer == null) {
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
import { useCallback, useEffect, useMemo, useState } from "react"
import * as mapWork from "./map.js"

const layersObj: any = {}
const expandNode = [] // 展开的节点

function UIComponent() {
  const [treeData, setTree] = useState<any[]>([])
  const [expandedKeys, setExpandedKeys] = useState<any[]>([]) // 默认展开的节点
  const [checkedKeys, setCheckedKeys] = useState<any[]>([]) // 默认勾选的节点

  useEffect(() => {
    initTree()
  }, [])

  // 初始化树构件
  const initTree = useCallback(() => {
    const treeNode = [] // 父节点
    const layers = mapWork.getLayers()
    // 遍历出config.json中所有的basempas和layers
    for (let i = layers.length - 1; i >= 0; i--) {
      const layer = layers[i]

      if (layer && layer.pid === -1) {
        const node: any = {
          title: layer.name,
          key: layer.id,
          id: layer.id,
          pId: layer.pid 
        }
        node.children = findChild(node, layers)
        treeNode.push(node)
        expandNode.push(node.key)
        layersObj[layer.id] = layer
      }
    }

    setTree(treeNode)
    setExpandedKeys(expandNode)
  }, [])

  // 查找子节点
  const findChild = useCallback((parent: any, list: any[]) => {
    const checkedNode = []
    return list
      .filter((item: any) => item.pid === parent.id)
      .map((item: any) => {
        const node: any = {
          title: item.name,
          key: item.id,
          id: item.id,
          pId: item.pid, 
          group: item.type === "group"
        }
        layersObj[item.id] = item
        expandNode.push(node.key)
        if (item.hasEmptyGroup || item.hasChildLayer) {
          node.children = findChild(node, list)
        }
        if (item.isAdded && item.show) {
          checkedNode.push(node.key)
          setCheckedKeys(checkedNode)
        }

        return node
      })
  }, [])

  // 勾选复选框
  const checkedChange = useCallback((keys: string[], e: any) => {
    setCheckedKeys(keys)
    const layer = layersObj[e.node.key]

    if (layer) {
      if (!layer.isAdded) {
        mapWork.addLayer(layer)
      }

      // 处理子节点
      if (e.node.children && e.node.children.length) {
        renderChildNode(keys, e.node.children)
      }

      if (keys.indexOf(e.node.key) !== -1) {
        layer.show = true
        layer.flyTo()
      } else {
        layer.show = false
      }
    }
  }, [])

  const renderChildNode = useCallback((keys: string[], children: any[]) => {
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
  }, [])

  return (
    <MarsPannel visible={true} top={10} right={10} bottom={40} width={250}>
      <MarsTree
        treeData={treeData}
        checkable
        onExpand={(expandedKeysValue) => setExpandedKeys(expandedKeysValue)}
        expandedKeys={expandedKeys}
        checkedKeys={checkedKeys}
        onCheck={checkedChange}
      />
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" bottom="40" width="250">
    <mars-tree checkable :tree-data="treeData" v-model:expandedKeys="expandedKeys" v-model:checkedKeys="checkedKeys" @check="checkedChange">
      <template #title="{ title }">
        <span>{{ title }}</span>
      </template>
    </mars-tree>
  </mars-dialog>
</template>
<script lang="ts" setup>
import { ref, onMounted } from "vue"
import * as mapWork from "./map.js"

const treeData = ref<any[]>([])

const expandedKeys = ref<string[]>([])

const checkedKeys = ref<string[]>([])

const layersObj: any = {}

onMounted(() => {
  initTree()
})

const checkedChange = (keys: string[], e: any) => {
  const layer = layersObj[e.node.key]

  if (layer) {
    if (!layer.isAdded) {
      mapWork.addLayer(layer)
    }

    // 处理子节点
    if (e.node.children && e.node.children.length) {
      renderChildNode(keys, e.node.children)
    }

    if (keys.indexOf(e.node.key) !== -1) {
      layer.show = true
      layer.flyTo()
    } else {
      layer.show = false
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

// 初始化树构件
const initTree = () => {
  const layers = mapWork.getLayers()

  // 遍历出config.json中所有的basempas和layers
  for (let i = layers.length - 1; i >= 0; i--) {
    const layer = layers[i]

    if (layer && layer.pid === -1) {
      const node: any = {
        title: layer.name,
        key: layer.id,
        id: layer.id,
        pId: layer.pid,
        group: layer.type === "group"
      }
      node.children = findChild(node, layers)
      treeData.value.push(node)
      layersObj[layer.id] = layer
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
        pId: item.pid,
        group: item.type === "group"
      }
      layersObj[item.id] = item
      expandedKeys.value.push(node.key)

      if (item.hasEmptyGroup || item.hasChildLayer) {
        node.children = findChild(node, list)
      }
      if (item.isAdded && item.show) {
        checkedKeys.value.push(node.key)
      }
      return node
    })
}
</script>

<style>
.pannel-content {
  overflow-y: auto !important;
}
</style>
<style scoped lang="less">
:deep(.ant-form-item) {
  margin-bottom: 10px;
}
</style>

```

