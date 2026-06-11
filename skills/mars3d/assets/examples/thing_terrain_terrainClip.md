# 地形开挖

> **分类路径**: 三维地形 > 地形相关分析  
> **Main 路径**: `thing/terrain/terrainClip`  
> **缩略图**: `thing-terrain-terrainClip.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6944 |
| `index.tsx` | 4159 |
| `index.vue` | 5337 |
| `map.js` | 4288 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let terrainClip

export const mapOptions = {
  scene: {
    center: { lat: 30.827414, lng: 116.378229, alt: 16933, heading: 0, pitch: -56 }
  }
}

export const eventTabel = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  globalNotify("已知问题提示", `(1) 开挖区域内矢量对象无法穿透进行拾取。 (2) 多个开挖区域距离太远时会存在误差。`)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function addTerrainClip(height) {
  terrainClip = new mars3d.thing.TerrainClip({
    diffHeight: height, // 井的深度
    image: "img/textures/poly-stone.jpg",
    imageBottom: "img/textures/poly-soil.jpg",
    splitNum: 80 // 井边界插值数
  })
  map.addThing(terrainClip)

  const areaItem = terrainClip.addArea(
    [
      [116.334222, 30.899171, 645.46],
      [116.370874, 30.899171, 645.46],
      [116.370874, 30.944509, 645.46],
      [116.334222, 30.944509, 645.46]
    ],
    { diffHeight: 900 }
  )
  addTableItem(areaItem)

  const areaItem2 = terrainClip.addArea(
    [
      [116.416497, 30.934256, 775.89],
      [116.427392, 30.962941, 1084.88],
      [116.434838, 30.932608, 900.43],
      [116.462994, 30.923081, 771.42],
      [116.437571, 30.916044, 906.39],
      [116.44977, 30.894487, 776.06],
      [116.424183, 30.908752, 727.02],
      [116.402218, 30.898406, 593.08],
      [116.414309, 30.918806, 588.78],
      [116.387022, 30.933539, 700.65]
    ],
    { diffHeight: 200 }
  )
  addTableItem(areaItem2)
}

// 添加矩形
export function btnDrawExtent(isShow) {
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)
      map.graphicLayer.clear()

      console.log(JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 打印下边界

      // 挖地区域
      const areaItem = terrainClip.addArea(positions)
      addTableItem(areaItem, isShow)
    }
  })
}
// 添加多边形
export function btnDraw(isShow) {
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow
      map.graphicLayer.clear()

      console.log(JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 打印下边界

      const areaItem = terrainClip.addArea(positions)
      addTableItem(areaItem, isShow)
    }
  })
}

// 清除
export function removeAll() {
  terrainClip.clear() // 清除挖地区域
  table = []
}

// 改变切割的深度
export function changeClipHeight(val) {
  terrainClip.diffHeight = val
}

// 是否挖地
export function chkClippingPlanes(val) {
  terrainClip.enabled = val
}

// 是否外切割
export function chkUnionClippingRegions(val) {
  terrainClip.clipOutSide = val
}

// 是否深度检测
export function chkTestTerrain(val) {
  map.scene.globe.depthTestAgainstTerrain = val
}

let table = []
// 区域表格添加一行记录
function addTableItem(item) {
  table.push({ key: item.id, name: "开挖区域" + item.id })

  eventTabel.fire("tableObject", { table })
}
export function changeTable(data) {
  table = data
}

// 表格操作
export function flyToGraphic(item) {
  const graphic = terrainClip.getAreaById(item)
  map.flyToPositions(graphic.positions)
}

export function deletedGraphic(item) {
  const graphic = terrainClip.getAreaById(item)
  terrainClip.removeArea(graphic)
}

export function showHideArea(id, selected) {
  if (selected) {
    terrainClip.showArea(id)
  } else {
    terrainClip.hideArea(id)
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
    <title>地形开挖 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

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
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkClippingPlanes" class="styled" type="checkbox" checked />
        <label for="chkClippingPlanes"> 是否挖地 </label>
      </div>

      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkUnionClippingRegions" class="styled" type="checkbox" />
        <label for="chkUnionClippingRegions"> 是否外切割 </label>
      </div>

      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkTestTerrain" class="styled" type="checkbox" checked />
        <label for="chkTestTerrain"> 深度检测 </label>
      </div>

      <table id="paramView" class="mars-table">
        <tr>
          <td class="nametd">开挖区域</td>
          <td>
            <input type="button" class="btn btn-primary" value="添加矩形" id="btnDrawExtent" />
            <input type="button" class="btn btn-primary" value="添加多边形" id="btnDraw" />
            <input type="button" class="btn btn-primary" value="清除" id="clearWJ" />
          </td>
        </tr>
        <tr>
          <td class="nametd">开挖深度</td>
          <td><input id="txtHeight" type="number" value="50" min="-500" step="1" max="999" class="form-control" style="width: 100px" />（米）</td>
        </tr>
      </table>

      <!-- 操作单个记录 -->
      <table class="mars-table flatTable">
        <thead>
          <th>开挖区域</th>
          <th>操作</th>
        </thead>
        <tbody id="tbPoly"></tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let dataSource = []

      function initUI(options) {
        addTerrainClip($("#txtHeight").val())

        $("#clearWJ").click(function () {
          resetEnabled()
          removeAll() //清除挖地区域

          // 清除表格
          let tbody = document.getElementById("tbPoly")
          tbody.innerHTML = ""
        })

        // 添加多边形
        $("#btnDraw").click(function () {
          resetEnabled()
          btnDraw()
        })

        // 添加矩形
        $("#btnDrawExtent").click(function () {
          resetEnabled()
          btnDrawExtent()
        })

        // 是否深度检测
        $("#chkTestTerrain").change(function () {
          let val = $(this).is(":checked")
          chkTestTerrain(val)
        })

        // 是否挖地
        $("#chkClippingPlanes").change(function () {
          let val = $(this).is(":checked")
          chkClippingPlanes(val)
        })

        // 是否外切割
        $("#chkUnionClippingRegions").change(function () {
          let val = $(this).is(":checked")
          chkUnionClippingRegions(val)
        })

        // 改变切割的深度
        $("#txtHeight").change(function () {
          let num = Number($(this).val())
          changeClipHeight(num)
        })
      }

      // 区域表格添加一行记录
      function addTable(data) {
        // 增加tr和td表格
        let tbody = document.getElementById("tbPoly")

        let tr = document.createElement("tr")
        tr.innerHTML = `
                <tr>
                  <td>开挖区${data.key}</td>
                  <td>
                    <a class="flyTo" href="javascript:void(0)" title="飞行定位到区域"><i class="fa fa-send-o"></i></a>&nbsp;&nbsp;
                    <a class="remove" href="javascript:void(0)" title="删除区域"><i class="fa fa-trash"></i></a>
                  </td>
                </tr>`
        tbody.appendChild(tr)

        //绑定单击事件 定位
        tr.querySelector(".flyTo").addEventListener("click", function (e) {
          flyToGraphic(data.key)
        })

        // 移动至绘制区域
        tr.querySelector(".remove").addEventListener("click", function (e) {
          tbody.removeChild(tr)
          deletedGraphic(data.key)
        })
      }

      // 重置矢量数据的设置
      function resetEnabled() {
        $("#chkUnionClippingRegions").prop("checked", false)
        $("#chkClippingPlanes").prop("checked", true)

        // 是否挖地
        chkClippingPlanes($("#chkClippingPlanes").is(":checked"))

        // 是否外切割
        chkUnionClippingRegions($("#chkUnionClippingRegions").is(":checked"))
      }

      eventTabel.on("tableObject", function (event) {
        dataSource = event.table
        addTable(dataSource[dataSource.length - 1])
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsCheckbox, MarsButton, MarsInputNumber, MarsIcon, MarsTable } from "@mars/components/MarsUI"
import { useEffect, useMemo, useState } from "react"
import { Space } from "antd"
import * as mapWork from "./map.js"

let enabled = true // 是否挖地
let clipOutSide = false

function UIComponent() {
  const [rowKeys, setSelectRow] = useState([]) // 默认选中的项
  const [tableData, setTableData] = useState([]) // 表格数据

  // 事件监听
  useMemo(() => {
    mapWork.eventTabel.on("tableObject", function (event: any) {
      setTableData([])
      setTableData([...event.table])
      const seletData = event.table.map((item: any) => item.key)
      setSelectRow(seletData)
    })
  }, [])

  useEffect(() => {
    mapWork.addTerrainClip(50)
  }, [])

  // 表格操作
  const rowSelection = {
    hideSelectAll: true,
    hideDefaultSelections: true,
    selectedRowKeys: rowKeys,
    onChange: (selectedRowKeys: string[]) => {
      // 使得点击之后选项改变
      setSelectRow(selectedRowKeys)
    },
    onSelect: (record, selected) => {
      mapWork.showHideArea(record.key, selected)
    }
  }

  // 清除
  const removeAll = () => {
    mapWork.removeAll()
    // 清除表格
    setTableData([])
  }

  const columns = [
    {
      title: "开挖区域",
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
      render: (comp: string, record: any, index: number) => {
        return (
          <>
            <Space>
              <MarsIcon icon="move-one" color="#f2f2f2" onClick={() => flyto(record)} />
              <MarsIcon icon="delete" color="#f2f2f2" onClick={() => deleted(record)} />
            </Space>
          </>
        )
      }
    }
  ]

  // 删除按钮
  const deleted = (record: any) => {
    mapWork.deletedGraphic(record.key)
    const data = tableData.filter((item: any) => item.key !== record.key)
    setTableData(data)
    mapWork.changeTable(data)
  }

  return (
    <MarsPannel visible={true} right={10} top={10} width={360}>
      <div className="f-mb">
        <MarsCheckbox defaultChecked={true} onChange={chkClippingPlanes}>
          是否挖地
        </MarsCheckbox>
        <MarsCheckbox defaultChecked={false} onChange={chkUnionClippingRegions}>
          是否外切割
        </MarsCheckbox>
        <MarsCheckbox defaultChecked={true} onChange={chkTestTerrain}>
          深度检测
        </MarsCheckbox>
      </div>

      <div className="f-mb">
        <Space>
          <span>开挖区域:</span>
          <MarsButton onClick={drawExtent}>添加矩形</MarsButton>
          <MarsButton onClick={btnDraw}>添加多边形</MarsButton>
          <MarsButton onClick={removeAll}>清除</MarsButton>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>开挖深度:</span>
          <MarsInputNumber min={-500} max={999} step={1} defaultValue={50} onChange={changeClipHeight}></MarsInputNumber>
        </Space>
      </div>
      {/* @ts-ignore */}
      <MarsTable dataSource={tableData} rowSelection={rowSelection} columns={columns} bordered pagination={{ pageSize: 5 }}></MarsTable>
    </MarsPannel>
  )
}

const flyto = (record: any) => {
  mapWork.flyToGraphic(record.key)
}

// 添加矩形
const drawExtent = () => {
  mapWork.btnDrawExtent(enabled)
}

// 添加多边形
const btnDraw = () => {
  mapWork.btnDraw(enabled)
}

// 是否挖地
const chkClippingPlanes = (e: any) => {
  enabled = e.target.checked
  mapWork.chkClippingPlanes(enabled)
}

// 是否外切割
const chkUnionClippingRegions = (e: any) => {
  clipOutSide = e.target.checked
  mapWork.chkUnionClippingRegions(clipOutSide)
}
// 深度检测
const chkTestTerrain = (e: any) => {
  mapWork.chkTestTerrain(e.target.checked)
}

const changeClipHeight = (value: number) => {
  mapWork.changeClipHeight(value)
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div class="terrain-contain">
      <a-row :gutter="[1, 10]">
        <a-col :span="24">
          <a-form-item>
            <a-space>
              <a-checkbox v-model:checked="formState.enabledWadi" @change="chkClippingPlanes"> 是否挖地 </a-checkbox>
              <a-checkbox v-model:checked="formState.enabledWaiqiege" @change="chkUnionClippingRegions"> 是否外切割 </a-checkbox>
              <a-checkbox v-model:checked="formState.enabledShendu" @change="chkTestTerrain"> 深度检测 </a-checkbox>
            </a-space>
          </a-form-item>
        </a-col>

        <a-col :span="24">
          <a-form-item label="开挖区域" :labelCol="labelCol" :labelAlign="labelAlign">
            <a-space>
              <mars-button @click="btnDrawExtent">添加矩形</mars-button>
              <mars-button @click="btnDraw">添加多边行</mars-button>
              <mars-button @click="removeAll">清除</mars-button>
            </a-space>
          </a-form-item>
        </a-col>

        <a-col :span="24">
          <a-form-item label="开挖深度" :labelCol="labelCol" :labelAlign="labelAlign">
            <mars-input-number v-model:value="formState.txtHeight" @change="changeClipHeight" :step="1" :min="-500" :max="999" />
          </a-form-item>
        </a-col>

        <a-col :span="24">
          <mars-table :pagination="false" :row-selection="rowSelection" :dataSource="dataSource" :columns="columns" size="small" bordered>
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
import { nextTick, onMounted, reactive, ref } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledWadi: boolean
  enabledWaiqiege: boolean
  enabledShendu: boolean
  txtHeight: number
}
interface TableItem {
  key: number
  name: string
}

const labelCol = ref({ span: 6 })
const labelAlign = ref("left")

const formState: UnwrapRef<FormState> = reactive({
  enabledWadi: true,
  enabledWaiqiege: false,
  enabledShendu: true,
  txtHeight: 50
})
// 表格数据
const columns = ref([
  {
    title: "开挖区域",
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
])
const dataSource = ref([])

const rowKeys = ref<string[]>([])

const rowSelection = ref({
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
})

onMounted(() => {
  mapWork.addTerrainClip(formState.txtHeight)
})

mapWork.eventTabel.on("tableObject", function (event: any) {
  dataSource.value = []
  nextTick(() => {
    dataSource.value = event.table
    rowKeys.value = event.table.map((item: any) => item.key)
  })
})

// 表格的操作
const flyto = (record: any) => {
  mapWork.flyToGraphic(record.key)
}
const deleted = (record: any) => {
  mapWork.deletedGraphic(record.key)
  dataSource.value = dataSource.value.filter((item: any) => item.key !== record.key)

  mapWork.changeTable(dataSource.value)
}

// 是否挖地
const chkClippingPlanes = () => {
  mapWork.chkClippingPlanes(formState.enabledWadi)
}
// 是否外切割
const chkUnionClippingRegions = () => {
  mapWork.chkUnionClippingRegions(formState.enabledWaiqiege)
}
// 深度检测
const chkTestTerrain = () => {
  mapWork.chkTestTerrain(formState.enabledShendu)
}

// 重置矢量数据的设置
function resetEnabled() {
  // 是否挖地
  formState.enabledWadi = true
  mapWork.chkClippingPlanes(formState.enabledWadi)

  // 是否外切割
  formState.enabledWaiqiege = false
  mapWork.chkUnionClippingRegions(formState.enabledWaiqiege)
}

// 添加矩形
const btnDrawExtent = () => {
  resetEnabled()
  mapWork.btnDrawExtent(formState.enabledWadi)
}
// 添加多边形
const btnDraw = () => {
  resetEnabled()

  mapWork.btnDraw(formState.enabledWadi)
}
// 清除
const removeAll = () => {
  resetEnabled()

  mapWork.removeAll()

  // 清除表格
  dataSource.value = []
}
// 改变切割的深度
const changeClipHeight = () => {
  mapWork.changeClipHeight(formState.txtHeight)
}
</script>
<style scoped lang="less">
.miFont {
  font-size: 15px;
  margin-top: 10px;
  margin-left: -11px;
  color: white;
}
.terrain-contain {
  width: 337px;
  margin-right: 0;
}
</style>

```

