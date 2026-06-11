# 模型裁剪开挖

> **分类路径**: 3DTiles三维模型 > 模型相关分析  
> **Main 路径**: `thing/tileset/tilesetClip`  
> **缩略图**: `thing-tileset-tilesetClip.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4729 |
| `index.tsx` | 2898 |
| `index.vue` | 2674 |
| `map.js` | 4063 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

export const mapOptions = {
  scene: {
    center: { lat: 31.826361, lng: 117.223374, alt: 805, heading: 206, pitch: -38 }
  }
}

let tilesetLayer

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map
  map.fixedLight = true // 固定光照，避免gltf模型随时间存在亮度不一致。

  globalNotify(
    "已知问题提示",
    `(1) 对3dtiles数据有要求，仅适用于无自带着色器的纹理格式模型。
     (2) 目前不支持所有3dtile数据，请替换url进行自测`
  )

  showTehDemo()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function showTehDemo() {
  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "合肥天鹅湖",
    type: "3dtiles",
    url: "//data.mars3d.cn/3dtiles/qx-teh/tileset.json",
    position: { lng: 117.218434, lat: 31.81807, alt: 163 },
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 1024,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false,
    skipLevelOfDetail: true,
    preferLeaves: true,

    // 可传入TilesetClip构造参数，下面是演示压平区域
    clip: {
      area: [
        {
          positions: [
            [117.217219, 31.81957, 33.1],
            [117.220855, 31.818821, 31.8],
            [117.220938, 31.817249, 30.6],
            [117.21743, 31.816218, 31.7]
          ]
        }
      ]
    }
  })
  map.addLayer(tilesetLayer)

  // 会执行多次，重新加载一次完成后都会回调
  // tilesetLayer.on(mars3d.EventType.allTilesLoaded, function (event) {
  //   console.log("触发allTilesLoaded事件", event)
  // })

  // tilesetLayer.clip是TilesetClip对象，因为与模型是1对1关系，已经内置进去
  tilesetLayer.clip.on(mars3d.EventType.addItem, onAddClipArea)
}

// 添加了压平区域后的回调事件
function onAddClipArea(event) {
  eventTarget.fire("addItem", event)
}

// 绘制矩形
export function btnDrawExtent() {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.2,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

     tilesetLayer.clip.addArea(positions)
    }
  })
}
// 绘制裁剪区
export function btnDraw() {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.2,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      tilesetLayer.clip.addArea(positions)
    }
  })
}
// 清除
export function removeAll() {
  map.graphicLayer.clear()
  tilesetLayer.clip.clear()
}


// 定位至模型
export function flyToGraphic(item) {
  const graphic = tilesetLayer.clip.getAreaById(item)
  map.flyToPositions(graphic.positions)
}

// 删除模型
export function deletedGraphic(item) {
  tilesetLayer.clip.removeArea(item)
}

export function showHideArea(id, selected) {
  if (selected) {
    tilesetLayer.clip.showArea(id)
  } else {
    tilesetLayer.clip.hideArea(id)
  }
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
    <title>模型裁剪开挖 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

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
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <input type="button" class="btn btn-primary" value="绘制矩形" id="btnDrawExtent" />
      <input type="button" class="btn btn-primary" value="绘制剪裁区" id="btnDraw" />
      <input type="button" class="btn btn-primary" value="清除" id="clearWJ" />

      <!-- 操作单个记录 -->
      <table class="mars-table flatTable">
        <thead>
          <th>裁剪区域</th>
          <th>操作</th>
        </thead>
        <tbody id="tbPoly"></tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let tilesetClip

      function initUI(options) {
        // 绑定事件，添加数据至表格
        // eventTarget.on("addItem", function (event) {
        //   addTableItem(event.item)
        // })

        // 清除
        $("#clearWJ").click(function () {
          removeAll()

          // 清除表格
          let tbody = document.getElementById("tbPoly")
          tbody.innerHTML = ""
        })

        // 绘制剪裁区
        $("#btnDraw").click(function () {
          btnDraw()
        })
        // 绘制矩形
        $("#btnDrawExtent").click(function () {
          btnDrawExtent()
        })

        eventTarget.on("addItem", function (event) {
          let area = event.area
          addTableItem(area, area.lineId)
        })
      }

      // 区域表格添加一行记录
      function addTableItem(item) {
        // 增加tr和td表格
        let tbody = document.getElementById("tbPoly")
        let tr = document.createElement("tr")
        tr.innerHTML = `
          <tr>
            <td>裁剪区${item.id}</td>
            <td>
              <a class="flyTo" href="javascript:void(0)" title="飞行定位到区域"><i class="fa fa-send-o"></i></a>&nbsp;&nbsp;
              <a class="remove" href="javascript:void(0)" title="删除区域"><i class="fa fa-trash"></i></a>
            </td>
          </tr>`
        tbody.appendChild(tr)

        //绑定单击事件 定位
        tr.querySelector(".flyTo").addEventListener("click", function (e) {
          flyToGraphic(item.id)
        })

        // 移动至绘制区域
        tr.querySelector(".remove").addEventListener("click", function (e) {
          deletedGraphic(item.id)
          tbody.removeChild(tr)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsPannel, MarsIcon, MarsTable, $notify } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useMemo, useState, useEffect } from "react"
import * as mapWork from "./map.js"

let resultData = []
let select = []

function UIComponent() {
  // 表格数据
  const columns = [
    {
      title: "裁剪区",
      dataIndex: "name",
      key: "name",
      align: "center"
    },
    {
      title: "操作",
      dataIndex: "caozuo",
      key: "caozuo",
      width: 80,
      align: "center",
      render: (comp: string, record: any) => {
        return (
          <>
            <Space>
              <MarsIcon style={{ cursor: "pointer" }} icon="move-one" color="#f2f2f2" onClick={() => flyto(record)} />
              <MarsIcon style={{ cursor: "pointer" }} icon="delete" color="#f2f2f2" onClick={() => deleted(record)} />
            </Space>
          </>
        )
      }
    }
  ]
  const [rowKeys, setSelectRow] = useState([]) // 默认选中的项

  const rowSelection = {
    hideSelectAll: true,
    hideDefaultSelections: true,
    selectedRowKeys: rowKeys,
    onChange: (selectedRowKeys: string[]) => {
      // 使得点击之后选项改变
      setSelectRow(selectedRowKeys)
      select = selectedRowKeys
    },
    onSelect: (record: any, selected: boolean) => {
      mapWork.showHideArea(record.key, selected)
    }
  }

  const [dataSource, setDataSource] = useState([])

  useMemo(() => {
    mapWork.eventTarget.on("addItem", function (event: any) {
      const item = event.area
      resultData.push({ key: item.id, name: "裁剪区" + item.id })
      select.push(item.id)
      setDataSource([])
      setDataSource([...resultData])
      setSelectRow([])
      setSelectRow([...select])
    })
  }, [])

  // 表格的操作
  const flyto = (record: any) => {
    mapWork.flyToGraphic(record.key)
  }

  const deleted = (record: any) => {
    mapWork.deletedGraphic(record.key)

    const data = dataSource.filter((item: any) => item.key !== record.key)
    setDataSource(data)
  }

  const removeAll = () => {
    mapWork.removeAll()
    // 清除表格
    resultData = []
    select = []
    setDataSource([])
  }

  return (
    <MarsPannel visible={true} top={10} right={10} width={280}>
      <div className="f-mb">
        <Space>
          <MarsButton onClick={() => mapWork.btnDrawExtent()}>绘制矩形</MarsButton>
          <MarsButton onClick={() => mapWork.btnDraw()}>绘制剪裁区</MarsButton>
          <MarsButton onClick={removeAll}>清除</MarsButton>
        </Space>
      </div>

      {/* @ts-ignore */}
      <MarsTable pagination={{ pageSize: 5 }} bordered rowSelection={rowSelection} columns={columns} dataSource={dataSource}></MarsTable>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="280">
    <div class="f-mb">
      <a-space>
        <mars-button @click="btnDrawExtent">绘制矩形</mars-button>
        <mars-button @click="btnDraw">绘制剪裁区</mars-button>
        <mars-button @click="removeAll">清除</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <mars-table :pagination="{ pageSize: 5 }" :row-selection="rowSelection" :dataSource="dataSource" :columns="columns" size="small" bordered>
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'caozuo'">
            <a-space>
              <mars-icon icon="move-one" color="#f2f2f2" class="icon-vertical-a" @click="flyto(record)" />
              <mars-icon icon="delete" color="#f2f2f2" class="icon-vertical-a" @click="deleted(record)" />
            </a-space>
          </template>
          <template v-else>
            {{ record.name }}
          </template>
        </template>
      </mars-table>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

interface TableItem {
  key: number
  name: string
}

// 表格数据
const columns = [
  {
    title: "裁剪区",
    dataIndex: "name",
    key: "name",
    align: "center"
  },
  {
    title: "操作",
    dataIndex: "caozuo",
    key: "caozuo",
    width: 80,
    align: "center"
  }
]
const dataSource = ref<TableItem[]>([])
// 默认的选项
const rowKeys = ref<string[]>([])

const rowSelection = {
  hideSelectAll: true,
  hideDefaultSelections: true,
  selectedRowKeys: rowKeys,
  onChange: (selectedRowKeys: string[]) => {
    // 使得点击之后选项改变
    rowKeys.value = selectedRowKeys
  },
  onSelect: (record: TableItem, selected: boolean) => {
    mapWork.showHideArea(record.key, selected)
  }
}


mapWork.eventTarget.on("addItem", function (event: any) {
  const item = event.area
  dataSource.value.push({ key: item.id, name: "裁剪区" + item.id })
  rowKeys.value.push(item.id)
})

// 表格的操作
const flyto = (record: TableItem) => {
  mapWork.flyToGraphic(record.key)
}
const deleted = (record: TableItem) => {
  mapWork.deletedGraphic(record.key)

  dataSource.value = dataSource.value.filter((item: any) => item.key !== record.key)
}

// 添加矩形
const btnDrawExtent = () => {
  mapWork.btnDrawExtent()
}
// 绘制剪裁区
const btnDraw = () => {
  mapWork.btnDraw()
}
// 清除
const removeAll = () => {
  mapWork.removeAll()

  // 清除表格
  dataSource.value = []
}
</script>

```

