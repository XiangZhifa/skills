# 模型压平

> **分类路径**: 3DTiles三维模型 > 模型相关分析  
> **Main 路径**: `thing/tileset/tilesetFlat`  
> **缩略图**: `thing-tileset-tilesetFlat.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6738 |
| `index.tsx` | 5034 |
| `index.vue` | 5205 |
| `map.js` | 6470 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

let lineLayer // 矢量图层对象,用于graphic绑定展示
let tilesetLayer // 3dtiles模型；添加模型选择

export const mapOptions = {
  scene: {
    center: { lat: 34.215539, lng: 108.959582, alt: 817, heading: 2, pitch: -46 }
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
  map.fixedLight = true // 固定光照，避免gltf模型随时间存在亮度不一致。

  globalNotify(
    "已知问题提示",
    `(1) 对3dtiles数据有要求，仅适用于无自带着色器的纹理格式模型。
     (2) 目前不支持所有3dtile数据，请替换url进行自测`
  )

  // 创建矢量数据图层
  lineLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(lineLayer)

  showDytDemo()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function showDytDemo() {
  removeLayer()

  // 加模型
  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "大雁塔",
    url: "//data.mars3d.cn/3dtiles/qx-dyt/tileset.json",
    position: { alt: -27 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,

    // 可传入TilesetFlat构造参数，下面是演示压平区域
    flat: {
      area: [
        {
          positions: [
            [108.959062, 34.220134, 397.3],
            [108.959802, 34.220147, 397.6],
            [108.959779, 34.219506, 398.7],
            [108.959106, 34.21953, 398.1]
          ]
        }
      ]
    },
    flyTo: true
  })
  map.addLayer(tilesetLayer)

  // tilesetLayer.flat是TilesetFlat对象，因为与模型是1对1关系，已经内置进去
  tilesetLayer.flat.on(mars3d.EventType.addItem, onAddFlatArea)
}

export function showTehDemo() {
  removeLayer()

  // 以下数据为cesiumlab v3处理，目前其材质有做偏移处理，不知道内部逻辑及具体值，无法平整压平。
  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "合肥天鹅湖",
    url: "//data.mars3d.cn/3dtiles/qx-teh/tileset.json",
    position: { lng: 117.218434, lat: 31.81807, alt: 163 },
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 1024,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false,
    skipLevelOfDetail: true,
    preferLeaves: true,
    center: { lat: 31.795308, lng: 117.21948, alt: 1820, heading: 0, pitch: -39 },
    flyTo: true
  })
  map.addLayer(tilesetLayer)

  // tilesetLayer.flat是TilesetFlat对象，因为与模型是1对1关系，已经内置进去
  tilesetLayer.flat.on(mars3d.EventType.addItem, onAddFlatArea)
}

export function showQxShequDemo() {
  removeLayer()

  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "县城社区",
    url: "//data.mars3d.cn/3dtiles/qx-shequ/tileset.json",
    position: { alt: 11.5 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false,
    skipLevelOfDetail: true,
    preferLeaves: true,
    center: { lat: 28.439062, lng: 119.479517, alt: 484, heading: 4, pitch: -63 },
    flyTo: true
  })
  map.addLayer(tilesetLayer)

  // tilesetLayer.flat是TilesetFlat对象，因为与模型是1对1关系，已经内置进去
  tilesetLayer.flat.on(mars3d.EventType.addItem, onAddFlatArea)
}

// 添加了压平区域后的回调事件
function onAddFlatArea(event) {
  const areaObj = event.area
  areaObj.lineId = addTestLine(areaObj.positions)

  // 触发自定义事件 addItem
  eventTarget.fire("addItem", event)
}

function removeLayer() {
  if (tilesetLayer) {
    map.removeLayer(tilesetLayer, true)
    tilesetLayer = null
  }
}

// 添加矩形
export function btnDrawExtent(height) {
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

      tilesetLayer.flat.addArea(positions, { height: height })
    }
  })
}
// 绘制多边形
export function btnDraw(height) {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      tilesetLayer.flat.addArea(positions, { height: height })
    }
  })
}
// 清除
export function removeAll() {
  tilesetLayer.flat.clear()

  map.graphicLayer.clear()
  lineLayer.clear()
}

// 改变压平的高度
export function changeFlatHeight(val) {
  tilesetLayer.flat.updateHeight(val)
}

// 是否显示测试边界线
export function chkShowLine(val) {
  lineLayer.show = val
}

export function showHideArea(id, selected) {
  if (selected) {
    tilesetLayer.flat.showArea(id)
  } else {
    tilesetLayer.flat.hideArea(id)
  }
}

// 定位至模型
export function flyToGraphic(item) {
  const graphic = tilesetLayer.flat.getAreaById(item)
  map.flyToPositions(graphic.positions)
}

// 删除模型
export function deletedGraphic(areaId, lineId) {
  tilesetLayer.flat.removeArea(areaId)

  const graphicLine = lineLayer.getGraphicById(lineId)
  lineLayer.removeGraphic(graphicLine)
}

function addTestLine(positions) {
  const graphic = new mars3d.graphic.PolylineEntity({
    positions: positions,
    style: {
      closure: true,
      color: "#ffffff",
      opacity: 0.8,
      width: 2,
      clampToGround: true
    }
  })
  lineLayer.addGraphic(graphic)

  return graphic.id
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
    <title>模型压平 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,toastr,mars3d"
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
    <!-- <div id="toolbar" class="infoview"></div> -->

    <!-- 面板 -->
    <div id="toolbar" class="infoview">
      <table class="mars-table">
        <tr>
          <td>模型：</td>
          <td colspan="2">
            <input type="button" class="btn btn-primary" value="大雁塔" id="showDytDemo" />
            <input type="button" class="btn btn-primary" value="天鹅湖" id="showTehDemo" />
            <input type="button" class="btn btn-primary" value="某县城" id="showQxShequDemo" />
          </td>
        </tr>
        <tr>
          <td>开挖区域：</td>
          <td colspan="2">
            <input type="button" class="btn btn-primary" value="绘制多边行" id="btnDraw" />
            <input type="button" class="btn btn-primary" value="绘制矩形" id="btnDrawExtent" />
            <input type="button" class="btn btn-primary" value="清除" id="clearWJ" />
          </td>
        </tr>
        <tr>
          <td>压平区高度：</td>
          <td><input id="flatHeight" type="number" value="0" step="0.1" class="form-control" style="width: 100px" />（米）</td>
        </tr>
        <tr>
          <td colspan="2">
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShowLine" class="styled" type="checkbox" checked />
              <label for="chkShowLine"> 显示测试边界线 </label>
            </div>
          </td>
        </tr>
      </table>
      <!-- 操作单个记录 -->
      <table class="mars-table flatTable">
        <thead>
          <th>压平区域</th>
          <th>操作</th>
        </thead>
        <tbody id="tbPoly"></tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 选择模型按钮
        $("#showDytDemo").click(function () {
          // 清除表格
          let tbody = document.getElementById("tbPoly")
          tbody.innerHTML = ""

          showDytDemo()
        })
        $("#showTehDemo").click(function () {
          // 清除表格
          let tbody = document.getElementById("tbPoly")
          tbody.innerHTML = ""

          showTehDemo()
        })
        $("#showQxShequDemo").click(function () {
          // 清除表格
          let tbody = document.getElementById("tbPoly")
          tbody.innerHTML = ""

          showQxShequDemo()
        })

        // 绘制开挖区域
        $("#btnDraw").click(function () {
          let num = Number($(this).val())
          btnDraw(num)
        })
        $("#btnDrawExtent").click(function () {
          let num = Number($(this).val())
          btnDrawExtent(num)
        })

        // 边界线
        $("#chkShowLine").change(function () {
          chkShowLine($(this).is(":checked"))
        })

        // 高度
        $("#flatHeight").change(function () {
          let num = Number($(this).val())
          changeFlatHeight(num)
        })

        $("#clearWJ").click(function () {
          removeAll()

          // 清除表格
          let tbody = document.getElementById("tbPoly")
          tbody.innerHTML = ""
        })
      }

      eventTarget.on("addItem", function (event) {
        let area = event.area
        addTable(area, area.lineId)
      })

      // 区域表格添加一行记录 item - 压平数据 ；lineId - 压平线id
      function addTable(item, lineId) {
        // 增加tr和td表格
        let tbody = document.getElementById("tbPoly")
        let tr = document.createElement("tr")
        tr.innerHTML = `
          <tr>
            <td>压平区${item.id}</td>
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

        // 删除压平数据和压平线
        tr.querySelector(".remove").addEventListener("click", function (e) {
          deletedGraphic(item.id, lineId)
          tbody.removeChild(tr)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsGui, MarsTable, MarsIcon, $notify } from "@mars/components/MarsUI"
import { useCallback, useEffect, useMemo, useState } from "react"
import { Space } from "antd"
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/MarsUI"

interface TableItem {
  key: number
  name: string
  lineId: string
}

let datasource = []
let dataKeys = []
let chkShowLine = true
let flatHeight

function UIComponent() {
  const [tableData, setTableData] = useState([])
  const [rowKeys, setSelectRow] = useState([]) // 默认选中的项

  const removeAll = useCallback(() => {
    mapWork.removeAll()
    // 清除表格
    datasource = []
    dataKeys = []
    setTableData([])
  }, [])

  const options: GuiItem[] = [
    {
      type: "custom",
      label: "模型",
      element: (
        <Space>
          <MarsButton
            onClick={() => {
              setTableData([])
              datasource = []
              mapWork.showDytDemo()
            }}
          >
            大雁塔
          </MarsButton>
          <MarsButton
            onClick={() => {
              setTableData([])
              datasource = []
              mapWork.showTehDemo()
            }}
          >
            天鹅湖
          </MarsButton>
          <MarsButton
            onClick={() => {
              setTableData([])
              datasource = []
              mapWork.showQxShequDemo()
            }}
          >
            某县城
          </MarsButton>
        </Space>
      )
    },
    {
      type: "custom",
      label: "开挖区域",
      element: (
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.btnDrawExtent(flatHeight)
            }}
          >
            绘制矩形
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.btnDraw(flatHeight)
            }}
          >
            绘制多边行
          </MarsButton>
          <MarsButton onClick={removeAll}>清除</MarsButton>
        </Space>
      )
    },
    {
      type: "number",
      field: "flatHeight",
      label: "压平区高度:",
      value: 0.0,
      step: 0.1,
      extra: "(米)",
      change(data) {
        mapWork.changeFlatHeight(data)
        flatHeight = data
      }
    },
    {
      type: "checkbox",
      field: "enabledBianJieXian",
      label: "",
      value: ["show"],
      options: [
        {
          label: "显示测试边界线",
          value: "show"
        }
      ],
      change(data) {
        if (data[0]) {
          mapWork.chkShowLine(true)
          chkShowLine = true
        } else {
          mapWork.chkShowLine(false)
          chkShowLine = false
        }
      }
    }
  ]

  const rowSelection = {
    hideSelectAll: true,
    hideDefaultSelections: true,
    selectedRowKeys: rowKeys,
    onChange: (selectedRowKeys: string[]) => {
      // 使得点击之后选项改变
      setSelectRow(selectedRowKeys)
    },
    onSelect: (record: any, selected: boolean) => {
      mapWork.showHideArea(record.key, selected)
    }
  }

  // 表格数据
  const columns = [
    {
      title: "压平区域",
      dataIndex: "name",
      key: "name",
      align: "center",
      width: 100
    },
    {
      title: "操作",
      dataIndex: "caozuo",
      key: "caozuo",
      width: 100,
      align: "center",
      render: (comp: string, record: any) => {
        return (
          <>
            <Space>
              <MarsIcon style={{ cursor: "pointer" }} icon="move-one" color="#f2f2f2" onClick={() => mapWork.flyToGraphic(record.key)} />
              <MarsIcon style={{ cursor: "pointer" }} icon="delete" color="#f2f2f2" onClick={() => deleted(record)} />
            </Space>
          </>
        )
      }
    }
  ]

  useMemo(() => { 
    mapWork.eventTarget.on("addItem", function (event: any) {
      const item = event.area 

      datasource.push({ key: item.id, name: "压平区" + item.id, lineId: item.lineId })
      setTableData([...datasource])

      dataKeys.push(item.id)
      setSelectRow([...dataKeys])
    })
  }, [])

  // 移除对应的表格数据
  const deleted = useCallback(
    (record: TableItem) => {
      mapWork.deletedGraphic(record.key, record.lineId)
      const restData = tableData.filter((item: any) => item.key !== record.key)
      datasource = restData
      setTableData(restData)
    },
    [tableData]
  )

  return (
    <MarsPannel visible={true} right={10} top={10} width={350}>
      <MarsGui options={options} formProps={{ labelCol: { span: 7 } }}></MarsGui>

      {/* @ts-ignore */}
      <MarsTable rowSelection={rowSelection} pagination={{ pageSize: 5 }} scroll={{ y: 400 }} dataSource={tableData} columns={columns}></MarsTable>
    </MarsPannel>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="380">
    <div>
      <a-row :gutter="[5, 10]">
        <a-col :span="6">
          <span class="mars-pannel-item-label">模型:</span>
        </a-col>
        <a-col :span="18">
          <a-space>
            <mars-button @click="showDytDemo">大雁塔</mars-button>
            <mars-button @click="showTehDemo">天鹅湖</mars-button>
            <mars-button @click="showQxShequDemo">某县城</mars-button>
          </a-space>
        </a-col>

        <a-col :span="6">
          <span class="mars-pannel-item-label">开挖区域:</span>
        </a-col>
        <a-col :span="18">
          <a-space>
            <mars-button @click="btnDrawExtent">绘制矩形</mars-button>
            <mars-button @click="btnDraw">绘制多边行</mars-button>
            <mars-button @click="removeAll">清除</mars-button>
          </a-space>
        </a-col>

        <a-col :span="6">
          <span class="mars-pannel-item-label">压平区高度:</span>
        </a-col>
        <a-col :span="10">
          <mars-input-number v-model:value="formState.flatHeight" @change="changeFlatHeight" :step="0.1" />
        </a-col>
        <a-col :span="8" class="miFont">
          <p>（米）</p>
        </a-col>

        <a-col :span="21">
          <a-form-item>
            <a-checkbox v-model:checked="formState.enabledBianJieXian" @change="chkShowLine"> 显示测试边界线 </a-checkbox>
          </a-form-item>
        </a-col>

        <a-col :span="24">
          <mars-table :pagination="{ pageSize: 5 }" :row-selection="rowSelection" :dataSource="dataSource"
            :columns="columns" size="small" bordered>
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
        </a-col>
      </a-row>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledBianJieXian: boolean
  flatHeight: number
}

