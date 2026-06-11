# 水闸放水效果

> **分类路径**: 矢量数据 > 粒子效果对象  
> **Main 路径**: `graphic/particleSystem/water`  
> **缩略图**: `graphic-particleSystem-water.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5770 |
| `index.tsx` | 2398 |
| `index.vue` | 1977 |
| `map.js` | 3815 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 32.432718, lng: 115.602003, alt: 108, heading: 237, pitch: -31 },
    globe: {
      depthTestAgainstTerrain: true
    }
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

  // 显示水域
  const waterLayer = new mars3d.layer.GeoJsonLayer({
    url: "//data.mars3d.cn/file/geojson/wangjiaba.json",
    symbol: {
      type: "waterC",
      styleOptions: {
        height: 18, // 水面高度
        normalMap: "img/textures/waterNormals.jpg", // 水正常扰动的法线图
        frequency: 9000.0, // 控制波数的数字。
        animationSpeed: 0.03, // 控制水的动画速度的数字。
        amplitude: 5.0, // 控制水波振幅的数字。
        specularIntensity: 0.2, // 控制镜面反射强度的数字。
        baseWaterColor: "#123e59", // rgba颜色对象基础颜色的水。#00ffff,#00baff,#006ab4
        blendColor: "#123e59" // 从水中混合到非水域时使用的rgba颜色对象。
      }
    }
  })
  map.addLayer(waterLayer)

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  addWaterGate()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 添加水柱
function addWaterGate() {
  // 水柱位置
  const posArr = [
    [115.600031, 32.43217, 28],
    [115.600104, 32.432121, 28],
    [115.600163, 32.432059, 28],
    [115.600246, 32.432014, 28],
    [115.600324, 32.431971, 28],
    [115.600404, 32.431927, 28],
    [115.600484, 32.431882, 28],
    [115.600563, 32.431839, 28],
    [115.600646, 32.431793, 28],
    [115.600727, 32.431749, 28],
    [115.600806, 32.431706, 28],
    [115.600886, 32.431661, 28],
    [115.600967, 32.431617, 28]
  ]

  for (let i = 0, len = posArr.length; i < len; i++) {
    const pos = posArr[i]

    const particleSystem = new mars3d.graphic.ParticleSystem({
      id: i + 1,
      position: pos, // 位置
      style: {
        image: "./img/particle/smoke.png",
        particleSize: 16, // 粒子大小（单位：像素）
        emissionRate: 100.0, // 发射速率 （单位：次/秒）
        heading: 120, // 方向角
        pitch: 45, // 俯仰角
        gravity: -11, // 重力因子，会修改速度矢量以改变方向或速度（基于物理的效果）
        transZ: 5, // 离地高度（单位：米）
        // maxHeight: 2000, // 超出该高度后不显示粒子效果

        startColor: Cesium.Color.LIGHTCYAN.withAlpha(0.3), // 开始颜色
        endColor: Cesium.Color.WHITE.withAlpha(0.0), // 结束颜色
        minimumParticleLife: 1, // 最小寿命时间（秒）
        maximumParticleLife: 4, // 最大寿命时间（秒）
        minimumSpeed: 10.0, // 最小速度(米/秒)
        maximumSpeed: 14.0 // 最大速度(米/秒)
      }
    })
    graphicLayer.addGraphic(particleSystem)
  }
}

// 单个闸门控制
export function onChangeGate(id, checked) {
  const particleSystem = graphicLayer.getGraphicById(id)
  if (particleSystem) {
    particleSystem.show = !checked
  }
}
// 全部闸门的控制
export function bindShowAll(val) {
  graphicLayer.eachGraphic((graphic) => {
    graphic.show = val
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
    <title>水闸放水效果 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div class="col col-sm-12">
        闸门：
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="selecteAll" class="styled" type="checkbox" checked />
          <label for="selecteAll"> 全选 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_13" class="styled chkZMKZ" type="checkbox" data-id="13" checked />
          <label for="gate_13"> 13号 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_12" class="styled chkZMKZ" type="checkbox" data-id="12" checked />
          <label for="gate_12"> 12号 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_11" class="styled chkZMKZ" type="checkbox" data-id="11" checked />
          <label for="gate_11"> 11号 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_10" class="styled chkZMKZ" type="checkbox" data-id="10" checked />
          <label for="gate_10"> 10号 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_9" class="styled chkZMKZ" type="checkbox" data-id="9" checked />
          <label for="gate_9"> 9号 </label>
        </div>
        &nbsp;&nbsp;

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_8" class="styled chkZMKZ" type="checkbox" data-id="8" checked />
          <label for="gate_8"> 8号 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_7" class="styled chkZMKZ" type="checkbox" data-id="7" checked />
          <label for="gate_7"> 7号 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_6" class="styled chkZMKZ" type="checkbox" data-id="6" checked />
          <label for="gate_6"> 6号 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_5" class="styled chkZMKZ" type="checkbox" data-id="5" checked />
          <label for="gate_5"> 5号 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_4" class="styled chkZMKZ" type="checkbox" data-id="4" checked />
          <label for="gate_4"> 4号 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_3" class="styled chkZMKZ" type="checkbox" data-id="3" checked />
          <label for="gate_3"> 3号 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_2" class="styled chkZMKZ" type="checkbox" data-id="2" checked />
          <label for="gate_2"> 2号 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="gate_1" class="styled chkZMKZ" type="checkbox" data-id="1" checked />
          <label for="gate_1"> 1号 </label>
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $(".chkZMKZ").change(function (e) {
          let show = $(this).is(":checked")
          let id = Number($(this).attr("data-id"))
          onChangeGate(id, !show)
        })

        $("#selecteAll").change(function (e) {
          let show = $(this).is(":checked")
          $(".chkZMKZ").prop("checked", show)

          bindShowAll(show)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsTree } from "@mars/components/MarsUI"
import { useCallback, useEffect, useState } from "react"
import * as mapWork from "./map.js"

const treeData = [
  {
    title: "全部",
    key: 0,
    id: -1,
    children: [
      {
        title: "1号",
        key: 1
      },
      {
        title: "2号",
        key: 2
      },
      {
        title: "3号",
        key: 3
      },
      {
        title: "4号",
        key: 4
      },
      {
        title: "5号",
        key: 5
      },
      {
        title: "6号",
        key: 6
      },
      {
        title: "7号",
        key: 7
      },
      {
        title: "8号",
        key: 8
      },
      {
        title: "9号",
        key: 9
      },
      {
        title: "10号",
        key: 10
      },
      {
        title: "11号",
        key: 11
      },
      {
        title: "12号",
        key: 12
      },
      {
        title: "13号",
        key: 13
      }
    ]
  }
]

function UIComponent() {
  const [expandedKeys, setExpandedKeys] = useState<any[]>([0]) // 默认展开的节点
  const [checkedKeys, setCheckedKeys] = useState<any[]>([]) // 默认勾选的节点

  useEffect(() => {
    initTree()
  }, [])

  // 初始化树控件
  const initTree = useCallback(() => {
    // 遍历出所有的树状数据
    const tree = treeData[0].children
    const checkedKeys = []

    tree.forEach((element: any) => {
      checkedKeys.push(element.key)
    })
    setCheckedKeys(checkedKeys)
  }, [])

  const checkedChange = useCallback((keys: any, checkedNodes: any) => {
    setCheckedKeys(keys)

    const chilrenAll = checkedNodes.node.children
    const checkedId: number = checkedNodes.node.key
    const ischecked: boolean = checkedNodes.node.checked
    if (chilrenAll && chilrenAll.length >= 12) {
      mapWork.bindShowAll(!ischecked)
    }

    mapWork.onChangeGate(checkedId, ischecked)
  }, [])

  return (
    <MarsPannel visible={true} right={10} top={10} height={420}>
      <MarsTree
        treeData={treeData}
        onExpand={(expandedKeysValue) => setExpandedKeys(expandedKeysValue)}
        checkedKeys={checkedKeys}
        expandedKeys={expandedKeys}
        onCheck={checkedChange}
      ></MarsTree>
    </MarsPannel>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="160">
    <mars-tree checkable defaultExpandAll :tree-data="treeData" @check="checkedChange" v-model:checkedKeys="checkedKeys">
      <template #title="{ title }">
        <span class="tree-style" :title="title">{{ title }}</span>
      </template>
    </mars-tree>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const checkedKeys = ref<string[]>([]) // 默认选中

const treeData = ref<any[]>([
  {
    title: "全部",
    key: 0,
    id: -1,
    children: [
      {
        title: "1号",
        key: 1
      },
      {
        title: "2号",
        key: 2
      },
      {
        title: "3号",
        key: 3
      },
      {
        title: "4号",
        key: 4
      },
      {
        title: "5号",
        key: 5
      },
      {
        title: "6号",
        key: 6
      },
      {
        title: "7号",
        key: 7
      },
      {
        title: "8号",
        key: 8
      },
      {
        title: "9号",
        key: 9
      },
      {
        title: "10号",
        key: 10
      },
      {
        title: "11号",
        key: 11
      },
      {
        title: "12号",
        key: 12
      },
      {
        title: "13号",
        key: 13
      }
    ]
  }
])

// 初始化树
const initTree = () => {
  const tree = treeData.value[0].children
  tree.forEach((element: any) => {
    checkedKeys.value.push(element.key)
  })
}

initTree()

const checkedChange = (keys: string[], checkedNodes: any) => {
  const chilrenAll = checkedNodes.node.children
  const checkedId: number = checkedNodes.node.key
  const ischecked: boolean = checkedNodes.node.checked
  if (chilrenAll && chilrenAll.length >= 12) {
    mapWork.bindShowAll(!ischecked)
  }

  mapWork.onChangeGate(checkedId, ischecked)
}
</script>

```