interface TableItem {
  key: number
  name: string
  lineId: string
}

const formState: UnwrapRef<FormState> = reactive({
  enabledBianJieXian: true,
  flatHeight: 0
})
// 表格数据
const columns = [
  {
    title: "压平区域",
    dataIndex: "name",
    key: "name",
    align: "center"
  },
  {
    title: "操作",
    dataIndex: "caozuo",
    key: "caozuo",
    width: 100,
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

  dataSource.value.push({ key: item.id, name: "压平区" + item.id, lineId: item.lineId })
  rowKeys.value.push(item.id)
})

// 飞向对应的矢量数据
const flyto = (record: TableItem) => {
  mapWork.flyToGraphic(record.key)
}
// 移除对应的表格数据
const deleted = (record: TableItem) => {
  mapWork.deletedGraphic(record.key, record.lineId)

  dataSource.value = dataSource.value.filter((item: any) => item.key !== record.key)
}

// 是否显示测试边界线
const chkShowLine = () => {
  mapWork.chkShowLine(formState.enabledBianJieXian)
}

// 添加大雁塔模型
const showDytDemo = () => {
  dataSource.value = [] // 清除表格
  mapWork.showDytDemo()
}
// 添加天鹅湖模型
const showTehDemo = () => {
  dataSource.value = [] // 清除表格
  mapWork.showTehDemo()
}

const showQxShequDemo = () => {
  dataSource.value = [] // 清除表格
  mapWork.showQxShequDemo()
}

// 添加矩形
const btnDrawExtent = () => {
  mapWork.btnDrawExtent(formState.flatHeight)
}
// 添加多边形
const btnDraw = () => {
  mapWork.btnDraw(formState.flatHeight)
}
// 清除
const removeAll = () => {
  mapWork.removeAll()
  // 清除表格
  dataSource.value = []
}
// 改变压平的高度
const changeFlatHeight = () => {
  mapWork.changeFlatHeight(formState.flatHeight)
}
</script>
<style scoped lang="less">
.ant-input-number {
  width: 100%;
}

.miFont {
  margin-top: 10px;
  color: white;
}

:deep(.ant-table-pagination) {
  margin: 16px 0 1px 0 !important;
}

.mars-pannel-item-label {
  padding-top: 4px;
}
</style>

```

